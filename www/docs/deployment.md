# Deployment

The [GitHub Actions workflow](../../.github/workflows/deploy.yml) publishes the website to GitHub Pages on pushes to `main`. It can also be run manually from the Actions tab.

The workflow copies the root guide README and its `docs/` directory into `www/guide/`, then uploads the complete `www/` directory. The browser reads the Markdown from `guide/` on the published website.

```text
www/
├── index.html
├── scripts/
├── style/
├── assets/
├── README.md
├── docs/          Developer documentation
└── guide/         Learning content copied during deployment
```

After deployment, open the published site and confirm that the table of contents and at least one article load. If content is missing, check the workflow artifact and the requests for `guide/README.md` and the linked files in the browser network panel.
