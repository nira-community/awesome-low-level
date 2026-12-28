# Awesome Low Level Website

The wiki is a static HTML, CSS and JavaScript site hosted on GitHub Pages. It renders the Markdown learning guide directly, so there is no package installation or backend to maintain.

## Run locally

From the repository root, run:

```sh
python -m http.server 8000
```

Open [localhost:8000/www/](http://localhost:8000/www/). An internet connection is needed for the browser libraries and external assets.

## Project structure

| Path | Purpose |
| --- | --- |
| [README.md](../README.md) | Wiki navigation |
| [docs/](../docs/) | Learning content and translations |
| [www/index.html](index.html) | Page structure |
| [www/scripts/](scripts/) | Markdown rendering, navigation and other features |
| [www/style/](style/) | Theme and layout |
| [scripts/refresh-creator-tags.mjs](../scripts/refresh-creator-tags.mjs) | YouTube metadata |
| [deploy.yml](../.github/workflows/deploy.yml) | Deployment |

## Add content

Add Markdown pages under `docs/` and link them in the root README's table of contents. Preserve the existing indentation and update any affected links. When renaming a navigation label, keep its original value in `ORIGINAL_LABELS` in [toc.js](scripts/toc.js) to preserve existing URLs.

### Translations

English is the source of truth. Translations mirror the English paths under `docs/translations/<language>/`, with `home.md` for the homepage and an optional `labels.json` for navigation labels. Missing translations fall back to English. Keep code and link destinations intact when translating.

Deployment generates a translation availability index from the existing Markdown files, so no manual status updates are needed for individual pages.

| Language | Status |
| --- | --- |
| English (`en`) | Original, complete |
| Tamil (`ta`) | Fully translated |
| Hindi (`hi`) | In progress; homepage available, remaining pages pending |

### Recommended creators

Add a YouTube handle to [recommended-creators.md](../docs/recommended-creators.md):

```md
- <https://www.youtube.com/@example>
```

Metadata is retrieved automatically during deployment.

## Deployment

[GitHub Actions](../.github/workflows/deploy.yml) prepares the guide and metadata, then publishes `www/` to GitHub Pages. The optional `YOUTUBE_API_KEY` Actions secret is used to refresh creator metadata. Generated guide files and metadata should not be committed.

## Check changes

Preview affected pages locally before opening a pull request. Check navigation, links, translations and mobile layout as appropriate. See the [contribution guidelines](../CONTRIBUTING.md).
