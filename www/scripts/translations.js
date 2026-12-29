// Hindi includes English drafts. Publish only reviewed translations.
const hindiPages = new Set([
  "README.md",
  "docs/recommended-creators.md",
  "docs/fundamentals/c/README.md",
  "docs/fundamentals/c/expectations.md",
  "docs/fundamentals/low-level-programming.md",
  "docs/fundamentals/low-level-vs-systems/README.md",
  "docs/fundamentals/low-level-vs-systems/where-they-overlap.md",
  "docs/fundamentals/low-level-vs-systems/why-we-stop-at-embedded.md",
]);

export function isPublished(language, path) {
  return language !== "hi" || hindiPages.has(path);
}
