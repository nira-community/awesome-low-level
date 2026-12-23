import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, extname, relative, resolve, sep } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import { escapeHtml, isHeading } from "../www/scripts/dom-utils.js";
import {
  creatorDetails,
  creatorHandle,
  freshCreatorMetadata,
  matchesCreator,
  selectWikiTopics,
} from "../www/scripts/creators.js";
import {
  fetchCreator,
  readCreatorHandles,
  refreshCreators,
  selectTags,
} from "../scripts/refresh-creator-tags.mjs";
import {
  fetchContributors,
  fetchLastUpdated,
  fetchMarkdown,
  fetchReadme,
  fetchRepoStats,
} from "../www/scripts/github.js";
import { slugify } from "../www/scripts/markdown.js";
import { buildTocItems } from "../www/scripts/toc.js";

const root = fileURLToPath(new URL("../", import.meta.url));

test("Creator directory search matches names, descriptions and topics", () => {
  const creator = {
    name: "Freya Holmér",
    description: "Shaders and mathematics for game developers",
    topics: ["Graphics", "Math", "Game engines"],
  };
  assert.equal(matchesCreator(creator, "HOLMER shaders", "Graphics"), true);
  assert.equal(matchesCreator(creator, "game", ""), true);
  assert.equal(matchesCreator(creator, "shaders", "Networking"), false);
  assert.equal(matchesCreator(creator, "graphics missing", ""), false);
  assert.equal(matchesCreator(creator, "", ""), true);
});

test("Creator topics distinguish C from C++", () => {
  const creator = {
    name: "Example",
    description: "A C++ developer",
    topics: ["C++"],
  };
  assert.equal(matchesCreator(creator, "", "C++"), true);
  assert.equal(matchesCreator(creator, "", "C"), false);
});

test("Only approved wiki topics and explicit aliases are selected", () => {
  const topics = [
    "C++",
    "travel",
    "Linux kernel",
    "graphics programming",
    "C",
    " c++ PROGRAMMING ",
    "low-level",
    "travel programming",
    "Vulkan",
  ];
  assert.deepEqual(selectWikiTopics(topics), [
    "C++",
    "Operating systems",
    "Graphics",
    "C",
    "Systems",
  ]);
  const creator = creatorDetails({ name: "Channel", tags: topics });
  assert.deepEqual(creator.topics, selectWikiTopics(topics));
  assert.equal(matchesCreator(creator, "", "travel"), false);
  assert.equal(matchesCreator(creator, "travel", ""), false);
  assert.equal(matchesCreator(creator, "", "Operating systems"), true);
});

test("All approved topics are returned and can filter creators", () => {
  const rawTags = [
    "dsp",
    "c tutorial",
    "cpp",
    "compiler design",
    "computer engineering",
    "generative art",
    "embedded c",
    "cuda",
    "gamedev",
    "glsl",
    "linear algebra",
    "network protocols",
    "linux kernel",
    "zig",
    "rust tutorial",
    "cybersecurity",
    "assembly language",
    "developer tools",
    "unrelated vlog",
  ];
  const expected = [
    "Audio",
    "C",
    "C++",
    "Compilers",
    "Computer fundamentals",
    "Creative coding",
    "Embedded",
    "GPU computing",
    "Game engines",
    "Graphics",
    "Math",
    "Networking",
    "Operating systems",
    "Programming languages",
    "Rust",
    "Security",
    "Systems",
    "Tools",
  ];
  const creator = creatorDetails({ name: "Example", tags: rawTags });
  assert.deepEqual(creator.topics, expected);
  for (const topic of expected) {
    assert.equal(matchesCreator(creator, "", topic), true, topic);
  }
  assert.equal(matchesCreator(creator, "", "unrelated vlog"), false);
});

test("All creator links provide unique YouTube handles", () => {
  const markdown = readFileSync(
    resolve(root, "docs/recommended-creators.md"),
    "utf8",
  );
  const handles = readCreatorHandles(markdown);
  const rows = [...markdown.matchAll(/^- <https:\/\/[^>]+>\s*$/gm)];
  assert.ok(rows.length > 0);
  assert.equal(handles.length, rows.length);
  assert.equal(
    creatorHandle("https://youtube.com/@TravisVroman/"),
    "travisvroman",
  );
  assert.equal(creatorHandle("https://example.org/@Fake"), null);
  assert.deepEqual(
    readCreatorHandles(
      "- https://youtube.com/@Example\n- <https://www.youtube.com/@example>\n",
    ),
    ["example"],
  );
});

test("YouTube tags are reduced to approved wiki topics during refresh", () => {
  const channel = {
    brandingSettings: {
      channel: { keywords: '"Graphics Programming" C++ travel' },
    },
    topicDetails: {
      topicCategories: ["https://en.wikipedia.org/wiki/Technology"],
    },
  };
  const videos = [{ snippet: { tags: ["c++", "Vulkan", "cooking", "Rust"] } }];
  assert.deepEqual(selectTags(channel, videos), ["Graphics", "C++", "Rust"]);
});

test("Creator details use YouTube names, descriptions and tags exclusively", () => {
  const metadata = {
    name: "Example channel",
    tags: ["Systems programming"],
    description: "Channel text",
  };
  assert.deepEqual(creatorDetails(metadata), {
    name: "Example channel",
    description: "Channel text",
    thumbnailUrl: "",
    topics: ["Systems"],
  });
  assert.equal(
    creatorDetails({
      ...metadata,
      thumbnailUrl: "https://yt3.ggpht.com/example",
    }).thumbnailUrl,
    "https://yt3.ggpht.com/example",
  );
  assert.equal(
    creatorDetails({ ...metadata, thumbnailUrl: "http://example.org/image" })
      .thumbnailUrl,
    "",
  );
  assert.deepEqual(
    creatorDetails({ name: "Example channel", tags: [] }).topics,
    [],
  );
  assert.equal(creatorDetails(null), null);
  assert.equal(creatorDetails({ tags: ["C"] }), null);
});

test("Creator metadata expires after 30 days", () => {
  const snapshot = {
    fetchedAt: "2026-01-01T00:00:00Z",
    creators: { example: { tags: ["C"] } },
  };
  assert.deepEqual(
    freshCreatorMetadata(snapshot, Date.parse("2026-01-15T00:00:00Z")),
    snapshot.creators,
  );
  assert.deepEqual(
    freshCreatorMetadata(snapshot, Date.parse("2026-01-31T00:00:00Z")),
    {},
  );
  assert.deepEqual(
    freshCreatorMetadata(
      { fetchedAt: snapshot.fetchedAt, creators: [] },
      Date.parse("2026-01-15T00:00:00Z"),
    ),
    {},
  );
  assert.deepEqual(freshCreatorMetadata(null), {});
});

test("Creator refresh reads channel metadata and recent video tags", async () => {
  const requests = [];
  const request = async (url) => {
    requests.push(url.pathname);
    assert.equal(url.searchParams.get("key"), "test-key");
    if (url.pathname.endsWith("/channels")) {
      assert.equal(url.searchParams.get("forHandle"), "example");
      assert.match(url.searchParams.get("fields"), /thumbnails/);
      return Response.json({
        items: [
          {
            snippet: {
              title: "Example channel",
              description: "Channel description",
              thumbnails: { medium: { url: "https://yt3.ggpht.com/example" } },
            },
            brandingSettings: { channel: { keywords: '"Embedded Systems"' } },
            contentDetails: { relatedPlaylists: { uploads: "upload-list" } },
          },
        ],
      });
    }
    if (url.pathname.endsWith("/playlistItems")) {
      assert.equal(url.searchParams.get("playlistId"), "upload-list");
      return Response.json({
        items: [{ contentDetails: { videoId: "video-1" } }],
      });
    }
    if (url.pathname.endsWith("/videos")) {
      assert.equal(url.searchParams.get("id"), "video-1");
      return Response.json({
        items: [{ snippet: { tags: ["C", "electronics"] } }],
      });
    }
    assert.fail("Unexpected YouTube request");
  };

  assert.deepEqual(await fetchCreator("example", "test-key", request), {
    name: "Example channel",
    tags: ["Embedded", "C"],
    description: "Channel description",
    thumbnailUrl: "https://yt3.ggpht.com/example",
  });
  assert.deepEqual(requests, [
    "/youtube/v3/channels",
    "/youtube/v3/playlistItems",
    "/youtube/v3/videos",
  ]);
  await assert.rejects(
    fetchCreator(
      "example",
      "private-key",
      async () => new Response("", { status: 403 }),
    ),
    /^Error: YouTube returned HTTP 403\.$/,
  );
});

test("Creator refresh uses bounded concurrent requests in list order", async () => {
  const handles = Array.from({ length: 9 }, (_, index) => `channel-${index}`);
  let active = 0;
  let peak = 0;
  const request = async (url) => {
    active++;
    peak = Math.max(peak, active);
    await Promise.resolve();
    active--;
    return Response.json({
      items: [{ snippet: { title: url.searchParams.get("forHandle") } }],
    });
  };
  const creators = await refreshCreators(handles, "test-key", request);
  assert.equal(peak, 4);
  assert.deepEqual(Object.keys(creators), handles);
  assert.equal(creators[handles[8]].name, handles[8]);
});

function filesWithExtension(directory, extension) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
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
        return children.length ? { children } : null;
      }
      return { textContent: text, getAttribute: () => path };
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
  t.diagnostic(
    `${checked} local link destinations in ${documents.length} documents checked`,
  );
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
  assert.deepEqual(
    targets.filter((target) => !existsSync(target)),
    [],
  );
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
  assert.equal(escapeHtml("&<>\"'"), "&amp;&lt;&gt;&quot;&#39;");
  assert.equal(escapeHtml(123), "123");
  assert.equal(isHeading({ tagName: "H1" }), true);
  assert.equal(isHeading({ tagName: "H6" }), true);
  assert.equal(isHeading({ tagName: "DIV" }), false);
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
  globalThis.document = { baseURI: "https://example.test/www/" };
  t.after(() => {
    if (originalDocument === undefined) delete globalThis.document;
    else globalThis.document = originalDocument;
  });

  const requests = [];
  t.mock.method(globalThis, "fetch", async (url) => {
    requests.push(url.href);
    if (url.href.includes("/guide/")) {
      return new Response("<html></html>", {
        headers: { "content-type": "text/html" },
      });
    }
    return new Response("# Guide", {
      headers: { "content-type": "text/markdown" },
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
    Response.json([
      { commit: { committer: { date: "2026-01-01T00:00:00Z" } } },
    ]),
  );
  const updated = await fetchLastUpdated("docs/about.md");
  assert.equal(updated.toISOString(), "2026-01-01T00:00:00.000Z");
  fetchMock.mock.mockImplementation(async () => Response.json([]));
  assert.equal(await fetchLastUpdated("docs/about.md"), null);
});

test("GitHub metadata rejects unsuccessful HTTP responses", async (t) => {
  t.mock.method(
    globalThis,
    "fetch",
    async () => new Response("", { status: 503 }),
  );
  await assert.rejects(fetchLastUpdated("README.md"), /503/);
});

test("Community metadata uses deployed snapshots before public API requests", async (t) => {
  const originalDocument = globalThis.document;
  globalThis.document = {baseURI: "https://example.test/www/"};
  t.after(() => {
    if (originalDocument === undefined) delete globalThis.document;
    else globalThis.document = originalDocument;
  });
  const people = [{login: "contributor", avatar_url: "https://example.test/avatar.png",
    html_url: "https://github.com/contributor"}];
  const stats = {stargazers_count: 3, forks_count: 2, subscribers_count: 1};
  const requests = [];
  const mock = t.mock.method(globalThis, "fetch", async (url) => {
    requests.push(String(url));
    if (String(url).endsWith("/contributors.json")) return Response.json(people);
    return Response.json(stats);
  });
  assert.deepEqual(await fetchContributors(), people);
  assert.deepEqual(await fetchRepoStats(), stats);
  assert.deepEqual(requests, [
    "https://example.test/www/data/contributors.json",
    "https://example.test/www/data/repository-stats.json",
  ]);
  mock.mock.mockImplementation(async (url) =>
    String(url).includes("example.test") ? new Response("", {status: 404}) : Response.json(people));
  assert.deepEqual(await fetchContributors(), people);
});
