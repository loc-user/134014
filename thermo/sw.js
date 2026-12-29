const CACHE = "thermo-pwa-v2";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg", "./data.json"];
const OPTIONAL = ["./icon-192.png", "./icon-512.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then(async (c) => { await c.addAll(SHELL).catch(() => c.add("./index.html")); await Promise.all(OPTIONAL.map((u) => c.add(u).catch(() => {}))); })
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== self.location.origin) return;

  // 數據：網路優先，成功就更新快取；離線回最後一份並標記
  if (url.pathname.endsWith("/data.json")) {
    e.respondWith(
      fetch(e.request)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put("./data.json", copy));
          }
          return res;
        })
        .catch(async () => {
          const cached = await caches.match("./data.json");
          if (!cached) throw new Error("offline-no-data");
          const body = await cached.text();
          return new Response(body, {
            headers: { "Content-Type": "application/json", "X-Thermo-From-Cache": "1" },
          });
        })
    );
    return;
  }

  // 頁面與圖示：快取優先，背景更新
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((cached) => {
      const network = fetch(e.request)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(e.request, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
