import { addArticleNavigation, reserveOutline } from "./article-nav.js";
import { initReader } from "./reader.js";
import { initEditor } from "./editor.js";
import { REPO } from "./config.js";
import { addCodeCopyButtons } from "./code-copy.js";
import { createWikiPreview } from "./wiki-preview.js";
import { createImagePreview } from "./image-preview.js";
import { showPageTools, splitWikiHash } from "./page-tools.js";
import { showNavigation, scrollToHeading } from "./navigation.js";
import { createSectionLoader } from "./content.js";

async function loadCreators(signal) {
  const [directory, metadata] = await Promise.all([
    import("./creators.js"),
    import("./creators/metadata.js"),
  ]);
  const data = await metadata.fetchCreatorMetadata(signal);
  return (root, t) => directory.createCreatorDirectory(root, data, t);
}

export function initRouter({
  dom,
  language,
  t,
  placeUpdated,
  renderError,
  home,
  toc,
  itemsById,
  routesByPath,
}) {
  const loadSections = createSectionLoader(routesByPath, language, t);
  const reader = initReader({ content: dom.content, itemsById, language, t });
  const editor = initEditor(t);
  let currentRequest;
  let lastRoute = null;
  const wikiPreview = createWikiPreview(dom.content, t);
  const imagePreview = createImagePreview(dom.content, t);

  let inFallback = false;
  function display(sources, path, first = true) {
    if (first) inFallback = false;
    const fragment = document.createDocumentFragment();
    for (const source of sources) {
      const addEdit = editor.forSource(source, path);
      const fallback =
        source.firstElementChild?.lang === "en" && language !== "en";
      for (const node of source.children) {
        if (
          fallback &&
          inFallback &&
          node.classList.contains("translation-notice")
        )
          continue;
        const copy = node.cloneNode(true);
        addEdit(copy);
        fragment.append(copy);
      }
      inFallback = fallback;
    }
    addCodeCopyButtons(fragment, t);
    imagePreview.enhance(fragment);
    if (!first) {
      dom.content.append(fragment);
      return;
    }
    dom.content.replaceChildren(fragment);
    showPageTools(dom.content, {
      sourcePath: dom.content.firstElementChild?.dataset.sourcePath || path,
      t,
    });
    placeUpdated();
  }

  function setTocOpen(open) {
    dom.tocBox.classList.toggle("collapsed", !open);
    dom.tocHide.textContent = t(open ? "hide" : "Contents");
    dom.tocHide.setAttribute("aria-expanded", open);
  }

  function renderHome(heading) {
    document.title = REPO.name;
    dom.crumbs.hidden = true;
    dom.pager.hidden = true;
    dom.community.hidden = false;

    display([home.source], home.path);
    reader.home();
    dom.content.after(dom.hub);
    setTocOpen(true);
    // Keep the last section visible in the tree when returning to the guide.
    toc.setCurrent(lastRoute, { currentPage: false });

    if (Number.isFinite(history.state?.readingY)) return reader.jump();
    if (scrollToHeading(dom.content, heading)) return;
    if (lastRoute && !heading) {
      dom.hub.scrollIntoView();
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  async function renderSection(item, request, heading) {
    document.title = `${item.text} · ${REPO.name}`;
    dom.community.hidden = true;

    showNavigation(dom, item, t);
    dom.content.before(dom.hub);
    setTocOpen(false);
    toc.setCurrent(item.id);

    window.scrollTo({ top: 0, behavior: "instant" });
    dom.content.innerHTML = `<p class="status" role="status">${t("Loading section.")}</p>`;
    const { signal } = request;
    dom.content.setAttribute("aria-busy", "true");
    let first = true;
    function append(sources, pageCount) {
      display(sources, item.path, first);
      if (!first) return;
      first = false;
      reserveOutline(dom.content, pageCount);
      const title = dom.content.firstElementChild;
      title.classList.add("view-title");
      title.tabIndex = -1;
      title.focus({ preventScroll: true });
    }
    try {
      const [, renderCreators] = await Promise.all([
        loadSections(item, signal, append),
        item.path === "docs/recommended-creators.md"
          ? loadCreators(signal)
          : null,
      ]);
      if (signal.aborted) return;
      renderCreators?.(dom.content, t);
      addArticleNavigation(dom.content, item.id, t, signal);
      scrollToHeading(dom.content, heading);
      reader.enter(item, heading);
    } catch (error) {
      if (!signal.aborted) {
        request.abort();
        renderError(t("Couldn't load this section right now."), error, route);
      }
    } finally {
      if (currentRequest === request) dom.content.removeAttribute("aria-busy");
    }
  }

  function route() {
    editor.close();
    wikiPreview.hide();
    imagePreview.close();

    const target = splitWikiHash(window.location.hash);
    const item = itemsById.get(target.route);
    if (
      item &&
      item.id === lastRoute &&
      target.heading &&
      scrollToHeading(dom.content, target.heading)
    ) {
      reader.jump();
      return;
    }
    reader.leave();
    currentRequest?.abort();
    currentRequest = null;
    dom.content.removeAttribute("aria-busy");
    if (item) {
      currentRequest = new AbortController();
      renderSection(item, currentRequest, target.heading);
    } else {
      renderHome(target.heading);
    }
    lastRoute = item?.id ?? null;
  }

  dom.tocHide.addEventListener("click", () => {
    setTocOpen(dom.tocBox.classList.contains("collapsed"));
  });

  dom.tocExpandAll.addEventListener("click", () => {
    const open = dom.tocExpandAll.dataset.expanded !== "true";
    toc.expandAll(open);
  });

  window.addEventListener("hashchange", route);

  route();
}
