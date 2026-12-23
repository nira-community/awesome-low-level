# How the Wiki Works

The website is a static application. The root README defines the learning guide's contents, and the Markdown files under the root `docs/` directory provide its articles.

## How a page loads

1. [`index.html`](../index.html) loads the styles, Markdown libraries, and JavaScript entry point.
2. [`github.js`](../scripts/github.js) fetches the guide README from the deployed guide, the local repository, or raw GitHub content.
3. [`markdown.js`](../scripts/markdown.js) converts Markdown to HTML with Marked and sanitizes it with DOMPurify.
4. [`toc.js`](../scripts/toc.js) builds the navigation tree from the README's nested table of contents.
5. [`main.js`](../scripts/main.js) displays the home page or loads the selected section and its subsections.

## Navigation and rendering

Each section has a URL hash generated from its table of contents label. For example, `#roadmap` opens the roadmap. When the hash changes, `main.js` updates the article, breadcrumbs, contents selection, and previous/next links. The section and its descendants render together in reading order.

Fetched sections are cached in memory while the website is open. Failed requests can be retried. Relative links to indexed guide files become wiki section links, while other repository links resolve to GitHub. Highlight.js provides syntax highlighting for section code blocks.

## Creator directory

1. The [creator list](../../docs/recommended-creators.md) identifies channels by their YouTube handles.
2. The [refresh script](../../scripts/refresh-creator-tags.mjs) retrieves the channel details and tags from up to 12 recent uploads. It matches keywords and tags to the approved wiki topics and writes `www/data/creator-tags.json` during deployment.
3. [`creators.js`](../scripts/creators.js) loads the generated data alongside the Markdown section. It renders the creator cards, including square channel logos, and provides search and topic filtering.

The cards show up to five matched topics, while the filter includes every matched topic. The browser loads logos directly from YouTube and ignores creator metadata older than 30 days. If the metadata is unavailable, the section displays its channel links and a status message.

## Other features

- [`config.js`](../scripts/config.js) defines repository information and shared URLs.
- [`github.js`](../scripts/github.js) loads repository statistics and contributors from deployment snapshots, with GitHub API requests for local development when snapshots are unavailable. It also retrieves the latest guide update date. These requests run independently from guide loading.
- [`wiki-preview.js`](../scripts/wiki-preview.js) fetches and caches Wikipedia summaries when an eligible link is hovered.

To change the learning material itself, see [Adding content](content.md).
