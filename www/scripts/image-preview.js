const EXPAND_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/></svg>';
const CLOSE_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>';

export function isPreviewableImage(image) {
  // Language and architecture logos use small, explicitly sized images.
  const width = Number(image.getAttribute("width"));
  return (
    !(width > 0 && width <= 200) &&
    !/(?:^|[^a-z])(?:logo|badge|icon)(?:[^a-z]|$)/i.test(image.alt)
  );
}

export function createImagePreview(root, t = (text) => text) {
  const doc = root.ownerDocument;
  const dialog = doc.createElement("dialog");
  dialog.className = "image-preview";
  dialog.setAttribute("aria-label", t("Image preview"));

  const toolbar = doc.createElement("div");
  toolbar.className = "image-preview-toolbar";
  const caption = doc.createElement("span");
  caption.className = "image-preview-title";
  const closeButton = doc.createElement("button");
  closeButton.type = "button";
  closeButton.className = "image-preview-close";
  closeButton.title = t("Close image preview");
  closeButton.setAttribute("aria-label", closeButton.title);
  closeButton.autofocus = true;
  closeButton.innerHTML = CLOSE_ICON;
  toolbar.append(caption, closeButton);

  const stage = doc.createElement("div");
  stage.className = "image-preview-stage";
  const preview = doc.createElement("img");
  preview.decoding = "async";
  stage.append(preview);
  dialog.append(toolbar, stage);
  doc.body.append(dialog);

  function close() {
    if (dialog.open) dialog.close();
  }

  closeButton.addEventListener("click", close);
  stage.addEventListener("click", (event) => {
    if (event.target === stage) close();
  });
  dialog.addEventListener("close", () => {
    if (!dialog.open) preview.removeAttribute("src");
  });

  function enhance(container = root) {
    for (const image of container.querySelectorAll("img[src]")) {
      if (image.closest(".image-preview-anchor, .creator-card")) continue;
      if (!isPreviewableImage(image)) continue;

      // Keep existing image links and responsive picture elements intact.
      const target = image.closest("a") || image.closest("picture") || image;
      const wrapper = doc.createElement("span");
      wrapper.className = "image-preview-anchor";
      const button = doc.createElement("button");
      button.type = "button";
      button.className = "image-expand";
      button.title = t("View image full screen");
      button.setAttribute(
        "aria-label",
        image.alt ? `${button.title}: ${image.alt}` : button.title,
      );
      button.setAttribute("aria-haspopup", "dialog");
      button.innerHTML = EXPAND_ICON;
      button.addEventListener("click", () => {
        preview.alt = image.alt;
        caption.textContent = image.alt || t("Image preview");
        preview.src = image.currentSrc || image.src;
        if (!dialog.open) dialog.showModal();
      });
      target.before(wrapper);
      wrapper.append(target, button);
    }
  }

  return { enhance, close };
}
