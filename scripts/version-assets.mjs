import { readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// Run on the Pages artifact only. Each module URL carries the same version,
// including lazy imports and the modules that request generated metadata.
const version = process.argv[2];
if (!/^\d+-\d+$/.test(version))
  throw new Error("Expected a run ID and attempt number");

async function versionReferences(file, pattern) {
  const text = await readFile(file, "utf8");
  const updated = text.replace(pattern, "$1?v=" + version);
  if (updated !== text) await writeFile(file, updated);
}

await versionReferences(
  "www/index.html",
  /((?:src|href)="(?:style|scripts)\/[^"?]+\.(?:js|css))(?=")/g,
);
const scripts = "www/scripts";
for (const file of await readdir(scripts, { recursive: true })) {
  if (file.endsWith(".js")) {
    await versionReferences(
      join(scripts, file),
      /((?:from\s+|import\s*(?:\(\s*)?)["']\.\.?\/[\w./-]+\.js)(?=["'])/g,
    );
  }
}
