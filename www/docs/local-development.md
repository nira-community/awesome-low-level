# Getting Started

## Run locally

From the repository root, start a static HTTP server. If Python is installed, run the following command.

```sh
python -m http.server 8000
```

Open [http://localhost:8000/www/](http://localhost:8000/www/) in your browser.

The static website requires no package installation. The browser needs internet access for the Markdown libraries, fonts, GitHub data, Wikipedia previews, and creator logos.

## Preview creator metadata

The creator directory can be previewed with locally generated metadata. Install Node.js 22 or newer, configure the YouTube Data API key as the `YOUTUBE_API_KEY` environment variable, and run this command from the repository root.

```sh
node scripts/refresh-creator-tags.mjs
```

Refresh the local website and open Recommended Creators. The generated `www/data/creator-tags.json` file is ignored by Git. See [Deployment](deployment.md) for API setup and scheduled refreshes.

## Where to make changes

| Task | Location |
| --- | --- |
| Edit the learning material | [Root docs directory](../../docs/) and [guide README](../../README.md). |
| Change the page structure | [`index.html`](../index.html) |
| Update the appearance | [`style/`](../style/) |
| Change website behavior | [`scripts/`](../scripts/) |
| Change approved creator topics | [`creators.js`](../scripts/creators.js) |
| Change YouTube metadata retrieval | [`refresh-creator-tags.mjs`](../../scripts/refresh-creator-tags.mjs) |
| Update deployment | [`deploy.yml`](../../.github/workflows/deploy.yml) |

Refresh the browser after making changes. Check the affected feature and use the browser console or network panel if anything fails.

Before submitting a change, check that the home page and relevant guide sections load correctly. For style changes, also check the site at a narrow screen width.

## Run quality checks

From the repository root, run the same checks used by GitHub Actions.

```sh
node --test tests/quality.test.mjs
npm exec --yes --package=eslint@10.17.0 -- eslint --config tests/eslint.config.mjs --max-warnings 0 www/scripts scripts
```

The tests verify local links, guide navigation, website assets, and creator metadata and filtering using mocked API responses. The JavaScript style checks use the existing ESLint configuration and selected Google JavaScript Style Guide rules.
