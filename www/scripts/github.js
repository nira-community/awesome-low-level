import { RAW_BASE } from "./config.js";

let contentBase;

export async function fetchReadme() {
  const candidates = [
    new URL("guide/", document.baseURI),
    new URL("..", document.baseURI),
    new URL(RAW_BASE),
  ];
  let lastError;
  for (const base of candidates) {
    try {
      const markdown = await fetchMarkdownFrom(base, "README.md");
      contentBase = base;
      return markdown;
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}

async function fetchMarkdownFrom(base, path, signal) {
  const response = await fetch(new URL(path, base), {
    cache: "no-cache",
    signal,
  });
  if (!response.ok) {
    const error = new Error(`Could not load ${path} (${response.status})`);
    error.status = response.status;
    throw error;
  }
  if (response.headers.get("content-type")?.includes("text/html")) {
    throw new Error(`Expected Markdown for ${path}`);
  }
  return response.text();
}

export function fetchMarkdown(path, signal) {
  return fetchMarkdownFrom(contentBase, path, signal);
}

export async function fetchGuideJson(path) {
  const response = await fetch(new URL(path, contentBase), {
    cache: "no-cache",
  });
  if (!response.ok)
    throw new Error(`Could not load ${path} (${response.status})`);
  return response.json();
}

export function getContentBase() {
  return contentBase ?? RAW_BASE;
}

async function fetchCommunityData(file) {
  const url = new URL(`data/${file}.json`, document.baseURI);
  url.search = new URL(import.meta.url).search;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Metadata is unavailable: ${file}`);
  }
  return response.json();
}

export async function fetchLastUpdated() {
  const history = await fetchCommunityData("guide-history");
  const entries = ["README.md", "docs"]
    .map((path) => ({ path, date: new Date(history[path] || "") }))
    .filter(({ date }) => Number.isFinite(date.getTime()))
    .sort((a, b) => b.date - a.date);
  return entries[0] ?? null;
}

export function fetchRepoStats() {
  return fetchCommunityData("repository-stats");
}

export function fetchContributors() {
  return fetchCommunityData("contributors");
}
