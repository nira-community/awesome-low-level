import { readFile, writeFile, mkdir, readdir } from "node:fs/promises";
import { join } from "node:path";
import { marked } from "marked";
import { LANGUAGES, translatedPath } from "../www/scripts/i18n.js";
import { routeIdFor } from "../www/scripts/toc.js";
import { plainText } from "../www/scripts/search.js";
import { escapeHtml } from "../www/scripts/dom-utils.js";
import { pageTitle } from "../www/scripts/config.js";

async function optional(file) {
  try {
    return await readFile(file, "utf8");
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw error;
  }
}

export function guideRoutes(readme) {
  const routes = [];
  const seen = new Set();
  const tokens = marked.lexer(readme);
  const index = tokens.findIndex(
    (token) =>
      token.type === "heading" &&
      token.text.toLowerCase() === "table of contents",
  );
  if (index < 0) throw new Error("Missing table of contents heading");
  const list = tokens.slice(index + 1).find((token) => token.type === "list");
  if (!list) throw new Error("No guide navigation");
  marked.walkTokens([list], (token) => {
    if (
      token.type !== "link" ||
      !/^docs\/(?:[\w-]+\/)*[\w-]+\.md$/.test(token.href)
    )
      return;
    routes.push({
      path: token.href,
      id: routeIdFor(token.href, token.text, seen),
      title: token.text,
    });
  });
  return routes;
}

async function writePreview(root, language, id, title, description) {
  const directory = join(root, "share", language, id);
  await mkdir(directory, { recursive: true });
  const target =
    "../../../" + (language === "en" ? "" : "?lang=" + language) + "#" + id;
  const name = escapeHtml(pageTitle(title));
  const summary = escapeHtml(
    description.length <= 180
      ? description
      : description.slice(0, 179).replace(/\s+\S*$/, "") + "…",
  );
  await writeFile(
    join(directory, "index.html"),
    `<!doctype html>
<html lang="${language}"><head>
<meta charset="utf-8">
<title>${name}</title>
<meta name="description" content="${summary}">
<meta property="og:type" content="article">
<meta property="og:title" content="${name}">
<meta property="og:description" content="${summary}">
<meta name="twitter:card" content="summary">
<meta http-equiv="refresh" content="0;url=${target}">
</head><body><a href="${target}">${name}</a></body></html>`,
  );
}

function summarize(markdown) {
  const text = plainText(markdown);
  for (const token of marked.lexer(markdown)) {
    if (token.type !== "paragraph") continue;
    const intro = plainText(token.text);
    if (intro) return { text, intro };
  }
  return { text, intro: text };
}

export async function buildReading(root, version) {
  const routes = guideRoutes(await readFile("README.md", "utf8"));
  // Reuse each English page for every language that needs a fallback.
  const english = new Map();
  async function readPage(path, lang) {
    if (lang !== "en") {
      const translation = await optional(translatedPath(path, lang));
      if (translation !== null) return summarize(translation);
    }
    if (!english.has(path))
      english.set(path, summarize(await readFile(path, "utf8")));
    return english.get(path);
  }
  await mkdir(join(root, "data"), { recursive: true });
  for (const lang of Object.keys(LANGUAGES)) {
    const labels = JSON.parse(
      (await optional("docs/translations/" + lang + "/labels.json")) ?? "{}",
    );
    const texts = {};
    for (const { path, id, title } of routes) {
      const { text, intro } = await readPage(path, lang);
      texts[path] = text;
      await writePreview(root, lang, id, labels[path] || title, intro);
    }
    await writeFile(
      join(root, "data", "search-" + lang + ".json"),
      JSON.stringify(texts),
    );
  }
  const paths = (await readdir(root, { recursive: true, withFileTypes: true }))
    .filter((entry) => entry.isFile())
    .map((entry) =>
      join(entry.parentPath, entry.name)
        .replaceAll("\\", "/")
        .slice(root.length + 1),
    )
    .filter(
      (file) =>
        !file.startsWith("share/") &&
        file !== "sw.js" &&
        !file.endsWith(".txt"),
    );
  const worker = await readFile("scripts/offline-worker.js", "utf8");
  await writeFile(
    join(root, "sw.js"),
    worker
      .replace('"BUILD_VERSION"', JSON.stringify(version))
      .replace('["BUILD_FILES"]', JSON.stringify(paths)),
  );
}
