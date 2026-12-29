// Only completed entries count toward the limit. In-flight requests stay shared.
export function cachedLoader(load, capacity) {
  const ready = new Map();
  const pending = new Map();
  return function get(key, ...args) {
    if (ready.has(key)) {
      const value = ready.get(key);
      ready.delete(key);
      ready.set(key, value);
      return Promise.resolve(value);
    }
    if (!pending.has(key)) {
      const request = Promise.resolve()
        .then(() => load(key, ...args))
        .then((value) => {
          ready.set(key, value);
          if (ready.size > capacity) ready.delete(ready.keys().next().value);
          return value;
        })
        .finally(() => pending.delete(key));
      pending.set(key, request);
    }
    return pending.get(key);
  };
}

// Preserve document order even when earlier requests finish later.
export async function mapConcurrent(
  items,
  limit,
  load,
  isCurrent = () => true,
) {
  const results = new Array(items.length);
  let next = 0;
  let failed = false;
  async function worker() {
    while (!failed && next < items.length && isCurrent()) {
      const index = next++;
      try {
        results[index] = await load(items[index]);
      } catch (error) {
        failed = true;
        throw error;
      }
    }
  }
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, worker),
  );
  return results;
}
