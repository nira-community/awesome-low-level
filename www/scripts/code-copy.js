export async function copyCode(text, clipboard = globalThis.navigator?.clipboard, doc = globalThis.document) {
  if (clipboard?.writeText) {
    try {
      await clipboard.writeText(text);
      return;
    } catch {
      // Try the fallback when the Clipboard API is unavailable or denied.
    }
  }

  const previousFocus = doc.activeElement;
  const field = doc.createElement("textarea");
  field.value = text;
  field.readOnly = true;
  field.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0";
  doc.body.append(field);
  try {
    field.focus({ preventScroll: true });
    field.select();
    if (!doc.execCommand?.("copy")) {
      throw new Error("Could not copy code");
    }
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

export function addCodeCopyButtons(root) {
  const doc = root.ownerDocument;
  for (const code of root.querySelectorAll("pre > code")) {
    const pre = code.parentElement;
    if (pre.parentElement?.classList.contains("code-block")) continue;

    const wrapper = doc.createElement("div");
    wrapper.className = "code-block";

    const toolbar = doc.createElement("div");
    toolbar.className = "code-toolbar";

    const button = doc.createElement("button");
    button.type = "button";
    button.className = "code-copy";
    button.textContent = "Copy";
    button.setAttribute("aria-label", "Copy code");

    const status = doc.createElement("span");
    status.className = "code-copy-status";
    status.setAttribute("role", "status");

    let pending = false;
    let resetTimer;
    button.addEventListener("click", async () => {
      if (pending) return;
      pending = true;
      clearTimeout(resetTimer);
      status.textContent = "";
      try {
        await copyCode(code.textContent);
        button.textContent = "Copied!";
        status.textContent = "Code copied to clipboard.";
      } catch {
        button.textContent = "Copy failed";
        status.textContent = "Could not copy code. Select the code to copy it manually.";
      } finally {
        pending = false;
        resetTimer = setTimeout(() => {
          button.textContent = "Copy";
          status.textContent = "";
        }, 2500);
      }
    });

    toolbar.append(button, status);
    pre.before(wrapper);
    wrapper.append(toolbar, pre);
  }
}
