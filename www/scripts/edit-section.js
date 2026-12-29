// Use block tokens so headings inside fenced code or lists never split an edit.
export function sections(markdown, lexer, home = false) {
  const text = markdown.replace(/\r\n?/g, "\n");
  const starts = [];
  let cursor = 0;
  for (const token of lexer(text)) {
    const start = text.indexOf(token.raw, cursor);
    if (start < 0) return [];
    cursor = start + token.raw.length;
    if (token.type === "heading")
      starts.push({ start, title: token.text, depth: token.depth });
  }
  return starts
    .map(({ start, title, depth }, i) => ({
      start,
      title,
      depth,
      original: text.slice(start, starts[i + 1]?.start).trimEnd(),
    }))
    .filter(({ title }) => !home || !/^table of contents$/i.test(title.trim()));
}

// Bound memory for long articles by showing one changed range with context.
export function changedLines(original, draft) {
  const before = original.split("\n"),
    after = draft.split("\n");
  let start = 0,
    end = 0;
  const limit = Math.min(before.length, after.length);
  while (start < limit && before[start] === after[start]) start++;
  if (start === before.length && start === after.length) return [];
  while (end < limit - start && before.at(-1 - end) === after.at(-1 - end))
    end++;
  return [
    ...before.slice(Math.max(0, start - 2), start).map((line) => "  " + line),
    ...before.slice(start, before.length - end).map((line) => "- " + line),
    ...after.slice(start, after.length - end).map((line) => "+ " + line),
    ...after
      .slice(after.length - end, after.length - end + 2)
      .map((line) => "  " + line),
  ];
}
