/* Nursing Study Hub - offline app shell */
const CACHE_NAME = "nshub-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./manifest.webmanifest",
  "./favicon.svg",
  "./icon-192.png",
  "./icon-512.png",
  "./data/ahn.js",
  "./data/anatomy.js",
  "./data/biochemistry.js",
  "./data/child-health.js",
  "./data/community-health.js",
  "./data/education.js",
  "./data/english.js",
  "./data/ethics.js",
  "./data/forensic.js",
  "./data/fundamentals.js",
  "./data/informatics.js",
  "./data/internship.js",
  "./data/mental-health.js",
  "./data/microbiology.js",
  "./data/nursing-management.js",
  "./data/nutrition.js",
  "./data/obg.js",
  "./data/pathology.js",
  "./data/pharmacology.js",
  "./data/physiology.js",
  "./data/psychology.js",
  "./data/research.js",
  "./data/sociology.js",
  "./data/subjects.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req).then((cached) => cached || caches.match("./index.html")))
  );
});
