import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
import { chromium } from "playwright-core";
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
try {
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const base = "http://127.0.0.1:" + server.address().port + "/guide/";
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
  await page.click("#openSearch");
  await page.fill("#searchDialog input", "program");
  await page.waitForSelector(".results a span");
  console.log("Offline navigation and search passed");
} finally {
  await browser.close();
  server.close();
}
