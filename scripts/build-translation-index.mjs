import { mkdir, readdir, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { LANGUAGES } from "../www/scripts/i18n.js";

export async function buildTranslationIndex(guide) {
  const directory = "docs/translations";
  const index = {};
  for (const language of Object.keys(LANGUAGES).filter(
    (code) => code !== "en",
  )) {
    const files = await readdir(join(directory, language), {
      recursive: true,
    }).catch((error) => {
      if (error.code === "ENOENT") return [];
      throw error;
    });
    index[language] = files
      .filter((file) => file.endsWith(".md"))
      .map((file) => file.replaceAll("\\", "/"))
      .map((file) => (file === "home.md" ? "README.md" : `docs/${file}`))
      // Translation folders can also contain contributor notes.
      .filter((path) => existsSync(path))
      .sort();
  }

  const output = join(guide, "docs/translations");
  await mkdir(output, { recursive: true });
  await writeFile(
    join(output, "availability.json"),
    JSON.stringify(index) + "\n",
  );
}
