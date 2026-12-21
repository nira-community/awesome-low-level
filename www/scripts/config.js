export const REPO = Object.freeze({
  owner: "nira-community",
  repo: "awesome-low-level",
  branch: "main",
  name: "Awesome Low-Level",
});

const REPO_PATH = `${REPO.owner}/${REPO.repo}`;
export const REPO_URL = `https://github.com/${REPO_PATH}`;
export const RAW_BASE = `https://raw.githubusercontent.com/${REPO_PATH}/${REPO.branch}/`;
export const BLOB_BASE = `${REPO_URL}/blob/${REPO.branch}/`;
export const HISTORY_URL = `${REPO_URL}/commits/${REPO.branch}/`;
export const API_BASE = `https://api.github.com/repos/${REPO_PATH}`;

export const HEADING_SELECTOR = "h1,h2,h3,h4,h5,h6";
