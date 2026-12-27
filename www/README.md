# Awesome Low Level Website

The website is a static wiki built with HTML, CSS, and JavaScript and hosted on GitHub Pages. Rather than maintaining a separate copy of the [learning guide](../README.md) in HTML, the website loads its Markdown files and renders them in the browser. This means the learning content can be maintained independently of the website, and you don't need a backend server or a package installation to work on it.

## Run locally

To run the website locally, start a simple HTTP server from the root of the repository (not from inside `www/`):

```sh
python -m http.server 8000
```

Then open [http://localhost:8000/www/](http://localhost:8000/www/) in your browser. Running the server from the repository root allows the website to load the Markdown files in `docs/` alongside the files in `www/`.

You'll still need an internet connection for the browser libraries, fonts, creator logos, and Wikipedia previews. Some of the information shown on the live website, such as community statistics and update dates, comes from data generated during deployment. If that data isn't available locally, the website will leave those details out, but you can still browse and work on the guide.

## Where to make changes

The learning content and website code are kept separate. If you're trying to change what a wiki page says, you probably want a Markdown file rather than an HTML or JavaScript file. The following table should help you find the part of the project you need to work on.

| Location | Purpose |
| --- | --- |
| [Root README](../README.md) and [docs/](../docs/) | Learning content and navigation order |
| [index.html](index.html) | Page structure and stylesheet imports |
| [scripts/](scripts/) | Browser behavior |
| [style/](style/) | Theme, layout and component styles |
| [refresh-creator-tags.mjs](../scripts/refresh-creator-tags.mjs) | YouTube metadata |
| [deploy.yml](../.github/workflows/deploy.yml) | GitHub Pages deployment |

The root README contains a nested table of contents, which the website uses as the source of its navigation rather than maintaining a separate list of pages in JavaScript. When the website loads, `github.js` looks for the Markdown in the deployed guide, the local repository, or the raw GitHub content, depending on what's available. From there, `markdown.js` uses Marked to turn the Markdown into HTML and DOMPurify to sanitize the output. The `toc.js` module builds the navigation tree from the README, while `main.js` handles routing, breadcrumbs, and the links to the previous and next sections.

When you open a section, the website renders its content along with its descendant sections. Loaded sections are cached in memory so the same content doesn't have to be fetched again as you navigate the wiki. Highlight.js is used for syntax highlighting, and `wiki-preview.js` handles the previews that appear on Wikipedia links.

The stylesheets are organized by responsibility. Shared values such as colors and other theme settings belong in `style/theme.css`, while `base.css` and `layout.css` handle general styling and page layout. Styles for individual features belong in `style/components/`. Smaller-screen adjustments are kept in `responsive.css`, so if you're adding a new stylesheet, place its import before `responsive.css` to preserve the order of the responsive overrides.

## Add content

To add a page to the wiki, create a Markdown file somewhere under the root `docs/` directory and give it a heading. Since the website builds its navigation from the root README, you'll also need to add a link to that file in its table of contents. The indentation determines where the page appears in the navigation tree. For example, the Basic Electronics page is nested under the Roadmap:

```md
- [Roadmap](docs/roadmap/README.md)
  - [1. Basic Electronics](docs/roadmap/1-basic-electronics.md)
```

If you move a file, remember to update both its entry in the table of contents and any other pages that link to it. Renaming a navigation label also requires some care: the website uses these labels to derive its URL hashes. To keep old links working, preserve the original label in `ORIGINAL_LABELS` in `scripts/toc.js`.

### Recommended creators

The recommended creators section is populated from the YouTube handles listed in [recommended-creators.md](../docs/recommended-creators.md). To add a channel, you only need to add its handle in the following format:

```md
- <https://www.youtube.com/@example>
```

The metadata refresh script retrieves the channel's name, description, logo, keywords, and topic categories, as well as video tags from up to 12 recent uploads. Rather than displaying all of those tags directly, the website matches them against the approved wiki topics and their exact aliases, which are defined in [creators.js](scripts/creators.js). Each creator card shows up to five matching topics to keep the cards readable, but the search and filter functions use all of the matched topics. A channel that doesn't have metadata available will still appear as a link.

The normal local development setup doesn't need a YouTube API key. However, if you're working on the creator metadata and want to generate it locally, install Node.js 22 or newer, set `YOUTUBE_API_KEY` in your environment, and run the following command from the repository root:

```sh
node scripts/refresh-creator-tags.mjs
```

## Deployment and API limits

The GitHub Actions [workflow](../.github/workflows/deploy.yml) takes care of preparing and publishing the site. It runs when website-related changes are pushed to `main`, once a week, or when you start it manually from the Actions tab. During deployment, the workflow copies the learning guide into `www/guide/`, generates metadata under `www/data/`, versions the metadata-related assets, and publishes the `www/` directory to GitHub Pages. These generated files are not committed to the repository.

If you're setting up the deployment yourself, enable the [YouTube Data API](https://developers.google.com/youtube/data/getting-started) and store a restricted API key in the repository's Actions secrets under the name `YOUTUBE_API_KEY`. The key is only needed by the refresh script during the workflow; it is never sent to browsers.

There is little reason to fetch every creator's details each time the site is deployed, especially when the YouTube API has a quota. The workflow restores the creator metadata from the Actions cache and refreshes entries only when they are at least seven days old or when a new channel has been added. After an unsuccessful request, the script waits at least one day before attempting a refresh again. If YouTube returns a 403 or 429 response, the script stops scheduling further batches for that refresh.

An API failure shouldn't prevent the rest of the wiki from being deployed. If YouTube is unavailable or there is no API key, the workflow continues with any cached metadata that is still at most 30 days old, and channels without that information appear as plain links. If the cache isn't available, a full metadata refresh may be necessary.

The repository statistics, contributor information, and guide update dates are collected separately using the workflow's GitHub token. The website reads these static snapshots instead of making requests to the public GitHub API every time someone visits it. This avoids unnecessary API requests, and if a snapshot is missing, the corresponding information is simply hidden.

## Check changes

Before submitting a change, run `node --test tests/*.test.mjs` from the repository root. The tests cover the metadata handling, wiki navigation, and internal links, so they're useful for catching regressions that aren't immediately obvious when browsing the site.

The automated tests don't replace checking the website in a browser. Open the local site and go through the home page and the sections affected by your change. Depending on what you've worked on, check the navigation, creator search and filters, and how the layout behaves on narrow screens.

If information is missing on the live website after deployment, first check the Actions log to see whether the metadata and guide files were generated successfully. You can also use the browser's network panel to inspect the requests for `data/creator-tags.json`, `data/guide-history.json`, and `guide/README.md`. This should help you distinguish a problem during the workflow from one that occurs when the browser tries to load the generated files.
