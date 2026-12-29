import { repository } from "./config.js";

let contentBase;

export async function fetchReadme() {
  const candidates = [
    new URL("guide/", document.baseURI),
    new URL("..", document.baseURI),
    new URL(repository.rawBase),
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
  return contentBase ?? repository.rawBase;
}

export async function fetchCommunityData() {
  const url = new URL("data/community.json", document.baseURI);
  url.search = new URL(import.meta.url).search;
  const response = await fetch(url);
  if (!response.ok) return null;
  const snapshot = await response.json();
  // Never show metadata cached for another host, repository or branch.
  return snapshot.source === repository.fileBase ? snapshot : null;
}
