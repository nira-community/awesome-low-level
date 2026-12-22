# Getting Started

## Run locally

From the repository root, start a static HTTP server. If Python is installed, run the following command.

```sh
python -m http.server 8000
```

Open [http://localhost:8000/www/](http://localhost:8000/www/) in your browser.

There is no build step or package installation. The browser needs internet access for the Markdown libraries, fonts, GitHub data, and Wikipedia previews.

## Where to make changes

| Task | Location |
| --- | --- |
| Edit the learning material | [Root docs directory](../../docs/) and [guide README](../../README.md). |
| Change the page structure | [`index.html`](../index.html) |
| Update the appearance | [`style/`](../style/) |
| Change website behavior | [`scripts/`](../scripts/) |
| Update deployment | [`deploy.yml`](../../.github/workflows/deploy.yml) |

Refresh the browser after making changes. Check the affected feature and use the browser console or network panel if anything fails.

Before submitting a change, check that the home page and relevant guide sections load correctly. For style changes, also check the site at a narrow screen width.
