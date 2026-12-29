import { createRepository } from "./repository.js";

export const REPO = Object.freeze({
  provider: "github",
  owner: "nira-community",
  repo: "awesome-low-level",
  branch: "main",
});

export const repository = createRepository(REPO);
export const SITE_NAME = "Nira Wiki";
export function pageTitle(section) {
  return section ? `${section} · ${SITE_NAME}` : SITE_NAME;
}
export const HEADING_SELECTOR = "h1,h2,h3,h4,h5,h6";
