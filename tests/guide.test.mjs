import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { routeIdFor } from "../www/scripts/toc.js";
import { headingHash } from "../www/scripts/article-nav.js";
import { splitWikiHash } from "../www/scripts/page-tools.js";
import { scrollToHeading } from "../www/scripts/navigation.js";
import { refreshSnapshot } from "../scripts/refresh-creator-tags.mjs";
import {
  getLanguage,
  languageUrl,
  translatedPath,
} from "../www/scripts/i18n.js";
import {
  creatorHandle,
  freshCreatorMetadata,
  creatorFilter,
  searchIndex,
} from "../www/scripts/creators/metadata.js";
import { selectWikiTopics } from "../www/scripts/creators/topics.js";

test("guide targets exist, start with headings and have unique paths", () => {
  const paths = new Set();
  for (const [, path] of readFileSync("README.md", "utf8").matchAll(
    /\]\((docs\/[^)]+\.md)\)/g,
  )) {
    assert(!paths.has(path), path);
    paths.add(path);
    assert.match(readFileSync(path, "utf8").trim(), /^#{1,6} /, path);
  }
  assert(paths.size > 0);
});

test("legacy hashes, repeated titles and heading links", () => {
  const seen = new Set();
  assert.equal(
    routeIdFor("docs/getting-started/README.md", "New name", seen),
    "how-to-refer-",
  );
  assert.equal(
    routeIdFor("docs/new.md", "How to Refer ?", seen),
    "how-to-refer--1",
  );
  assert.deepEqual(splitWikiHash("#roadmap%2Fheading-2"), {
    route: "roadmap",
    heading: "roadmap/heading-2",
  });
  assert.equal(splitWikiHash("#%zz").route, "%zz");
});

test("permalinks keep nested sections in the open reading view", () => {
  for (const id of ["roadmap/heading-2", "assembly", "assembly/heading-2"]) {
    const hash = headingHash("roadmap", id);
    assert.deepEqual(splitWikiHash(hash), { route: "roadmap", heading: id });
  }
  assert.equal(
    headingHash("roadmap", "roadmap/heading-2"),
    "#roadmap/heading-2",
  );
});

test("heading navigation only focuses targets in the active article", () => {
  const events = [];
  const heading = {
    focus: () => events.push("focus"),
    scrollIntoView: () => events.push("scroll"),
  };
  const article = {
    ownerDocument: { getElementById: (id) => (id === "top" ? {} : heading) },
    contains: (node) => node === heading,
  };
  assert.equal(scrollToHeading(article, "top"), false);
  assert.equal(scrollToHeading(article, "section/heading-2"), true);
  assert.deepEqual(events, ["focus", "scroll"]);
  assert.equal(heading.tabIndex, -1);
});

test("language changes preserve query and heading", () => {
  const url = "https://example.org/?a=1#abc/heading-2";
  const hi = languageUrl(url, "hi");
  assert.equal(getLanguage(hi), "hi");
  assert.equal(languageUrl(hi, "en"), url);
  assert.equal(
    translatedPath("README.md", "ta"),
    "docs/translations/ta/home.md",
  );
  assert.equal(getLanguage("https://example.org/?lang=unknown"), "en");
});

test("creator handles, metadata expiry and filters", () => {
  assert.equal(creatorHandle("https://youtube.com/@Test"), "test");
  assert.equal(creatorHandle("https://example.org/@Test"), null);
  const creator = {
    name: "René",
    description: "Intro",
    topics: selectWikiTopics(["C programming", "C", "unknown"]),
  };
  assert.deepEqual(creator.topics, ["C"]);
  assert(creatorFilter("rene intro", "c")(searchIndex(creator)));
  assert(!creatorFilter("", "audio")(searchIndex(creator)));
  const snapshot = { fetchedAt: "2025-01-01", creators: { test: creator } };
  assert.deepEqual(
    freshCreatorMetadata(snapshot, Date.parse("2025-01-02")),
    snapshot.creators,
  );
  assert.deepEqual(
    freshCreatorMetadata(snapshot, Date.parse("2025-02-01")),
    {},
  );
});

test("creator refresh reuses recent entries and drops removed channels", async () => {
  const creator = { name: "Example", fetchedAt: "2025-01-01" };
  const previous = { creators: { example: creator, removed: creator } };
  const next = await refreshSnapshot(
    ["example"],
    previous,
    "test",
    assert.fail,
    Date.parse("2025-01-02"),
  );
  assert.deepEqual(next.creators, { example: creator });
});
