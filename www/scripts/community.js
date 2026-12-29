import { HISTORY_URL, REPO_URL } from "./config.js";
import { escapeHtml, isHeading } from "./dom-utils.js";
import {
  fetchContributors,
  fetchLastUpdated,
  fetchRepoStats,
} from "./github.js";

export function initCommunity(dom, language, t) {
  let latest;
  const dateFormat = new Intl.DateTimeFormat(language, { dateStyle: "long" });
  const numberFormat = new Intl.NumberFormat(language, { notation: "compact" });
  function placeUpdated() {
    const first = dom.content.firstElementChild;
    if (!latest || !first || !isHeading(first)) {
      return;
    }
    dom.content.querySelector(".meta")?.remove();

    const meta = document.createElement("p");
    meta.className = "meta";
    meta.innerHTML =
      `${t("Last updated")} ${dateFormat.format(latest.date)}` +
      ` · <a href="${HISTORY_URL}${latest.path}" target="_blank" rel="noopener">${t("history")}</a>`;

    first.after(meta);
  }

  function renderStats(repo) {
    const stats = [
      [repo.stargazers_count, "stars"],
      [repo.forks_count, "forks"],
      [repo.subscribers_count, "watching"],
    ];
    dom.stats.innerHTML = stats
      .map(
        ([count, label]) =>
          `<span><b>${numberFormat.format(count)}</b> ${t(label)}</span>`,
      )
      .join("");
    dom.stats.hidden = false;
  }

  function renderContributors(people) {
    const links = people.map((person) => {
      const login = escapeHtml(person.login);
      const avatar = new URL(person.avatar_url);
      const profile = new URL(person.html_url);
      if (
        profile.origin !== "https://github.com" ||
        avatar.protocol !== "https:"
      )
        return "";
      avatar.searchParams.set("s", "56");
      return (
        `<a href="${escapeHtml(profile.href)}" target="_blank" ` +
        `rel="noopener" title="${login}">` +
        `<img src="${escapeHtml(avatar.href)}" alt="${login}" ` +
        'width="28" height="28" loading="lazy"></a>'
      );
    });
    const linkLabel = t(people.length ? "all" : "View contributors");
    links.push(
      `<a class="cm-more" href="${REPO_URL}/graphs/contributors" ` +
        `target="_blank" rel="noopener">${linkLabel} →</a>`,
    );
    dom.avatars.innerHTML = links.join("");
    dom.contributors.hidden = false;
  }

  fetchLastUpdated()
    .then((entry) => {
      if (entry) {
        latest = entry;
        placeUpdated();
      }
    })
    .catch((error) => console.warn(error));
  fetchRepoStats()
    .then(renderStats)
    .catch((error) => console.warn(error));
  fetchContributors()
    .then(renderContributors)
    .catch(() => renderContributors([]));
  return placeUpdated;
}
