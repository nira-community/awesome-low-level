# Contributing

Corrections, clearer explanations, useful resources and website improvements are all welcome. Choose the section that matches your change.

- [Contributing to the content](#contributing-to-the-content)
- [Contributing to the website](#contributing-to-the-website)

## Contributing to the content

On the website, select the pencil beside a heading to edit the Markdown up to the next heading. Check the file path, especially when a translation falls back to English.

1. Write your edit and review **Preview** and **Changes**. Drafts stay in your browser when local storage is available.
2. If sign-in is available, select **Propose changes** to send the original section and draft to the editor service. Authorize the repository host, review the account, file and changes, then select **Create pull request**. This creates a fork if needed and commits your change to a new branch.
3. When sign-in is unavailable, copy the Markdown and select the file path at the top of the editor. Check for newer edits, replace only the matching section including its heading, and submit a pull request on the repository host.

Once you have verified your pull request, you can discard the local draft. A maintainer reviews the proposal before it appears in the guide.

For larger changes, find the page in the [table of contents](README.md#table-of-contents) and edit its Markdown file in [docs/](docs/) directly.

### Writing guidelines

Write for a programmer who is new to the topic. Explain why something works, give a practical example when it helps and mention any important limitations.

- Use natural English and standard technical terms.
- Follow the surrounding Markdown style and heading levels.
- Link important technical terms to Wikipedia on first mention. Use relative links for other guide pages.
- Use blockquotes (`>`) for additional notes.
- Avoid repetition and trailing horizontal rules.

### Adding or updating pages

Start each new page with a heading. Add it to the [root README](README.md#table-of-contents), matching the indentation of neighboring entries. The website uses that indentation to group pages.

For a section with several pages, put the introduction in a `README.md` and its child pages in the same directory. See [Getting Started](docs/getting-started/) for an example.

When moving or renaming a page, update its table of contents entry and any links to it. To keep bookmarks working when a navigation label changes, record the original label under the page’s current path in `ORIGINAL_LABELS` in [toc.js](www/scripts/toc.js). Keep any earlier label already recorded there.

### Recommending resources

Prefer free, accurate resources that teach something relevant to the page. Check for duplicates, avoid promotional material and arrange links in a useful learning order.

Add a direct link under **Resources**.

```md
- **[Resource Name](https://example.com/)**
```

To recommend a YouTube channel, add its handle in alphabetical order to [Recommended Creators](docs/recommended-creators.md). The website fetches channel details automatically.

```md
- <https://www.youtube.com/@example>
```

### Translations

Translate from the current English page and follow the [translation guidelines](docs/translations/GUIDELINES.md). Write naturally and preserve the technical meaning, code and link destinations.

Save the completed page under `docs/translations/<language-code>/`, keeping the same path it has under `docs/`. The website detects translations automatically and shows the English original when a file is missing.

## Contributing to the website

### Getting started

Follow the [local preview instructions](www/README.md#run-locally). The page structure is in [index.html](www/index.html), behavior in [scripts/](www/scripts/) and styles in [style/](www/style/).

### Development guidelines

- Follow the existing module structure and keep each change focused.
- Reuse existing code where practical. Explain why any new dependency is needed.
- Preserve existing URLs, keyboard navigation and layouts on small screens.
- Put translated interface text in [locales/](www/scripts/locales/).
- Update relevant documentation when behavior changes. Leave generated files and metadata out of commits.

### Testing

Use the [development commands](www/README.md#development) to run the checks. Add or update tests for changed behavior.

For interface changes, run the browser tests and preview the affected pages on desktop and mobile. Check keyboard controls and language switching where relevant.

## Using AI

Write guide explanations yourself and make sure you understand the subject. AI can help with grammar and clarity, but avoid submitting entire AI-generated sections. Review and verify any AI-assisted changes before submitting them.

## Submitting a pull request

- Keep the pull request focused and explain what changed and why.
- Check technical accuracy, spelling, formatting and links.
- Mention what you previewed or tested and any limitations reviewers should know about.
