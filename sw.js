/* Kıkırgiller v0.2.0 - internetsiz açılış
   İnternet varsa her zaman yeni sürümü getirir, yoksa telefondaki kopyayı açar. */
const KUTU = "kikirgiller-v0.2.0";
const DOSYALAR = ["./", "ayarlar.js", "manifest.webmanifest", "ikon-192.png", "ikon-512.png", "ikon-180.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(KUTU).then((k) => Promise.all(DOSYALAR.map((d) => k.add(new Request(d, { cache: "reload" })).catch(() => {})))).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((a) => Promise.all(a.filter((k) => k.startsWith("kikirgiller-") && k !== KUTU).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const kutu = await caches.open(KUTU), kok = new URL(self.registration.scope).pathname, ana = e.request.mode === "navigate" && (u.pathname === kok || u.pathname === kok + "index.html"), anahtar = ana ? "./" : e.request; // surumler/ klasoru ayri tutulur
    try {
      const iptal = new AbortController(), sure = setTimeout(() => iptal.abort(), 4000);
      const y = await fetch(e.request.url, { cache: "no-cache", signal: iptal.signal }); clearTimeout(sure);
      if (y.ok) kutu.put(anahtar, y.clone());
      return y;
    } catch (h) { const k = await kutu.match(anahtar, { ignoreSearch: true }); if (k) return k; throw h; }
  })());
});
