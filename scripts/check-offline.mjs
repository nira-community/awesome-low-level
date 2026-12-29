import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
import { chromium } from "playwright-core";
import { editorService } from "./editor-service.mjs";
import { mockHost } from "../tests/mock-host.mjs";
import { REPO, repository } from "../www/scripts/config.js";
const root = resolve("dist");
const types = {
  ".html": "text/html",
  ".md": "text/markdown",
  ".css": "text/css",
  ".js": "text/javascript",
  ".json": "application/json",
};
// A real loopback origin lets the service worker make its own requests.
const server = createServer(async (req, res) => {
  try {
    const path = new URL(req.url, "http://localhost").pathname;
    if (!path.startsWith("/guide/")) throw new Error("Outside test site");
    const file = resolve(root, path.slice(7) || "index.html");
    if (!file.startsWith(root + sep)) throw new Error("Invalid path");
    const body = await readFile(file);
    res.setHeader(
      "Content-Type",
      (types[extname(file)] || "application/octet-stream") + "; charset=utf-8",
    );
    res.end(body);
  } catch {
    res.writeHead(404).end();
  }
});
const browser = await chromium.launch({
  channel: process.platform === "win32" ? "msedge" : "chrome",
});
const service = createServer();
try {
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const base = "http://127.0.0.1:" + server.address().port + "/guide/";
  await new Promise((resolve) => service.listen(0, "127.0.0.1", resolve));
  const editor = "http://127.0.0.1:" + service.address().port;
  const { request, writes } = mockHost(
    REPO.provider,
    await readFile("README.md", "utf8"),
  );
  editorService(
    {
      SITE_ORIGIN: new URL(base).origin,
      EDITOR_ORIGIN: editor,
      OAUTH_CLIENT_ID: "test",
      OAUTH_CLIENT_SECRET: "only-for-tests",
    },
    REPO,
    request,
    service,
  );
  const contributor = await browser.newPage();
  contributor.setDefaultTimeout(6000);
  await contributor.context().route("https://**/*", (route) => route.abort());
  await contributor
    .context()
    .route(repository.origin + "/login/oauth/authorize**", (route) => {
      const auth = new URL(route.request().url());
      return route.fulfill({
        status: 302,
        headers: {
          Location:
            editor +
            "/callback?code=test&state=" +
            auth.searchParams.get("state"),
        },
      });
    });
  await contributor.route(base, async (route) => {
    const html = await readFile("dist/index.html", "utf8");
    const body = html
      .replace(/form-action [^;]+;/, "form-action " + editor + "/start;")
      .replace(
        /id="proposal" (hidden|action="[^"]+")/,
        'id="proposal" action="' + editor + '/start"',
      );
    await route.fulfill({ contentType: "text/html", body });
  });
  await contributor.goto(base);
  await contributor.click("#wiki-home-title .edit-section");
  const field = contributor.locator("#draft");
  await field.fill((await field.inputValue()) + "\n\nTest proposal");
  const pending = contributor.waitForEvent("popup");
  await contributor.click("#proposeEdit");
  const popup = await pending;
  popup.setDefaultTimeout(6000);
  await popup.click("a");
  await popup.waitForSelector("pre");
  assert.equal(writes.length, 0);
  await popup.click("button");
  await popup.waitForSelector('a[href$="/77"]');
  assert.equal(writes.length, 3);
  await contributor.context().close();
  console.log(
    "Editor browser handoff passed with simulated sign-in and repository",
  );
  const page = await browser.newPage();
  page.setDefaultTimeout(12000);
  await page.route("https://**/*", (r) => r.abort());
  await page.goto(base + "share/ta/how-to-refer-/index.html");
  await page.waitForURL(base + "?lang=ta#how-to-refer-");
  await page.waitForSelector("#how-to-refer-");
  await page.goto(base);
  await page.click("#openSettings");
  await page.click("#offline");
  await page.waitForFunction(() => navigator.serviceWorker.controller);
  await page.context().setOffline(true);
  await page.goto(base + "?lang=ta#how-to-refer-");
  await page.waitForSelector("#content:not([aria-busy]) .view-title");
  assert.equal(await page.locator("html").getAttribute("lang"), "ta");
  await page.selectOption("#languageSelect", "en");
  await page.waitForSelector('html[lang="en"] .view-title .edit-section svg');
  await page.click(".view-title .edit-section");
  await page.waitForSelector("#editor[open]");
  await page.keyboard.press("Escape");
  await page.click("#openSearch");
  await page.fill("#searchDialog input", "program");
  await page.waitForSelector(".results a span");
  console.log("Offline navigation and search passed");
} finally {
  await browser.close();
  service.close();
  server.close();
}
