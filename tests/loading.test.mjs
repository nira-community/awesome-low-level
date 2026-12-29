import test from "node:test";
import assert from "node:assert/strict";
import { cachedLoader, loadInOrder } from "../www/scripts/cache.js";
import { isPublished } from "../www/scripts/translations.js";
import { translateUi } from "../www/scripts/i18n.js";
import { indexGuide } from "../www/scripts/navigation.js";

test("share requests, retry 404s and evict least recently used results", async () => {
  const calls = [];
  const load = cachedLoader(async (key) => {
    calls.push(key);
    if (calls.length === 1)
      throw Object.assign(new Error("missing"), { status: 404 });
    return key;
  }, 2);
  const first = load("a");
  assert.equal(first, load("a"));
  await assert.rejects(first, { status: 404 });
  for (const key of ["a", "b", "a", "c", "b"])
    assert.equal(await load(key), key);
  assert.deepEqual(calls, ["a", "a", "b", "c", "b"]);
});
test("limit parallelism without reordering results", async () => {
  let active = 0,
    peak = 0;
  const result = [];
  await loadInOrder(
    [3, 1, 2, 4],
    2,
    async (n) => {
      peak = Math.max(peak, ++active);
      await new Promise((resolve) => setTimeout(resolve, n));
      active--;
      return n;
    },
    (batch) => result.push(...batch),
    new AbortController().signal,
  );
  assert.equal(peak, 2);
  assert.deepEqual(result, [3, 1, 2, 4]);
});
test("stop scheduling sections when the route changes", async () => {
  const controller = new AbortController();
  const calls = [];
  await assert.rejects(
    loadInOrder(
      [1, 2, 3],
      1,
      async (n) => {
        calls.push(n);
        controller.abort();
      },
      assert.fail,
      controller.signal,
    ),
    { name: "AbortError" },
  );
  assert.deepEqual(calls, [1]);
});
test("an aborted page can be loaded again immediately", async () => {
  const controller = new AbortController();
  const load = cachedLoader(async (key) => key, 2);
  const stale = load("page", controller.signal);
  controller.abort();
  const retry = load("page", new AbortController().signal);
  await assert.rejects(stale, { name: "AbortError" });
  assert.equal(await retry, "page");
});
test("translated labels preserve canonical routes and English drafts fall back", () => {
  const path = "docs/getting-started/README.md";
  const item = { path, id: "how-to-refer-", children: [] };
  const { itemsById, routesByPath } = indexGuide([item], { [path]: "Label" });
  assert.equal(itemsById.get("how-to-refer-").text, "Label");
  assert.equal(routesByPath.get(path), "how-to-refer-");
  assert.equal(routesByPath.get("README.md"), "");
  assert.equal(isPublished("hi", path), false);
  assert.equal(isPublished("hi", "docs/fundamentals/c/README.md"), true);
  assert.equal(
    translateUi("hi", "Filter by {topic}", { topic: "C++" }),
    "C++ के अनुसार फ़िल्टर करें",
  );
});
