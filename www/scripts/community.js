import { repository } from "./config.js";
import { escapeHtml, isHeading } from "./dom-utils.js";
import { fetchCommunityData } from "./data.js";

export function initCommunity(dom, language, t) {
  for (const link of document.querySelectorAll("a[data-repository]"))
    link.href = repository[link.dataset.repository];
  const labels = { host: repository.host };
  document.querySelector(".source-link").textContent = t(
    "Source on {host}",
    labels,
  );
  document.querySelector(".cm-btn[data-repository]").textContent =
    (language === "en" ? "★ " : "") + t("Star on {host}", labels);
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
      ` · <a href="${repository.historyBase}${latest.path}" target="_blank" rel="noopener">${t("history")}</a>`;

    first.after(meta);
  }

  function renderStats(repo) {
    const stats = [
      [repo.stars, "stars"],
      [repo.forks, "forks"],
      [repo.watching, "watching"],
    ];
    dom.stats.innerHTML = stats
      .filter(([count]) => Number.isFinite(count))
      .map(
        ([count, label]) =>
          `<span><b>${numberFormat.format(count)}</b> ${t(label)}</span>`,
      )
      .join("");
    dom.stats.hidden = !dom.stats.childElementCount;
  }

  function renderContributors(people) {
    const links = people.map((person) => {
      const login = escapeHtml(person.login);
      const avatar = new URL(person.avatar);
      const profile = new URL(person.profile);
      if (profile.origin !== repository.origin || avatar.protocol !== "https:")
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
      `<a class="cm-more" href="${repository.contributors}" ` +
        `target="_blank" rel="noopener">${linkLabel} →</a>`,
    );
    dom.avatars.innerHTML = links.join("");
    dom.contributors.hidden = false;
  }

  fetchCommunityData()
    .then((data) => {
      if (data) {
        latest = ["README.md", "docs"]
          .map((path) => ({ path, date: new Date(data.history?.[path] || "") }))
          .filter((entry) => Number.isFinite(entry.date.getTime()))
          .sort((a, b) => b.date - a.date)[0];
        placeUpdated();
        renderStats(data.stats);
      }
      renderContributors(data?.contributors ?? []);
    })
    .catch(() => renderContributors([]));
  return placeUpdated;
}
