import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { routeIdFor } from "../www/scripts/toc.js";

const root = fileURLToPath(new URL("../", import.meta.url));
const readme = readFileSync(join(root, "README.md"), "utf8");
const pages = [...readme.matchAll(/^( *)- \[([^\]]+)\]\((docs\/[^)]+\.md)\)$/gm)].map(
  ([, indent, label, path]) => ({ depth: indent.length / 2, label, path }),
);

function markdownFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? markdownFiles(path) : entry.name.endsWith(".md") ? [path] : [];
  });
}

test("every wiki page appears exactly once in the README navigation", () => {
  const actual = pages.map(({ path }) => path).sort();
  const expected = markdownFiles(join(root, "docs"))
    .map((path) => relative(root, path).replaceAll("\\", "/"))
    .filter((path) => !path.startsWith("docs/translations/"))
    .sort();
  assert.deepEqual(actual, expected);

  const seen = new Set();
  let previousDepth = 0;
  for (const { depth, path, label } of pages) {
    assert.ok(Number.isInteger(depth) && depth <= previousDepth + 1, `Invalid nesting: ${path}`);
    assert.match(readFileSync(join(root, path), "utf8"), /^#{1,6} .+/);
    routeIdFor(path, label, seen);
    previousDepth = depth;
  }
  assert.equal(seen.size, pages.length);
});

test("the core roadmap is separate from optional languages and specializations", () => {
  const byPath = new Map(pages.map((page) => [page.path, page]));
  assert.equal(byPath.get("docs/roadmap/README.md").depth, 0);
  assert.equal(byPath.get("docs/roadmap/7-modern-languages/README.md").depth, 0);
  assert.equal(byPath.get("docs/roadmap/8-specializations/README.md").depth, 0);
  assert.equal(byPath.get("docs/fundamentals/c/README.md").depth, 2);
  assert.equal(byPath.get("docs/fundamentals/c/c-vs-cpp.md").depth, 2);
});

test("renamed sections keep their original public URL hashes", () => {
  const expected = {
    "docs/about.md": "why-we-made-this-",
    "docs/getting-started/README.md": "how-to-refer-",
    "docs/fundamentals/low-level-programming.md": "what-is-low-level-programming-",
    "docs/learning/README.md": "how-to-learn-",
    "docs/roadmap/before-you-start.md": "lets-gooo-",
    "docs/roadmap/3-assembly/how-much-assembly-do-you-need.md": "how-much-assembly-do-you-need-",
    "docs/fundamentals/c/README.md": "why-learning-c-is-important-",
    "docs/fundamentals/c/expectations.md": "what-does-c-expect-from-you-",
    "docs/roadmap/7-modern-languages/README.md": "7-learn-modern-low-level-languages-optional",
    "docs/roadmap/7-modern-languages/procedural-languages/README.md": "procedural-languages",
    "docs/roadmap/7-modern-languages/non-procedural-languages/README.md": "non-procedural-languages",
    "docs/roadmap/8-specializations/README.md": "8-pick-a-specialized-field",
    "docs/roadmap/8-specializations/which-field-to-pick/README.md": "which-field-to-pick-",
    "docs/roadmap/8-specializations/which-field-to-pick/following-how-close-you-want-to-be-to-hardware.md": "following-how-close-you-want-to-be-to-hardware",
  };
  const seen = new Set();
  for (const { path, label } of pages) {
    const id = routeIdFor(path, label, seen);
    if (Object.hasOwn(expected, path)) assert.equal(id, expected[path]);
  }
});

test("internal Markdown links resolve to existing files", () => {
  for (const path of [join(root, "README.md"), ...markdownFiles(join(root, "docs"))]) {
    const markdown = readFileSync(path, "utf8").replace(/```[\s\S]*?```/g, "");
    for (const [, target] of markdown.matchAll(/\]\((<?(?:[^()\n]|\([^()\n]*\))+>?)\)/g)) {
      const link = target.replace(/^<|>$/g, "").split(/[?#]/)[0];
      if (!link || /^[a-z][a-z\d+.-]*:|^\/\//i.test(link)) continue;
      assert.ok(existsSync(resolve(dirname(path), link)), `${relative(root, path)}: ${link}`);
    }
  }
});

test("basic electronics is self-contained and does not embed the removed video", () => {
  const page = readFileSync(join(root, "docs/roadmap/1-basic-electronics.md"), "utf8");
  assert.doesNotMatch(page, /<video\b|VoltToALU\.mp4|\bthe video\b/i);
  assert.match(page, /0010[\s\S]*0011[\s\S]*0101/);
});
