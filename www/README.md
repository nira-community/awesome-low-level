# Awesome Low Level Website

The website renders the Markdown pages in [docs/](../docs/) and builds its navigation from the [guide’s table of contents](../README.md#table-of-contents). It uses HTML, CSS and JavaScript and runs on GitHub Pages.

Use Ctrl+K or Cmd+K to search the guide and open bookmarks. The Aa menu controls the theme, text size, spacing and line width. Bookmarks, preferences and reading positions stay in your browser.

On the built site over HTTPS or localhost, the Aa menu also lets you download the guide for offline reading. External images, videos and fonts still need a connection.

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

| Command | Purpose |
| --- | --- |
| `npm run check` | Check JavaScript, formatting, tests and guide links |
| `npm run test:browser` | Build the site and test it in a browser |
| `npm run format` | Format JavaScript |
| `npm run build` | Build the site in `dist/` |

Browser tests use Edge on Windows and Chrome elsewhere. For Firefox or WebKit, install the test browsers with `npx playwright-core install firefox webkit` and set `BROWSER_CHANNEL` to `firefox` or `webkit`. The offline test always uses Edge or Chrome.

The [external link check](../.github/workflows/links.yml) runs weekly or on demand and saves a report.

## Repository host

Set `provider` to `github` or `codeberg` in [config.js](scripts/config.js). Update the owner, repository name and branch if they change. Run `npm run refresh:community` before building to include repository statistics, contributors and update dates.

## Deployment

[GitHub Actions](../.github/workflows/deploy.yml) checks changes, builds the site and publishes `dist/` to GitHub Pages. The production build includes local copies of the browser libraries. To move hosting, publish the same `dist/` directory through the new host’s deployment workflow.

## Optional pull request service

The pencil editor and manual submission work on static hosting. To enable sign-in and direct pull requests, run the [editor service](../scripts/editor-service.mjs) separately from Pages.

1. Register a confidential OAuth application on the configured repository host. Use the editor service origin followed by `/callback` as its callback URL.
2. Set `SITE_ORIGIN` to the guide origin and `EDITOR_ORIGIN` to the service origin, both without paths or trailing slashes. Keep `OAUTH_CLIENT_ID` and `OAUTH_CLIENT_SECRET` on the service only.
3. Run `npm ci --ignore-scripts` and `npm run start:editor` from the repository root. The default address is `127.0.0.1:8787`. Set `HOST` and `PORT` as needed. Use a single instance behind HTTPS with rate limiting and disable logging of callback query strings and request bodies. Sessions expire after ten minutes and disappear on restart.
4. Set the public `EDITOR_ORIGIN` repository variable for Pages or pass it to `npm run build`. Rebuild the site. Leave it unset to disable direct submission.

GitHub sign-in requests `public_repo`. Codeberg OAuth can grant broader access. Review the requested permissions before enabling either provider. If the provider changes, update the OAuth application and redeploy both services.

## Contributing

See the [contribution guidelines](../CONTRIBUTING.md) for changes to the guide or website.
