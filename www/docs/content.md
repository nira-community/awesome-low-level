# Adding Content

The learning material lives in the [root docs directory](../../docs/). The [root README](../../README.md) defines the guide introduction, table of contents, and reading order.

## Add a section

1. Create a Markdown file under the root `docs/` directory. Use a short, lowercase filename with hyphens between words.
2. Start the file with its article heading.
3. Add a link to the file in the root README's table of contents. Place the link under the relevant parent entry if it is a subsection.
4. Open the [local website](local-development.md) and check that the entry appears in the tree and its article renders.

For example, the roadmap contains the following nested entry.

```markdown
- [Roadmap](docs/roadmap/README.md)
  - [1. Basic Electronics](docs/roadmap/1-basic-electronics.md)
```

The list determines the section hierarchy. Files can also link to other guide sections using relative Markdown links.

## Recommended creators

The [creator directory](../../docs/recommended-creators.md) contains a list of YouTube channel links. To add a creator, add a link using their channel handle.

```markdown
- <https://www.youtube.com/@example>
```

The deployment workflow retrieves channel names, descriptions, profile thumbnails, keywords, tags from recent uploads, and YouTube topic categories. The approved topics and their recognized aliases are defined in [creators.js](../scripts/creators.js). Only exact matches to these topics or aliases are retained, and equivalent tags share one topic label.

The website shows a description preview of up to two lines with a Learn more control for the original text. Each creator card shows up to five matched topics, and the tag filter includes all matched topics. Text search includes the creator's name, description, and matched topics.

See the [deployment guide](deployment.md) for configuring automatic updates.

## Move or rename a section

Update the root README link and all Markdown cross-references to the moved file. Keep the table-of-contents label if you want to preserve its existing URL hash, since hashes are generated from those labels.
