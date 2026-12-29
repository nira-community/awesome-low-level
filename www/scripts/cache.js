// Completed values survive navigation. Never inherit an aborted request
// when the next route immediately requests the same page.
export function cachedLoader(load, capacity) {
  const ready = new Map();
  const pending = new Map();
  return function get(key, signal, ...args) {
    signal?.throwIfAborted();
    if (ready.has(key)) {
      const value = ready.get(key);
      ready.delete(key);
      ready.set(key, value);
      return Promise.resolve(value);
    }
    const existing = pending.get(key);
    if (existing && !existing.signal?.aborted) return existing.request;
    const request = Promise.resolve()
      .then(() => load(key, signal, ...args))
      .then((value) => {
        signal?.throwIfAborted();
        ready.set(key, value);
        if (ready.size > capacity) ready.delete(ready.keys().next().value);
        return value;
      })
      .finally(() => {
        if (pending.get(key)?.request === request) pending.delete(key);
      });
    pending.set(key, { request, signal });
    return request;
  };
}

// Buffer only out-of-order completions. Each contiguous batch can be displayed
// as soon as the missing page ahead of it arrives.
export async function loadInOrder(items, limit, load, emit, signal) {
  let next = 0;
  let displayed = 0;
  const waiting = new Map();
  async function worker() {
    while (next < items.length) {
      signal.throwIfAborted();
      const index = next++;
      const value = await load(items[index], signal);
      signal.throwIfAborted();
      waiting.set(index, value);
      if (!waiting.has(displayed)) continue;
      const batch = [];
      while (waiting.has(displayed)) {
        batch.push(waiting.get(displayed));
        waiting.delete(displayed++);
      }
      emit(batch);
    }
  }
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, worker),
  );
}
