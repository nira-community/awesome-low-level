import { escapeHtml } from "./dom-utils.js";

const SHOW_DELAY = 300;
const HIDE_DELAY = 200;
const SUMMARY_API = "https://en.wikipedia.org/api/rest_v1/page/summary/";

export function createWikiPreview(container, t = (text) => text) {
  const cache = new Map();
  const previewEl = document.createElement("div");
  previewEl.className = "wiki-preview";
  document.body.append(previewEl);

  let hoverTimer = null;
  let activeLink = null;

  function hide() {
    clearTimeout(hoverTimer);
    activeLink = null;
    previewEl.classList.remove("show");
  }

  function render(data) {
    const thumb = data.thumbnail
      ? '<img class="wiki-preview-thumb" ' +
        `src="${escapeHtml(data.thumbnail.source)}" alt="">`
      : "";
    previewEl.innerHTML =
      `<div class="wiki-preview-body">${thumb}<div>` +
      `<p class="wiki-preview-title">${escapeHtml(data.title || "")}</p>` +
      '<p class="wiki-preview-extract">' +
      `${escapeHtml(data.extract || "")}</p></div></div>`;
  }

  function position(anchor) {
    const rect = anchor.getBoundingClientRect();
    const maxLeft = window.innerWidth - previewEl.offsetWidth - 8;
    const fitsBelow =
      rect.bottom + previewEl.offsetHeight + 8 <= window.innerHeight;
    const top = fitsBelow
      ? rect.bottom + 8
      : Math.max(8, rect.top - previewEl.offsetHeight - 8);
    previewEl.style.top = `${top}px`;
    previewEl.style.left = `${Math.max(8, Math.min(rect.left, maxLeft))}px`;
    previewEl.classList.add("show");
  }

  async function show(anchor) {
    const title = anchor.pathname.slice("/wiki/".length);
    if (!title) {
      return;
    }

    if (cache.has(title)) {
      render(cache.get(title));
      position(anchor);
      return;
    }
    previewEl.innerHTML = `<p class="wiki-preview-status">${escapeHtml(t("Loading…"))}</p>`;
    position(anchor);

    try {
      const response = await fetch(`${SUMMARY_API}${title}`);
      if (!response.ok) {
        throw new Error(`Wikipedia responded with ${response.status}`);
      }
      const data = await response.json();
      cache.set(title, data);
      if (activeLink === anchor) {
        render(data);
        position(anchor);
      }
    } catch {
      if (activeLink === anchor) {
        previewEl.innerHTML =
          `<p class="wiki-preview-status">${escapeHtml(t("No preview available."))}</p>`;
        position(anchor);
      }
    }
  }

  container.addEventListener("mouseover", (event) => {
    const anchor = event.target.closest("a.wiki-term");
    if (!anchor) {
      return;
    }
    if (anchor === activeLink && previewEl.classList.contains("show")) {
      clearTimeout(hoverTimer);
      return;
    }
    if (anchor.contains(event.relatedTarget)) {
      return;
    }
    hide();
    activeLink = anchor;
    hoverTimer = setTimeout(() => show(anchor), SHOW_DELAY);
  });

  container.addEventListener("mouseout", (event) => {
    const anchor = event.target.closest("a.wiki-term");
    if (!anchor || anchor.contains(event.relatedTarget)) {
      return;
    }
    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(hide, HIDE_DELAY);
  });

  previewEl.addEventListener("mouseenter", () => clearTimeout(hoverTimer));
  previewEl.addEventListener("mouseleave", hide);
  window.addEventListener("scroll", hide, { passive: true });
  window.addEventListener("resize", hide);

  return { hide };
}
