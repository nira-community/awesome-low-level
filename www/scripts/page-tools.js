import { repository } from "./config.js";

export function splitWikiHash(hash) {
  let id = hash.replace(/^#/, "");
  try {
    id = decodeURIComponent(id);
  } catch {
    /* Keep malformed hashes harmless. */
  }
  const separator = id.indexOf("/");
  return separator < 0
    ? { route: id, heading: null }
    : {
        route: id.slice(0, separator),
        heading: id.startsWith("/section/", separator)
          ? id.slice(separator + "/section/".length)
          : id,
      };
}

export function showPageTools(root, { sourcePath, t }) {
  const doc = root.ownerDocument;
  const title = root.firstElementChild;
  if (!title || !/^H[1-6]$/.test(title.tagName)) return;
  const row = doc.createElement("div");
  row.className = "page-tools";
  const edit = doc.createElement("a");
  edit.className = "page-edit";
  edit.href = repository.editBase + sourcePath;
  edit.target = "_blank";
  edit.rel = "noopener";
  edit.textContent = t("Edit this page");
  row.append(edit);
  title.after(row);
}

export function initBackToTop(button, t) {
  const win = button.ownerDocument.defaultView;
  button.title = t("Back to top");
  button.setAttribute("aria-label", button.title);
  let lastY = win.scrollY;
  function update() {
    const narrow = win.innerWidth < 960;
    button.hidden = win.scrollY < 400 || (narrow && win.scrollY > lastY);
    lastY = win.scrollY;
  }
  win.addEventListener("scroll", update, { passive: true });
  button.addEventListener("click", () => {
    button.ownerDocument
      .querySelector(".brand")
      ?.focus({ preventScroll: true });
    win.scrollTo({ top: 0, behavior: "auto" });
  });
  update();
}
