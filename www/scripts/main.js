import { HISTORY_URL, REPO, REPO_URL } from "./config.js";
import { createCreatorDirectory, fetchCreatorMetadata } from "./creators.js";
import { escapeHtml, isHeading } from "./dom-utils.js";
import {
  fetchContributors,
  fetchLastUpdated,
  fetchMarkdown,
  fetchReadme,
  fetchRepoStats,
  getContentBase,
} from "./github.js";
import { parseReadme, parseSection } from "./markdown.js";
import { buildTocItems, createToc } from "./toc.js";
import { createWikiPreview } from "./wiki-preview.js";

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
};

const state = {
  source: null,
  toc: null,
  itemsById: new Map(),
  routesByPath: new Map([["README.md", ""]]),
  sectionCache: new Map(),
  routeVersion: 0,
  lastRoute: null,
  updatedAt: null,
  historyPath: "README.md",
};

const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: "long" });
const numberFormat = new Intl.NumberFormat(undefined, { notation: "compact" });
const wikiPreview = createWikiPreview(dom.content);
const noop = () => {};

function loadSection(item) {
  if (!state.sectionCache.has(item.path)) {
    const pending = fetchMarkdown(item.path)
      .then((markdown) =>
        parseSection(markdown, item, state.routesByPath, getContentBase()),
      )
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
    `Last updated ${dateFormat.format(state.updatedAt)}` +
    ` · <a href="${HISTORY_URL}${state.historyPath}" target="_blank" rel="noopener">history</a>`;

  first.after(meta);
}

function showNodes(nodes) {
  dom.content.replaceChildren(...nodes.map((node) => node.cloneNode(true)));
  placeUpdated();
}

function setTocOpen(open) {
  dom.tocBox.classList.toggle("collapsed", !open);
  dom.tocHide.textContent = open ? "hide" : "show";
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

function renderHome() {
  document.title = REPO.name;
  dom.crumbs.hidden = true;
  dom.pager.hidden = true;
  dom.community.hidden = false;

  showNodes([...state.source.children]);
  dom.content.after(dom.hub);
  setTocOpen(true);
  state.toc?.setCurrent(state.lastRoute);

  if (state.lastRoute) {
    dom.hub.scrollIntoView();
  } else {
    window.scrollTo(0, 0);
  }
}

async function renderSection(item, version) {
  document.title = `${item.text} · ${REPO.name}`;
  dom.community.hidden = true;

  const trail = [];
  for (let parent = item.parent; parent; parent = parent.parent) {
    trail.unshift(parent);
  }

  dom.crumbs.innerHTML = [
    '<a href="#">Contents</a>',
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
    pagerLink("pager-prev", "← Previous", prev) +
    pagerLink("pager-next", "Next →", next);
  dom.pager.hidden = !prev && !next;

  window.scrollTo(0, 0);
  dom.content.innerHTML = '<p class="status">Loading section…</p>';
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
    showNodes(nodes);
    if (creatorMetadata) {
      createCreatorDirectory(dom.content, creatorMetadata);
    }
    const title = dom.content.firstElementChild;
    title.classList.add("view-title");
    title.tabIndex = -1;
    title.focus({ preventScroll: true });
  } catch (error) {
    if (version === state.routeVersion) {
      renderError("Couldn't load this section right now.", error, route);
    }
  }
}

function getRouteId() {
  const raw = window.location.hash.slice(1);
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

function route() {
  if (!state.source) {
    return;
  }
  wikiPreview.hide();

  const version = ++state.routeVersion;
  const item = state.itemsById.get(getRouteId());
  if (item) {
    renderSection(item, version);
  } else {
    renderHome();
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
        `<span><b>${numberFormat.format(count)}</b> ${label}</span>`,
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
  const linkLabel = people.length ? "all" : "View contributors";
  links.push(
    `<a class="cm-more" href="${REPO_URL}/graphs/contributors" ` +
      `target="_blank" rel="noopener">${linkLabel} →</a>`,
  );
  dom.avatars.innerHTML = links.join("");
  dom.contributors.hidden = false;
}

function loadGitHubInfo() {
  for (const path of ["README.md", "docs"]) {
    fetchLastUpdated(path)
      .then((date) => {
        if (date && (!state.updatedAt || date > state.updatedAt)) {
          state.updatedAt = date;
          state.historyPath = path;
          placeUpdated();
        }
      })
      .catch(noop);
  }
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

function render(markdown) {
  const { source, contents } = parseReadme(markdown, getContentBase());
  const items = buildTocItems(contents);
  if (!items.length) {
    throw new Error("The README has no guide pages.");
  }
  state.source = source;
  state.itemsById.clear();
  indexItems(items);

  dom.tocBox.hidden = false;
  state.toc = createToc(items, (expanded) => {
    dom.tocExpandAll.textContent = expanded ? "collapse all" : "expand all";
  });
  dom.tocExpandAll.hidden = !state.toc.hasBranches;
  dom.toc.replaceChildren(state.toc.el);

  route();
}

async function loadReadme() {
  try {
    render(await fetchReadme());
  } catch (error) {
    renderError("Couldn't load the guide right now.", error, loadReadme);
  }
}

function renderError(message, error, retry) {
  dom.content.innerHTML =
    `<p class="error">${escapeHtml(message)}<br>` +
    `<small>${escapeHtml(error.message)}</small><br>` +
    '<button type="button" id="retry">Try again</button></p>';
  getElement("retry").addEventListener("click", retry, { once: true });
}

function init() {
  window.history.scrollRestoration = "manual";
  document.title = REPO.name;

  dom.tocHide.addEventListener("click", () => {
    setTocOpen(dom.tocBox.classList.contains("collapsed"));
  });

  dom.tocExpandAll.addEventListener("click", () => {
    const open = dom.tocExpandAll.textContent === "expand all";
    state.toc.expandAll(open);
  });

  window.addEventListener("hashchange", route);

  loadReadme();
  loadGitHubInfo();
}

init();
