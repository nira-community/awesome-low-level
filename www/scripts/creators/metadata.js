import { selectWikiTopics, normalize } from "./topics.js";

const MAX_METADATA_AGE = 30 * 24 * 60 * 60 * 1000;
const METADATA_TIMEOUT = 10000;
export function creatorHandle(url) {
  try {
    const channel = new URL(url);
    if (
      channel.protocol !== "https:" ||
      !["youtube.com", "www.youtube.com"].includes(channel.hostname)
    ) {
      return null;
    }
    const match = /^\/@([^/]+)\/?$/.exec(channel.pathname);
    return match ? decodeURIComponent(match[1]).toLowerCase() : null;
  } catch {
    return null;
  }
}

export function freshCreatorMetadata(snapshot, now = Date.now()) {
  if (
    !snapshot?.creators ||
    typeof snapshot.creators !== "object" ||
    Array.isArray(snapshot.creators)
  ) {
    return {};
  }
  return Object.fromEntries(
    Object.entries(snapshot.creators).filter(([, creator]) => {
      const age = now - Date.parse(creator?.fetchedAt || snapshot.fetchedAt);
      return (
        typeof creator?.name === "string" && age >= 0 && age < MAX_METADATA_AGE
      );
    }),
  );
}

export async function fetchCreatorMetadata(signal) {
  try {
    const url = new URL("data/creator-tags.json", document.baseURI);
    url.search = new URL(import.meta.url).search;
    const response = await fetch(url, {
      cache: "no-cache",
      signal: AbortSignal.any
        ? AbortSignal.any([signal, AbortSignal.timeout(METADATA_TIMEOUT)])
        : signal,
    });
    return response.ok ? freshCreatorMetadata(await response.json()) : {};
  } catch {
    return {};
  }
}

export function creatorDetails(metadata) {
  if (typeof metadata?.name !== "string" || !metadata.name.trim()) {
    return null;
  }
  return {
    name: metadata.name,
    description:
      typeof metadata.description === "string" ? metadata.description : "",
    thumbnailUrl:
      typeof metadata.thumbnailUrl === "string" &&
      metadata.thumbnailUrl.startsWith("https://")
        ? metadata.thumbnailUrl
        : "",
    topics: Array.isArray(metadata.tags) ? selectWikiTopics(metadata.tags) : [],
  };
}

export function searchIndex(creator) {
  return {
    content: normalize(
      [creator.name, creator.description, ...creator.topics].join(" "),
    ),
    topics: creator.topics.map(normalize),
  };
}
export function creatorFilter(query, topic) {
  const words = normalize(query).trim().split(/\s+/).filter(Boolean);
  const selected = normalize(topic);
  return ({ content, topics }) =>
    (!selected || topics.includes(selected)) &&
    words.every((word) => content.includes(word));
}
