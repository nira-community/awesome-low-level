# How the Wiki Works

The website is a static wiki built with HTML, CSS, and vanilla JavaScript. It renders the repository's Markdown guide directly in the browser and runs on GitHub Pages.

## Content and navigation

The [root README](../README.md) defines the introduction and table of contents. Each linked Markdown file in [docs/](../docs/) is a wiki section. The nested list defines the section hierarchy and reading order.

1. `index.html` loads the styles, third-party libraries, and `main.js`.
2. `github.js` fetches the guide README. `markdown.js` converts it to HTML and extracts the table of contents.
3. `toc.js` builds the navigable section tree. `main.js` indexes each section by its URL hash and Markdown path.
4. Selecting a section updates the URL hash. The app fetches the section and its subsections, renders their Markdown, and updates the breadcrumbs and previous/next links. Sections are cached for the current session.
5. GitHub repository statistics and contributors load separately. Wikipedia summaries are fetched on demand when an eligible link is hovered.

## Files

### HTML and assets

| File | Purpose |
| --- | --- |
| [`index.html`](index.html) | Page structure, stylesheet links, and script loading. |
| [`assets/fav.jpg`](assets/fav.jpg) | Browser tab icon. |

### JavaScript

| File | Purpose |
| --- | --- |
| [`scripts/main.js`](scripts/main.js) | App initialization, hash routing, section caching, page rendering, navigation, and loading/error states. |
| [`scripts/config.js`](scripts/config.js) | Repository settings, GitHub URLs, and shared constants. |
| [`scripts/github.js`](scripts/github.js) | Markdown loading and GitHub API requests for repository statistics, contributors, and update dates. |
| [`scripts/markdown.js`](scripts/markdown.js) | Markdown conversion, HTML sanitization, section IDs, links, images, and code highlighting. |
| [`scripts/toc.js`](scripts/toc.js) | Table of contents construction, expansion controls, and current-section highlighting. |
| [`scripts/wiki-preview.js`](scripts/wiki-preview.js) | Wikipedia hover previews, summary requests, positioning, and caching. |
| [`scripts/dom-utils.js`](scripts/dom-utils.js) | Shared helpers for escaping HTML and identifying headings. |

### Styles

| File | Purpose |
| --- | --- |
| [`style/theme.css`](style/theme.css) | Colors, fonts, typography sizes, spacing, and shared design values. |
| [`style/base.css`](style/base.css) | Global element styles, focus indicators, selection, and shared links. |
| [`style/layout.css`](style/layout.css) | Main page width, spacing, and content layout. |
| [`style/syntax.css`](style/syntax.css) | Code syntax highlighting colors. |
| [`style/responsive.css`](style/responsive.css) | Tablet and phone layouts, plus reduced-motion preferences. |

Component styles are stored in `style/components/`.

| File | Purpose |
| --- | --- |
| [`header.css`](style/components/header.css) | Top bar, branding, and source link. |
| [`breadcrumbs.css`](style/components/breadcrumbs.css) | Breadcrumb navigation. |
| [`panels.css`](style/components/panels.css) | Shared panel layout and panel headings. |
| [`toc.css`](style/components/toc.css) | Table of contents, numbering, toggles, and selection. |
| [`community.css`](style/components/community.css) | Community links, repository statistics, and contributor avatars. |
| [`pager.css`](style/components/pager.css) | Previous and next section links. |
| [`status.css`](style/components/status.css) | Loading and error messages. |
| [`article.css`](style/components/article.css) | Rendered Markdown, headings, text, lists, tables, images, and code blocks. |
| [`wiki-preview.css`](style/components/wiki-preview.css) | Wikipedia preview cards. |
| [`footer.css`](style/components/footer.css) | Footer layout and license details. |

## External dependencies

The browser loads these libraries directly from CDNs through `index.html`.

- **Marked** converts Markdown into HTML.
- **DOMPurify** sanitizes the generated HTML.
- **Highlight.js** highlights code blocks.
- **Google Fonts** provides Outfit and JetBrains Mono.

The GitHub API supplies repository metadata. The Wikipedia API supplies article previews.

## Running locally

Serve the repository root with any static HTTP server. For example, with Python installed, run the following from the repository root.

```sh
python -m http.server 8000
```

Open [http://localhost:8000/www/](http://localhost:8000/www/) in your browser. No build step or package installation is required. An internet connection is needed for the CDN dependencies and external APIs.

For a local checkout, the wiki reads the root README and `docs/` directly. Published sites read the deployed guide under `guide/`. Raw GitHub content is the fallback when neither location is available.

## Making changes

- To add a section, create a Markdown file under `docs/` with a heading at the top and add its link to the root README's table of contents.
- To modify the appearance, edit the relevant stylesheet under `style/`.
- To change how content is loaded, rendered, or navigated, edit the corresponding module under `scripts/`.

## Deployment

The [GitHub Actions workflow](../.github/workflows/deploy.yml) runs on pushes to `main` or when triggered manually. It copies the root README and `docs/` into `www/guide/`, then uploads the `www/` directory to GitHub Pages. The browser renders the copied Markdown at runtime.
