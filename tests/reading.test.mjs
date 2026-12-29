import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { plainText, searchGuide } from "../www/scripts/search.js";
import { guideRoutes } from "../scripts/build-reading.mjs";

test("search ranks titles, matches all words across fields and preserves Unicode", () => {
  const items = [
    { path: "a", text: "Intro" },
    { path: "b", text: "CPU registers" },
  ];
  const texts = {
    a: "CPU registers and memory",
    b: "Memory example தமிழ் हिन्दी",
  };
  assert.deepEqual(
    searchGuide(items, texts, "cpu MEMORY").map((match) => match.item.path),
    ["b", "a"],
  );
  assert.equal(searchGuide(items, texts, "தமிழ் हिन्दी")[0].item.path, "b");
  assert.deepEqual(searchGuide(items, texts, "  "), []);
  assert.deepEqual(searchGuide(items, texts, "CPU unavailable"), []);
});

test("search excerpts retain content and skip Markdown URLs", () => {
  assert.equal(
    plainText("## [Learn C](https://example.org)\n\n**Pointers**"),
    "Learn C Pointers",
  );
});

test("preview routes are unique and follow existing navigation", () => {
  const routes = guideRoutes(readFileSync("README.md", "utf8"));
  assert.equal(new Set(routes.map((row) => row.id)).size, routes.length);
  assert.equal(
    routes.find((row) => row.path === "docs/getting-started/README.md").id,
    "how-to-refer-",
  );
});
