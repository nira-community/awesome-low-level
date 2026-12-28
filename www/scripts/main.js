import { HISTORY_URL, REPO, REPO_URL } from "./config.js";
import { addCodeCopyButtons } from "./code-copy.js";
import { createCreatorDirectory, fetchCreatorMetadata } from "./creators.js";
import { escapeHtml, isHeading } from "./dom-utils.js";
import {
  fetchContributors,
  fetchGuideJson,
  fetchLastUpdated,
  fetchMarkdown,
  fetchReadme,
  fetchRepoStats,
  getContentBase,
} from "./github.js";
import { parseHome, parseReadme, parseSection } from "./markdown.js";
import { buildTocItems, createToc } from "./toc.js";
import { createWikiPreview } from "./wiki-preview.js";
import { createImagePreview } from "./image-preview.js";
import { LANGUAGES, getLanguage, languageUrl, translatedPath, translateUi } from "./i18n.js";
import { addHeadingPermalinks, initBackToTop, showPageTools, splitWikiHash } from "./page-tools.js";

const language = getLanguage(window.location.href);
const t = (text) => translateUi(language, text);

function getElement(id) {
  return document.getElementById(id);
}

const dom = {
  content: getElement("content"),
  hub: getElement("hub"),
  tocBox: getElement("tocBox"),
  toc: getElement("toc"),
  tocHide: getElement("tocHide"),
  tocExpandAll: getElement("tocExpandAll"),
  community: getElement("community"),
  crumbs: getElement("crumbs"),
  pager: getElement("pager"),
  stats: getElement("cmStats"),
  contributors: getElement("cmContribs"),
  avatars: getElement("cmAvatars"),
  languageSelect: getElement("languageSelect"),
};

const state = {
  source: null,
  toc: null,
  itemsById: new Map(),
  routesByPath: new Map([["README.md", ""]]),
  sectionCache: new Map(),
  markdownCache: new Map(),
  translationIndex: Promise.resolve(null),
  homeSourcePath: "README.md",
  routeVersion: 0,
  lastRoute: null,
  updatedAt: null,
  historyPath: "README.md",
};

const dateFormat = new Intl.DateTimeFormat(language, { dateStyle: "long" });
const numberFormat = new Intl.NumberFormat(language, { notation: "compact" });
const wikiPreview = createWikiPreview(dom.content, t);
const imagePreview = createImagePreview(dom.content, t);
const noop = () => {};

function loadMarkdown(path) {
  if (!state.markdownCache.has(path)) {
    state.markdownCache.set(path, fetchMarkdown(path).catch((error) => {
      if (error.status !== 404) state.markdownCache.delete(path);
      throw error;
    }));
  }
  return state.markdownCache.get(path);
}

async function getTranslationAvailability(path) {
  const index = await state.translationIndex;
  return Object.fromEntries(await Promise.all(Object.keys(LANGUAGES).map(async (code) => {
    if (code === "en") return [code, true];
    if (Array.isArray(index?.[code])) return [code, index[code].includes(path)];
    // Local development or older deployments without an index.
    return loadMarkdown(translatedPath(path, code))
      .then(() => [code, true])
      .catch((error) => [code, error.status === 404 ? false : null]);
  })));
}

function loadSection(item) {
  if (!state.sectionCache.has(item.path)) {
    const parse = (markdown, path) => {
      const source = parseSection(markdown, item, state.routesByPath, getContentBase());
      source.firstElementChild.dataset.sourcePath = path;
      return source;
    };
    const path = translatedPath(item.path, language);
    const pending = state.translationIndex.then((index) => {
      if (language !== "en" && Array.isArray(index?.[language]) && !index[language].includes(item.path)) {
        throw new Error("Translation unavailable");
      }
      return loadMarkdown(path);
    })
      .then((markdown) => parse(markdown, path))
      .catch(async (error) => {
        if (language === "en") throw error;
        const section = parse(await loadMarkdown(item.path), item.path);
        for (const node of section.children) node.lang = "en";
        const notice = document.createElement("p");
        notice.className = "translation-notice";
        notice.textContent = t("Translation unavailable. Showing the English version.");
        section.firstElementChild.after(notice);
        return section;
      })
      .catch((error) => {
        state.sectionCache.delete(item.path);
        throw error;
      });
    state.sectionCache.set(item.path, pending);
  }
  return state.sectionCache.get(item.path);
}

async function getSectionNodes(item) {
  const [source, ...children] = await Promise.all([
    loadSection(item),
    ...item.children.map(getSectionNodes),
  ]);
  return [...source.children, ...children.flat()];
}

function placeUpdated() {
  const first = dom.content.firstElementChild;
  if (!state.updatedAt || !first || !isHeading(first)) {
    return;
  }
  dom.content.querySelector(".meta")?.remove();

  const meta = document.createElement("p");
  meta.className = "meta";
  meta.innerHTML =
    `${t("Last updated")} ${dateFormat.format(state.updatedAt)}` +
    ` · <a href="${HISTORY_URL}${state.historyPath}" target="_blank" rel="noopener">${t("history")}</a>`;

  first.after(meta);
}

function showNodes(nodes, path, sourcePath) {
  dom.content.replaceChildren(...nodes.map((node) => node.cloneNode(true)));
  addCodeCopyButtons(dom.content, t);
  imagePreview.enhance();
  addHeadingPermalinks(dom.content, t);
  showPageTools(dom.content, { path, sourcePath: sourcePath || dom.content.firstElementChild?.dataset.sourcePath || path, language, availability: getTranslationAvailability, t });
  placeUpdated();
}

function setTocOpen(open) {
  dom.tocBox.classList.toggle("collapsed", !open);
  dom.tocHide.textContent = t(open ? "hide" : "show");
  dom.tocHide.setAttribute("aria-expanded", open);
}

function nextOf(item) {
  let current = item;
  while (current) {
    if (current.index < current.siblings.length - 1) {
      return current.siblings[current.index + 1];
    }
    current = current.parent;
  }
  return null;
}

function prevOf(item) {
  return item.index > 0 ? item.siblings[item.index - 1] : item.parent;
}

function pagerLink(className, label, item) {
  if (!item) {
    return "";
  }
  return (
    `<a class="${className}" href="#${item.id}"><span>${label}</span>` +
    `<strong>${escapeHtml(item.text)}</strong></a>`
  );
}

function scrollToHeading(id) {
  const heading = id && document.getElementById(id);
  if (!heading || !dom.content.contains(heading)) return false;
  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
  heading.scrollIntoView({ behavior: "instant", block: "start" });
  return true;
}

function renderHome(heading) {
  document.title = REPO.name;
  dom.crumbs.hidden = true;
  dom.pager.hidden = true;
  dom.community.hidden = false;

  showNodes([...state.source.children], "README.md", state.homeSourcePath);
  dom.content.after(dom.hub);
  setTocOpen(true);
  state.toc?.setCurrent(state.lastRoute);

  if (scrollToHeading(heading)) return;
  if (state.lastRoute && !heading) {
    dom.hub.scrollIntoView();
  } else {
    window.scrollTo(0, 0);
  }
}

async function renderSection(item, version, heading) {
  document.title = `${item.text} · ${REPO.name}`;
  dom.community.hidden = true;

  const trail = [];
  for (let parent = item.parent; parent; parent = parent.parent) {
    trail.unshift(parent);
  }

  dom.crumbs.innerHTML = [
    `<a href="#">${t("Contents")}</a>`,
    ...trail.map(
      (parent) => `<a href="#${parent.id}">${escapeHtml(parent.text)}</a>`,
    ),
    `<span aria-current="page">${escapeHtml(item.text)}</span>`,
  ].join('<span aria-hidden="true">›</span>');
  dom.crumbs.hidden = false;

  dom.content.before(dom.hub);
  setTocOpen(false);
  state.toc.setCurrent(item.id);

  const prev = prevOf(item);
  const next = nextOf(item);
  dom.pager.innerHTML =
    pagerLink("pager-prev", `← ${t("Previous")}`, prev) +
    pagerLink("pager-next", `${t("Next")} →`, next);
  dom.pager.hidden = !prev && !next;

  window.scrollTo(0, 0);
  dom.content.innerHTML = `<p class="status">${t("Loading section.")}</p>`;
  try {
    const [nodes, creatorMetadata] = await Promise.all([
      getSectionNodes(item),
      item.path === "docs/recommended-creators.md"
        ? fetchCreatorMetadata()
        : null,
    ]);
    if (version !== state.routeVersion) {
      return;
    }
    showNodes(nodes, item.path);
    if (creatorMetadata) {
      createCreatorDirectory(dom.content, creatorMetadata, t, language);
    }
    const title = dom.content.firstElementChild;
    title.classList.add("view-title");
    title.tabIndex = -1;
    title.focus({ preventScroll: true });
    scrollToHeading(heading);
  } catch (error) {
    if (version === state.routeVersion) {
      renderError(t("Couldn't load this section right now."), error, route);
    }
  }
}

function route() {
  if (!state.source) {
    return;
  }
  wikiPreview.hide();
  imagePreview.close();

  const version = ++state.routeVersion;
  const target = splitWikiHash(window.location.hash);
  const item = state.itemsById.get(target.route);
  if (item) {
    renderSection(item, version, target.heading);
  } else {
    renderHome(target.heading);
  }
  state.lastRoute = item?.id ?? null;
}

function renderStats(repo) {
  const stats = [
    [repo.stargazers_count, "stars"],
    [repo.forks_count, "forks"],
    [repo.subscribers_count, "watching"],
  ];
  dom.stats.innerHTML = stats
    .map(
      ([count, label]) =>
        `<span><b>${numberFormat.format(count)}</b> ${t(label)}</span>`,
    )
    .join("");
  dom.stats.hidden = false;
}

function renderContributors(people) {
  const links = people.map((person) => {
    const login = escapeHtml(person.login);
    const avatar = new URL(person.avatar_url);
    avatar.searchParams.set("s", "56");
    return (
      `<a href="${escapeHtml(person.html_url)}" target="_blank" ` +
      `rel="noopener" title="${login}">` +
      `<img src="${escapeHtml(avatar.href)}" alt="${login}" ` +
      'width="28" height="28" loading="lazy"></a>'
    );
  });
  const linkLabel = t(people.length ? "all" : "View contributors");
  links.push(
    `<a class="cm-more" href="${REPO_URL}/graphs/contributors" ` +
      `target="_blank" rel="noopener">${linkLabel} →</a>`,
  );
  dom.avatars.innerHTML = links.join("");
  dom.contributors.hidden = false;
}

function loadGitHubInfo() {
  fetchLastUpdated()
    .then((latest) => {
      if (latest) {
        state.updatedAt = latest.date;
        state.historyPath = latest.path;
        placeUpdated();
      }
    })
    .catch(noop);
  fetchRepoStats().then(renderStats).catch(noop);
  fetchContributors().then(renderContributors).catch(() => renderContributors([]));
}

function indexItems(items) {
  items.forEach((item) => {
    state.itemsById.set(item.id, item);
    state.routesByPath.set(item.path, item.id);
    indexItems(item.children);
  });
}

function render(markdown, localizedHome, labels = {}) {
  const { source, contents } = parseReadme(markdown, getContentBase());
  const items = buildTocItems(contents);
  if (!items.length) {
    throw new Error("The README has no guide pages.");
  }
  state.source = localizedHome ? parseHome(localizedHome, getContentBase()) : source;
  state.homeSourcePath = localizedHome ? translatedPath("README.md", language) : "README.md";
  if (language !== "en" && !localizedHome) {
    const notice = document.createElement("p");
    notice.className = "translation-notice";
    notice.textContent = t("Translation unavailable. Showing the English version.");
    state.source.firstElementChild.after(notice);
  }
  const localizeItems = (entries) => {
    for (const item of entries) {
      if (typeof labels[item.path] === "string") item.text = labels[item.path];
      localizeItems(item.children);
    }
  };
  localizeItems(items);
  state.itemsById.clear();
  indexItems(items);

  dom.tocBox.hidden = false;
  state.toc = createToc(items, (expanded) => {
    dom.tocExpandAll.dataset.expanded = String(expanded);
    dom.tocExpandAll.textContent = t(expanded ? "collapse all" : "expand all");
  }, language);
  dom.tocExpandAll.hidden = !state.toc.hasBranches;
  dom.toc.replaceChildren(state.toc.el);

  route();
}

async function loadReadme() {
  try {
    const markdown = await fetchReadme();
    state.translationIndex = fetchGuideJson("docs/translations/availability.json").catch(() => null);
    if (language === "en") return render(markdown);
    const [home, labels] = await Promise.all([
      loadMarkdown(translatedPath("README.md", language)).catch(() => null),
      fetchGuideJson(`docs/translations/${language}/labels.json`).catch(() => ({})),
    ]);
    render(markdown, home, labels);
  } catch (error) {
    renderError(t("Couldn't load the guide right now."), error, loadReadme);
  }
}

function renderError(message, error, retry) {
  dom.content.innerHTML =
    `<p class="error">${escapeHtml(message)}<br>` +
    `<small>${escapeHtml(error.message)}</small><br>` +
    `<button type="button" id="retry">${t("Try again")}</button></p>`;
  getElement("retry").addEventListener("click", retry, { once: true });
}

function init() {
  window.history.scrollRestoration = "manual";
  document.title = REPO.name;
  document.documentElement.lang = language;
  initBackToTop(getElement("backToTop"), t);
  dom.languageSelect.value = language;
  dom.languageSelect.addEventListener("change", () => {
    window.location.assign(languageUrl(window.location.href, dom.languageSelect.value));
  });
  if (language !== "en") {
    for (const selector of [".source-link", "#tocBox .box-title", "#tocExpandAll", "#tocHide", "#community .box-title", ".cm-primary", ".cm-label", ".cm-links a"]) {
      document.querySelectorAll(selector).forEach((node) => { node.textContent = t(node.textContent.trim()); });
    }
    dom.content.querySelector(".status").textContent = t("Loading guide.");
    document.querySelector(".cm-actions .cm-btn:not(.cm-primary)").textContent = t("Star on GitHub");
    dom.tocBox.setAttribute("aria-label", t("Contents"));
    dom.community.setAttribute("aria-label", t("Community"));
    dom.languageSelect.setAttribute("aria-label", language === "hi" ? "विकी की भाषा" : "விக்கி மொழி");
    dom.crumbs.setAttribute("aria-label", t("Breadcrumb"));
    dom.pager.setAttribute("aria-label", t("Section navigation"));
    document.querySelector(".footer-inner p").innerHTML = language === "hi"
      ? 'यह project <strong>CC0 1.0 Universal</strong> license के अंतर्गत जारी किया गया है। जहाँ कानून अनुमति देता है, इसकी सामग्री public domain में है।'
      : 'இந்த project <strong>CC0 1.0 Universal</strong> license-இல் வெளியிடப்பட்டுள்ளது. சட்டப்படி சாத்தியமான இடங்களில் இதன் உள்ளடக்கம் public domain-இல் உள்ளது.';
  }

  dom.tocHide.addEventListener("click", () => {
    setTocOpen(dom.tocBox.classList.contains("collapsed"));
  });

  dom.tocExpandAll.addEventListener("click", () => {
    const open = dom.tocExpandAll.dataset.expanded !== "true";
    state.toc.expandAll(open);
  });

  window.addEventListener("hashchange", route);

  loadReadme();
  loadGitHubInfo();
}

init();
