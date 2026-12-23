import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {creatorHandle, selectWikiTopics} from '../www/scripts/creators.js';

const API_BASE = 'https://www.googleapis.com/youtube/v3/';
const MAX_UPLOADS = 12;
const MAX_CONCURRENT_CHANNELS = 4;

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

function parseKeywords(keywords = '') {
  return Array.from(keywords.matchAll(/"([^"]+)"|(\S+)/g),
    (match) => match[1] || match[2]);
}

export function selectTags(channel, videos) {
  const keywords = parseKeywords(channel.brandingSettings?.channel?.keywords);
  const videoTags = videos.flatMap((video) => video.snippet?.tags || []);
  const categories = (channel.topicDetails?.topicCategories || []).map((url) =>
    decodeURIComponent(url.split('/').at(-1)).replaceAll('_', ' '));
  return selectWikiTopics([...keywords, ...videoTags, ...categories]);
}

async function youtubeRequest(resource, parameters, apiKey, request) {
  const url = new URL(resource, API_BASE);
  url.search = new URLSearchParams({...parameters, key: apiKey}).toString();
  // Error messages must not expose request URLs containing the API key.
  let response;
  try {
    response = await request(url, {signal: AbortSignal.timeout(15000)});
  } catch {
    throw new Error('YouTube request failed.');
  }
  if (!response.ok) {
    throw new Error(`YouTube returned HTTP ${response.status}.`);
  }
  return response.json();
}

export async function fetchCreator(handle, apiKey, request = fetch) {
  const channels = await youtubeRequest('channels', {
    part: 'snippet,brandingSettings,contentDetails,topicDetails',
    forHandle: handle,
    fields: 'items(snippet(title,description,thumbnails),' +
      'brandingSettings(channel(keywords)),' +
      'contentDetails(relatedPlaylists(uploads)),' +
      'topicDetails(topicCategories))',
  }, apiKey, request);
  const channel = channels.items?.[0];
  if (!channel?.snippet?.title) {
    return null;
  }

  let videos = [];
  const uploads = channel.contentDetails?.relatedPlaylists?.uploads;
  if (uploads) {
    const playlist = await youtubeRequest('playlistItems', {
      part: 'contentDetails',
      playlistId: uploads,
      maxResults: String(MAX_UPLOADS),
      fields: 'items(contentDetails/videoId)',
    }, apiKey, request);
    const ids = (playlist.items || [])
      .map((item) => item.contentDetails?.videoId)
      .filter(Boolean);
    if (ids.length) {
      const result = await youtubeRequest('videos', {
        part: 'snippet',
        id: ids.join(','),
        fields: 'items(snippet/tags)',
      }, apiKey, request);
      videos = result.items || [];
    }
  }

  const thumbnails = channel.snippet?.thumbnails;
  return {
    name: channel.snippet.title,
    tags: selectTags(channel, videos),
    description: channel.snippet?.description || '',
    thumbnailUrl: thumbnails?.medium?.url || thumbnails?.default?.url ||
      thumbnails?.high?.url || '',
  };
}

export async function refreshCreators(handles, apiKey, request = fetch) {
  const creators = Object.create(null);
  for (let i = 0; i < handles.length; i += MAX_CONCURRENT_CHANNELS) {
    const batch = handles.slice(i, i + MAX_CONCURRENT_CHANNELS);
    const results = await Promise.all(batch.map(async (handle) => {
      try {
        const creator = await fetchCreator(handle, apiKey, request);
        if (creator) {
          return {[handle]: creator};
        }
        console.warn(`Channel @${handle} was not found.`);
      } catch {
        console.warn(`Could not refresh @${handle}.`);
      }
      return {};
    }));
    Object.assign(creators, ...results);
  }
  return creators;
}

async function main() {
  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey) {
    throw new Error('YOUTUBE_API_KEY is required to refresh creator metadata.');
  }
  const output = new URL('../www/data/creator-tags.json', import.meta.url);
  const markdown = await readFile(
    new URL('../docs/recommended-creators.md', import.meta.url), 'utf8');
  const creators = await refreshCreators(readCreatorHandles(markdown), apiKey);
  if (!Object.keys(creators).length) {
    throw new Error(
      'No creator metadata could be retrieved. Check the API key and quota.');
  }
  const fetchedAt = new Date().toISOString();
  await mkdir(new URL('./', output), {recursive: true});
  const snapshot = JSON.stringify({fetchedAt, creators}, null, 2);
  await writeFile(output, snapshot + '\n');
  console.log(`Loaded metadata for ${Object.keys(creators).length} channels.`);
  const unmatched = Object.entries(creators)
    .filter(([, creator]) => !creator.tags.length)
    .map(([handle]) => `@${handle}`);
  if (unmatched.length) {
    console.log(`No matching wiki topics for ${unmatched.join(', ')}.`);
  }
}

if (process.argv[1] &&
    import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
