# Contribution Guidelines

Anyone is welcome to contribute to Awesome Low Level. Fixing a mistake, improving an explanation or recommending a useful resource is just as valuable as adding a new section.

## Learning guide

Find the relevant Markdown file in `docs/` using the [table of contents](README.md).

- If you're adding a page, give it a heading and add it to the root README's table of contents.
- For a section with subsections, use a `README.md` for the parent and separate Markdown files for its children.
- If you rename or move a page, update its navigation entry and affected links. See the [website documentation](www/README.md#add-content) for preserving existing URLs.

### Writing

Write as though you're explaining the subject to another programmer who hasn't worked with it before. Use natural English and standard technical terms. Explain why something works, use practical examples when helpful, and mention relevant limitations.

- Follow the surrounding Markdown formatting and heading levels.
- Use blockquotes (`>`) for additional notes.
- Link important technical terms to Wikipedia on their first mention and use relative links for other wiki pages.
- Avoid unnecessary descriptions, repetition and trailing horizontal rules.

### Resources

Prefer free, accurate and relevant resources. Avoid duplicates and promotional material. Arrange resources in a useful learning order and link directly to them under **Resources**:

```md
- **[Resource Name](https://example.com/)**
```

To recommend a YouTube channel, add its handle to [recommended-creators.md](docs/recommended-creators.md). The website retrieves its metadata automatically.

### Translations

English is the main version of the guide. Write translations naturally for readers of that language rather than translating sentences word for word. Preserve technical meaning, code examples and link destinations. See [translation structure](www/README.md#translations).

## Website development

The website source is in `www/`. See the [website documentation](www/README.md) for project structure and local development instructions. Preview affected pages in a browser and update the documentation when a feature changes.

## Using AI

Write explanations yourself and make sure you understand the subject. AI can help with grammar and clarity, but avoid submitting entire AI-generated sections.

## Before opening a pull request

- Check technical accuracy, spelling, formatting and links.
- [Preview your changes locally](www/README.md#run-locally), including affected translations or website features.
- Keep the pull request focused and briefly explain what changed and why.
