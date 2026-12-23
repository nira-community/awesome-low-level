# Styling

The website uses plain CSS under [`style/`](../style/). [`index.html`](../index.html) loads each stylesheet directly.

## Shared styles

| File | Edit it to change |
| --- | --- |
| [`theme.css`](../style/theme.css) | Colors, fonts, spacing, and shared design values. |
| [`base.css`](../style/base.css) | Global element and link styles. |
| [`layout.css`](../style/layout.css) | Page width and main content spacing. |
| [`responsive.css`](../style/responsive.css) | Tablet and phone layouts and reduced-motion preferences. |
| [`syntax.css`](../style/syntax.css) | Syntax highlighting colors. |

## Component styles

Each file in [`style/components/`](../style/components/) styles a particular part of the page. For example, [`article.css`](../style/components/article.css) styles rendered Markdown, [`toc.css`](../style/components/toc.css) styles the contents tree, and [`header.css`](../style/components/header.css) styles the top bar.

[`creators.css`](../style/components/creators.css) controls the creator cards, square channel logos, description previews, search controls, and topic filter. The directory changes from two columns to one on narrow screens.

Look for the component by name when making a change. Use existing theme variables for colors, typography, and spacing. For a new component stylesheet, add its link in `index.html` before `responsive.css`.
