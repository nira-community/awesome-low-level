// Generated with the asset list for this deployment. Only cache the guide's
// own files, never cross-origin images, fonts or requests for other sites.
const files = ["BUILD_FILES"];
const version = "BUILD_VERSION";
const scope = self.registration.scope;
const prefix = "nira-guide:" + scope + ":";
const name = prefix + version;

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(name);
      try {
        for (let i = 0; i < files.length; i += 12)
          await cache.addAll(
            files
              .slice(i, i + 12)
              .map(
                (file) =>
                  new Request(new URL(file, scope), { cache: "reload" }),
              ),
          );
      } catch (error) {
        await caches.delete(name);
        throw error;
      }
    })(),
  );
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys())
        if (key.startsWith(prefix) && key !== name) await caches.delete(key);
      await clients.claim();
    })(),
  );
});
self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || !request.url.startsWith(scope)) return;
  const path =
    new URL(request.url).pathname.slice(new URL(scope).pathname.length) ||
    "index.html";
  if (!files.includes(path)) return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(name);
      return (await cache.match(new URL(path, scope).href)) || fetch(request);
    })(),
  );
});
