---
version: "0.1.2"
level: assist
processes:
  implementation: assist
  testing: assist
  documentation: assist
---

This format is based on [AI-DECLARATION.md](https://ai-declaration.md/en/0.1.2).

## Notes

- AI assisted with documentation, broken-link checking (especially the learning guide's table of contents) and selected feature implementations requested by the maintainers.
- Maintainers review AI-assisted changes using the [Google JavaScript Style Guide](https://google.github.io/styleguide/jsguide.html) as a reference and verify behavior with test cases.

## Verification

The [quality tests](tests/quality.test.mjs) and [ESLint configuration](tests/eslint.config.mjs) provide reproducible checks. The [first CI run](https://github.com/nira-community/awesome-low-level/actions/runs/51252636989) passed. Ongoing results are available in [GitHub Actions](https://github.com/nira-community/awesome-low-level/actions/workflows/quality.yml).

| Check | Latest local result |
| --- | --- |
| Automated tests | 22 passed |
| JavaScript syntax | 8 modules passed |
| Learning-guide table of contents | 66 unique pages, all present |
| Local Markdown links | 147 destinations checked, 0 broken |
| Website assets | 18 references checked, 0 missing |
| ESLint 10.17.0 | 0 errors, 0 warnings |

Run the same checks from the repository root.

```sh
node --test tests/quality.test.mjs
npm exec --yes --package=eslint@10.17.0 -- eslint --config tests/eslint.config.mjs --max-warnings 0 www/scripts scripts
```

ESLint checks a subset of the Google guide, including two-space indentation, semicolons, const/let, and whitespace. The creator directory and its refresh script also enforce single quotes, braces, an 80-character line limit, and consistent object spacing. Tests cover local links, navigation, mocked network responses, creator metadata retrieval, bounded concurrent refreshes, and all 18 approved topics and their filtering behavior. Live external URLs and end-to-end browser behavior are outside this automated test run.

The browser checks on December 23, 2026 confirmed that all 35 published channel logos loaded and every one of the 18 topic filters matched the published metadata. A local preview using test data also confirmed the five-tag card limit, description expansion, and filtering of all 18 topics.
