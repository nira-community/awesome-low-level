# Contribution Guidelines

Anyone can contribute. You can add useful resources, fix mistakes, update links, or improve explanations.

## Editing an Existing Section

1. Find the section in `docs/` using the [table of contents](README.md).
2. Edit the relevant Markdown file.
3. Check that your changes follow the guidelines below.

## Adding Resources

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

## Writing a Section

- Explain what the topic is, why it matters, and what people should learn.
- Use simple English and write in your own words.
- Use `>` blockquotes for extra notes.
- Link important technical terms to Wikipedia on their first mention in the section.
- Follow the existing heading levels and formatting.
- Use relative links to other Markdown files in the guide.

## Adding a New Section

1. Create a Markdown file in the right folder under `docs/`.
2. If the section has subsections, create a folder with a `README.md` and a file for each subsection.
3. Add its link to the table of contents in the root `README.md`.
4. Match the heading title, indentation, and order of nearby entries.

The website builds its navigation from the root `README.md`. Update the table of contents when you rename or move a section. Add a new section only when it covers a meaningful topic.

## Using AI

Write explanations yourself. You may use AI to improve grammar and clarity. Avoid pasting AI-generated sections.

## Previewing Changes

Run `python -m http.server 8000` from the repository root and open [the local website](http://localhost:8000/www/).

## Before Opening a Pull Request

- Check your links, spelling, and Markdown formatting.
- Keep your changes focused.
- Briefly explain what you changed and why.
