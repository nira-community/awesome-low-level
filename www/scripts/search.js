import { fetchMarkdown } from "./data.js";
import { translatedPath } from "./i18n.js";
import { loadInOrder } from "./cache.js";

export function plainText(markdown) {
  return markdown
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<https?:\/\/[^>]+>/g, (m) => m.slice(1, -1))
    .replace(/<[^>\n]+>/g, " ")
    .replace(/!?\[([^\]]*)\]\([^)]+\)/g, "$1")
    .replace(/^[#>* -]+/gm, "")
    .replace(/[*\x60]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

const fold = (value) => value.normalize("NFC").toLowerCase();

export function searchGuide(items, texts, query) {
  const words = fold(query).trim().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const results = [];
  for (const item of items) {
    const title = fold(item.text);
    const text = texts[item.path] ?? "";
    const body = fold(text);
    if (!words.every((word) => title.includes(word) || body.includes(word)))
      continue;
    const score = words.reduce(
      (sum, word) =>
        sum + (title.includes(word) ? 5 : 0) + (title.startsWith(word) ? 3 : 0),
      0,
    );
    const hit =
      words.map((word) => body.indexOf(word)).find((pos) => pos >= 0) ?? 0;
    const start = Math.max(0, hit - 40);
    const excerpt =
      (start ? "…" : "") +
      text.slice(start, start + 145) +
      (text.length > start + 145 ? "…" : "");
    results.push({ item, score, excerpt });
  }
  return results.sort((a, b) => b.score - a.score);
}

async function loadIndex(items, language) {
  if (document.documentElement.hasAttribute("data-built")) {
    const response = await fetch("data/search-" + language + ".json", {
      cache: "no-cache",
    });
    if (!response.ok) throw new Error("Search unavailable");
    return response.json();
  }
  // The no-install source preview has no generated index.
  const index = {};
  await loadInOrder(
    items,
    4,
    async (item) => {
      const path = translatedPath(item.path, language);
      let source;
      try {
        source = await fetchMarkdown(path);
      } catch (error) {
        if (language === "en") throw error;
        source = await fetchMarkdown(item.path);
      }
      index[item.path] = plainText(source);
    },
    () => {},
    new AbortController().signal,
  );
  return index;
}

export function initSearch(itemsById, language, t, bookmarks) {
  const items = [...itemsById.values()];
  const dialog = document.getElementById("searchDialog");
  const field = dialog.querySelector("input");
  const list = dialog.querySelector(".results");
  const status = dialog.querySelector("[role=status]");
  let texts = {},
    loading;

  function render() {
    const query = field.value.trim();
    const saved = bookmarks()
      .map((id) => itemsById.get(id))
      .filter(Boolean);
    const results = query
      ? searchGuide(items, texts, query)
      : saved.map((item) => ({ item }));
    status.textContent = query
      ? results.length
        ? t("{count} results", { count: results.length })
        : t("No results")
      : t("Bookmarks");
    list.replaceChildren();
    if (!query && !saved.length)
      list.textContent = t("Bookmark a page to find it here.");
    for (const { item, excerpt } of results) {
      const link = document.createElement("a");
      link.href = "#" + item.id;
      const title = document.createElement("strong");
      title.textContent = item.text;
      link.append(title);
      if (excerpt) {
        const detail = document.createElement("span");
        detail.textContent = excerpt;
        link.append(detail);
      }
      list.append(link);
    }
    list.scrollTop = 0;
  }
  function update() {
    render();
    if (!field.value.trim() || Object.keys(texts).length) return;
    if (!loading)
      loading = loadIndex(items, language)
        .then((index) => {
          texts = index;
          render();
        })
        .catch(() => {
          loading = null;
          status.textContent = t("Only page titles are available.");
        });
    status.textContent = t("Searching…");
  }
  function open() {
    if (document.querySelector("dialog[open]")) return;
    field.value = "";
    render();
    dialog.showModal();
    field.focus();
  }
  document.getElementById("openSearch").addEventListener("click", open);
  window.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      open();
    }
  });
  field.addEventListener("input", update);
  dialog.addEventListener("keydown", (event) => {
    const first = list.querySelector("a");
    if (event.key === "Enter" && event.target === field) {
      event.preventDefault();
      first?.click();
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (event.target === field) first?.focus();
      else if (list.contains(event.target)) {
        const next =
          event.key === "ArrowDown"
            ? event.target.nextElementSibling
            : event.target.previousElementSibling;
        (next || field).focus();
      }
    }
  });
  list.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link) return;
    dialog.close();
    if (location.hash === link.hash)
      document.querySelector(".view-title")?.focus();
  });
}
