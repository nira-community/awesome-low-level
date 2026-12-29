import test from "node:test";
import assert from "node:assert/strict";
import { createRepository } from "../www/scripts/repository.js";
import { fetchCommunity } from "../scripts/refresh-community.mjs";
import { LANGUAGES, translateUi } from "../www/scripts/i18n.js";

const project = { owner: "team", repo: "guide", branch: "stable" };
const fixtures = {
  github: {
    host: "GitHub",
    origin: "https://github.com",
    api: "https://api.github.com/repos/team/guide",
    raw: "https://raw.githubusercontent.com/team/guide/stable/",
    file: "/blob/stable/",
    edit: "/edit/stable/",
    commits: "/commits/stable/",
    contributors: "/graphs/contributors",
    contribute: "?tab=contributing-ov-file",
    stats: {
      stargazers_count: 42,
      forks_count: 2,
      subscribers_count: 7,
      watchers_count: 42,
    },
    limit: "per_page",
    auth: "Bearer github-only",
  },
  codeberg: {
    host: "Codeberg",
    origin: "https://codeberg.org",
    api: "https://codeberg.org/api/v1/repos/team/guide",
    raw: "https://codeberg.org/team/guide/raw/branch/stable/",
    file: "/src/branch/stable/",
    edit: "/_edit/stable/",
    commits: "/commits/branch/stable/",
    contributors: "/activity/contributors",
    contribute: "/src/branch/stable/CONTRIBUTING.md",
    stats: { stars_count: 42, forks_count: 2, watchers_count: 7 },
    limit: "limit",
    auth: "token codeberg-only",
  },
};

for (const [provider, expected] of Object.entries(fixtures)) {
  const config = { ...project, provider };
  test(provider + " generates repository links and localized labels", () => {
    const routes = createRepository(config);
    const root = expected.origin + "/team/guide";
    assert.equal(routes.url, root);
    assert.equal(routes.issue, root + "/issues/new");
    assert.equal(routes.rawBase, expected.raw);
    assert.equal(routes.fileBase, root + expected.file);
    assert.equal(routes.editBase, root + expected.edit);
    assert.equal(routes.historyBase, root + expected.commits);
    assert.equal(routes.contributors, root + expected.contributors);
    assert.equal(routes.contribute, root + expected.contribute);
    for (const language of Object.keys(LANGUAGES)) {
      for (const label of ["Source on {host}", "Edit full file on {host}"]) {
        assert(
          translateUi(language, label, { host: routes.host }).includes(
            expected.host,
          ),
        );
      }
    }
  });
  test(
    provider + " normalizes community metadata and uses only its own token",
    async () => {
      const requests = [];
      const data = await fetchCommunity(
        config,
        async (url, { headers }) => {
          requests.push([url, headers.Authorization]);
          let payload = expected.stats;
          if (url.pathname.endsWith("/contributors"))
            payload = [
              { login: "reader", avatar_url: "https://images.example/avatar" },
            ];
          if (url.pathname.endsWith("/commits"))
            payload = [{ commit: { committer: { date: "2026-01-01" } } }];
          return Response.json(payload);
        },
        { GH_TOKEN: "github-only", CODEBERG_TOKEN: "codeberg-only" },
      );
      assert.equal(requests.length, 4);
      for (const [url, auth] of requests) {
        assert(url.href.startsWith(expected.api));
        assert.equal(auth, expected.auth);
        if (url.pathname.endsWith("/contributors"))
          assert.equal(url.searchParams.get(expected.limit), "12");
        if (url.pathname.endsWith("/commits"))
          assert.equal(url.searchParams.get("sha"), "stable");
      }
      assert.deepEqual(data.stats, { stars: 42, forks: 2, watching: 7 });
      assert.equal(data.contributors[0].profile, expected.origin + "/reader");
      assert.deepEqual(data.history, {
        "README.md": "2026-01-01",
        docs: "2026-01-01",
      });
      assert.equal(
        data.source,
        expected.origin + "/team/guide" + expected.file,
      );
    },
  );
}

test("unknown hosts cannot silently fall back to GitHub", () => {
  assert.throws(
    () => createRepository({ ...project, provider: "unknown" }),
    /Unknown repository provider/,
  );
});
