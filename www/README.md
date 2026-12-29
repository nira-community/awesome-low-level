# Nira Wiki

The website renders the Markdown pages in [docs/](../docs/) and builds its navigation from the [guide’s table of contents](../README.md#table-of-contents). It uses HTML, CSS and JavaScript and runs on GitHub Pages.

## Run locally

From the repository root, start a local server with Python 3.

```sh
python -m http.server 8000
```

Open [localhost:8000/www/](http://localhost:8000/www/). This preview needs an internet connection for browser libraries, but you can use it without installing Node.js.

## Development

For automated checks and builds, use Node.js 22.13 or newer. Install the development tools from the repository root.

```sh
npm ci --ignore-scripts
```

| Command                | Purpose                                             |
| ---------------------- | --------------------------------------------------- |
| `npm run check`        | Check JavaScript, formatting, tests and guide links |
| `npm run test:browser` | Build the site and test it in a browser             |
| `npm run format`       | Format JavaScript                                   |
| `npm run build`        | Build the site in `dist/`                           |

Browser tests use Edge on Windows and Chrome elsewhere. For Firefox or WebKit, install the test browsers with `npx playwright-core install firefox webkit` and set `BROWSER_CHANNEL` to `firefox` or `webkit`. The offline test always uses Edge or Chrome.

The [external link check](../.github/workflows/links.yml) runs weekly or on demand and saves a report.

## Deployment

[GitHub Actions](../.github/workflows/deploy.yml) checks changes, builds the site and publishes `dist/` to GitHub Pages. The production build includes local copies of the browser libraries. To move hosting, publish the same `dist/` directory through the new host’s deployment workflow.

## Contributing

See the [contribution guidelines](../CONTRIBUTING.md) for changes to the guide or website.
