import { createRepository } from "./repository.js";

export const REPO = Object.freeze({
  provider: "github",
  owner: "nira-community",
  repo: "awesome-low-level",
  branch: "main",
  name: "Awesome Low-Level",
});

export const repository = createRepository(REPO);
export const HEADING_SELECTOR = "h1,h2,h3,h4,h5,h6";
