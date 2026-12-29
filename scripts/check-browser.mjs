import assert from "node:assert/strict";
import { repository } from "../www/scripts/config.js";
import { LANGUAGES, translatedPath } from "../www/scripts/i18n.js";
import { chromium } from "playwright-core";
import { existsSync } from "node:fs";
import { resolve, sep } from "node:path";

const browser = await chromium.launch({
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
  const englishPaths = new Map();
  const translations = Object.keys(LANGUAGES).filter((lang) => lang !== "en");
  for (const lang of ["en", ...translations]) {
    await page.goto(base + "?lang=" + lang);
    await page.waitForSelector("#wiki-home-title");
    const ids = await page
      .locator("#toc a")
      .evaluateAll((links) => links.map((a) => a.hash.slice(1)));
    assert(ids.includes("how-to-refer-"));
    await page.waitForSelector("#cmStats b");
    assert.equal(await page.locator("#cmStats b").count(), 3);
    assert.equal(
      await page.locator(".cm-more").getAttribute("href"),
      repository.contributors,
    );
    assert.equal(
      await page.locator("#cmAvatars a").first().getAttribute("href"),
      repository.origin + "/reader",
    );
    for (const key of ["url", "issue", "contribute"]) {
      for (const link of await page
        .locator("a[data-repository=" + key + "]")
        .all())
        assert.equal(await link.getAttribute("href"), repository[key]);
    }
    assert(
      (await page.locator(".source-link").textContent()).includes(
        repository.host,
      ),
    );
    assert.equal(await page.locator("#languageSelect").inputValue(), lang);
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
      if (lang === "en") englishPaths.set(id, source);
      const english = englishPaths.get(id);
      const localized = translatedPath(english, lang);
      const fallback = lang !== "en" && !existsSync(localized);
      assert.equal(source, fallback ? english : localized, lang + " " + id);
      assert.equal((await title.getAttribute("lang")) === "en", fallback);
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
  blockLibrary = true;
  await page.goto(base + "?lang=en#roadmap");
  await page.waitForSelector("#retry");
  assert.equal(await page.locator("#content a").count(), 1);
  assert.equal(await page.locator("#content .view-title").count(), 0);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
