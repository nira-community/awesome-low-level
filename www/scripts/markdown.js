/* global DOMPurify, marked, hljs */
import { repository, HEADING_SELECTOR } from "./config.js";

const ABSOLUTE_URL = /^(https?:)?\/\//i;

export function slugify(text, seen) {
  const base =
    text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-") || "section";

  let slug = base;
  let suffix = 0;
  while (seen.has(slug)) {
    suffix += 1;
    slug = `${base}-${suffix}`;
  }
  seen.add(slug);
  return slug;
}

function extractContents(root) {
  const heading = Array.from(root.querySelectorAll(HEADING_SELECTOR)).find(
    (node) => /^table of contents$/i.test(node.textContent.trim()),
  );
  const list = heading?.nextElementSibling;
  if (list?.tagName !== "UL") {
    throw new Error("The README is missing its table of contents.");
  }

  const rule = list.nextElementSibling;
  heading.remove();
  list.remove();
  if (rule?.tagName === "HR") {
    rule.remove();
  }
  return list;
}

function resolveUrl(value, base) {
  try {
    return new URL(value, base);
  } catch {
    return null;
  }
}

function prepareLinks(
  root,
  path,
  routesByPath,
  contentBase = repository.rawBase,
) {
  const linkBase = repository.fileBase + path;
  const imageBase = repository.rawBase + path;
  root.querySelectorAll("a[href]").forEach((anchor) => {
    const href = anchor.getAttribute("href");
    if (href.startsWith("#") || /^mailto:/i.test(href)) {
      return;
    }

    const url = resolveUrl(href, linkBase);
    if (!url || !["http:", "https:"].includes(url.protocol)) {
      anchor.removeAttribute("href");
      return;
    }
    const linkedPath = url.href.startsWith(repository.fileBase)
      ? url.href.slice(repository.fileBase.length).split(/[?#]/)[0]
      : null;
    if (routesByPath.has(linkedPath)) {
      anchor.href = "#" + routesByPath.get(linkedPath);
    } else if (ABSOLUTE_URL.test(href)) {
      anchor.setAttribute("target", "_blank");
      anchor.setAttribute("rel", "noopener");
      if (
        url.hostname === "en.wikipedia.org" &&
        url.pathname.startsWith("/wiki/")
      ) {
        anchor.classList.add("wiki-term");
      }
    } else {
      anchor.setAttribute("href", url.href);
    }
  });

  root.querySelectorAll("img[src]").forEach((image) => {
    const src = image.getAttribute("src");
    image.loading = "lazy";
    image.decoding = "async";
    if (!ABSOLUTE_URL.test(src) && !src.startsWith("data:")) {
      const url = resolveUrl(src, imageBase);
      if (url) {
        image.src = url.href;
      } else {
        image.removeAttribute("src");
      }
    }
  });

  const videoBase = new URL(path, contentBase);
  root.querySelectorAll("video[src], video source[src]").forEach((media) => {
    const src = media.getAttribute("src");
    if (!ABSOLUTE_URL.test(src)) {
      const url = resolveUrl(src, videoBase);
      if (url) {
        media.setAttribute("src", url.href);
      } else {
        media.removeAttribute("src");
      }
    }
  });
}

// Keep the exact source alongside the cached template, outside the DOM.
export const sourceMarkdown = new WeakMap();

export function renderMarkdown(markdown) {
  const source = document.createElement("div");
  sourceMarkdown.set(source, markdown);
  source.append(
    DOMPurify.sanitize(marked.parse(markdown, { gfm: true }), {
      RETURN_DOM_FRAGMENT: true,
      USE_PROFILES: { html: true },
      FORBID_TAGS: ["style", "form", "input", "button", "select", "textarea"],
      FORBID_ATTR: ["style", "id", "name"],
      ALLOW_DATA_ATTR: false,
    }),
  );
  return source;
}

// Ordinal anchors use the canonical route instead of translated heading text.
function assignHeadingIds(source, route = "") {
  source.querySelectorAll(HEADING_SELECTOR).forEach((heading, index) => {
    const id = index === 0 ? route : `${route}/heading-${index + 1}`;
    heading.id = id || "wiki-home-title";
  });
}

export function parseReadme(markdown, contentBase) {
  const source = renderMarkdown(markdown);
  const contents = extractContents(source);
  assignHeadingIds(source);
  prepareLinks(source, "README.md", new Map(), contentBase);
  return { source, contents };
}

export function parseHome(markdown, contentBase) {
  const source = renderMarkdown(markdown);
  assignHeadingIds(source);
  prepareLinks(source, "README.md", new Map(), contentBase);
  return source;
}

export function parseSection(markdown, item, routesByPath, contentBase) {
  const source = renderMarkdown(markdown);
  const heading = source.querySelector(HEADING_SELECTOR);
  if (!heading || heading !== source.firstElementChild) {
    throw new Error(`Missing section heading in ${item.path}`);
  }
  assignHeadingIds(source, item.id);
  prepareLinks(source, item.path, routesByPath, contentBase);

  if (window.hljs) {
    for (const block of source.querySelectorAll("pre code")) {
      hljs.highlightElement(block);
    }
  }

  return source;
}
