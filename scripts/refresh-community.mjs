import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { REPO } from "../www/scripts/config.js";
import { createRepository } from "../www/scripts/repository.js";

// Provider credentials stay in this build step and are never written to the site.
const providers = {
  github: {
    pageSize: "per_page",
    auth: (env) => env.GH_TOKEN && "Bearer " + env.GH_TOKEN,
    stats: (repo) => ({
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      watching: repo.subscribers_count,
    }),
  },
  codeberg: {
    pageSize: "limit",
    auth: (env) => env.CODEBERG_TOKEN && "token " + env.CODEBERG_TOKEN,
    stats: (repo) => ({
      stars: repo.stars_count,
      forks: repo.forks_count,
      watching: repo.watchers_count,
    }),
  },
};

export async function fetchCommunity(
  config,
  request = fetch,
  env = process.env,
) {
  const repository = createRepository(config);
  const provider = providers[config.provider];
  const authorization = provider.auth(env);
  const headers = { Accept: "application/json" };
  if (authorization) headers.Authorization = authorization;

  async function get(path, query = {}) {
    const url = new URL(repository.api + path);
    url.search = new URLSearchParams(query);
    try {
      const response = await request(url, {
        headers,
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error("HTTP " + response.status);
      return await response.json();
    } catch (error) {
      console.warn(
        "Optional repository data unavailable",
        url.href,
        error.message,
      );
      return null;
    }
  }

  async function lastChange(path) {
    const commits = await get("/commits", {
      sha: config.branch,
      path,
      [provider.pageSize]: 1,
    });
    return commits?.[0]?.commit?.committer?.date ?? null;
  }
  const [repo, people, readme, docs] = await Promise.all([
    get(""),
    get("/contributors", { [provider.pageSize]: 12 }),
    lastChange("README.md"),
    lastChange("docs"),
  ]);
  const contributors = Array.isArray(people)
    ? people
        .filter((person) => person?.login && person.avatar_url)
        .slice(0, 12)
        .map((person) => ({
          login: person.login,
          avatar: person.avatar_url,
          profile:
            person.html_url ||
            repository.origin + "/" + encodeURIComponent(person.login),
        }))
    : [];
  return {
    source: repository.fileBase,
    stats: repo ? provider.stats(repo) : {},
    contributors,
    history: { "README.md": readme, docs },
  };
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  const data = await fetchCommunity(REPO);
  await mkdir("www/data", { recursive: true });
  await writeFile("www/data/community.json", JSON.stringify(data) + "\n");
}
