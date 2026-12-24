# Awesome Low Level Website

The website renders the repository's Markdown [learning guide](../README.md) as a static wiki using HTML, CSS, and JavaScript.

The [creator directory](../docs/recommended-creators.md) retrieves YouTube channel names, logos, descriptions, and relevant tags during deployment. Visitors can search creators and filter them by wiki topic.

## Project structure

| Location                     | Purpose                                              |
| ---------------------------- | ---------------------------------------------------- |
| [`index.html`](index.html)   | Website layout and entry point.                      |
| [`scripts/`](scripts/)       | Browser JavaScript, including the creator directory. |
| [`style/`](style/)           | Shared styles and component styles.                  |
| [`../scripts/`](../scripts/) | Build-time creator metadata refresh.                 |

## Documentation

| Guide                                        | Covers                                                 |
| -------------------------------------------- | ------------------------------------------------------ |
| [Getting started](docs/local-development.md) | Run the website locally and make your first change.    |
| [How the wiki works](docs/architecture.md)   | How the website loads, renders, and navigates content. |
| [Adding content](docs/content.md)            | Add guide sections, resources, and YouTube creators.   |
| [Styling](docs/styling.md)                   | Change the theme, layout, and components.              |
| [Deployment](docs/deployment.md)             | How the website is published on GitHub Pages.          |

For significant new features, add a focused document in `www/docs/` and link it from this index. Update existing documentation when the behavior it describes changes.
