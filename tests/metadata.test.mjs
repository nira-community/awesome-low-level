import assert from 'node:assert/strict';
import test from 'node:test';
import {refreshSnapshot} from '../scripts/refresh-creator-tags.mjs';
import {freshCreatorMetadata} from '../www/scripts/creators.js';
import {fetchLastUpdated, fetchRepoStats, fetchContributors} from '../www/scripts/github.js';

const DAY = 86_400_000;
const now = Date.parse('2026-12-27T00:00:00Z');
const ago = (days) => new Date(now - days * DAY).toISOString();
const creator = (days) => ({name: 'Cached channel', tags: ['C'], fetchedAt: ago(days)});

test('fresh channels require no requests; new channels are fetched', async () => {
  const requests = [];
  const request = async (url) => {
    requests.push(url.searchParams.get('forHandle'));
    return Response.json({items: [{snippet: {title: 'New channel'}}]});
  };
  const snapshot = await refreshSnapshot(['cached', 'new'], {
    creators: {cached: creator(2), removed: creator(2)},
  }, 'key', request, now);
  assert.deepEqual(requests, ['new']);
  assert.deepEqual(Object.keys(snapshot.creators), ['cached', 'new']);
  assert.equal(snapshot.creators.cached.fetchedAt, ago(2));
  assert.equal(snapshot.creators.new.fetchedAt, ago(0));
});

test('quota errors stop subsequent batches, retain valid cached data and enforce cooldown', async () => {
  const handles = ['a', 'b', 'c', 'd', 'e', 'f'];
  let calls = 0;
  const request = async () => {
    calls++;
    return new Response(null, {status: 429});
  };
  const snapshot = await refreshSnapshot(handles, {
    creators: {a: creator(8), b: creator(31)},
  }, 'key', request, now);
  assert.equal(calls, 4);
  assert.deepEqual(Object.keys(snapshot.creators), ['a']);
  assert.equal(snapshot.creators.a.fetchedAt, ago(8));
  assert.equal(Object.keys(snapshot.attempts).length, handles.length);
  await refreshSnapshot(handles, snapshot, 'key', request, now + DAY / 2);
  assert.equal(calls, 4);
});

test('missing API key does not prevent deployment or retain expired entries', async () => {
  const snapshot = await refreshSnapshot(['a', 'b'], {
    creators: {a: creator(5), b: creator(30)},
  }, '', () => assert.fail('unexpected API call'), now);
  assert.deepEqual(Object.keys(snapshot.creators), ['a']);
  assert.deepEqual(Object.keys(freshCreatorMetadata({creators: {a: creator(1), b: creator(30)}}, now)), ['a']);
});

test('community requests only read deployment snapshots, even on failure', async (t) => {
  globalThis.document = {baseURI: 'https://example.com/wiki/'};
  const paths = [];
  t.mock.method(globalThis, 'fetch', async (url) => {
    assert.equal(url.origin, 'https://example.com');
    paths.push(url.pathname);
    if (url.pathname.endsWith('guide-history.json')) {
      return Response.json({'README.md': ago(2), docs: ago(1)});
    }
    return new Response(null, {status: 404});
  });
  try {
    assert.deepEqual(await fetchLastUpdated(), {path: 'docs', date: new Date(ago(1))});
    await assert.rejects(fetchRepoStats());
    await assert.rejects(fetchContributors());
    assert.equal(paths.length, 3);
  } finally {
    delete globalThis.document;
  }
});
