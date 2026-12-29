# Awesome Low Level Website

The wiki is a static HTML, CSS and JavaScript site hosted on GitHub Pages. It renders the Markdown learning guide directly, and needs no backend. The source preview works without installing packages.

## Run locally

From the repository root, run:

```sh
python -m http.server 8000
```

Open [localhost:8000/www/](http://localhost:8000/www/). This preview loads libraries from CDNs. The production build serves the same libraries locally. Fonts and external media still need a network connection.

## Project structure

| Path | Purpose |
| --- | --- |
| [README.md](../README.md) | Wiki navigation |
| [docs/](../docs/) | Learning content and translations |
| [www/index.html](index.html) | Page structure |
| [main.js](scripts/main.js) | Site startup and guide initialization |
| [router.js](scripts/router.js) and [navigation.js](scripts/navigation.js) | Hash changes, headings, breadcrumbs and paging |
| [content.js](scripts/content.js) and [cache.js](scripts/cache.js) | Translation fallback, request limits and cached sections |
| [markdown.js](scripts/markdown.js) | Sanitized Markdown, links and highlighting |
| [creators.js](scripts/creators.js) and [creators/](scripts/creators/) | Directory UI, search and metadata shared with deployment |
| [i18n.js](scripts/i18n.js) and [locales/](scripts/locales/) | Language selection and UI strings |
| [tests/](../tests/) | Node regression tests |
| [www/style/](style/) | Theme and layout |
| [scripts/refresh-creator-tags.mjs](../scripts/refresh-creator-tags.mjs) | YouTube metadata |
| [deploy.yml](../.github/workflows/deploy.yml) | Deployment |

## Add content

Add Markdown pages under `docs/` and link them in the root README's table of contents. Preserve the existing indentation and update any affected links. When renaming a navigation label, keep its original value in `ORIGINAL_LABELS` in [toc.js](scripts/toc.js) to preserve existing URLs.

### Translations

English is the source of truth. Translations mirror the English paths under `docs/translations/<language>/`, with `home.md` for the homepage and an optional `labels.json` for navigation labels. Missing translations fall back to English. Keep code and link destinations intact when translating.

Deployment generates an availability index from the translation files. Hindi includes English drafts. When a Hindi page is translated, add its English source path to `hindiPages` in [translations.js](scripts/translations.js). Local previews and deployment use the same list. Unpublished pages show the current English text and link to its source.

| Language | Status |
| --- | --- |
| English (`en`) | Original, complete |
| Tamil (`ta`) | Fully translated |
| Hindi (`hi`) | Homepage and selected sections available |

### Recommended creators

Add a YouTube handle to [recommended-creators.md](../docs/recommended-creators.md):

```md
- <https://www.youtube.com/@example>
```

Metadata is retrieved automatically during deployment.

## Deployment

[GitHub Actions](../.github/workflows/deploy.yml) prepares the guide and metadata, then publishes `dist/` to GitHub Pages. The optional `YOUTUBE_API_KEY` Actions secret is used to refresh creator metadata. Generated guide files and metadata should not be committed.

## Check changes

Use Node 22.13 or newer and run these from the repository root.

```sh
npm ci --ignore-scripts
npm run check
npm run test:browser
```

The first check runs ESLint, Prettier, unit tests and guide validation. It checks local Markdown destinations, label paths, UI placeholders and links missing from published translations. Pull requests also report English edits whose translations may need review. Remote links are not fetched.

The browser check builds `dist/` and uses installed Edge on Windows or Chrome elsewhere. Set `BROWSER_CHANNEL` to `msedge` or `chrome` to override it. It checks every route at phone width, runs sample accessibility audits and exercises retries, navigation and previews with mocked network responses. Timings include simulated Markdown latency.

Use `npm run format` to format JavaScript. Use `npm run build` to create the Pages artifact without publishing it. The build copies the pinned browser libraries and licenses, generates the translation index and versions assets in the output directory.

Preview affected pages locally before opening a pull request. Check navigation, links, translations and mobile layout as appropriate. See the [contribution guidelines](../CONTRIBUTING.md).
