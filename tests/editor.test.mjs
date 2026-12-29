import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { marked } from "marked";
import { sections, changedLines } from "../www/scripts/edit-section.js";

test("editing stops at the next heading, ignoring code and nested quotes", () => {
  const markdown = [
    "# Title",
    "> ## Quote",
    "",
    "~~~",
    "## Not a heading",
    "~~~",
    "## Same",
    "first",
    "## Same",
    "second",
  ].join("\r\n");
  const parts = sections(markdown, marked.lexer);
  assert.equal(parts.length, 3);
  assert.equal(parts[1].original, "## Same\nfirst");
  assert.equal(parts[2].original, "## Same\nsecond");
});
test("the homepage editor excludes its generated navigation", () => {
  const parts = sections(readFileSync("README.md", "utf8"), marked.lexer, true);
  assert(parts.length > 0);
  assert(!parts.some((part) => part.original.includes("## Table of Contents")));
});
test("guide files with Markdown headings can be split for editing", () => {
  for (const file of readdirSync("docs", { recursive: true }).filter((file) =>
    file.endsWith(".md"),
  )) {
    const markdown = readFileSync("docs/" + file, "utf8");
    const count = marked
      .lexer(markdown)
      .filter((token) => token.type === "heading").length;
    assert.equal(sections(markdown, marked.lexer).length, count, file);
  }
});
test("changes include context and distinguish removals and insertions", () => {
  assert.deepEqual(changedLines("a", "a"), []);
  assert.deepEqual(changedLines("a\nb\nc", "a\nd\nc"), [
    "  a",
    "- b",
    "+ d",
    "  c",
  ]);
  assert.deepEqual(changedLines("a", "a\nb"), ["  a", "+ b"]);
});
