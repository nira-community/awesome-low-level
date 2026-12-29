import {
  creatorHandle,
  creatorDetails,
  searchIndex,
  creatorFilter,
} from "./creators/metadata.js";
import { normalize } from "./creators/topics.js";

const VISIBLE_TAGS = 5;

function createCreatorCard(creator, index, onTopicSelect, t) {
  const card = document.createElement("li");
  card.className = "creator-card";
  const link = creator.link.cloneNode(true);
  link.className = "creator-name";
  link.textContent = creator.name;
  if (creator.thumbnailUrl) {
    const thumbnail = document.createElement("img");
    thumbnail.className = "creator-thumbnail";
    thumbnail.alt = "";
    thumbnail.loading = "lazy";
    thumbnail.decoding = "async";
    thumbnail.referrerPolicy = "no-referrer";
    thumbnail.width = 48;
    thumbnail.height = 48;
    thumbnail.addEventListener("error", () => thumbnail.remove(), {
      once: true,
    });
    thumbnail.src = creator.thumbnailUrl;
    link.prepend(thumbnail);
  }
  card.append(link);

  if (creator.description) {
    const description = document.createElement("p");
    description.className = "creator-description";
    description.id = `creator-description-${index}`;
    description.textContent = creator.description;
    const more = document.createElement("button");
    more.type = "button";
    more.className = "creator-description-toggle";
    more.textContent = t("Learn more");
    more.setAttribute("aria-expanded", "false");
    more.setAttribute("aria-controls", description.id);
    more.addEventListener("click", () => {
      const expanded = description.classList.toggle("is-expanded");
      more.setAttribute("aria-expanded", String(expanded));
      more.textContent = t(expanded ? "Show less" : "Learn more");
    });
    card.append(description, more);
  }

  const wikiTags = creator.topics.slice(0, VISIBLE_TAGS);
  const tags = document.createElement("div");
  tags.className = "creator-tags";
  for (const topic of wikiTags) {
    const tag = document.createElement("button");
    tag.type = "button";
    tag.className = "creator-tag";
    tag.textContent = topic;
    tag.setAttribute("aria-label", t("Filter by {topic}", { topic }));
    tag.addEventListener("click", () => {
      onTopicSelect(topic);
    });
    tags.append(tag);
  }
  if (wikiTags.length) {
    card.append(tags);
  }
  return card;
}

export function createCreatorDirectory(root, metadata, t) {
  const list = root.querySelector("ul");
  const links = Array.from(list?.querySelectorAll("li > a") || []);
  if (!links.length) {
    return;
  }

  const creators = links.flatMap((link) => {
    const handle = creatorHandle(link.href);
    const details = creatorDetails(
      Object.hasOwn(metadata, handle) ? metadata[handle] : null,
    );
    return details ? [{ ...details, link }] : [];
  });
  if (!creators.length) {
    const status = document.createElement("p");
    status.textContent = t("YouTube creator information is unavailable.");
    list.before(status);
    return;
  }

  const directory = document.createElement("section");
  directory.className = "creator-directory";
  directory.innerHTML = `
    <div class="creator-controls">
      <label>
        ${t("Search creators")}
        <input type="search" placeholder="${t("Name or topic")}" autocomplete="off">
      </label>
      <label>
        ${t("Filter by wiki tag")}
        <select><option value="">${t("All wiki tags")}</option></select>
      </label>
    </div>
    <p class="creator-count" role="status"></p>
    <ul class="creator-grid"></ul>
    <p class="creator-empty" hidden>${t("No creators match your search.")}</p>
  `;

  const search = directory.querySelector("input");
  const select = directory.querySelector("select");
  const count = directory.querySelector(".creator-count");
  const grid = directory.querySelector(".creator-grid");
  const empty = directory.querySelector(".creator-empty");
  const topics = new Set(creators.flatMap((creator) => creator.topics));
  const sortedTopics = [...topics].sort((a, b) => a.localeCompare(b));
  for (const topic of sortedTopics) {
    const option = document.createElement("option");
    option.value = normalize(topic);
    option.textContent = topic;
    select.append(option);
  }

  const cards = creators.map((creator, index) =>
    createCreatorCard(
      creator,
      index,
      (topic) => {
        select.value = normalize(topic);
        update();
      },
      t,
    ),
  );
  grid.append(...cards);

  const indexes = creators.map(searchIndex);
  function update() {
    const filter = creatorFilter(search.value, select.value);
    let visible = 0;
    for (const [index, entry] of indexes.entries()) {
      const matches = filter(entry);
      cards[index].hidden = !matches;
      if (matches) {
        visible++;
      }
    }
    count.textContent = t("Showing {visible} of {total} creators", {
      visible,
      total: creators.length,
    });
    empty.hidden = visible !== 0;
  }

  search.addEventListener("input", update);
  select.addEventListener("change", update);
  update();
  list.replaceWith(directory);
  if (creators.length < links.length) {
    const status = document.createElement("p");
    status.textContent = t("Some channels could not be loaded from YouTube.");
    const fallback = document.createElement("ul");
    const loaded = new Set(creators.map((creator) => creator.link));
    for (const link of links) {
      if (!loaded.has(link)) {
        const item = document.createElement("li");
        item.append(link.cloneNode(true));
        fallback.append(item);
      }
    }
    directory.append(status, fallback);
  }
}
