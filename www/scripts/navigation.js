import { escapeHtml } from "./dom-utils.js";

// A parent already displays its descendants, so Next skips its subtree.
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

export function showNavigation(dom, item, t) {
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

  const prev = prevOf(item);
  const next = nextOf(item);
  dom.pager.innerHTML =
    pagerLink("pager-prev", `← ${t("Previous")}`, prev) +
    pagerLink("pager-next", `${t("Next")} →`, next);
  dom.pager.hidden = !prev && !next;
}

export function scrollToHeading(content, id) {
  const heading = id && content.ownerDocument.getElementById(id);
  if (!heading || !content.contains(heading)) return false;
  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
  heading.scrollIntoView({ behavior: "instant", block: "start" });
  return true;
}

export function indexGuide(items, labels) {
  const itemsById = new Map();
  const routesByPath = new Map([["README.md", ""]]);
  function visit(entries) {
    for (const item of entries) {
      if (typeof labels?.[item.path] === "string")
        item.text = labels[item.path];
      itemsById.set(item.id, item);
      routesByPath.set(item.path, item.id);
      visit(item.children);
    }
  }
  visit(items);
  return { itemsById, routesByPath };
}
