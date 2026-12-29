import assert from "node:assert/strict";
import { repository } from "../www/scripts/config.js";
import { LANGUAGES, translatedPath } from "../www/scripts/i18n.js";
import { chromium, firefox, webkit } from "playwright-core";
import { existsSync } from "node:fs";
import { resolve, sep } from "node:path";

const engine = { firefox, webkit }[process.env.BROWSER_CHANNEL];
const browser = engine
  ? await engine.launch()
  : await chromium.launch({
      channel:
        process.env.BROWSER_CHANNEL ||
        (process.platform === "win32" ? "msedge" : "chrome"),
    });
const root = resolve(process.argv[2] || "dist");
const origin = "http://localhost";
const base = origin + "/wiki/index.html";
try {
  const page = await browser.newPage({ reducedMotion: "reduce" });
  page.setDefaultTimeout(6000);
  const errors = [];
  page.on("pageerror", (error) => {
    console.error(error);
    errors.push(error.message);
  });
  await page.addInitScript({ path: "node_modules/axe-core/axe.min.js" });
  await page.addInitScript(() => {
    window.aborts = 0;
    const fetch = window.fetch;
    window.fetch = (url, options) => {
      options?.signal?.addEventListener("abort", () => window.aborts++);
      return fetch(url, options);
    };
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: async (text) => (window.copied = text) },
    });
  });
  let blockLibrary = false,
    failedPath,
    delay = 50,
    peak = 0,
    active = 0;
  await page.route("**/*", async (route) => {
    const url = new URL(route.request().url());

    if (blockLibrary && url.pathname.endsWith("/purify.min.js"))
      return route.abort();
    if (url.origin !== origin) {
      if (url.hostname === "en.wikipedia.org")
        return route.fulfill({ json: { title: "Test", extract: "Example" } });
      return route.abort();
    }
    const path = decodeURIComponent(url.pathname.slice("/wiki/".length));
    if (failedPath && path.endsWith(failedPath)) {
      failedPath = null;
      return route.fulfill({ status: 404 });
    }
    if (path.endsWith("community.json"))
      return route.fulfill({
        json: {
          source: repository.fileBase,
          stats: { stars: 12, forks: 3, watching: 2 },
          contributors: [
            {
              login: "reader",
              profile: repository.origin + "/reader",
              avatar: repository.origin + "/avatar.png",
            },
          ],
          history: { docs: "2026-01-01" },
        },
      });
    if (path.endsWith("creator-tags.json"))
      return route.fulfill({
        json: {
          fetchedAt: new Date().toISOString(),
          creators: {
            "3blue1brown": { name: "Test", tags: ["C"] },
            acerola_t: { name: "Other", tags: ["Audio"] },
          },
        },
      });
    const file = resolve(root, path);
    if (!file.startsWith(root + sep) || !existsSync(file))
      return route.fulfill({ status: 404 });
    if (file.endsWith(".md")) {
      peak = Math.max(peak, ++active);
      await new Promise((r) => setTimeout(r, delay));
      active--;
    }
    return route.fulfill({ path: file });
  });
  async function audit() {
    const issues = await page.evaluate(async () => {
      const { violations } = await window.axe.run(document, {
        runOnly: {
          type: "tag",
          values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
        },
      });
      return violations.map((v) => [
        v.id,
        v.nodes.length,
        v.nodes[0].target,
        v.nodes[0].failureSummary,
      ]);
    });
    assert.deepEqual(issues, []);
  }
  const ready = () =>
    page.waitForSelector("#content:not([aria-busy=true]) .view-title");
  const nav = async (id) => {
    await page.evaluate((hash) => (location.hash = hash), id);
    await page.waitForSelector(
      '#content:not([aria-busy=true]) > .view-title[id="' + id + '"]',
    );
  };
  await page.goto(base + "#roadmap");
  await page.waitForSelector("#roadmap");
  const first = await page.evaluate(() => performance.now());
  const initialWidth = await page
    .locator("#content")
    .evaluate((el) => el.clientWidth);
  await ready();
  assert.equal(
    await page.locator("#content").evaluate((el) => el.clientWidth),
    initialWidth,
  );
  assert(peak <= 6);
  assert.equal(await page.locator("#content #roadmap").count(), 1);
  console.log({
    first,
    complete: await page.evaluate(() => performance.now()),
    peak,
  });
  assert.equal(
    await page.locator(".page-edit").getAttribute("href"),
    repository.editBase + "docs/roadmap/README.md",
  );
  await page.waitForSelector(".meta a");
  assert.equal(
    await page.locator(".meta a").getAttribute("href"),
    repository.historyBase + "docs",
  );
  await audit();
  delay = 0;
  const edit = page.locator("#roadmap .edit-section");
  assert.equal(
    await edit.getAttribute("aria-label"),
    "Edit section here — Roadmap",
  );
  assert.equal(
    await page.locator(".page-edit").getAttribute("aria-label"),
    "Edit full file on " + repository.host,
  );
  assert.equal(await page.locator(".page-actions .tool-icon svg").count(), 3);
  await edit.click();
  const draft = page.locator("#draft");
  assert((await draft.inputValue()).startsWith("# Roadmap"));
  await audit();
  const revision = "# Roadmap\n\n**Example** <script>throw Error()</script>";
  await draft.fill(revision);
  await page.waitForSelector("#draftOutput strong");
  assert.equal(await page.locator("#draftOutput script").count(), 0);
  await page.click("#changesTab");
  assert((await page.locator("#draftOutput .added").count()) > 0);
  const panes = await page.locator("#editor").evaluate((el) => {
    const left = el.querySelector("#draft").getBoundingClientRect(),
      right = el.querySelector("#draftOutput").getBoundingClientRect();
    return (
      left.height > innerHeight * 0.6 &&
      left.height === right.height &&
      left.top === right.top &&
      el.scrollHeight <= el.clientHeight + 1 &&
      getComputedStyle(el).borderRadius === "0px"
    );
  });
  assert(panes, "Aligned, square editor panes");
  await page.keyboard.press("Escape");
  await page.reload();
  await ready();
  await edit.click();
  assert.equal(await draft.inputValue(), revision);
  await page.keyboard.press("Escape");
  await page.evaluate(() => {
    const key = Object.keys(localStorage).find((k) =>
      k.startsWith("nira:draft:"),
    );
    localStorage.setItem(
      key,
      JSON.stringify({
        ...JSON.parse(localStorage.getItem(key)),
        original: "older version",
      }),
    );
  });
  await edit.click();
  assert.equal(
    await page.locator("#changesTab").getAttribute("aria-pressed"),
    "true",
  );
  page.once("dialog", (alert) => alert.accept());
  await page.click("#discardDraft");
  assert.notEqual(await draft.inputValue(), revision);
  await page.keyboard.press("Escape");
  const child = page.locator("#content > [data-source-path]").nth(1);
  await child.locator(".edit-section").click();
  assert.equal(
    await page.locator("#proposal [name=path]").inputValue(),
    await child.getAttribute("data-source-path"),
  );
  await page.keyboard.press("Escape");
  const outline = page.locator(".article-nav details");
  assert(await outline.evaluate((el) => el.open));
  const nested = outline.locator('a[href*="/section/"]').first();
  const hash = await nested.getAttribute("href");
  const target = hash.split("/section/")[1];
  await nested.click();
  await page.waitForFunction((id) => document.activeElement.id === id, target);
  await page.waitForSelector('.article-nav [aria-current="location"]');
  await page.reload();
  await ready();
  assert.equal(await page.evaluate(() => document.activeElement.id), target);
  assert.equal(await page.locator(".view-title").getAttribute("id"), "roadmap");
  assert.equal(
    await page.locator('.permalink[href="' + hash + '"]').count(),
    1,
  );
  assert((await page.locator(".code-language").count()) > 0);
  await page.locator(".code-copy").first().click();
  assert(
    await page.evaluate(
      () => window.copied === document.querySelector("pre code").textContent,
    ),
  );
  await page
    .locator(".image-expand")
    .first()
    .evaluate((button) => button.click());
  await page.waitForSelector("dialog[open]");
  await page.keyboard.press("Escape");
  await page.waitForSelector("dialog[open]", { state: "hidden" });
  await page.locator("a.wiki-term").first().hover();
  await page.waitForSelector(".wiki-preview-title");
  await page.keyboard.press("Escape");
  await page.waitForSelector(".wiki-preview.show", { state: "hidden" });
  await page.keyboard.press("Tab");
  await page.locator("a.wiki-term").first().focus();
  await page.waitForSelector(".wiki-preview.show");
  await page.keyboard.press("Escape");
  await nav("recommended-creators");
  await page.fill(".creator-directory input", "Test");
  assert.equal(await page.locator(".creator-grid > :visible").count(), 1);
  await audit();
  failedPath = "about.md";
  await page.evaluate(() => (location.hash = "why-we-made-this-"));
  await page.click("#retry");
  await ready();
  await page.goBack();
  await page.waitForSelector(".creator-directory");
  await page.goto(base + "?lang=hi");
  await page.waitForSelector("#wiki-home-title");
  const contents = page.locator("#tocBox");
  const community = page.locator("#community");
  const brand = page.locator(".brand-icon");
  await brand.evaluate((image) => image.decode());
  assert.equal(
    await brand.getAttribute("src"),
    await page.locator('link[rel="icon"]').getAttribute("href"),
  );
  await page.waitForSelector("#cmStats b");
  const initial = await contents.boundingBox();
  const card = await community.boundingBox();
  assert(initial.width > card.width);
  assert.equal(initial.height, card.height);
  await page.click("#tocExpandAll");
  assert((await contents.boundingBox()).height > initial.height);
  assert((await community.boundingBox()).height <= card.height);
  await page.click("#tocExpandAll");
  await audit();
  delay = 200;
  const started = page.waitForRequest((req) =>
    req.url().includes("getting-started/README.md"),
  );
  await page.evaluate(() => (location.hash = "how-to-refer-"));
  await started;
  const before = await page.evaluate(() => window.aborts);
  await nav("why-we-made-this-");
  assert((await page.evaluate(() => window.aborts)) > before);
  delay = 0;
  await page.setViewportSize({ width: 375, height: 812 });
  async function switchLanguages(home) {
    for (const lang of ["ta", "en", "hi", "en"]) {
      await page.selectOption("#languageSelect", lang);
      await page.waitForSelector(
        `html[lang="${lang}"] #content:not([aria-busy]) ${home ? "#wiki-home-title" : ".view-title"} .edit-section svg`,
      );
      const missing = await page
        .locator("#content > :is(h1,h2,h3,h4,h5,h6)")
        .evaluateAll((headings) =>
          headings
            .filter((h) => {
              const icons = h.querySelectorAll(".edit-section svg");
              return (
                icons.length !== 1 ||
                !icons[0].getBoundingClientRect().width ||
                getComputedStyle(icons[0]).visibility === "hidden"
              );
            })
            .map((h) => h.id),
        );
      assert.deepEqual(missing, []);
      await page.locator("#content .edit-section").first().click();
      await page.waitForSelector("#editor[open]");
      await page.keyboard.press("Escape");
    }
  }
  await page.goto(base + "?lang=en#roadmap");
  await ready();
  await switchLanguages(false);
  await page.goto(base + "?lang=en");
  await page.waitForSelector("#wiki-home-title");
  await switchLanguages(true);
  await page.goBack();
  await page.waitForSelector(
    'html[lang="hi"] #wiki-home-title .edit-section svg',
  );
  assert.equal(await page.inputValue("#languageSelect"), "hi");
  await page.goForward();
  await page.waitForSelector(
    'html[lang="en"] #wiki-home-title .edit-section svg',
  );
  assert.equal(await page.inputValue("#languageSelect"), "en");
  const englishPaths = new Map();
  const translations = Object.keys(LANGUAGES).filter((lang) => lang !== "en");
  for (const lang of ["en", ...translations]) {
    await page.goto(base + "?lang=" + lang);
    await page.waitForSelector("#wiki-home-title");
    await page.click("#wiki-home-title .edit-section");
    assert(!(await draft.inputValue()).includes("## Table of Contents"));
    await page.click("#previewTab");
    assert(await page.isVisible("#draftOutput"));
    assert(!(await draft.isVisible()));
    await page.click("#writeTab");
    assert(await draft.isVisible());
    assert(
      await page
        .locator("#editor")
        .evaluate((el) => el.scrollWidth <= el.clientWidth),
    );
    await page.keyboard.press("Escape");
    const ids = await page
      .locator("#toc a")
      .evaluateAll((links) => links.map((a) => a.hash.slice(1)));
    assert(ids.includes("how-to-refer-"));
    await page.waitForSelector("#cmStats b");
    assert.equal(await page.locator("#cmStats b").count(), 3);
    const avatars = await page.locator("#cmAvatars").boundingBox();
    const website = page.locator("#community .cm-website");
    assert((await website.boundingBox()).y >= avatars.y + avatars.height);
    assert.equal(
      await website.getAttribute("href"),
      "https://nira-community.github.io/web/",
    );
    assert.equal(
      await page.locator(".cm-more").getAttribute("href"),
      repository.contributors,
    );
    assert.equal(
      await page.locator("#cmAvatars a").first().getAttribute("href"),
      repository.origin + "/reader",
    );
    assert.equal(
      await page.locator("#community a[data-repository]").count(),
      1,
    );
    for (const link of await page.locator('a[data-repository="url"]').all())
      assert.equal(await link.getAttribute("href"), repository.url);
    assert(
      (await page.locator(".source-link").textContent()).includes(
        repository.host,
      ),
    );
    assert.equal(await page.locator("#languageSelect").inputValue(), lang);
    const mobileContents = await contents.boundingBox();
    assert(
      (await community.boundingBox()).y >=
        mobileContents.y + mobileContents.height,
    );
    await page.click("#tocExpandAll");
    assert.equal(await page.locator("#toc a:visible").count(), ids.length);
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      lang + " contents overflow",
    );
    await page.click("#tocExpandAll");
    let deepLink = false;
    for (const id of ids) {
      await nav(id);
      const title = page.locator("#content > .view-title");
      const source = await title.getAttribute("data-source-path");
      if (id === "how-to-refer-") {
        await title.locator(".edit-section").click();
        assert.equal(
          await page.locator("#proposal [name=path]").inputValue(),
          source,
        );
        await page.keyboard.press("Escape");
      }
      if (lang === "en") englishPaths.set(id, source);
      const english = englishPaths.get(id);
      const localized = translatedPath(english, lang);
      const fallback = lang !== "en" && !existsSync(localized);
      assert.equal(source, fallback ? english : localized, lang + " " + id);
      assert.equal((await title.getAttribute("lang")) === "en", fallback);
      const notices = await page.evaluate(() => {
        const sources = [
          ...document.querySelectorAll("#content > [data-source-path]"),
        ];
        return {
          expected: sources.filter(
            (node, i) => node.lang === "en" && sources[i - 1]?.lang !== "en",
          ).length,
          actual: document.querySelectorAll("#content > .translation-notice")
            .length,
        };
      });
      assert.equal(
        notices.actual,
        lang === "en" ? 0 : notices.expected,
        lang + " " + id,
      );

      if (id === "how-to-refer-") {
        assert.equal(await outline.evaluate((el) => el.open), false);
        await outline.locator("summary").click();
        const firstLink = outline.locator("a").first();
        const href = await firstLink.getAttribute("href");
        await firstLink.click();
        await page.waitForFunction((hash) => location.hash === hash, href);
        assert.equal(await outline.evaluate((el) => el.open), false);
      }
      if (!deepLink) {
        const anchor = await page.evaluate(
          () => document.querySelector('#content [id*="/heading-"]')?.id,
        );
        if (anchor?.startsWith(id + "/")) {
          await page.evaluate((hash) => (location.hash = hash), anchor);
          await page.waitForFunction(
            (hash) => document.activeElement.id === hash,
            anchor,
          );
          deepLink = true;
        }
      }
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        lang + " overflow: " + id,
      );
    }
    assert(deepLink);
    console.log(lang, ids.length, "routes");
  }
  await page.goto(base + "#roadmap");
  await ready();
  await page.click(".bookmark");
  await page.click(".share");
  await page.waitForFunction(() =>
    window.copied?.endsWith("/share/en/roadmap/"),
  );
  assert(
    await page
      .locator(".page-tools")
      .getByText(/min read/)
      .count(),
  );
  await page.click("#openSettings");
  await page.selectOption('[name="theme"]', "light");
  await page.selectOption('[name="size"]', "large");
  await page.selectOption('[name="measure"]', "narrow");
  await page.keyboard.press("Escape");
  await page.reload();
  await ready();
  await audit();
  assert.equal(await page.locator("html").getAttribute("data-theme"), "light");
  assert.equal(
    await page.locator(".bookmark").getAttribute("aria-pressed"),
    "true",
  );
  await page.keyboard.press("Control+k");
  await page.waitForSelector(".results a[href='#roadmap']");
  await page.fill("#searchDialog input", "registers");
  await page.waitForSelector(".results a span");
  await page.keyboard.press("Enter");
  await page.waitForSelector("#searchDialog", { state: "hidden" });
  await ready();
  await nav("how-to-refer-");
  await page.evaluate(() => window.scrollTo(0, 650));
  await page.waitForFunction(() => window.scrollY >= 600);
  await page.waitForTimeout(350);
  await nav("why-we-made-this-");
  await page.goBack();
  await page.waitForSelector("#how-to-refer-");
  await page.waitForFunction(() => window.scrollY >= 600);
  await page.emulateMedia({ media: "print" });
  assert.equal(await page.locator(".topbar").isVisible(), false);
  await page.emulateMedia({ media: "screen" });
  await page.goto(base + "?lang=en");
  await page.waitForSelector(".hub");
  await page.evaluate(() => window.scrollTo(0, 350));
  await page.waitForFunction(() => window.scrollY === 350);
  await page.waitForTimeout(350);
  await nav("roadmap");
  await page.goBack();
  await page.waitForFunction(() => window.scrollY === 350);
  blockLibrary = true;
  await page.goto(base + "?lang=en&retry=1#roadmap");
  await page.waitForSelector("#retry");
  assert.equal(await page.locator("#content a").count(), 1);
  assert.equal(await page.locator("#content .view-title").count(), 0);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
