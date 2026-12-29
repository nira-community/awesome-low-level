import { slugify } from "./markdown.js";

const CHEVRON =
  '<svg viewBox="0 0 12 12" aria-hidden="true">' +
  '<path d="M4.5 2.5 8 6l-3.5 3.5" fill="none" stroke="currentColor" ' +
  'stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

// The wiki's public URL hashes originally came from the README labels.
// Keep those hashes when an existing page gets a clearer display title.
const ORIGINAL_LABELS = new Map([
  ["docs/about.md", "Why We Made This ?"],
  ["docs/getting-started/README.md", "How to Refer ?"],
  [
    "docs/fundamentals/low-level-programming.md",
    "What is Low-Level Programming ?",
  ],
  ["docs/learning/README.md", "How to Learn ?"],
  ["docs/roadmap/before-you-start.md", "Let's Gooo !"],
  [
    "docs/roadmap/3-assembly/how-much-assembly-do-you-need.md",
    "How Much Assembly Do You Need ?",
  ],
  ["docs/fundamentals/c/README.md", "Why Learning C is Important ?"],
  ["docs/fundamentals/c/expectations.md", "What Does C Expect From You ?"],
  [
    "docs/roadmap/7-modern-languages/README.md",
    "7. Learn Modern Low-Level Languages (Optional)",
  ],
  [
    "docs/roadmap/7-modern-languages/procedural-languages/README.md",
    "Procedural Languages",
  ],
  [
    "docs/roadmap/7-modern-languages/non-procedural-languages/README.md",
    "Non-Procedural Languages",
  ],
  ["docs/roadmap/8-specializations/README.md", "8. Pick a Specialized Field"],
  [
    "docs/roadmap/8-specializations/which-field-to-pick/README.md",
    "Which Field to Pick ?",
  ],
  [
    "docs/roadmap/8-specializations/which-field-to-pick/following-how-close-you-want-to-be-to-hardware.md",
    "Following How Close You Want to Be to Hardware",
  ],
]);

export function routeIdFor(path, label, seen) {
  return slugify(ORIGINAL_LABELS.get(path) ?? label, seen);
}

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
      id: routeIdFor(path, link.textContent, seen),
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

function buildList(items, registry, branches, t) {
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
      toggle.setAttribute(
        "aria-label",
        t("Toggle {title} subsections", { title: item.text }),
      );
      node.querySelector(".toc-spacer").replaceWith(toggle);

      const sub = buildList(item.children, registry, branches, t);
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

export function createToc(items, onExpansionChange, t) {
  const registry = new Map();
  const branches = [];
  const el = buildList(items, registry, branches, t);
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

  function setCurrent(id, { currentPage = true } = {}) {
    currentEntry?.link.classList.remove("current");
    currentEntry?.link.removeAttribute("aria-current");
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
    if (currentPage) entry.link.setAttribute("aria-current", "page");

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
