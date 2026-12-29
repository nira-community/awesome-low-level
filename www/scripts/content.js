import { cachedLoader, mapConcurrent } from "./cache.js";
import { fetchGuideJson, fetchMarkdown, getContentBase } from "./github.js";
import { translatedPath } from "./i18n.js";
import { parseSection, parseHome } from "./markdown.js";
import { isPublished } from "./translations.js";

const MAX_SECTIONS = 40;
const MAX_PARALLEL = 6;

function* subtree(item) {
  yield item;
  for (const child of item.children) yield* subtree(child);
}

function markFallback(source, t) {
  for (const node of source.children) node.lang = "en";
  const notice = document.createElement("p");
  notice.className = "translation-notice";
  notice.textContent = t(
    "Translation unavailable. Showing the English version.",
  );
  source.firstElementChild.after(notice);
}

export async function loadHome(source, language, t) {
  const home = { source, path: "README.md", labels: {} };
  if (language === "en") return home;
  const path = translatedPath(home.path, language);
  const [markdown, labels] = await Promise.all([
    fetchMarkdown(path).catch(() => null),
    fetchGuideJson(`docs/translations/${language}/labels.json`).catch(
      () => ({}),
    ),
  ]);
  if (!markdown) {
    markFallback(source, t);
    return { ...home, labels };
  }
  return { source: parseHome(markdown, getContentBase()), path, labels };
}

export function createSectionLoader(routesByPath, language, t) {
  const available =
    language === "en"
      ? null
      : fetchGuideJson("docs/translations/availability.json")
          .then((index) =>
            Array.isArray(index[language]) ? new Set(index[language]) : null,
          )
          .catch(() => null); // Local previews may lack the generated index.

  // Cache parsed templates only. Failed translations can be retried on the next visit.
  const load = cachedLoader(async (path, item) => {
    const markdown = await fetchMarkdown(path);
    const source = parseSection(markdown, item, routesByPath, getContentBase());
    source.firstElementChild.dataset.sourcePath = path;
    if (language !== "en" && path === item.path) markFallback(source, t);
    return source;
  }, MAX_SECTIONS);

  async function loadItem(item) {
    if (language !== "en" && isPublished(language, item.path)) {
      const index = await available;
      if (!index || index.has(item.path)) {
        const path = translatedPath(item.path, language);
        try {
          return await load(path, item);
        } catch (error) {
          if (error.status !== 404)
            console.warn("Translation failed", path, error);
        }
      }
    }
    return load(item.path, item);
  }
  return async (item, isCurrent) => {
    const sections = await mapConcurrent(
      [...subtree(item)],
      MAX_PARALLEL,
      loadItem,
      isCurrent,
    );
    return sections.flatMap((section) => Array.from(section.children));
  };
}
