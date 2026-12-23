import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import {existsSync, readdirSync, readFileSync} from "node:fs";
import {dirname, extname, relative, resolve, sep} from "node:path";
import {test} from "node:test";
import {fileURLToPath} from "node:url";

import {escapeHtml, isHeading} from "../www/scripts/dom-utils.js";
import {fetchLastUpdated, fetchMarkdown, fetchReadme} from "../www/scripts/github.js";
import {slugify} from "../www/scripts/markdown.js";
import {buildTocItems} from "../www/scripts/toc.js";

const root = fileURLToPath(new URL("../", import.meta.url));

function filesWithExtension(directory, extension) {
  return readdirSync(directory, {withFileTypes: true}).flatMap((entry) => {
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) {
      return filesWithExtension(path, extension);
    }
    return extname(entry.name) === extension ? [path] : [];
  });
}

function repositoryPath(path) {
  return relative(root, path).split(sep).join("/");
}

function localTarget(sourcePath, target) {
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(target)) {
    return null;
  }
  const path = target.split(/[?#]/)[0];
  return resolve(dirname(sourcePath), decodeURIComponent(path));
}

function withoutCodeBlocks(markdown) {
  return markdown.replace(
    /^ {0,3}(`{3,}|~{3,})[^\n]*\n[\s\S]*?^ {0,3}\1[ \t]*\r?$/gm,
    "",
  );
}

function tocEntry(text, path, children = []) {
  return {
    querySelector(selector) {
      if (selector === ":scope > ul") {
        return children.length ? {children} : null;
      }
      return {textContent: text, getAttribute: () => path};
    },
  };
}

test("Every website JavaScript module parses", (t) => {
  const files = filesWithExtension(resolve(root, "www/scripts"), ".js");
  assert.ok(files.length > 0);
  for (const path of files) {
    const result = spawnSync(process.execPath, ["--check", path], {
      encoding: "utf8",
    });
    assert.equal(result.status, 0, result.stderr);
  }
  t.diagnostic(`${files.length} modules checked`);
});

test("The learning guide TOC includes every guide page exactly once", (t) => {
  const readme = readFileSync(resolve(root, "README.md"), "utf8");
  const contents = readme.split(/^## Table of Contents\s*$/m)[1];
  assert.ok(contents, "README has no table of contents");
  const toc = contents.split(/^---\s*$/m)[0];
  const targets = Array.from(
    toc.matchAll(/^\s*- \[[^\]\r\n]+\]\(([^)]+)\)/gm),
    (match) => match[1],
  );
  const guidePaths = targets.filter((path) => path.startsWith("docs/"));
  assert.equal(new Set(guidePaths).size, guidePaths.length);
  const actual = filesWithExtension(resolve(root, "docs"), ".md")
    .map(repositoryPath)
    .sort();

  assert.deepEqual([...guidePaths].sort(), actual);
  for (const path of guidePaths) {
    assert.match(path, /^docs\/(?:[\w-]+\/)*[\w-]+\.md$/);
    const markdown = readFileSync(resolve(root, path), "utf8").trimStart();
    assert.match(markdown, /^#{1,6} /, `${path} must start with a heading`);
  }
  t.diagnostic(`${guidePaths.length} unique guide pages checked`);
});

test("Local Markdown links resolve", (t) => {
  const documents = [
    resolve(root, "README.md"),
    resolve(root, "CONTRIBUTING.md"),
    resolve(root, "AI-DECLARATION.md"),
    ...filesWithExtension(resolve(root, "docs"), ".md"),
    ...filesWithExtension(resolve(root, "www"), ".md"),
  ];
  const broken = [];
  let checked = 0;
  for (const path of documents) {
    const markdown = withoutCodeBlocks(readFileSync(path, "utf8"));
    for (const match of markdown.matchAll(/\[[^\]\r\n]+\]\(([^)\s]+)\)/g)) {
      const target = localTarget(path, match[1]);
      if (target === null) continue;
      checked += 1;
      if (!existsSync(target)) {
        broken.push(`${repositoryPath(path)}: ${match[1]}`);
      }
    }
  }
  assert.deepEqual(broken, []);
  t.diagnostic(`${checked} local link destinations in ${documents.length} documents checked`);
});

test("Markdown examples inside fenced code blocks are excluded", () => {
  const markdown = [
    "[Actual link](README.md)",
    "```markdown",
    "[Example link](example.md)",
    "```",
  ].join("\n");
  assert.equal(withoutCodeBlocks(markdown), "[Actual link](README.md)\n");
});

test("Local website assets resolve", (t) => {
  const path = resolve(root, "www/index.html");
  const html = readFileSync(path, "utf8");
  const targets = [...html.matchAll(/\b(?:href|src)="([^"]+)"/g)]
    .map((match) => localTarget(path, match[1]))
    .filter((target) => target !== null);
  assert.ok(targets.length > 0);
  assert.deepEqual(targets.filter((target) => !existsSync(target)), []);
  t.diagnostic(`${targets.length} local asset references checked`);
});

test("Heading IDs normalize punctuation and avoid collisions", () => {
  const seen = new Set();
  assert.equal(slugify("  Pick a Field?! ", seen), "pick-a-field");
  assert.equal(slugify("Pick a Field", seen), "pick-a-field-1");
  assert.equal(slugify("Pick a Field", seen), "pick-a-field-2");
  assert.equal(slugify("?!", seen), "section");
});

test("HTML escaping covers attribute and text delimiters", () => {
  assert.equal(escapeHtml('&<>"\''), "&amp;&lt;&gt;&quot;&#39;");
  assert.equal(escapeHtml(123), "123");
  assert.equal(isHeading({tagName: "H1"}), true);
  assert.equal(isHeading({tagName: "H6"}), true);
  assert.equal(isHeading({tagName: "DIV"}), false);
});

test("Navigation preserves nesting and filters non-guide entries", () => {
  const input = {
    children: [
      tocEntry("1. Basics?", "docs/basics/README.md", [
        tocEntry("Overview", "docs/basics/overview.md"),
      ]),
      tocEntry("Overview", "docs/overview.md"),
      tocEntry("License", "LICENSE"),
      tocEntry("External", "https://example.com/"),
    ],
  };
  const items = buildTocItems(input);
  assert.equal(items.length, 2);
  assert.equal(items[0].text, "Basics");
  assert.equal(items[0].children[0].parent, items[0]);
  assert.equal(items[0].children[0].id, "overview");
  assert.equal(items[1].id, "overview-1");
  assert.equal(items[1].siblings, items);
  assert.equal(items[1].index, 1);
});

test("Markdown loading falls back from an HTML response and reuses its source", async (t) => {
  const originalDocument = globalThis.document;
  globalThis.document = {baseURI: "https://example.test/www/"};
  t.after(() => {
    if (originalDocument === undefined) delete globalThis.document;
    else globalThis.document = originalDocument;
  });

  const requests = [];
  t.mock.method(globalThis, "fetch", async (url) => {
    requests.push(url.href);
    if (url.href.includes("/guide/")) {
      return new Response("<html></html>", {
        headers: {"content-type": "text/html"},
      });
    }
    return new Response("# Guide", {
      headers: {"content-type": "text/markdown"},
    });
  });

  assert.equal(await fetchReadme(), "# Guide");
  assert.equal(await fetchMarkdown("docs/about.md"), "# Guide");
  assert.deepEqual(requests, [
    "https://example.test/www/guide/README.md",
    "https://example.test/README.md",
    "https://example.test/docs/about.md",
  ]);
});

test("GitHub metadata handles populated and empty commit histories", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", async () =>
    Response.json([{commit: {committer: {date: "2026-01-01T00:00:00Z"}}}]),
  );
  const updated = await fetchLastUpdated("docs/about.md");
  assert.equal(updated.toISOString(), "2026-01-01T00:00:00.000Z");
  fetchMock.mock.mockImplementation(async () => Response.json([]));
  assert.equal(await fetchLastUpdated("docs/about.md"), null);
});

test("GitHub metadata rejects unsuccessful HTTP responses", async (t) => {
  t.mock.method(globalThis, "fetch", async () =>
    new Response("", {status: 503}),
  );
  await assert.rejects(fetchLastUpdated("README.md"), /503/);
});
