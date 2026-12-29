# Translation guidelines

Start with the latest English page. Write for someone learning the topic in your language. Use familiar technical terms consistently, keeping English terms where readers commonly use them.

## Where files go

Replace `<language-code>` with the directory name for the language you’re translating into.

| Content | Translation path |
| --- | --- |
| Guide page such as `docs/roadmap/README.md` | `docs/translations/<language-code>/roadmap/README.md` |
| Homepage | `docs/translations/<language-code>/home.md` |
| Navigation labels | `docs/translations/<language-code>/labels.json` |

Keep filenames and directory names unchanged. In `labels.json`, translate only the values. The keys are paths to the English pages.

## What to preserve

- Keep the original meaning, examples and limitations. Avoid adding or omitting explanations.
- Translate headings and link text while keeping heading levels, Markdown formatting, link destinations and image paths intact.
- Leave code blocks, commands, identifiers, filenames and inline code unchanged.

## Before submitting

Compare the translation with the English page for missing paragraphs and technical errors. [Preview the page locally](../../www/README.md#run-locally) in the target language and check the formatting, links and navigation.

Only add completed translations. Leave missing pages out of the language directory so the website can show the English original. No registration step is needed for a new page in a supported language.
