import { repository } from "./config.js";
import { isHeading } from "./dom-utils.js";

const icons = {
  pencil: "M4 16 16 4a3 3 0 0 1 4 4L8 20l-5 1zM14 6l4 4",
  file: "M5 3h9l5 5v13H5zM14 3v5h5M10 12l-2.5 2.5L10 17m4-5 2.5 2.5L14 17",
  bookmark: "M6 3h12v18l-6-4-6 4z",
  share: "M12 15V3m-5 5 5-5 5 5M5 12H3v9h18v-9h-2",
  copied: "m4 12 5 5L20 6",
};

export function setToolIcon(control, icon, label) {
  control.classList.add("tool-icon");
  control.title = label;
  control.setAttribute("aria-label", label);
  control.innerHTML = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[icon]}"/></svg>`;
}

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
  if (!title || !isHeading(title)) return;
  const row = doc.createElement("div");
  row.className = "page-tools";
  const edit = doc.createElement("a");
  edit.className = "page-edit";
  edit.href = repository.editBase + sourcePath;
  edit.target = "_blank";
  edit.rel = "noopener";
  setToolIcon(
    edit,
    "file",
    t("Edit full file on {host}", { host: repository.host }),
  );
  const actions = doc.createElement("div");
  actions.className = "page-actions";
  actions.append(edit);
  row.append(actions);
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
