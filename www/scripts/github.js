import { API_BASE, RAW_BASE, REPO } from "./config.js";

let contentBase;

async function fetchJson(path) {
  const response = await fetch(`${API_BASE}${path}`);
  if (!response.ok) {
    throw new Error(`GitHub API responded with ${response.status}`);
  }
  return response.json();
}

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

async function fetchMarkdownFrom(base, path) {
  const response = await fetch(new URL(path, base), { cache: "no-cache" });
  if (!response.ok) {
    throw new Error(`Could not load ${path} (${response.status})`);
  }
  if (response.headers.get("content-type")?.includes("text/html")) {
    throw new Error(`Expected Markdown for ${path}`);
  }
  return response.text();
}

export function fetchMarkdown(path) {
  return fetchMarkdownFrom(contentBase, path);
}

export function getContentBase() {
  return contentBase ?? RAW_BASE;
}

export async function fetchLastUpdated(path) {
  const [latest] = await fetchJson(
    `/commits?path=${encodeURIComponent(path)}&sha=${REPO.branch}&per_page=1`,
  );
  return latest ? new Date(latest.commit.committer.date) : null;
}

async function fetchCommunityData(file, apiPath) {
  try {
    const url = new URL(`data/${file}.json`, document.baseURI);
    url.search = new URL(import.meta.url).search;
    const response = await fetch(url, { cache: "no-cache" });
    if (response.ok) {
      return await response.json();
    }
  } catch {
    // The local development server may not have a generated snapshot.
  }
  return fetchJson(apiPath);
}

export function fetchRepoStats() {
  return fetchCommunityData("repository-stats", "");
}

export function fetchContributors() {
  return fetchCommunityData("contributors", "/contributors?per_page=12");
}
