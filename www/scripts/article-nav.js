import { HEADING_SELECTOR } from "./config.js";
import { scrollToHeading } from "./navigation.js";

const MIN_HEADINGS = 3;

// Each child page contributes at least one heading. Reserve the column
// before the rest of the article arrives so the first paragraphs stay put.
export function reserveOutline(root, pageCount) {
  if (pageCount - 1 < MIN_HEADINGS) return;
  const slot = document.createElement("div");
  slot.className = "article-nav";
  root.querySelector(".page-tools").after(slot);
}

// A parent page can contain entire child articles. Keep the parent route in
// the URL so a shared link opens the same reading view.
export function headingHash(route, id) {
  return id.startsWith(route + "/") ? "#" + id : "#" + route + "/section/" + id;
}

function headingLink(route, heading) {
  const link = document.createElement("a");
  link.href = headingHash(route, heading.id);
  link.textContent = heading.textContent.trim();
  link.lang = heading.lang || document.documentElement.lang;
  return link;
}

export function addArticleNavigation(root, route, t, signal) {
  const headings = Array.from(root.querySelectorAll(HEADING_SELECTOR)).slice(1);
  const links = headings.map((heading) => headingLink(route, heading));
  const wide = window.matchMedia("(min-width: 70rem)");
  const details = document.createElement("details");

  function follow(event, heading) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
      return;
    if (!wide.matches) details.open = false;
    if (event.currentTarget.hash === location.hash) {
      event.preventDefault();
      scrollToHeading(root, heading.id);
    }
  }
  headings.forEach((heading, index) => {
    const link = links[index];
    const permalink = document.createElement("a");
    permalink.href = link.hash;
    permalink.className = "permalink";
    permalink.setAttribute(
      "aria-label",
      t("Link to {heading}", { heading: link.textContent }),
    );
    permalink.innerHTML =
      '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7L12 5M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7L12 19"/></svg>';
    heading.append(permalink);
    for (const anchor of [link, permalink])
      anchor.addEventListener("click", (event) => follow(event, heading));
  });
  if (links.length < MIN_HEADINGS) return;

  const topLevel = Math.min(
    ...headings.map((heading) => Number(heading.tagName[1])),
  );
  links.forEach((link, i) => {
    if (Number(headings[i].tagName[1]) > topLevel) link.classList.add("nested");
  });
  const nav = document.createElement("nav");
  nav.className = "article-nav";
  const summary = document.createElement("summary");
  summary.textContent = t("On this page");
  nav.setAttribute("aria-label", summary.textContent);
  details.append(summary, ...links);
  nav.append(details);
  const slot = root.querySelector(".article-nav");
  if (slot) slot.replaceWith(nav);
  else root.querySelector(".page-tools").after(nav);
  function resize() {
    details.open = wide.matches;
  }
  wide.addEventListener("change", resize, { signal });
  resize();

  let active;
  function highlight() {
    const index = headings.findLastIndex(
      (heading) => heading.getBoundingClientRect().top <= 80,
    );
    const next = links[index];
    if (active === next) return;
    active?.removeAttribute("aria-current");
    active = next;
    active?.setAttribute("aria-current", "location");
    if (active && wide.matches && details.open) {
      const top = active.offsetTop - details.scrollTop;
      if (
        top < summary.offsetHeight ||
        top + active.offsetHeight > details.clientHeight
      )
        details.scrollTop = active.offsetTop - details.clientHeight / 2;
    }
  }
  window.addEventListener("scroll", highlight, { passive: true, signal });
  highlight();
}
