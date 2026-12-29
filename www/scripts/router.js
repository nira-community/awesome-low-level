import { REPO } from "./config.js";
import { addCodeCopyButtons } from "./code-copy.js";
import { createWikiPreview } from "./wiki-preview.js";
import { createImagePreview } from "./image-preview.js";
import { showPageTools, splitWikiHash } from "./page-tools.js";
import { showNavigation, scrollToHeading } from "./navigation.js";
import { createSectionLoader } from "./content.js";

async function loadCreators() {
  const [directory, metadata] = await Promise.all([
    import("./creators.js"),
    import("./creators/metadata.js"),
  ]);
  const data = await metadata.fetchCreatorMetadata();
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
  const getSectionNodes = createSectionLoader(routesByPath, language, t);
  let routeVersion = 0;
  let lastRoute = null;
  const wikiPreview = createWikiPreview(dom.content, t);
  const imagePreview = createImagePreview(dom.content, t);

  function showNodes(nodes, path) {
    dom.content.replaceChildren(...nodes.map((node) => node.cloneNode(true)));
    addCodeCopyButtons(dom.content, t);
    imagePreview.enhance();
    showPageTools(dom.content, {
      sourcePath: dom.content.firstElementChild?.dataset.sourcePath || path,
      t,
    });
    placeUpdated();
  }

  function setTocOpen(open) {
    dom.tocBox.classList.toggle("collapsed", !open);
    dom.tocHide.textContent = t(open ? "hide" : "show");
    dom.tocHide.setAttribute("aria-expanded", open);
  }

  function renderHome(heading) {
    document.title = REPO.name;
    dom.crumbs.hidden = true;
    dom.pager.hidden = true;
    dom.community.hidden = false;

    showNodes([...home.source.children], home.path);
    dom.content.after(dom.hub);
    setTocOpen(true);
    // Keep the last section visible in the tree when returning to the guide.
    toc.setCurrent(lastRoute, { currentPage: false });

    if (scrollToHeading(dom.content, heading)) return;
    if (lastRoute && !heading) {
      dom.hub.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }

  async function renderSection(item, version, heading) {
    document.title = `${item.text} · ${REPO.name}`;
    dom.community.hidden = true;

    showNavigation(dom, item, t);
    dom.content.before(dom.hub);
    setTocOpen(false);
    toc.setCurrent(item.id);

    window.scrollTo(0, 0);
    dom.content.innerHTML = `<p class="status">${t("Loading section.")}</p>`;
    try {
      const [nodes, renderCreators] = await Promise.all([
        getSectionNodes(item, () => version === routeVersion),
        item.path === "docs/recommended-creators.md" ? loadCreators() : null,
      ]);
      if (version !== routeVersion) {
        return;
      }
      showNodes(nodes, item.path);
      if (renderCreators) {
        renderCreators(dom.content, t);
      }
      const title = dom.content.firstElementChild;
      title.classList.add("view-title");
      title.tabIndex = -1;
      title.focus({ preventScroll: true });
      scrollToHeading(dom.content, heading);
    } catch (error) {
      if (version === routeVersion) {
        renderError(t("Couldn't load this section right now."), error, route);
      }
    }
  }

  function route() {
    wikiPreview.hide();
    imagePreview.close();

    const version = ++routeVersion;
    const target = splitWikiHash(window.location.hash);
    const item = itemsById.get(target.route);
    if (
      item &&
      item.id === lastRoute &&
      target.heading &&
      scrollToHeading(dom.content, target.heading)
    )
      return;
    if (item) {
      renderSection(item, version, target.heading);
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
