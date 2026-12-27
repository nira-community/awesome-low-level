# Contribution Guidelines

Anyone is welcome to contribute to Awesome Low Level. You don't need to write an entire section or work on a major website feature to help out. Correcting a mistake, fixing a broken link, recommending a resource, or making an explanation easier to understand are all worthwhile contributions.

## Getting Started

Where you should start depends on what you'd like to work on. If you're contributing to the learning guide, use the [table of contents](README.md) to find the relevant section. If you're interested in the website itself, the [website documentation](www/README.md) explains how the wiki works, where its code lives, and how to develop and deploy it.

## Contributing to the Learning Guide

### Editing an Existing Section

All the learning guide's content lives in `docs/`. Find the section you'd like to improve using the [table of contents](README.md), then open its corresponding Markdown file. As you edit it, read the surrounding explanation so your changes fit naturally with the rest of the section. The following guidelines explain how we organize resources and write the content.

### Adding Resources

Before adding a resource, check whether it's already listed and whether it actually helps someone learn the subject covered by that section. We generally prefer free resources, official documentation, good books and courses, and projects that give learners a chance to apply what they've studied. A short list of useful resources is easier to work through than a long list of links with no indication of where to start, so avoid low-quality or promotional content.

Put resources in the order you'd recommend studying them. Link directly to the resource and check that the link works. Use the following format:

```md
- **[Resource Name](https://example.com/)**
```

If the title doesn't make it clear why a resource belongs in the section, add a short description explaining what it covers or when it might be useful. Otherwise, the name and link are enough.

### Adding a Recommended Creator

If you've found a YouTube creator whose content is relevant to the guide, add the channel's handle link to the [creator directory](docs/recommended-creators.md). There's no need to enter the channel's details or categorize it yourself: the website retrieves that information automatically and matches the channel's tags to topics in the wiki. See [Recommended creators](www/README.md#recommended-creators) for the link format.

### Writing a Section

Write as though you're explaining the subject to another programmer who hasn't worked with it before. In many cases, introducing a problem or showing how a concept is used in a real program makes the explanation easier to follow than beginning with a definition alone. Use clear, natural English, but don't avoid standard technical terminology. If a term is unfamiliar to the reader, take the time to explain it rather than replacing it with something less precise.

When recommending a particular approach, explain why it might be useful and where its limitations lie. Give readers enough information to understand the reasoning, without going into details that belong in a more specialized resource. Don't shorten an explanation just for the sake of making it concise.

Keep related ideas together in paragraphs and make sure each sentence follows naturally from the one before it. When editing an existing explanation, preserve its flow wherever possible. A list is useful for steps, comparisons, and resources, but it shouldn't replace a paragraph when the ideas are connected.

For Markdown formatting, keep the following conventions in mind:

- Follow the existing heading levels and formatting, and leave a blank line between explanations, examples, notes, and resource lists.
- Use **Resources** above a standalone resource list and avoid trailing horizontal rules at the end of individual pages.
- Use `>` blockquotes for additional notes.
- Link important technical terms to Wikipedia the first time they appear in a section, and use relative links when referring to other Markdown files in the guide.

### Adding a New Section

Before creating a new section, consider whether the topic fits into an existing one. If it needs a section of its own, follow these steps:

1. Create a Markdown file in the appropriate folder under `docs/`.
2. If it has subsections, create a folder containing a `README.md` for the parent section and a separate file for each subsection.
3. Add the new page to the table of contents in the root `README.md`, following the heading titles, indentation, and order of the surrounding entries.

The table of contents is also what the website uses to build its navigation, so adding a Markdown file alone isn't enough for it to appear on the site. Likewise, if you rename or move an existing section, update its entry in the table of contents and any other links that refer to it.

## Contributing to the Website

The website's source code and developer documentation are in `www/`. Start by reading the [website documentation](www/README.md) to get familiar with the project structure, then follow its instructions to [run the site locally](www/README.md#run-locally).

Once you have it running, make your changes in the relevant HTML, CSS, or JavaScript files and test the affected feature in a browser. If you've changed how a feature works, update [the website documentation](www/README.md) as well so other contributors can understand the new behavior.

## Using AI

When contributing an explanation, write it yourself and make sure you understand the subject you're writing about. You can use AI to help improve grammar and clarity, but avoid pasting entire AI-generated sections into the guide. The aim is to keep explanations grounded in an understanding of the material, not merely to produce text that sounds correct.

## Previewing Changes

It's worth checking how your changes look on the wiki itself, since Markdown that looks fine in an editor may render differently in the browser. To do that, run `python -m http.server 8000` from the repository root and open [the local website](http://localhost:8000/www/). The [website documentation](www/README.md#run-locally) covers the local development setup in more detail.

## Before Opening a Pull Request

Give your changes a final read, checking that the links work and the spelling and Markdown formatting are correct. If you've changed the website or its metadata refresh script, run the automated checks described in the [website documentation](www/README.md#check-changes).

Try to keep each pull request focused on the change you're making, and include a brief explanation of what changed and why. This helps maintainers understand your reasoning and makes the review easier.
