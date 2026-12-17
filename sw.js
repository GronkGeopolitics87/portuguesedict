// Offline use. The page itself: from the network when there is one, else the saved copy. Files with a version (?v=...)
// never change, so the saved copy is used at once, and older versions of the same file are deleted.
const FILES = "pd-files";
const SHELL = ["./", "index.html", "manifest.webmanifest", "icon-192.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(FILES).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => e.waitUntil((async () => {
  const c = await caches.open(FILES);
  for (const k of await c.keys()) if (/\/mt\/itc\/(?:enc|dec)\./.test(k.url)) await c.delete(k);
  await self.clients.claim();
})()));
async function keep(req, res) {
  if (!res.ok || res.status === 206) return;
  const c = await caches.open(FILES), u = new URL(req.url);
  await c.put(req.url, res);
  if (!u.search) return;
  for (const k of await c.keys(req.url, { ignoreSearch: true })) if (k.url !== req.url) await c.delete(k);
}
self.addEventListener("fetch", (e) => {
  const req = e.request, u = new URL(req.url);
  if (req.method !== "GET") return;
  const ours = u.origin === location.origin, lib = u.hostname === "cdn.jsdelivr.net";
  if (!ours && !lib) return;                               // models and voices from Hugging Face have their own storage
  if (/\/mt\/itc\/(?:enc|dec)\./.test(u.pathname)) return;    // the large model is stored once, already joined (translate-worker.js)
  const fixed = lib || u.searchParams.has("v") || u.pathname.includes("/vendor/");
  e.respondWith((async () => {
    const c = await caches.open(FILES);
    if (fixed) {
      const hit = await c.match(req.url);
      if (hit) return hit;
      const res = await fetch(req);
      e.waitUntil(keep(req, res.clone()).catch(() => {}));
      return res;
    }
    try {
      const res = await fetch(req.mode === "navigate" ? req.url : req, { cache: "no-cache" });   // ask the site, not the browser's old copy
      e.waitUntil(keep(req, res.clone()).catch(() => {}));
      return res;
    } catch (err) {
      const hit = (await c.match(req.url)) || (req.mode === "navigate" && ((await c.match("./")) || (await c.match("index.html"))));
      if (hit) return hit;
      throw err;
    }
  })());
});
