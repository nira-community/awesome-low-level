import { slugify } from "./markdown.js";

const CHEVRON =
  '<svg viewBox="0 0 12 12" aria-hidden="true">' +
  '<path d="M4.5 2.5 8 6l-3.5 3.5" fill="none" stroke="currentColor" ' +
  'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

// Strips "1." numbering and trailing ?! from heading text.
function cleanText(text) {
  return text
    .replace(/^\d+(\.\d+)*\.?\s*/, "")
    .replace(/\s*[?!]+\s*$/, "")
    .trim();
}

export function buildTocItems(list, parent = null, seen = new Set()) {
  const items = [];
  for (const entry of list.children) {
    const link = entry.querySelector(":scope > a, :scope > p > a");
    const path = link?.getAttribute("href");
    if (!path || !/^docs\/(?:[\w-]+\/)*[\w-]+\.md$/.test(path)) {
      continue;
    }
    const item = {
      id: slugify(link.textContent, seen),
      path,
      text: cleanText(link.textContent),
      children: [],
      parent,
      index: items.length,
      siblings: items,
    };
    items.push(item);
    const sublist = entry.querySelector(":scope > ul");
    if (sublist) {
      item.children = buildTocItems(sublist, item, seen);
    }
  }

  return items;
}

function setExpanded(node, open) {
  node.classList.toggle("expanded", open);
  node.querySelector(".toc-toggle").setAttribute("aria-expanded", open);
  node.lastElementChild.hidden = !open;
}

function buildList(items, registry, branches) {
  const list = document.createElement("ul");

  items.forEach((item) => {
    const node = document.createElement("li");
    node.className = "toc-node";
    node.innerHTML =
      '<div class="toc-row">' + '<span class="toc-spacer"></span><a></a></div>';

    const link = node.querySelector("a");
    link.href = `#${item.id}`;
    link.textContent = item.text;
    registry.set(item.id, { node, link, item });

    if (item.children.length) {
      const toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "toc-toggle";
      toggle.innerHTML = CHEVRON;
      toggle.setAttribute("aria-label", `Toggle ${item.text} subsections`);
      node.querySelector(".toc-spacer").replaceWith(toggle);

      const sub = buildList(item.children, registry, branches);
      sub.className = "toc-children";
      node.classList.add("has-children");
      node.append(sub);
      branches.push(node);
      setExpanded(node, false);
    }

    list.append(node);
  });

  return list;
}

export function createToc(items, onExpansionChange) {
  const registry = new Map();
  const branches = [];
  const el = buildList(items, registry, branches);
  let currentEntry = null;
  let highlighted = [];

  el.addEventListener("click", (event) => {
    const toggle = event.target.closest(".toc-toggle");
    if (!toggle) {
      return;
    }
    const node = toggle.closest(".toc-node");
    setExpanded(node, !node.classList.contains("expanded"));
    notifyExpansion();
  });

  function notifyExpansion() {
    onExpansionChange?.(
      branches.length > 0 &&
        branches.every((node) => node.classList.contains("expanded")),
    );
  }

  function setCurrent(id) {
    currentEntry?.link.classList.remove("current");
    highlighted.forEach((node) => node.classList.remove("has-current"));
    highlighted = [];
    currentEntry = null;
    branches.forEach((node) => setExpanded(node, false));

    const entry = id && registry.get(id);
    if (!entry) {
      notifyExpansion();
      return;
    }

    currentEntry = entry;
    entry.link.classList.add("current");

    let { parent } = entry.item;
    while (parent) {
      const { node } = registry.get(parent.id);
      node.classList.add("has-current");
      setExpanded(node, true);
      highlighted.push(node);
      parent = parent.parent;
    }
    notifyExpansion();
  }

  function expandAll(open) {
    for (const node of branches) {
      setExpanded(node, open);
    }
    notifyExpansion();
  }

  return { el, setCurrent, expandAll, hasBranches: branches.length > 0 };
}
