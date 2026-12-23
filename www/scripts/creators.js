const MAX_METADATA_AGE = 30 * 24 * 60 * 60 * 1000;
const VISIBLE_TAGS = 6;
const WIKI_TAG_PATTERN = new RegExp([
  '\\b(?:c\\+\\+|c)(?=$|[^\\w+])',
  '\\b(?:assembly|asm|rust|zig|odin|golang|go programming)\\b',
  '\\b(?:programming|compiler|compilers|debugging|algorithms?)\\b',
  '\\b(?:embedded|firmware|microcontrollers?|electronics|hardware)\\b',
  '\\b(?:graphics|gpu|opengl|vulkan|rendering|shaders?)\\b',
  '\\b(?:linux|unix|windows|kernel|operating systems?|networking)\\b',
  '\\b(?:security|reverse engineering|computer|memory|data structures?)\\b',
  '\\b(?:math|mathematics|physics|simulation|audio|game (?:dev|engine))',
  '\\blow[- ]level\\b',
].join('|'), 'i');

export function isWikiTag(tag) {
  return WIKI_TAG_PATTERN.test(tag);
}

function normalize(value) {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
}

export function creatorHandle(url) {
  try {
    const channel = new URL(url);
    if (channel.protocol !== 'https:' ||
        !['youtube.com', 'www.youtube.com'].includes(channel.hostname)) {
      return null;
    }
    const match = /^\/@([^/]+)\/?$/.exec(channel.pathname);
    return match ? decodeURIComponent(match[1]).toLowerCase() : null;
  } catch {
    return null;
  }
}

export function freshCreatorMetadata(snapshot, now = Date.now()) {
  const age = now - Date.parse(snapshot?.fetchedAt);
  if (!Number.isFinite(age) || age < 0 || age >= MAX_METADATA_AGE ||
      !snapshot.creators || typeof snapshot.creators !== 'object') {
    return {};
  }
  return snapshot.creators;
}

export async function fetchCreatorMetadata() {
  try {
    const url = new URL('data/creator-tags.json', document.baseURI);
    const response = await fetch(url);
    return response.ok ? freshCreatorMetadata(await response.json()) : {};
  } catch {
    return {};
  }
}

export function creatorDetails(metadata) {
  if (typeof metadata?.name !== 'string' || !metadata.name.trim()) {
    return null;
  }
  return {
    name: metadata.name,
    description: typeof metadata.description === 'string' ?
      metadata.description : '',
    topics: Array.isArray(metadata.tags) ?
      metadata.tags.filter((tag) => typeof tag === 'string' && tag.trim()) : [],
  };
}

export function matchesCreator(creator, query, topic) {
  const content = normalize([
    creator.name,
    creator.description,
    ...creator.topics,
  ].join(' '));
  const words = normalize(query).trim().split(/\s+/).filter(Boolean);
  const matchesTopic = !topic || creator.topics.some((tag) =>
    normalize(tag) === normalize(topic));
  return matchesTopic && words.every((word) => content.includes(word));
}

export function createCreatorDirectory(root, metadata = {}) {
  const list = root.querySelector('ul');
  const links = Array.from(list?.querySelectorAll('li > a') || []);
  if (!links.length) {
    return;
  }

  const creators = links.flatMap((link) => {
    const handle = creatorHandle(link.href);
    const details = creatorDetails(Object.hasOwn(metadata, handle) ?
      metadata[handle] : null);
    return details ? [{...details, link}] : [];
  });
  if (!creators.length) {
    const status = document.createElement('p');
    status.textContent = 'YouTube creator information is unavailable.';
    list.before(status);
    return;
  }

  const directory = document.createElement('section');
  directory.className = 'creator-directory';
  directory.innerHTML = `
    <div class="creator-controls">
      <label>
        Search creators
        <input type="search" placeholder="Name or topic" autocomplete="off">
      </label>
      <label>
        Filter by tag
        <select><option value="">All tags</option></select>
      </label>
    </div>
    <p class="creator-count" role="status"></p>
    <ul class="creator-grid"></ul>
    <p class="creator-empty" hidden>No creators match your search.</p>
  `;

  const search = directory.querySelector('input');
  const select = directory.querySelector('select');
  const count = directory.querySelector('.creator-count');
  const grid = directory.querySelector('.creator-grid');
  const empty = directory.querySelector('.creator-empty');
  const topics = new Map();
  for (const topic of creators.flatMap((creator) => creator.topics)) {
    const key = normalize(topic);
    if (!topics.has(key)) {
      topics.set(key, topic);
    }
  }
  const sortedTopics = [...topics.values()].sort((a, b) => a.localeCompare(b));
  for (const [label, related] of [
    ['Related to the wiki', true], ['Other YouTube tags', false],
  ]) {
    const group = document.createElement('optgroup');
    group.label = label;
    const groupTopics = sortedTopics.filter((tag) =>
      isWikiTag(tag) === related);
    for (const topic of groupTopics) {
      const option = document.createElement('option');
      option.value = normalize(topic);
      option.textContent = topic;
      group.append(option);
    }
    if (group.children.length) {
      select.append(group);
    }
  }

  const cards = creators.map((creator, index) => {
    const card = document.createElement('li');
    card.className = 'creator-card';
    const link = creator.link.cloneNode(true);
    link.className = 'creator-name';
    link.textContent = creator.name;
    card.append(link);

    if (creator.description) {
      const description = document.createElement('p');
      description.className = 'creator-description';
      description.id = `creator-description-${index}`;
      description.textContent = creator.description;
      const more = document.createElement('button');
      more.type = 'button';
      more.className = 'creator-description-toggle';
      more.textContent = 'Learn more';
      more.setAttribute('aria-expanded', 'false');
      more.setAttribute('aria-controls', description.id);
      more.addEventListener('click', () => {
        const expanded = description.classList.toggle('is-expanded');
        more.setAttribute('aria-expanded', String(expanded));
        more.textContent = expanded ? 'Show less' : 'Learn more';
      });
      card.append(description, more);
    }

    const primary = creator.topics.filter(isWikiTag).slice(0, VISIBLE_TAGS);
    const remaining = creator.topics.filter((tag) => !primary.includes(tag));
    const tags = document.createElement('div');
    tags.className = 'creator-tags';
    const extraTags = document.createElement('div');
    extraTags.className = 'creator-tags';
    for (const topic of [...primary, ...remaining]) {
      const tag = document.createElement('button');
      tag.type = 'button';
      tag.className = 'creator-tag';
      tag.textContent = topic;
      tag.setAttribute('aria-label', `Filter by ${topic}`);
      tag.addEventListener('click', () => {
        select.value = normalize(topic);
        update();
      });
      (primary.includes(topic) ? tags : extraTags).append(tag);
    }
    if (primary.length) {
      card.append(tags);
    }
    if (remaining.length) {
      const details = document.createElement('details');
      const summary = document.createElement('summary');
      summary.textContent = `More YouTube tags (${remaining.length})`;
      details.append(summary, extraTags);
      card.append(details);
    }
    grid.append(card);
    return card;
  });

  function update() {
    let visible = 0;
    for (const [index, creator] of creators.entries()) {
      const matches = matchesCreator(creator, search.value, select.value);
      cards[index].hidden = !matches;
      if (matches) {
        visible++;
      }
    }
    count.textContent = `Showing ${visible} of ${creators.length} creators`;
    empty.hidden = visible !== 0;
  }

  search.addEventListener('input', update);
  select.addEventListener('change', update);
  update();
  list.replaceWith(directory);
  if (creators.length < links.length) {
    const status = document.createElement('p');
    status.textContent = 'Some channels could not be loaded from YouTube.';
    directory.append(status);
  }
}
