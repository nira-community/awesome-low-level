/* global marked */
import { HEADING_SELECTOR, repository } from "./config.js";
import { renderMarkdown, sourceMarkdown } from "./markdown.js";
import { sections, changedLines } from "./edit-section.js";

export function initEditor(t) {
  const dialog = document.getElementById("editor");
  const find = (selector) => dialog.querySelector(selector);
  const field = find("#draft"),
    output = find("#draftOutput"),
    status = find("#draftStatus");
  const preview = find("#previewTab"),
    changes = find("#changesTab");
  const discard = find("#discardDraft");
  const form = find("#proposal");
  const propose = find("#proposeEdit");
  propose.textContent = t("Propose changes");
  propose.title = t("Sign in with {host} to propose changes", {
    host: repository.host,
  });
  form.onsubmit = (event) => {
    if (form.hidden || propose.disabled) return event.preventDefault();
    form.elements.namedItem("original").value = original;
    form.elements.namedItem("draft").value = field.value;
  };
  function updateProposal() {
    propose.disabled =
      !field.value.trim() ||
      field.value.trimEnd() === original ||
      stale !== null;
  }
  find("#writingGuide").href =
    repository.fileBase + "CONTRIBUTING.md#writing-guidelines";
  let key, original, stale, timer;
  const memory = new Map();
  const controls = new WeakMap();
  // Restore a missing control on history navigation without duplicating it.
  window.addEventListener("pageshow", () => {
    for (const heading of document.getElementById("content").children) {
      const button = controls.get(heading);
      if (button && !heading.contains(button)) heading.append(button);
    }
  });

  function render() {
    clearTimeout(timer);
    if (changes.getAttribute("aria-pressed") === "true") {
      const lines = changedLines(original, field.value);
      const diff = document.createElement("pre");
      for (const line of lines) {
        const row = document.createElement("span");
        row.textContent = line + "\n";
        row.className = line.startsWith("+")
          ? "added"
          : line.startsWith("-")
            ? "removed"
            : "";
        diff.append(row);
      }
      output.replaceChildren(lines.length ? diff : t("No changes"));
    } else {
      const rendered = renderMarkdown(field.value);
      // The preview is for reading. Keep navigation and media out of the draft.
      for (const node of rendered.querySelectorAll("img,video,audio"))
        node.replaceWith(node.getAttribute("alt") || "");
      for (const a of rendered.querySelectorAll("a")) a.removeAttribute("href");
      output.replaceChildren(...rendered.childNodes);
    }
  }
  const write = find("#writeTab");
  const narrow = matchMedia("(max-width: 760px)");
  function view(active) {
    for (const tab of [write, preview, changes])
      tab.setAttribute("aria-pressed", String(active === tab));
    if (active === write) return field.focus({ preventScroll: true });
    render();
    output.scrollTop = 0;
  }
  for (const tab of [write, preview, changes]) tab.onclick = () => view(tab);
  narrow.addEventListener("change", () => {
    if (dialog.open && write.getAttribute("aria-pressed") === "true")
      view(preview);
  });

  function save() {
    const dirty = field.value !== original;
    if (!dirty) stale = null;
    updateProposal();
    discard.disabled = !dirty;
    const data = { original: stale ?? original, text: field.value };
    if (dirty) memory.set(key, data);
    else memory.delete(key);
    try {
      if (dirty) localStorage.setItem(key, JSON.stringify(data));
      else localStorage.removeItem(key);
      status.textContent = dirty ? t("Draft saved on this device") : "";
    } catch {
      status.textContent = t(
        "Storage unavailable. Copy your draft before leaving.",
      );
    }
    if (stale !== null && dirty)
      status.textContent = t(
        "Source changed since your last draft. Check Changes before copying.",
      );
  }
  field.oninput = () => {
    save();
    clearTimeout(timer);
    timer = setTimeout(render, 160);
  };
  discard.onclick = () => {
    if (!window.confirm(t("Discard this draft?"))) return;
    field.value = original;
    stale = null;
    save();
    render();
    field.focus();
  };
  for (const button of dialog.querySelectorAll("[data-format]")) {
    button.onclick = () => {
      const left = button.dataset.format,
        right = left === "[" ? "](https://)" : left;
      const start = field.selectionStart,
        end = field.selectionEnd;
      field.setRangeText(
        left + field.value.slice(start, end) + right,
        start,
        end,
      );
      field.focus();
      field.setSelectionRange(start + left.length, end + left.length);
      field.dispatchEvent(new Event("input"));
    };
  }
  dialog.addEventListener("close", () => clearTimeout(timer));

  function open(path, occurrence, title, section, position) {
    form.elements.namedItem("path").value = path;
    form.elements.namedItem("index").value = String(position);
    key =
      "nira:draft:" +
      repository.fileBase +
      path +
      "#" +
      encodeURIComponent(title) +
      "/" +
      occurrence;
    original = section.original;
    let draft = memory.get(key);
    try {
      draft = JSON.parse(localStorage.getItem(key)) ?? draft;
    } catch {
      /* Session fallback. */
    }
    if (typeof draft?.text !== "string" || typeof draft.original !== "string")
      draft = null;
    stale = draft && draft.original !== original ? draft.original : null;
    field.value = draft?.text ?? original;
    updateProposal();
    discard.disabled = field.value === original;
    status.textContent =
      stale !== null
        ? t(
            "Source changed since your last draft. Check Changes before copying.",
          )
        : draft
          ? t("Draft restored")
          : "";
    find("#editorTitle").textContent = t("Edit {heading}", { heading: title });
    find(".editor-path").textContent = path;
    if (form.hidden) find(".editor-path").href = repository.editBase + path;
    dialog.showModal();
    const active = stale !== null ? changes : narrow.matches ? write : preview;
    view(active);
    if (narrow.matches && active === changes) changes.focus();
    else field.focus({ preventScroll: true });
    field.setSelectionRange(0, 0);
    field.scrollTop = 0;
  }

  function forSource(source, fallbackPath) {
    const path = source.firstElementChild.dataset.sourcePath || fallbackPath;
    const markdown = sourceMarkdown.get(source);
    const headings = Array.from(source.children).filter((node) =>
      node.matches(HEADING_SELECTOR),
    );
    const occurrences = new Map();
    let index = 0,
      parts;
    return (node) => {
      if (!node.matches(HEADING_SELECTOR)) return;
      const position = index++,
        title = node.textContent.trim();
      // Inserting an unrelated heading should not move a saved draft.
      const occurrence = occurrences.get(title) ?? 0;
      occurrences.set(title, occurrence + 1);
      const button = document.createElement("button");
      button.className = "edit-section";
      button.type = "button";
      button.title = t("Edit {heading}", { heading: title });
      button.setAttribute("aria-label", button.title);
      button.setAttribute("aria-haspopup", "dialog");
      button.innerHTML =
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 16 16 4a3 3 0 0 1 4 4L8 20l-5 1zM14 6l4 4"/></svg>';
      button.onclick = () => {
        parts ??= sections(
          markdown,
          (text) => marked.lexer(text),
          path === "README.md",
        );
        if (
          parts.length !== headings.length ||
          parts[position].depth !== Number(node.tagName[1])
        ) {
          window.open(repository.editBase + path, "_blank", "noopener");
          return;
        }
        open(path, occurrence, title, parts[position], position);
      };
      controls.set(node, button);
      node.append(button);
    };
  }
  return { forSource, close: () => dialog.close() };
}
