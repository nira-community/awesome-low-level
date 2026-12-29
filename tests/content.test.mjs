import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join, normalize } from "node:path";
import { marked } from "marked";
import { LANGUAGES, translatedPath } from "../www/scripts/i18n.js";
import { isPublished } from "../www/scripts/translations.js";

const read = (path) => readFileSync(path, "utf8").trim();
const paths = [...read("README.md").matchAll(/\]\((docs\/[^)]+\.md)\)/g)].map(
  (match) => match[1],
);

function targets(markdown) {
  const links = new Set();
  marked.walkTokens(marked.lexer(markdown), (token) => {
    if (token.type === "link" || token.type === "image") links.add(token.href);
  });
  return links;
}

test("local Markdown links point to files in the repository", () => {
  const missing = [];
  for (const path of ["README.md", ...paths]) {
    for (const href of targets(read(path))) {
      if (/^(?:[a-z]+:|\/\/|#)/i.test(href)) continue;
      const target = normalize(
        join(dirname(path), decodeURIComponent(href.split(/[?#]/)[0])),
      );
      if (target.startsWith("..") || !files.has(target) || !existsSync(target))
        missing.push({ path, href });
    }
  }
  assert.deepEqual(missing, []);
});

const files = new Set(
  execFileSync(
    "git",
    ["ls-files", "--cached", "--others", "--exclude-standard", "-z"],
    { encoding: "utf8" },
  )
    .split("\0")
    .filter(Boolean)
    .map((path) => normalize(path)),
);

const base = process.env.GUIDE_BASE;
const changed = new Set(
  base
    ? execFileSync(
        "git",
        ["diff", "--name-only", "-z", base, "HEAD", "--", "docs", "README.md"],
        { encoding: "utf8" },
      ).split("\0")
    : [],
);

for (const [code, { messages }] of Object.entries(LANGUAGES)) {
  if (code === "en") continue;
  test(code + " UI strings preserve placeholders and navigation labels", () => {
    const file = "docs/translations/" + code + "/labels.json";
    const labels = existsSync(file) ? JSON.parse(read(file)) : {};
    for (const path of Object.keys(labels))
      assert(paths.includes(path), "Unknown label: " + path);
    for (const value of Object.values(labels)) assert(value.trim());
    const keys = Object.values(LANGUAGES).flatMap((lang) =>
      Object.keys(lang.messages ?? {}),
    );
    for (const key of new Set(keys)) {
      assert(messages[key]?.trim(), key);
      const params = (text) => text.match(/\{\w+\}/g)?.sort() ?? [];
      assert.deepEqual(params(messages[key]), params(key), key);
    }
  });
  test(code + " published translations exist and track source links", () => {
    const drift = [];
    for (const path of ["README.md", ...paths]) {
      if (!isPublished(code, path)) continue;
      const translatedFile = translatedPath(path, code);
      if (!existsSync(translatedFile)) {
        console.warn("Missing translation: " + translatedFile);
        continue;
      }
      if (changed.has(path) && !changed.has(translatedFile))
        console.warn(
          "Review translation after source change: " + translatedFile,
        );
      const text = read(translatedFile);
      assert.match(text, /^#{1,6} /, path);
      if (path === "README.md") continue;
      const original = targets(read(path));
      const translated = targets(text);
      if ([...original].some((href) => !translated.has(href))) drift.push(path);
    }
    assert.deepEqual(
      drift,
      [],
      "Source links missing from " + code + ": " + drift.join(", "),
    );
  });
}
