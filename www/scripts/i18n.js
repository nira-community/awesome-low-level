import tamil from "./locales/ta.js";
import hindi from "./locales/hi.js";

export const LANGUAGES = Object.freeze({
  en: { name: "English" },
  ta: { name: "தமிழ்", messages: tamil },
  hi: { name: "हिन्दी", messages: hindi },
});

export function getLanguage(url) {
  const language = new URL(url).searchParams.get("lang");
  return Object.hasOwn(LANGUAGES, language) ? language : "en";
}

export function languageUrl(url, language) {
  const target = new URL(url);
  if (!Object.hasOwn(LANGUAGES, language)) return target.href;
  if (language === "en") target.searchParams.delete("lang");
  else target.searchParams.set("lang", language);
  return target.href;
}

export function translatedPath(path, language) {
  if (language === "en") return path;
  if (path === "README.md") return `docs/translations/${language}/home.md`;
  return `docs/translations/${language}/${path.replace(/^docs\//, "")}`;
}

export function translateUi(language, text, values = {}) {
  const template = LANGUAGES[language]?.messages?.[text] ?? text;
  return template.replace(/\{(\w+)\}/g, (match, key) => values[key] ?? match);
}

export function initLanguage(dom, language, t) {
  // Each language has a separately cached HTML URL. Pin switches to the
  // current asset build, then keep shared URLs independent of deployments.
  const version = new URL(import.meta.url).searchParams.get("v");
  const current = new URL(location.href);
  if (version && current.searchParams.has("_build")) {
    current.searchParams.delete("_build");
    history.replaceState(history.state, "", current);
  }
  document.documentElement.lang = language;
  for (const [code, { name }] of Object.entries(LANGUAGES)) {
    const option = new Option(name, code);
    option.lang = code;
    dom.languageSelect.add(option);
  }
  dom.languageSelect.value = language;
  window.addEventListener("pageshow", () => {
    dom.languageSelect.value = language;
  });
  dom.languageSelect.addEventListener("change", () => {
    const target = new URL(
      languageUrl(location.href, dom.languageSelect.value),
    );
    if (version) target.searchParams.set("_build", version);
    location.assign(target);
  });
  if (language !== "en") {
    for (const selector of [
      "#tocBox .box-title",
      "#tocExpandAll",
      "#tocHide",
      "#community .box-title",
      ".cm-primary",
      ".cm-label",
      ".cm-links a",
    ]) {
      document.querySelectorAll(selector).forEach((node) => {
        node.textContent = t(node.textContent.trim());
      });
    }
    dom.content.querySelector(".status").textContent = t("Loading guide.");
    dom.tocBox.setAttribute("aria-label", t("Contents"));
    dom.community.setAttribute("aria-label", t("Community"));
    dom.languageSelect.setAttribute("aria-label", t("Wiki language"));
    dom.crumbs.setAttribute("aria-label", t("Breadcrumb"));
    dom.pager.setAttribute("aria-label", t("Section navigation"));

    document.querySelector(".footer-inner p").innerHTML = t("License notice");
  }
}
