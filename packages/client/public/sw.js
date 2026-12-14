/* KinFeast service worker: keeps the shell available offline and refreshes it
   on every successful load, without ever caching API responses. */
const VERSION = "kinfeast-v1";
const SHELL = ["/", "/index.html", "/site.webmanifest"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(VERSION)
      .then((cache) => cache.addAll(SHELL))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((key) => key !== VERSION).map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

const isApiRequest = (url) =>
  url.pathname.startsWith("/api") || url.hostname !== self.location.hostname;

self.addEventListener("fetch", (event) => {
  const request = event.request;

  if (request.method !== "GET") return;

  const url = new URL(request.url);

  if (isApiRequest(url)) return;

  // Navigations: network first so a new deploy is picked up, cache as fallback.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();

          caches.open(VERSION).then((cache) => cache.put("/index.html", copy));

          return response;
        })
        .catch(async () => {
          const cache = await caches.open(VERSION);

          return (
            (await cache.match("/index.html")) ??
            (await cache.match("/")) ??
            new Response("You are offline.", {
              status: 503,
              headers: { "Content-Type": "text/plain" },
            })
          );
        }),
    );

    return;
  }

  // Static assets: serve from cache, refresh in the background.
  event.respondWith(
    caches.open(VERSION).then(async (cache) => {
      const cached = await cache.match(request);

      const network = fetch(request)
        .then((response) => {
          if (response.ok) cache.put(request, response.clone());

          return response;
        })
        .catch(() => cached);

      return cached ?? network;
    }),
  );
});
