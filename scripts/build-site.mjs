import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
import { buildTranslationIndex } from "./build-translation-index.mjs";
import { buildReading } from "./build-reading.mjs";
import { versionAssets } from "./version-assets.mjs";
import { checkedOrigin } from "./editor-service.mjs";

const version = process.env.SITE_VERSION || String(Date.now());
const root = "dist";
const guide = root + "/guide";
await mkdir(guide, { recursive: true });
for (const dir of ["assets", "scripts", "style"]) {
  await cp("www/" + dir, root + "/" + dir, { recursive: true });
}
for (const name of ["creator-tags", "community"])
  await cp(
    "www/data/" + name + ".json",
    root + "/data/" + name + ".json",
  ).catch((error) => {
    if (error.code !== "ENOENT") throw error;
  });
await cp("README.md", guide + "/README.md");
await cp("docs", guide + "/docs", { recursive: true });
await buildTranslationIndex(guide);

// Keep the no-install preview, but publish pinned, same-origin scripts.
const libraries = [
  ["marked", "marked.min.js", "LICENSE.md"],
  ["dompurify", "dist/purify.min.js", "LICENSE"],
  ["@highlightjs/cdn-assets", "highlight.min.js", "LICENSE"],
];
let html = await readFile("www/index.html", "utf8");
if (process.env.EDITOR_ORIGIN) {
  const origin = checkedOrigin(process.env.EDITOR_ORIGIN);
  html = html
    .replace("form-action 'none'", "form-action " + origin + "/start")
    .replace(
      'id="proposal" hidden',
      'id="proposal" action="' + origin + '/start"',
    );
}
for (const [pkg, entry, license] of libraries) {
  const file = entry.split("/").pop();
  const dir = "node_modules/" + pkg;
  const url = html
    .match(/https:\/\/[^" ]+/g)
    .find((url) => url.endsWith("/" + file));
  if (!url) throw new Error("Missing script tag for " + file);
  await cp(dir + "/" + entry, root + "/vendor/" + file);
  await cp(dir + "/" + license, root + "/vendor/" + file + ".LICENSE.txt");
  html = html.replace(url, "vendor/" + file);
}
html = html.replace('<html lang="en">', '<html lang="en" data-built>');
html = html.replace(/script-src [^;]+;/, "script-src 'self';");
await writeFile(root + "/index.html", html);
await versionAssets(root, version);

await buildReading(root, version);
