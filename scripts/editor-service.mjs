import { createServer } from "node:http";
import { randomBytes, createHash } from "node:crypto";
import { pathToFileURL } from "node:url";
import { REPO } from "../www/scripts/config.js";
import { createRepository } from "../www/scripts/repository.js";
import { escapeHtml as html } from "../www/scripts/dom-utils.js";
import { changedLines } from "../www/scripts/edit-section.js";
import { forge, ReviewError, validateEdit } from "./proposal.mjs";

const secret = () => randomBytes(32).toString("base64url");
const ttl = 10 * 60 * 1000;
export function checkedOrigin(input) {
  const url = new URL(input);
  if (
    url.origin !== input ||
    !(
      url.protocol === "https:" ||
      (url.protocol === "http:" &&
        ["localhost", "127.0.0.1"].includes(url.hostname))
    )
  )
    throw Error(
      "Use an HTTPS origin without a trailing slash or a loopback HTTP origin.",
    );
  return url.origin;
}
async function form(req, origin) {
  if (
    req.headers.origin !== origin ||
    req.headers["content-type"]?.split(";")[0] !==
      "application/x-www-form-urlencoded"
  )
    throw new ReviewError("Unexpected form origin.");
  let size = 0;
  const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 1024 * 1024)
      throw new ReviewError(
        "This section is too large. Use the manual editor.",
      );
    chunks.push(chunk);
  }
  return new URLSearchParams(Buffer.concat(chunks).toString());
}
function page(res, title, body, status = 200) {
  res.writeHead(status, { "Content-Type": "text/html; charset=utf-8" });
  res.end(
    '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' +
      html(title) +
      "</title><style>:root{color-scheme:light dark}body{font:17px/1.6 system-ui;max-width:48rem;margin:7vh auto;padding:0 1rem;overflow-wrap:anywhere}pre{white-space:pre-wrap;border:1px solid GrayText;padding:1em}a{color:light-dark(#075aaa,#4a9eff)}button{font:inherit;background:CanvasText;color:Canvas;padding:.55em 1em;border:0;border-radius:0;cursor:pointer}:focus-visible{outline:2px solid CanvasText;outline-offset:2px}form{display:inline-block;margin:0 8px 6px 0}</style><main><h1>" +
      html(title) +
      "</h1>" +
      body +
      "</main></html>",
  );
}
export function editorService(
  env,
  config = REPO,
  request = fetch,
  server = createServer(),
) {
  const site = checkedOrigin(env.SITE_ORIGIN),
    origin = checkedOrigin(env.EDITOR_ORIGIN);
  const { OAUTH_CLIENT_ID: client_id, OAUTH_CLIENT_SECRET: client_secret } =
    env;
  if (!client_id || !client_secret) throw Error("Missing OAuth credentials");
  const repo = createRepository(config),
    github = config.provider === "github";
  const redirect_uri = origin + "/callback";
  const cookie = origin.startsWith("https:")
    ? "__Host-guide-edit"
    : "guide-edit";
  const sessions = new Map();
  const sweep = () => {
    for (const [id, s] of sessions)
      if (s.expires <= Date.now()) sessions.delete(id);
  };
  const interval = setInterval(sweep, 30000);
  interval.unref();

  async function route(req, res) {
    const url = new URL(req.url, origin);
    const action = req.method + " " + url.pathname;
    const id = req.headers.cookie
      ?.split(/;\s*/)
      .find((s) => s.startsWith(cookie + "="))
      ?.slice(cookie.length + 1);
    const setCookie = (value) =>
      res.setHeader(
        "Set-Cookie",
        cookie +
          "=" +
          value +
          "; Path=/; HttpOnly; SameSite=Lax; Max-Age=" +
          (value ? 600 : 0) +
          (origin.startsWith("https:") ? "; Secure" : ""),
      );
    sweep();
    if (action === "POST /start") {
      const data = await form(req, site);
      const edit = {
        path: data.get("path"),
        index: Number(data.get("index") || NaN),
        original: data.get("original")?.replace(/\r\n?/g, "\n"),
        draft: data.get("draft")?.replace(/\r\n?/g, "\n").trimEnd(),
      };
      validateEdit(edit);
      if (sessions.size >= 100)
        throw new ReviewError("The editor is busy. Please try again later.");
      const sid = secret(),
        state = secret(),
        verifier = secret();
      sessions.set(sid, { edit, state, verifier, expires: Date.now() + ttl });
      setCookie(sid);
      const params = new URLSearchParams({
        client_id,
        redirect_uri,
        response_type: "code",
        state,
        code_challenge_method: "S256",
        code_challenge: createHash("sha256")
          .update(verifier)
          .digest("base64url"),
      });
      if (github) params.set("scope", "public_repo");
      const auth = repo.origin + "/login/oauth/authorize" + "?" + params;
      return page(
        res,
        "Propose a guide edit",
        "<p>" +
          html(repo.url) +
          " · " +
          html(edit.path) +
          "</p><p>" +
          (github
            ? "GitHub will request access to public repositories."
            : "Codeberg OAuth can grant broad account access. Use manual submission if you prefer.") +
          ' You can review the change before anything is written. This session lasts ten minutes.</p><a href="' +
          html(auth) +
          '">Sign in with ' +
          repo.host +
          "</a>",
      );
    }
    const session = sessions.get(id);
    if (!session)
      throw new ReviewError(
        "Session missing or expired. Return to your draft and start again.",
      );
    if (action === "GET /callback") {
      const code = url.searchParams.get("code");
      if (
        !code ||
        !session.state ||
        url.searchParams.get("state") !== session.state
      )
        throw new ReviewError(
          "Sign-in was cancelled or could not be verified.",
        );
      sessions.delete(id);
      const response = await request(
        repo.origin + "/login/oauth/access_token",
        {
          method: "POST",
          redirect: "error",
          signal: AbortSignal.timeout(15000),
          headers: { Accept: "application/json" },
          body: new URLSearchParams({
            client_id,
            client_secret,
            code,
            redirect_uri,
            grant_type: "authorization_code",
            code_verifier: session.verifier,
          }),
        },
      );
      const token = response.ok && (await response.json()).access_token;
      if (!token)
        throw new ReviewError("Sign-in failed. Check the OAuth configuration.");
      const client = forge(config, token, request);
      const proposal = await client.prepare(session.edit);
      const sid = secret();
      sessions.set(sid, {
        edit: session.edit,
        proposal,
        client,
        csrf: secret(),
        expires: session.expires,
      });
      setCookie(sid);
      res.writeHead(303, { Location: "/review" });
      return res.end();
    }
    if (!session.proposal) throw new ReviewError("Sign in before reviewing.");
    const { edit, client, proposal, csrf } = session;
    if (action === "GET /review") {
      const diff = changedLines(edit.original, edit.draft).join("\n");
      return page(
        res,
        "Review your pull request",
        "<p>Signed in as <strong>" +
          html(proposal.login) +
          "</strong></p><p>" +
          html(repo.url) +
          " · " +
          html(config.branch) +
          " · " +
          html(edit.path) +
          "</p><pre>" +
          html(diff) +
          '</pre><p>Confirm to create a fork if needed, commit to a new branch and open a public pull request. The original branch stays unchanged.</p><form action="/submit" method="post"><input type="hidden" name="csrf" value="' +
          csrf +
          '"><button>Create pull request</button><button formaction="/cancel">Cancel</button></form>',
      );
    }
    if (action === "POST /submit" || action === "POST /cancel") {
      const data = await form(req, origin);
      if (
        data.get("csrf") !== csrf ||
        sessions.get(id) !== session ||
        session.expires <= Date.now()
      )
        throw new ReviewError("Please restart this review.");
      sessions.delete(id);
      setCookie("");
      if (action === "POST /cancel")
        return page(res, "Cancelled", "Your draft remains in the guide.");
      const link = await client.submit(proposal);
      return page(
        res,
        "Pull request created",
        '<a href="' +
          html(link) +
          '">View pull request</a><p>You can now discard the local draft in the guide.</p>',
      );
    }
    page(res, "Page not found", "", 404);
  }
  server.on("request", (req, res) => {
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("Referrer-Policy", "same-origin");
    res.setHeader(
      "Content-Security-Policy",
      "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'",
    );
    res.setHeader("X-Content-Type-Options", "nosniff");
    route(req, res).catch((error) =>
      page(
        res,
        "Unable to continue",
        html(
          error instanceof ReviewError
            ? error.message
            : "The repository service is unavailable. Check for an existing pull request before trying again.",
        ),
        400,
      ),
    );
  });
  server.on("close", () => {
    clearInterval(interval);
    sessions.clear();
  });
  return server;
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  editorService(process.env).listen(
    Number(process.env.PORT || 8787),
    process.env.HOST || "127.0.0.1",
  );
}
