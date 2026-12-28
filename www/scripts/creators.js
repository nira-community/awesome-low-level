const MAX_METADATA_AGE = 30 * 24 * 60 * 60 * 1000;
const METADATA_TIMEOUT = 10000;
const VISIBLE_TAGS = 5;
// The original wiki topics, with explicit YouTube keyword aliases.
const WIKI_TOPICS = {
  Audio: ['audio programming', 'digital signal processing', 'dsp'],
  C: [
    'c programming',
    'c language',
    'c programming language',
    'c tutorial',
    'c programming tutorial',
    'learn c',
  ],
  'C++': [
    'cpp',
    'c++ programming',
    'cpp programming',
    'c++ language',
    'c++ tutorial',
    'learn c++',
  ],
  Compilers: ['compiler', 'compiler design', 'compiler development'],
  'Computer fundamentals': [
    'computer architecture',
    'computer science',
    'data structures',
    'algorithms',
    'computer hardware',
    'computer engineering',
    'computer organization',
    'cpu architecture',
  ],
  'Creative coding': ['generative art', 'creative programming'],
  Embedded: [
    'embedded systems',
    'embedded system',
    'embedded programming',
    'embedded c',
    'embedded software',
    'firmware',
    'microcontroller',
    'microcontrollers',
    'microcontroller programming',
    'electronics',
    'arduino',
    'stm32',
    'esp32',
  ],
  'GPU computing': ['gpu', 'compute shaders', 'cuda', 'opencl'],
  'Game engines': [
    'game engine',
    'game engine development',
    'game dev',
    'gamedev',
    'game development',
    'game programming',
  ],
  Graphics: [
    'graphics programming',
    'computer graphics',
    'rendering',
    'shader',
    'shaders',
    'shader programming',
    'glsl',
    'hlsl',
    'opengl',
    'vulkan',
    'directx',
  ],
  Math: ['mathematics', 'linear algebra', 'calculus'],
  Networking: [
    'network programming',
    'computer networking',
    'network protocols',
  ],
  'Operating systems': [
    'operating system',
    'osdev',
    'linux',
    'unix',
    'windows',
    'windows internals',
    'linux kernel',
    'kernel development',
  ],
  'Programming languages': [
    'programming language',
    'language design',
    'odin',
    'zig',
    'go',
    'golang',
  ],
  Rust: [
    'rust programming',
    'rust language',
    'rust programming language',
    'rust tutorial',
  ],
  Security: [
    'cybersecurity',
    'computer security',
    'reverse engineering',
    'software security',
    'binary exploitation',
  ],
  Systems: [
    'systems programming',
    'system programming',
    'low level',
    'low-level',
    'low level programming',
    'low-level programming',
    'low level coding',
    'low-level coding',
    'assembly',
    'assembly language',
    'memory management',
  ],
  Tools: ['developer tools', 'debugging', 'debugger', 'git'],
};

function normalize(value) {
  return value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();
}

const WIKI_TOPIC_LOOKUP = new Map(
  Object.entries(WIKI_TOPICS).flatMap(([topic, aliases]) =>
    [topic, ...aliases].map((tag) => [normalize(tag), topic]),
  ),
);

export function selectWikiTopics(tags) {
  const topics = new Set();
  for (const tag of tags) {
    if (typeof tag === 'string') {
      const topic = WIKI_TOPIC_LOOKUP.get(normalize(tag.trim()));
      if (topic) {
        topics.add(topic);
      }
    }
  }
  return [...topics];
}

export function creatorHandle(url) {
  try {
    const channel = new URL(url);
    if (
      channel.protocol !== 'https:' ||
      !['youtube.com', 'www.youtube.com'].includes(channel.hostname)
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
    typeof snapshot.creators !== 'object' ||
    Array.isArray(snapshot.creators)
  ) {
    return {};
  }
  return Object.fromEntries(Object.entries(snapshot.creators).filter(([, creator]) => {
    const age = now - Date.parse(creator?.fetchedAt || snapshot.fetchedAt);
    return typeof creator?.name === 'string' && age >= 0 && age < MAX_METADATA_AGE;
  }));
}

export async function fetchCreatorMetadata() {
  try {
    const url = new URL('data/creator-tags.json', document.baseURI);
    url.search = new URL(import.meta.url).search;
    const response = await fetch(url, {
      cache: 'no-cache',
      signal: AbortSignal.timeout(METADATA_TIMEOUT),
    });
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
    description:
      typeof metadata.description === 'string' ? metadata.description : '',
    thumbnailUrl:
      typeof metadata.thumbnailUrl === 'string' &&
      metadata.thumbnailUrl.startsWith('https://')
        ? metadata.thumbnailUrl
        : '',
    topics: Array.isArray(metadata.tags) ? selectWikiTopics(metadata.tags) : [],
  };
}

export function matchesCreator(creator, query, topic) {
  const content = normalize(
    [creator.name, creator.description, ...creator.topics].join(' '),
  );
  const words = normalize(query).trim().split(/\s+/).filter(Boolean);
  const matchesTopic =
    !topic || creator.topics.some((tag) => normalize(tag) === normalize(topic));
  return matchesTopic && words.every((word) => content.includes(word));
}

function createCreatorCard(creator, index, onTopicSelect, t, language) {
  const card = document.createElement('li');
  card.className = 'creator-card';
  const link = creator.link.cloneNode(true);
  link.className = 'creator-name';
  link.textContent = creator.name;
  if (creator.thumbnailUrl) {
    const thumbnail = document.createElement('img');
    thumbnail.className = 'creator-thumbnail';
    thumbnail.alt = '';
    thumbnail.loading = 'lazy';
    thumbnail.decoding = 'async';
    thumbnail.referrerPolicy = 'no-referrer';
    thumbnail.width = 48;
    thumbnail.height = 48;
    thumbnail.addEventListener('error', () => thumbnail.remove(), {
      once: true,
    });
    thumbnail.src = creator.thumbnailUrl;
    link.prepend(thumbnail);
  }
  card.append(link);

  if (creator.description) {
    const description = document.createElement('p');
    description.className = 'creator-description';
    description.id = `creator-description-${index}`;
    description.textContent = creator.description;
    const more = document.createElement('button');
    more.type = 'button';
    more.className = 'creator-description-toggle';
    more.textContent = t('Learn more');
    more.setAttribute('aria-expanded', 'false');
    more.setAttribute('aria-controls', description.id);
    more.addEventListener('click', () => {
      const expanded = description.classList.toggle('is-expanded');
      more.setAttribute('aria-expanded', String(expanded));
      more.textContent = t(expanded ? 'Show less' : 'Learn more');
    });
    card.append(description, more);
  }

  const wikiTags = creator.topics.slice(0, VISIBLE_TAGS);
  const tags = document.createElement('div');
  tags.className = 'creator-tags';
  for (const topic of wikiTags) {
    const tag = document.createElement('button');
    tag.type = 'button';
    tag.className = 'creator-tag';
    tag.textContent = topic;
    tag.setAttribute('aria-label', language === 'ta' ? `${topic} அடிப்படையில் தேர்வு செய்யுங்கள்` : language === 'hi' ? `${topic} के अनुसार फ़िल्टर करें` : `Filter by ${topic}`);
    tag.addEventListener('click', () => {
      onTopicSelect(topic);
    });
    tags.append(tag);
  }
  if (wikiTags.length) {
    card.append(tags);
  }
  return card;
}

export function createCreatorDirectory(root, metadata = {}, t = (text) => text, language = 'en') {
  const list = root.querySelector('ul');
  const links = Array.from(list?.querySelectorAll('li > a') || []);
  if (!links.length) {
    return;
  }

  const creators = links.flatMap((link) => {
    const handle = creatorHandle(link.href);
    const details = creatorDetails(
      Object.hasOwn(metadata, handle) ? metadata[handle] : null,
    );
    return details ? [{...details, link}] : [];
  });
  if (!creators.length) {
    const status = document.createElement('p');
    status.textContent = t('YouTube creator information is unavailable.');
    list.before(status);
    return;
  }

  const directory = document.createElement('section');
  directory.className = 'creator-directory';
  directory.innerHTML = `
    <div class="creator-controls">
      <label>
        ${t('Search creators')}
        <input type="search" placeholder="${t('Name or topic')}" autocomplete="off">
      </label>
      <label>
        ${t('Filter by wiki tag')}
        <select><option value="">${t('All wiki tags')}</option></select>
      </label>
    </div>
    <p class="creator-count" role="status"></p>
    <ul class="creator-grid"></ul>
    <p class="creator-empty" hidden>${t('No creators match your search.')}</p>
  `;

  const search = directory.querySelector('input');
  const select = directory.querySelector('select');
  const count = directory.querySelector('.creator-count');
  const grid = directory.querySelector('.creator-grid');
  const empty = directory.querySelector('.creator-empty');
  const topics = new Set(creators.flatMap((creator) => creator.topics));
  const sortedTopics = [...topics].sort((a, b) => a.localeCompare(b));
  for (const topic of sortedTopics) {
    const option = document.createElement('option');
    option.value = normalize(topic);
    option.textContent = topic;
    select.append(option);
  }

  const cards = creators.map((creator, index) =>
    createCreatorCard(creator, index, (topic) => {
      select.value = normalize(topic);
      update();
    }, t, language),
  );
  grid.append(...cards);

  function update() {
    let visible = 0;
    for (const [index, creator] of creators.entries()) {
      const matches = matchesCreator(creator, search.value, select.value);
      cards[index].hidden = !matches;
      if (matches) {
        visible++;
      }
    }
    count.textContent = language === 'ta' ? `${creators.length} creators-இல் ${visible} பேர் காட்டப்படுகிறார்கள்` : language === 'hi' ? `${creators.length} में से ${visible} creators` : `Showing ${visible} of ${creators.length} creators`;
    empty.hidden = visible !== 0;
  }

  search.addEventListener('input', update);
  select.addEventListener('change', update);
  update();
  list.replaceWith(directory);
  if (creators.length < links.length) {
    const status = document.createElement('p');
    status.textContent = t('Some channels could not be loaded from YouTube.');
    const fallback = document.createElement('ul');
    const loaded = new Set(creators.map((creator) => creator.link));
    for (const link of links) {
      if (!loaded.has(link)) {
        const item = document.createElement('li');
        item.append(link.cloneNode(true));
        fallback.append(item);
      }
    }
    directory.append(status, fallback);
  }
}
