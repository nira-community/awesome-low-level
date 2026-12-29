// Only these routes depend on the hosting service. Directory URLs end in
// a slash so relative Markdown links resolve against the correct branch.
const providers = {
  github({ path, branch }) {
    const origin = "https://github.com";
    const url = origin + "/" + path;
    return {
      host: "GitHub",
      origin,
      url,
      rawBase: "https://raw.githubusercontent.com/" + path + "/" + branch + "/",
      fileBase: url + "/blob/" + branch + "/",
      editBase: url + "/edit/" + branch + "/",
      historyBase: url + "/commits/" + branch + "/",
      contributors: url + "/graphs/contributors",
      contribute: url + "?tab=contributing-ov-file",
      api: "https://api.github.com/repos/" + path,
    };
  },
  codeberg({ path, branch }) {
    const origin = "https://codeberg.org";
    const url = origin + "/" + path;
    const fileBase = url + "/src/branch/" + branch + "/";
    return {
      host: "Codeberg",
      origin,
      url,
      rawBase: url + "/raw/branch/" + branch + "/",
      fileBase,
      editBase: url + "/_edit/" + branch + "/",
      historyBase: url + "/commits/branch/" + branch + "/",
      contributors: url + "/activity/contributors",
      contribute: fileBase + "CONTRIBUTING.md",
      api: origin + "/api/v1/repos/" + path,
    };
  },
};

export function createRepository({ provider, owner, repo, branch }) {
  if (!Object.hasOwn(providers, provider))
    throw new Error("Unknown repository provider: " + provider);
  const path = [owner, repo].map(encodeURIComponent).join("/");
  const routes = providers[provider]({
    path,
    branch: branch.split("/").map(encodeURIComponent).join("/"),
  });
  return Object.freeze({ ...routes, issue: routes.url + "/issues/new" });
}
