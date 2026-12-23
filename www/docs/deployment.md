# Deployment

The [GitHub Actions workflow](../../.github/workflows/deploy.yml) publishes the website to GitHub Pages on pushes to `main`. It also refreshes the creator directory weekly and can be run manually from the Actions tab.

The workflow copies the root guide README and its `docs/` directory into `www/guide/`, then uploads the complete `www/` directory. The browser reads the Markdown from `guide/` on the published website.

Each deployment attempt uses its own artifact name. This allows a workflow to be retried even when an earlier attempt already uploaded an artifact.

The deployment also versions the creator directory's JavaScript, stylesheet and generated metadata URL, so a browser loads the files from the same deployment.

The workflow retrieves the repository stats and contributors using GitHub Actions' built-in token. The generated snapshots prevent public API rate limits from hiding the community panel.

```text
www/
├── index.html
├── scripts/
├── style/
├── assets/
├── data/          Generated creator metadata
├── README.md
├── docs/          Developer documentation
└── guide/         Learning content copied during deployment
```

After deployment, open the published site and confirm that the table of contents, at least one article, and the creator directory load. Check that creator logos, search, and topic filters work. If content is missing, check the workflow artifact and the requests for `guide/README.md`, `data/creator-tags.json`, and the linked files in the browser network panel.

## Automatic creator metadata

Enable the [YouTube Data API](https://developers.google.com/youtube/data/getting-started) in a Google Cloud project. Create an API key restricted to the YouTube Data API and add it to the repository's Actions secrets as `YOUTUBE_API_KEY`.

The workflow runs `node scripts/refresh-creator-tags.mjs` before it deploys the site. It refreshes up to four channels at a time and writes `www/data/creator-tags.json` into the deployment artifact. The API key stays in the build environment, and the generated file is ignored by Git.

The API key is required for the deployment. If a channel request fails, the workflow reports the affected channel. If all requests fail, the deployment stops. The refresh log also lists any channels with no matching wiki topics. The browser ignores metadata older than 30 days and displays a status message when creator information is unavailable.
