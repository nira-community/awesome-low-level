const COPY_ICONS = {
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  copied: '<path d="m5 12 4 4L19 6"/>',
  failed: '<path d="m7 7 10 10M17 7 7 17"/>',
};

function setCopyState(button, state, title) {
  button.dataset.state = state;
  button.title = title;
  button.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${COPY_ICONS[state]}</svg>`;
}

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

export function addCodeCopyButtons(root, t = (text) => text) {
  const doc = root.ownerDocument;
  for (const code of root.querySelectorAll("pre > code")) {
    const pre = code.parentElement;
    if (pre.parentElement?.classList.contains("code-block")) continue;

    const wrapper = doc.createElement("div");
    wrapper.className = "code-block";

    const label = doc.createElement("span");
    label.className = "code-language";
    const lang = [...code.classList].find((name) => name.startsWith("language-"))?.slice(9);
    const names = { c: "C", cpp: "C++", asm: "Assembly", x86asm: "Assembly", bash: "Bash", sh: "Shell", rust: "Rust", zig: "Zig", python: "Python", javascript: "JavaScript", text: t("Plain text") };
    label.textContent = names[lang] ?? (lang ? lang.toUpperCase() : t("Code"));

    const button = doc.createElement("button");
    button.type = "button";
    button.className = "code-copy";
    button.setAttribute("aria-label", t("Copy code"));
    setCopyState(button, "copy", t("Copy code"));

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
        setCopyState(button, "copied", t("Copied!"));
        status.textContent = t("Code copied to clipboard.");
      } catch {
        setCopyState(button, "failed", t("Copy failed. Try again."));
        status.textContent = t("Could not copy code. Select the code to copy it manually.");
      } finally {
        pending = false;
        resetTimer = setTimeout(() => {
          setCopyState(button, "copy", t("Copy code"));
          status.textContent = "";
        }, 2500);
      }
    });

    pre.before(wrapper);
    wrapper.append(label, pre, button, status);
  }
}
