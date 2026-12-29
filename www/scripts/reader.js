import { initSearch } from "./search.js";
import { copyCode } from "./code-copy.js";
import { setToolIcon } from "./page-tools.js";

function storage() {
  const prefix = "nira:" + new URL(".", document.baseURI).pathname;
  const memory = new Map();
  return {
    read(key, fallback) {
      try {
        return JSON.parse(localStorage.getItem(prefix + key)) ?? fallback;
      } catch {
        return memory.get(key) ?? fallback;
      }
    },
    write(key, value) {
      memory.set(key, value);
      try {
        localStorage.setItem(prefix + key, JSON.stringify(value));
      } catch {
        /* Private browsing can disable storage. */
      }
    },
  };
}

function initSettings(store, t) {
  const dialog = document.getElementById("readingSettings");
  for (const button of document.querySelectorAll(".reader-button"))
    button.disabled = false;
  if (/Mac/.test(navigator.platform))
    document.querySelector("#openSearch kbd").dataset.keys = "⌘ K";
  const settings = store.read("settings", {});
  for (const select of dialog.querySelectorAll("select")) {
    if ([...select.options].some((o) => o.value === settings[select.name]))
      select.value = settings[select.name];
    const apply = () => {
      document.documentElement.dataset[select.name] = select.value;
    };
    apply();
    select.addEventListener("change", () => {
      settings[select.name] = select.value;
      store.write("settings", settings);
      apply();
    });
  }
  document.getElementById("openSettings").onclick = () => dialog.showModal();
  for (const node of document.querySelectorAll("[data-label]")) {
    const label = t(node.dataset.label);
    node.setAttribute("aria-label", label);
    node.title = label;
  }
  for (const node of document.querySelectorAll("[data-text]"))
    node.textContent = t(node.dataset.text);
  for (const button of document.querySelectorAll(".close-dialog"))
    button.onclick = () => button.closest("dialog").close();
  const offline = document.getElementById("offline");
  if (
    document.documentElement.hasAttribute("data-built") &&
    "serviceWorker" in navigator
  ) {
    offline.hidden = false;
    function done() {
      offline.textContent = t("Available offline");
      offline.disabled = true;
    }
    if (
      navigator.serviceWorker.controller?.scriptURL ===
      new URL("sw.js", document.baseURI).href
    )
      done();
    offline.onclick = async () => {
      offline.disabled = true;
      offline.textContent = t("Downloading…");
      try {
        const registration = await navigator.serviceWorker.register("./sw.js");
        const worker = registration.installing;
        if (worker)
          await new Promise((resolve, reject) => {
            function check() {
              if (worker.state === "activated" || worker.state === "installed")
                resolve();
              if (worker.state === "redundant")
                reject(new Error("Install failed"));
            }
            worker.addEventListener("statechange", check);
            check();
          });
        done();
      } catch {
        offline.disabled = false;
        offline.textContent = t("Download failed. Retry");
      }
    };
  }
}

export function initReader({ content, itemsById, language, t }) {
  const store = storage();
  initSettings(store, t);
  const bookmarks = () => store.read("bookmarks", []);
  initSearch(itemsById, language, t, bookmarks);
  const bar = document.getElementById("progress");
  let current = null,
    timer;
  const positionKey = "positions-" + language;
  const positions = store.read(positionKey, {});
  const description = document.querySelector('meta[name="description"]');
  const summary = description.content;
  function metadata(text) {
    description.content = text || summary;
    document.querySelector('meta[property="og:title"]').content =
      document.title;
    document.querySelector('meta[property="og:description"]').content =
      description.content;
  }
  function progress() {
    if (!current?.id) return;
    const start = content.getBoundingClientRect().top + window.scrollY;
    const length = start + content.offsetHeight - innerHeight;
    bar.hidden = length <= 0;
    bar.style.transform =
      "scaleX(" + Math.min(1, Math.max(0, scrollY / Math.max(1, length))) + ")";
  }
  function save() {
    clearTimeout(timer);
    if (!current) return;
    if (current.url === location.href)
      history.replaceState({ readingY: current.y }, "");
    if (!current.id) return;
    positions[current.id] = current.y;
    store.write(positionKey, positions);
    if (current.y > 100) store.write("last-" + language, current.id);
  }
  window.addEventListener(
    "scroll",
    () => {
      if (!current || current.url !== location.href) return;
      progress();
      current.y = window.scrollY;

      clearTimeout(timer);
      timer = setTimeout(save, 250);
    },
    { passive: true },
  );
  window.addEventListener("resize", progress);
  window.addEventListener("pagehide", save);
  function leave() {
    save();
    current = null;
    bar.hidden = true;
  }
  function home() {
    current = { id: null, url: location.href, y: window.scrollY };
    metadata();
    const last = itemsById.get(store.read("last-" + language, null));
    if (!last || !positions[last.id]) return;
    const resume = document.createElement("a");
    resume.href = "#" + last.id;
    resume.textContent = t("Continue reading · {title}", { title: last.text });
    content.querySelector(".page-actions")?.before(resume);
  }
  function enter(item, heading) {
    const tools = content.querySelector(".page-tools");
    const actions = tools.querySelector(".page-actions");
    const intro = content.querySelector(
      ":scope > p:not(.translation-notice)",
    )?.textContent;
    metadata(intro?.slice(0, 180));
    const words = content.textContent.trim().split(/\s+/).length;
    if (words >= 400) {
      const time = document.createElement("span");
      time.textContent = t("{minutes} min read", {
        minutes: Math.ceil(words / 200),
      });
      actions.before(time);
    }
    const bookmark = document.createElement("button");
    bookmark.type = "button";
    bookmark.className = "bookmark";
    setToolIcon(bookmark, "bookmark", t("Bookmark"));
    function update() {
      const saved = bookmarks().includes(item.id);
      bookmark.setAttribute("aria-pressed", String(saved));
      bookmark.title = t(saved ? "Bookmarked" : "Bookmark");
    }
    bookmark.onclick = () => {
      const saved = bookmarks();
      store.write(
        "bookmarks",
        saved.includes(item.id)
          ? saved.filter((id) => id !== item.id)
          : [item.id, ...saved],
      );
      update();
    };
    update();
    const share = document.createElement("button");
    share.type = "button";
    share.className = "share";
    setToolIcon(share, "share", t("Share"));
    const feedback = document.createElement("span");
    feedback.setAttribute("role", "status");
    feedback.className = "share-feedback";
    let reset;
    share.onclick = async () => {
      const url = document.documentElement.hasAttribute("data-built")
        ? new URL("share/" + language + "/" + item.id + "/", document.baseURI)
            .href
        : location.href;
      try {
        await copyCode(url);
        clearTimeout(reset);
        setToolIcon(share, "copied", t("Link copied"));
        feedback.textContent = t("Link copied");
        reset = setTimeout(() => {
          setToolIcon(share, "share", t("Share"));
          feedback.textContent = "";
        }, 1800);
      } catch {
        window.prompt(t("Share"), url);
      }
    };
    actions.append(bookmark, share, feedback);
    const y = history.state?.readingY ?? (heading ? null : positions[item.id]);
    if (Number.isFinite(y)) window.scrollTo({ top: y, behavior: "instant" });
    current = { id: item.id, url: location.href, y: window.scrollY };
    progress();
  }
  function jump() {
    if (current) current.url = location.href;
    if (Number.isFinite(history.state?.readingY))
      window.scrollTo({ top: history.state.readingY, behavior: "instant" });
    if (current) current.y = window.scrollY;
    progress();
  }
  return { leave, enter, home, jump };
}
