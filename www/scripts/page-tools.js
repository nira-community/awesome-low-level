import { EDIT_BASE } from "./config.js";
import { LANGUAGES, languageUrl } from "./i18n.js";

export function splitWikiHash(hash) {
  let id = hash.replace(/^#/, "");
  try { id = decodeURIComponent(id); } catch { /* Keep malformed hashes harmless. */ }
  const separator = id.indexOf("/");
  return separator < 0 ? { route: id, heading: null } : {
    route: id.slice(0, separator),
    heading: id,
  };
}

export function addHeadingPermalinks(root, t) {
  const doc = root.ownerDocument;
  for (const heading of root.querySelectorAll("[data-permalink]")) {
    if (heading.querySelector(".heading-permalink")) continue;
    const link = doc.createElement("a");
    link.className = "heading-permalink";
    link.href = `#${heading.dataset.permalink}`;
    link.title = t("Link to this heading");
    link.setAttribute("aria-label", `${link.title}: ${heading.textContent}`);
    link.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-2 2m2 6a4 4 0 0 0-6 0l-4 4a4 4 0 0 0 6 6l2-2"/></svg>';
    heading.append(link);
  }
}

export function showPageTools(root, { path, sourcePath, language, availability, t }) {
  const doc = root.ownerDocument;
  const title = root.firstElementChild;
  if (!title || !/^H[1-6]$/.test(title.tagName)) return;
  const row = doc.createElement("div");
  row.className = "page-tools";
  const edit = doc.createElement("a");
  edit.className = "page-edit";
  edit.href = EDIT_BASE + sourcePath;
  edit.target = "_blank";
  edit.rel = "noopener";
  edit.textContent = t("Edit this page");
  const languages = doc.createElement("div");
  languages.className = "page-languages";
  const label = doc.createElement("span");
  label.textContent = t("Translations") + ":";
  languages.append(label);
  row.append(edit, languages);
  title.after(row);

  const url = new URL(doc.defaultView.location.href);
  availability(path).then((statuses) => {
    for (const [code, name] of Object.entries(LANGUAGES)) {
      const available = statuses[code];
      const node = doc.createElement(available ? "a" : "span");
      node.lang = code;
      node.textContent = name;
      if (available) {
        node.href = languageUrl(url.href, code);
        if (code === language) node.setAttribute("aria-current", "true");
      } else {
        node.className = "translation-pending";
        // Status is written separately so it uses the interface language.
        const status = doc.createElement("span");
        status.lang = language;
        status.textContent = ` (${t(available === null ? "Unknown" : "Pending")})`;
        node.append(status);
      }
      languages.append(node);
    }
  });
}

export function initBackToTop(button, t) {
  const win = button.ownerDocument.defaultView;
  button.title = t("Back to top");
  button.setAttribute("aria-label", button.title);
  function update() { button.hidden = win.scrollY < 400; }
  win.addEventListener("scroll", update, { passive: true });
  button.addEventListener("click", () => {
    button.ownerDocument.querySelector(".brand")?.focus({ preventScroll: true });
    win.scrollTo({ top: 0, behavior: "auto" });
  });
  update();
}
