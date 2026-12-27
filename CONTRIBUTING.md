# Contribution Guidelines

Anyone can contribute to Awesome Low Level. You can add useful resources, fix mistakes, update links, improve explanations, or help develop the website.

## Getting Started

- **Learning guide:** Use the [table of contents](README.md) to find the section you want to contribute to.
- **Website:** Start with the [website documentation](www/README.md). It covers local development, how the wiki works, styling, and deployment.

## Contributing to the Learning Guide

### Editing an Existing Section

1. Find the section in `docs/` using the [table of contents](README.md).
2. Edit the relevant Markdown file.
3. Check that your changes follow the guidelines below.

### Adding Resources

- Check that the resource is relevant, useful, and not already listed.
- Prefer free resources, official documentation, good books, courses, and practical projects.
- Use direct links and check that they work.
- List resources in the order people should study them.
- Keep the list short and avoid low-quality or promotional content.

Use this format.

```md
- **[Resource Name](https://example.com/)**
```

Add a short description only when needed.

### Adding a Recommended Creator

Add the YouTube channel's handle link to the [creator directory](docs/recommended-creators.md). The website retrieves the channel's information automatically and matches its tags to the wiki's topics. See [Recommended creators](www/README.md#recommended-creators) for the link format.

### Writing a Section

- Write as you would explain the subject to another programmer. Start with the problem or question when it helps the reader, then explain the concept in that context.
- Write in clear, natural English. Keep standard technical terminology and briefly explain unfamiliar concepts rather than replacing them with vague wording.
- Give reasons for recommendations, including relevant limitations or trade-offs. Use concrete examples of how concepts are used in real programs. Keep useful technical details rather than shortening an explanation for its own sake.
- Prefer connected, conversational paragraphs for explanations. Keep each thought connected to the previous one, and preserve the original explanation's flow when editing. Start a new paragraph when the idea changes, and reserve lists for genuinely separate items such as resources, steps, or comparisons.
- Separate examples, notes, and resource lists with a blank line. Use **Resources** above a standalone resource list; avoid adding trailing horizontal rules to individual pages.
- Use `>` blockquotes for extra notes.
- Link important technical terms to Wikipedia on their first mention in the section.
- Follow the existing heading levels and formatting.
- Use relative links to other Markdown files in the guide.

### Adding a New Section

1. Create a Markdown file in the right folder under `docs/`.
2. If the section has subsections, create a folder with a `README.md` and a file for each subsection.
3. Add its link to the table of contents in the root `README.md`.
4. Match the heading title, indentation, and order of nearby entries.

The website builds its navigation from the root `README.md`. Update the table of contents and affected links when you rename or move a section. Add a new section only when it covers a meaningful topic.

## Contributing to the Website

The website's source files and developer documentation are in `www/`.

1. Read the [website documentation](www/README.md) to understand the project structure.
2. Follow the [website documentation](www/README.md#run-locally) to run the website.
3. Make your changes in the relevant HTML, CSS, or JavaScript files.
4. Test the affected feature in the browser and update [the website documentation](www/README.md) when its behavior changes.

## Using AI

Write explanations yourself. You may use AI to improve grammar and clarity. Avoid pasting AI-generated sections.

## Previewing Changes

Run `python -m http.server 8000` from the repository root and open [the local website](http://localhost:8000/www/). See the [website documentation](www/README.md#run-locally) for more details.

## Before Opening a Pull Request

- Check your links, spelling, and Markdown formatting.
- Run the automated checks in the [website documentation](www/README.md#check-changes) when changing the website or its refresh script.
- Keep your changes focused.
- Briefly explain what you changed and why.
