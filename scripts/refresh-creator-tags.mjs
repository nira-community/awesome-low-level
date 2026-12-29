import { appendFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import {
  creatorHandle,
  freshCreatorMetadata,
} from "../www/scripts/creators/metadata.js";
import { selectWikiTopics } from "../www/scripts/creators/topics.js";

const API_BASE = "https://www.googleapis.com/youtube/v3/";
const MAX_UPLOADS = 12;
const MAX_CONCURRENT_CHANNELS = 4;
const DAY = 24 * 60 * 60 * 1000;
const REFRESH_INTERVAL = 7 * DAY;
const RETRY_INTERVAL = DAY;

export function readCreatorHandles(markdown) {
  const handles = new Set();
  const rows = markdown.matchAll(/^- <?(https:\/\/[^>\s]+)>?[ \t]*\r?$/gm);
  for (const [, url] of rows) {
    const handle = creatorHandle(url);
    if (handle) {
      handles.add(handle);
    }
  }
  return [...handles];
}

function parseKeywords(keywords = "") {
  return Array.from(
    keywords.matchAll(/"([^"]+)"|(\S+)/g),
    (match) => match[1] || match[2],
  );
}

export function selectTags(channel, videos) {
  const keywords = parseKeywords(channel.brandingSettings?.channel?.keywords);
  const videoTags = videos.flatMap((video) => video.snippet?.tags || []);
  const categories = (channel.topicDetails?.topicCategories || []).map((url) =>
    decodeURIComponent(url.split("/").at(-1)).replaceAll("_", " "),
  );
  return selectWikiTopics([...keywords, ...videoTags, ...categories]);
}

async function youtubeRequest(resource, parameters, apiKey, request) {
  const url = new URL(resource, API_BASE);
  url.search = new URLSearchParams({ ...parameters, key: apiKey }).toString();
  // Error messages must not expose request URLs containing the API key.
  let response;
  try {
    response = await request(url, { signal: AbortSignal.timeout(15000) });
  } catch {
    throw new Error("YouTube request failed.");
  }
  if (!response.ok) {
    const error = new Error(`YouTube returned HTTP ${response.status}.`);
    error.status = response.status;
    throw error;
  }
  return response.json();
}

export async function fetchCreator(handle, apiKey, request = fetch) {
  const channels = await youtubeRequest(
    "channels",
    {
      part: "snippet,brandingSettings,contentDetails,topicDetails",
      forHandle: handle,
      fields:
        "items(snippet(title,description,thumbnails)," +
        "brandingSettings(channel(keywords))," +
        "contentDetails(relatedPlaylists(uploads))," +
        "topicDetails(topicCategories))",
    },
    apiKey,
    request,
  );
  const channel = channels.items?.[0];
  if (!channel?.snippet?.title) {
    return null;
  }

  let videos = [];
  const uploads = channel.contentDetails?.relatedPlaylists?.uploads;
  if (uploads) {
    const playlist = await youtubeRequest(
      "playlistItems",
      {
        part: "contentDetails",
        playlistId: uploads,
        maxResults: String(MAX_UPLOADS),
        fields: "items(contentDetails/videoId)",
      },
      apiKey,
      request,
    );
    const ids = (playlist.items || [])
      .map((item) => item.contentDetails?.videoId)
      .filter(Boolean);
    if (ids.length) {
      const result = await youtubeRequest(
        "videos",
        {
          part: "snippet",
          id: ids.join(","),
          fields: "items(snippet/tags)",
        },
        apiKey,
        request,
      );
      videos = result.items || [];
    }
  }

  const thumbnails = channel.snippet?.thumbnails;
  return {
    name: channel.snippet.title,
    tags: selectTags(channel, videos),
    description: channel.snippet?.description || "",
    thumbnailUrl:
      thumbnails?.medium?.url ||
      thumbnails?.default?.url ||
      thumbnails?.high?.url ||
      "",
  };
}

export async function refreshSnapshot(
  handles,
  previous,
  apiKey,
  request = fetch,
  now = Date.now(),
) {
  const cached = freshCreatorMetadata(previous, now);
  const creators = Object.create(null);
  const attempts = Object.create(null);
  const timestamp = new Date(now).toISOString();
  const pending = [];
  for (const handle of handles) {
    if (Object.hasOwn(cached, handle)) {
      creators[handle] = {
        ...cached[handle],
        fetchedAt: cached[handle].fetchedAt || previous.fetchedAt,
      };
    }
    const attempt = previous?.attempts?.[handle];
    const attemptAge = now - Date.parse(attempt);
    if (Number.isFinite(attemptAge) && attemptAge >= 0) {
      attempts[handle] = attempt;
    }
    const age = now - Date.parse(creators[handle]?.fetchedAt);
    if (
      !(age >= 0 && age < REFRESH_INTERVAL) &&
      !(attemptAge >= 0 && attemptAge < RETRY_INTERVAL)
    ) {
      pending.push(handle);
    }
  }
  if (!apiKey) {
    console.warn(
      "YOUTUBE_API_KEY is missing; using available cached metadata.",
    );
    return { creators, attempts };
  }
  for (let i = 0; i < pending.length; i += MAX_CONCURRENT_CHANNELS) {
    const batch = pending.slice(i, i + MAX_CONCURRENT_CHANNELS);
    let limited = false;
    await Promise.all(
      batch.map(async (handle) => {
        attempts[handle] = timestamp;
        try {
          const creator = await fetchCreator(handle, apiKey, request);
          if (creator) {
            creators[handle] = { ...creator, fetchedAt: timestamp };
          } else {
            console.warn(`Channel @${handle} was not found.`);
          }
        } catch (error) {
          if (error.status === 403 || error.status === 429) {
            limited = true;
          }
          console.warn(
            `Could not refresh @${handle}${error.status ? ` (HTTP ${error.status})` : ""}.`,
          );
        }
      }),
    );
    if (limited) {
      console.warn(
        "YouTube access or quota limit reached; retrying no sooner than tomorrow.",
      );
      for (const handle of pending.slice(i + batch.length)) {
        attempts[handle] = timestamp;
      }
      break;
    }
  }
  // Keep the snapshot order stable regardless of API response order.
  return {
    creators: Object.fromEntries(
      handles
        .filter((handle) => Object.hasOwn(creators, handle))
        .map((handle) => [handle, creators[handle]]),
    ),
    attempts,
  };
}

async function main() {
  const apiKey = process.env.YOUTUBE_API_KEY;
  const output = new URL("../www/data/creator-tags.json", import.meta.url);
  const markdown = await readFile(
    new URL("../docs/recommended-creators.md", import.meta.url),
    "utf8",
  );
  const previousText = await readFile(output, "utf8").catch(() => "");
  let previous;
  try {
    previous = JSON.parse(previousText);
  } catch {
    previous = {};
  }
  const snapshot = await refreshSnapshot(
    readCreatorHandles(markdown),
    previous,
    apiKey,
  );
  const { creators } = snapshot;
  await mkdir(new URL("./", output), { recursive: true });
  const nextText = JSON.stringify(snapshot, null, 2) + "\n";
  const changed = nextText !== previousText;
  if (changed) {
    await writeFile(output, nextText);
  }
  if (process.env.CREATOR_OUTPUT) {
    await appendFile(process.env.CREATOR_OUTPUT, `changed=${changed}\n`);
  }
  console.log(`Loaded metadata for ${Object.keys(creators).length} channels.`);
  const unmatched = Object.entries(creators)
    .filter(([, creator]) => !creator.tags?.length)
    .map(([handle]) => `@${handle}`);
  if (unmatched.length) {
    console.log(`No matching wiki topics for ${unmatched.join(", ")}.`);
  }
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
