import { REPO, repository } from "./config.js";
import { escapeHtml } from "./dom-utils.js";
import { fetchReadme, getContentBase } from "./data.js";
import { parseReadme } from "./markdown.js";
import { buildTocItems, createToc } from "./toc.js";
import { getLanguage, translateUi, initLanguage } from "./i18n.js";
import { initBackToTop } from "./page-tools.js";
import { initCommunity } from "./community.js";
import { loadHome } from "./content.js";
import { indexGuide } from "./navigation.js";
import { initRouter } from "./router.js";

const language = getLanguage(window.location.href);
const t = (text, values) => translateUi(language, text, values);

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

function renderError(message, error, retry) {
  dom.content.innerHTML =
    `<p class="error" role="alert">${escapeHtml(message)}<br>` +
    `<small>${escapeHtml(error.message)}</small><br>` +
    `<button type="button" id="retry">${t("Try again")}</button></p>`;
  getElement("retry").focus({ preventScroll: true });
  getElement("retry").addEventListener("click", retry, { once: true });
}

async function loadReadme() {
  try {
    if (
      !window.marked?.parse ||
      !window.DOMPurify?.sanitize ||
      !window.DOMPurify.isSupported
    ) {
      renderError(
        t("Couldn't load the guide right now."),
        new Error(t("Rendering libraries unavailable.")),
        () => location.reload(),
      );
      const link = document.createElement("a");
      link.href = repository.url + "#readme";
      link.textContent = t("Source on {host}", { host: repository.host });
      dom.content.append(link);
      return;
    }
    const markdown = await fetchReadme();
    const { source, contents } = parseReadme(markdown, getContentBase());
    const items = buildTocItems(contents);
    if (!items.length) {
      throw new Error("The README has no guide pages.");
    }

    const home = await loadHome(source, language, t);
    const index = indexGuide(items, home.labels);
    dom.tocBox.hidden = false;
    const toc = createToc(
      items,
      (expanded) => {
        dom.tocExpandAll.dataset.expanded = String(expanded);
        dom.tocExpandAll.textContent = t(
          expanded ? "collapse all" : "expand all",
        );
      },
      t,
    );
    dom.tocExpandAll.hidden = !toc.hasBranches;
    dom.toc.replaceChildren(toc.el);

    initRouter({
      dom,
      language,
      t,
      home,
      toc,
      ...index,
      renderError,
      placeUpdated,
    });
  } catch (error) {
    renderError(t("Couldn't load the guide right now."), error, loadReadme);
  }
}

window.history.scrollRestoration = "manual";
document.title = REPO.name;
initBackToTop(getElement("backToTop"), t);
initLanguage(dom, language, t);
const placeUpdated = initCommunity(dom, language, t);
loadReadme();
