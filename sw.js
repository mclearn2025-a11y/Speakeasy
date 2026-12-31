/* SayEveryWay (formerly Speakeasy) offline worker — McLearn Media.
   The app must keep talking with no internet, so the page and its icons are stored on install.
   Page: versioned, cached app shell; other pages retain their own cache entries.
   Fonts and bird photos: stored as they're used, so they keep working offline. */
const VERSION = "speakeasy-v2.2.0-rc.6";
const CORE = VERSION + "-core", RUNTIME = VERSION + "-runtime";
const SHELL = ["./", "index.html", "zipbackup.js", "words-data.js", "app.js", "privacy.html", "terms.html", "support.html", "institutions.html", "privacy-es.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "icons/icon-maskable-512.png",
  "fonts/fonts.css", "fonts/atkinson-400.woff", "fonts/atkinson-700.woff", "fonts/hanken-var.woff", "fonts/fraunces-600.woff"];
// pictures and topic photos live in their own store, so app updates don't download them again.
// Change MEDIA only when the picture or photo files themselves change.
const MEDIA = "speakeasy-media-3";

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CORE).then(async c => {
    await c.addAll(SHELL);
    // v1.15: pictures and topic photos are no longer all stored here. The app asks for just the ones
    // this person uses (see "keep" below), so the first download is small.
  }).then(() => self.skipWaiting()));
});
// the app sends the pictures and photos this person uses; store each one so it works offline
self.addEventListener("message", e => {
  const list = e.data && Array.isArray(e.data.keep) ? e.data.keep.filter(u => typeof u === "string" && /^(symbols|photos)\/[\w.-]+$/.test(u)) : [];
  if (!list.length) return;
  e.waitUntil(caches.open(MEDIA).then(async c => { for (const u of list) { try { if (!(await c.match(u))) await c.add(u); } catch {} } }));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("speakeasy-") && !k.startsWith(VERSION) && !k.startsWith("speakeasy-media-")).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

async function trim(name, max){
  const c = await caches.open(name), keys = await c.keys();
  for (let i = 0; i < keys.length - max; i++) await c.delete(keys[i]);
}
async function networkFirst(req, cacheName, fallback){
  const c = await caches.open(cacheName);
  try {
    const res = await fetch(req);
    if (res && (res.ok || res.type === "opaque")) await c.put(fallback || req, res.clone());
    return res;
  } catch {
    return (await c.match(fallback || req)) || Response.error();
  }
}
async function cacheFirst(req, cacheName, max){
  const c = await caches.open(cacheName), hit = await c.match(req);
  if (hit) return hit;
  try {
    const res = await fetch(req);
    if (res && (res.ok || res.type === "opaque")) { await c.put(req, res.clone()); if (max) trim(cacheName, max); }
    return res;
  } catch { return Response.error(); }
}

self.addEventListener("fetch", e => {
  const req = e.request; if (req.method !== "GET") return;
  const u = new URL(req.url);
  if (req.mode === "navigate" && u.origin === location.origin) {
    const scope = new URL(self.registration.scope);
    // Never cache a privacy/support/terms page under the app's index key.
    // Keep the pre-cached app HTML and JS from the same version, until the next worker installs.
    if (u.pathname === scope.pathname || u.pathname === new URL("index.html", scope).pathname) {
      e.respondWith(cacheFirst(new Request(new URL("index.html",scope)), CORE)); return;
    }
    e.respondWith(networkFirst(req, CORE)); return;
  }
  if (u.origin === location.origin && /\/(symbols|photos)\//.test(u.pathname)) { e.respondWith(cacheFirst(req, MEDIA)); return; }
  if (u.origin === location.origin) { e.respondWith(cacheFirst(req, CORE)); return; }
  // SayEveryWay loads nothing from other websites (see the Content-Security-Policy in index.html).
});
