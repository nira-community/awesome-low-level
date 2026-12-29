import assert from "node:assert/strict";
import { REPO } from "../www/scripts/config.js";
export function mockHost(provider, text) {
  const writes = [];
  const request = async (url, options) => {
    const path = new URL(url).pathname;
    if (path.endsWith("/access_token")) {
      assert.equal(options.body.get("code_verifier").length, 43);
      return Response.json({ access_token: "fake-access" });
    }
    assert.equal(options.headers.Authorization, "Bearer fake-access");
    if (options.method === "GET") {
      if (path.endsWith("/user"))
        return Response.json({ login: "contributor" });
      if (path.includes("/branches/"))
        return Response.json({
          commit: provider === "github" ? { sha: "base" } : { id: "base" },
        });
      if (path.includes("/contents/"))
        return Response.json({
          type: "file",
          encoding: "base64",
          sha: "blob",
          content: Buffer.from(text).toString("base64"),
        });
      return Response.json({
        fork: true,
        parent: { full_name: REPO.owner + "/" + REPO.repo },
      });
    }
    writes.push({ path, ...JSON.parse(options.body) });
    return Response.json({ number: 77 });
  };
  return { request, writes };
}
