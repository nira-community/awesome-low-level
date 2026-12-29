import { mockHost } from "./mock-host.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { REPO } from "../www/scripts/config.js";
import { editorService, checkedOrigin } from "../scripts/editor-service.mjs";
import { replaceSection, forge } from "../scripts/proposal.mjs";

const original = "## Example\nBefore";
const edit = {
  path: "docs/tutorial.md",
  original,
  index: 1,
  draft: "## Example\nAfter <script>alert(1)</script>",
};
const text = "# Guide\r\n\r\n## Example\r\nBefore\r\n\r\n## Next\r\nMore\r\n";
test("a proposal preserves surrounding sections and line endings", () => {
  assert.equal(
    replaceSection(text, edit),
    text.replace("Before", "After <script>alert(1)</script>"),
  );
  for (const bad of [
    { path: "docs/../README.md" },
    { path: ".github/workflows/deploy.yml" },
    { index: 0 },
    { original: "obsolete" },
    { draft: "# Wrong level" },
  ]) {
    assert.throws(() => replaceSection(text, { ...edit, ...bad }));
  }
  assert.throws(() => checkedOrigin("http://example.com"));
  assert.throws(() => checkedOrigin("https://example.com/test"));
});

for (const provider of ["github", "codeberg"])
  test(provider + " sign-in, one-time review and pull request", async (t) => {
    const { request, writes } = mockHost(provider, text);
    const site = "https://guide.example",
      origin = "https://editor.example";
    const server = editorService(
      {
        SITE_ORIGIN: site,
        EDITOR_ORIGIN: origin,
        OAUTH_CLIENT_ID: "client",
        OAUTH_CLIENT_SECRET: "secret",
      },
      { ...REPO, provider },
      request,
    );
    server.listen(0, "127.0.0.1");
    await once(server, "listening");
    t.after(() => server.close());
    const base = "http://127.0.0.1:" + server.address().port;
    let cookie = "";
    async function send(route, body, from = origin) {
      const res = await fetch(base + route, {
        redirect: "manual",
        method: body ? "POST" : "GET",
        body: body ? new URLSearchParams(body) : undefined,
        headers: { origin: from, cookie },
      });
      cookie = res.headers.get("set-cookie")?.split(";")[0] ?? cookie;
      return { status: res.status, text: await res.text() };
    }
    assert.equal(
      (await send("/start", edit, "https://other.example")).status,
      400,
    );
    const start = await send("/start", edit, site);
    const state = start.text.match(/state=([\w-]+)/)[1];
    assert(!start.text.includes("secret"));
    assert.equal((await send("/callback?state=mismatch&code=abc")).status, 400);
    const callback = "/callback?state=" + state + "&code=abc";
    assert.equal((await send(callback)).status, 303);
    assert.equal((await send(callback)).status, 400);
    const review = await send("/review");
    assert.match(review.text, /&lt;script&gt;/);
    assert(!review.text.includes("fake-access"));
    const csrf = review.text.match(/name="csrf" value="([\w-]+)"/)[1];
    assert.equal((await send("/submit", { csrf: "invalid" })).status, 400);
    assert.equal(writes.length, 0);
    const session = cookie;
    const result = await send("/submit", { csrf });
    assert.match(result.text, /Pull request created/);
    assert.equal(writes.length, 3);
    assert.match(writes[0].path, /contributor/);
    assert.notEqual(writes[1].branch, REPO.branch);
    assert.equal(
      Buffer.from(writes[1].content, "base64").toString(),
      replaceSection(text, edit),
    );
    assert.equal(writes[2].head, "contributor:" + writes[1].branch);
    cookie = session;
    assert.equal((await send("/submit", { csrf })).status, 400);
  });
test("stale branch prevents all writes", async () => {
  const { request, writes } = mockHost("github", text);
  await assert.rejects(
    forge(REPO, "fake-access", request).submit({ sha: "stale" }),
    /changed/,
  );
  assert.equal(writes.length, 0);
});

test("a first submission creates the fork before writing its branch", async () => {
  const { request, writes } = mockHost("github", text);
  let missing = true;
  const client = forge(
    { ...REPO, provider: "github" },
    "fake-access",
    async (url, options) => {
      if (
        missing &&
        options.method === "GET" &&
        url.includes("/repos/contributor/")
      ) {
        missing = false;
        return new Response(null, { status: 404 });
      }
      return request(url, options);
    },
  );
  const proposal = await client.prepare(edit);
  assert.equal(writes.length, 0);
  await client.submit(proposal);
  assert.match(writes[0].path, /\/forks$/);
  assert.match(writes[1].path, /\/git\/refs$/);
});
