import { randomUUID } from "node:crypto";
import { setTimeout as delay } from "node:timers/promises";
import { marked } from "marked";
import { sections } from "../www/scripts/edit-section.js";
import { createRepository } from "../www/scripts/repository.js";

export class ReviewError extends Error {}

export function validateEdit({ path, index, original, draft }) {
  if (
    !/^(README\.md|docs\/(?:[\w-]+\/)*[\w-]+\.md)$/.test(path) ||
    !Number.isSafeInteger(index) ||
    index < 0 ||
    !original ||
    !draft?.trim() ||
    original === draft ||
    draft.includes("\0") ||
    Buffer.byteLength(draft) > 128 * 1024
  )
    throw new ReviewError("Choose a changed Markdown section under 128 KB.");
}

// Rewrite only the exact block the author saw, keeping surrounding bytes intact.
export function replaceSection(text, edit) {
  validateEdit(edit);
  const block = sections(text, marked.lexer, edit.path === "README.md")[
    edit.index
  ];
  if (!block || block.original !== edit.original)
    throw new ReviewError(
      "This section changed. Reload the guide and compare your draft with the latest version.",
    );
  const match = sections(edit.draft, marked.lexer)[0];
  if (!match || match.start !== 0 || match.depth !== block.depth)
    throw new ReviewError(
      "Keep the opening Markdown heading at its original level.",
    );
  const eol = text.includes("\r\n") ? "\r\n" : "\n";
  const prefix = text.replace(/\r\n?/g, "\n").slice(0, block.start);
  const offset =
    prefix.length + (eol === "\r\n" ? prefix.split("\n").length - 1 : 0);
  const expand = (value) => value.replaceAll("\n", eol);
  if (!text.startsWith(expand(block.original), offset))
    throw new ReviewError("Unexpected line endings. Use the manual editor.");
  return (
    text.slice(0, offset) +
    expand(edit.draft.trimEnd()) +
    text.slice(offset + expand(block.original).length)
  );
}

export function forge(config, token, request = fetch) {
  const github = config.provider === "github";
  const repo = createRepository(config);
  const api = repo.api.split("/repos/")[0];
  const upstream = repo.api;
  async function call(url, method = "GET", body, optional = false) {
    const response = await request(url, {
      method,
      redirect: "error",
      signal: AbortSignal.timeout(15000),
      headers: {
        Authorization: "Bearer " + token,
        Accept: "application/json",
        "Content-Type": "application/json",
        "User-Agent": "Nira-guide-editor",
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (optional && response.status === 404) return null;
    if (!response.ok)
      throw new ReviewError(
        repo.host +
          " rejected " +
          method +
          " " +
          new URL(url).pathname +
          " (" +
          response.status +
          "). Check permissions and any existing fork, branch or pull request before retrying.",
      );
    return response.json();
  }
  const base = encodeURIComponent(config.branch);
  async function tip(url) {
    const branch = await call(url + "/branches/" + base);
    return branch.commit.sha || branch.commit.id;
  }
  async function prepare(edit) {
    validateEdit(edit);
    const { login } = await call(api + "/user");
    if (!/^[\w.-]+$/.test(login))
      throw new ReviewError("Unexpected account name.");
    const sha = await tip(upstream);
    if (!sha) throw new ReviewError("Cannot determine the source revision.");
    const file = await call(
      upstream + "/contents/" + edit.path + "?ref=" + encodeURIComponent(sha),
    );
    if (file.type !== "file" || file.encoding !== "base64" || !file.sha)
      throw new ReviewError("Expected a Markdown file.");
    const text = Buffer.from(file.content, "base64").toString("utf8");
    const updated = replaceSection(text, edit);
    if (updated === text) throw new ReviewError("No changes to submit.");
    return {
      login,
      sha,
      fileSha: file.sha,
      content: Buffer.from(updated).toString("base64"),
      path: edit.path,
    };
  }

  async function target(login) {
    if (login.toLowerCase() === config.owner.toLowerCase()) return upstream;
    const fork =
      api +
      "/repos/" +
      encodeURIComponent(login) +
      "/" +
      encodeURIComponent(config.repo);
    let info = await call(fork, "GET", undefined, true);
    if (!info) {
      await call(upstream + "/forks", "POST", {});
      for (let i = 0; i < 7 && !info; i++) {
        await delay(1000);
        info = await call(fork, "GET", undefined, true);
      }
    }
    if (
      !info?.fork ||
      info.parent?.full_name?.toLowerCase() !==
        (config.owner + "/" + config.repo).toLowerCase()
    )
      throw new ReviewError(
        "No matching fork is ready. Check your repositories before retrying.",
      );
    return fork;
  }

  async function submit({ login, sha, fileSha, content, path }) {
    if ((await tip(upstream)) !== sha)
      throw new ReviewError("The source branch changed. Start a new review.");
    const fork = await target(login);
    const branch = "guide-edit-" + randomUUID();
    const title = "Update " + path;
    if (github) {
      await call(fork + "/git/refs", "POST", {
        ref: "refs/heads/" + branch,
        sha,
      });
    } else {
      if ((await tip(fork)) !== sha)
        throw new ReviewError(
          "Sync your Codeberg fork with the upstream branch before submitting.",
        );
      await call(fork + "/branches", "POST", {
        new_branch_name: branch,
        old_branch_name: config.branch,
      });
    }
    if (
      (await call(fork + "/branches/" + branch)).commit[
        github ? "sha" : "id"
      ] !== sha
    )
      throw new ReviewError(
        "The edit branch is out of date. Start a new review.",
      );
    await call(fork + "/contents/" + path, "PUT", {
      branch,
      message: title,
      sha: fileSha,
      content,
    });
    const pr = await call(upstream + "/pulls", "POST", {
      title,
      body: "Proposed through the guide’s section editor.",
      head: fork === upstream ? branch : login + ":" + branch,
      base: config.branch,
    });
    if (!Number.isSafeInteger(pr.number))
      throw new ReviewError("Check the repository for your new pull request.");
    return repo.url + (github ? "/pull/" : "/pulls/") + pr.number;
  }
  return { prepare, submit };
}
