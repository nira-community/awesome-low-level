# Awesome Low Level Website

A static wiki built with HTML, CSS and JavaScript, published on GitHub Pages. It renders the [learning guide](../README.md) without a server or package installation.

## Run locally

From the repository root:

```sh
python -m http.server 8000
```

Open [http://localhost:8000/www/](http://localhost:8000/www/). Internet access is needed for browser libraries, fonts, creator logos and Wikipedia previews. Community statistics and update dates appear only when generated data is available.

## Where to make changes

| Location | Purpose |
| --- | --- |
| [Root README](../README.md) and [docs/](../docs/) | Learning content and navigation order |
| [index.html](index.html) | Page structure and stylesheet imports |
| [scripts/](scripts/) | Browser behavior |
| [style/](style/) | Theme, layout and component styles |
| [refresh-creator-tags.mjs](../scripts/refresh-creator-tags.mjs) | YouTube metadata |
| [deploy.yml](../.github/workflows/deploy.yml) | GitHub Pages deployment |

The root README's nested table of contents defines the wiki navigation. `github.js` loads Markdown from the deployed guide, local repository or raw GitHub content. `markdown.js` renders it with Marked and DOMPurify, `toc.js` builds the contents tree, and `main.js` handles routing, breadcrumbs and previous/next links. Sections are cached in memory and render with their descendants. Highlight.js styles code; `wiki-preview.js` handles Wikipedia previews.

For styling, use `style/theme.css` for shared values, `base.css` and `layout.css` for general styling, `responsive.css` for smaller screens, and `style/components/` for individual features. Add new stylesheet imports before `responsive.css`.

## Add content

Add a Markdown file beneath the root `docs/` directory, give it a heading, and link it in the root README's table of contents at the appropriate indentation. For example:

```md
- [Roadmap](docs/roadmap/README.md)
  - [1. Basic Electronics](docs/roadmap/1-basic-electronics.md)
```

When moving files, update all cross-references. When renaming a table of contents label, preserve the page's existing URL hash in `ORIGINAL_LABELS` in `scripts/toc.js`.

### Recommended creators

Add a YouTube handle to [recommended-creators.md](../docs/recommended-creators.md):

```md
- <https://www.youtube.com/@example>
```

The refresh script retrieves channel names, descriptions, logos, keywords, topic categories and tags from up to 12 recent uploads. Approved topics and exact aliases are defined in [creators.js](scripts/creators.js). Cards show up to five matched topics; search and filters use all matched topics. Channels without metadata remain available as links.

To preview metadata locally, install Node.js 22 or newer, set `YOUTUBE_API_KEY` in your environment, then run from the repository root:

```sh
node scripts/refresh-creator-tags.mjs
```

## Deployment and API limits

The GitHub Actions [workflow](../.github/workflows/deploy.yml) runs on website-related pushes to `main`, weekly, or manually from the Actions tab. It copies the learning content into `www/guide/`, generates metadata in `www/data/`, versions metadata assets and publishes `www/` to GitHub Pages. Generated data is not committed to Git.

Enable the [YouTube Data API](https://developers.google.com/youtube/data/getting-started) and store a restricted API key in the repository's Actions secrets as `YOUTUBE_API_KEY`. The key is never sent to browsers.

- Creator metadata is restored from the Actions cache and refreshed only when it is at least seven days old or a channel is new. Failed attempts wait at least one day before retrying; a 403 or 429 stops further batches in that refresh.
- If YouTube fails or the key is missing, deployment continues with available cached metadata (up to 30 days old) and plain channel links. A cache miss may require a full refresh.
- Repository statistics, contributors and update dates are generated using the workflow's GitHub token. The browser reads these static snapshots rather than querying the public GitHub API. Missing snapshots gracefully hide unavailable statistics or dates.

## Check changes

Run `node --test tests/*.test.mjs` from the repository root for metadata, wiki navigation, and internal-link regression tests. Open the local site and check the home page, affected sections, navigation, creator search and filters, and narrow-screen layout when relevant. If metadata is missing after deployment, check the Actions log and the requests for `data/creator-tags.json`, `data/guide-history.json` and `guide/README.md` in the browser network panel.
