// Automatisch erzeugt von tools/seiten.mjs – nicht von Hand ändern
const CACHE = 'drysim-2026-11-29-59a7c06ea3';
const DATEIEN = ['./', 'agff-apps.js', 'css/app.css', 'css/heustock.css', 'img/icon-192.png', 'img/icon-512.png', 'img/icon.svg', 'img/og.png', 'img/og.svg', 'index.html', 'js/app.js', 'js/assistent-texte.js', 'js/assistent.js', 'js/begriffe.js', 'js/belueftung-vergleich.js', 'js/belueftung.js', 'js/boot.js', 'js/chart.js', 'js/game.js', 'js/grafik.js', 'js/heustock.js', 'js/icons.js', 'js/maschinen.js', 'js/model.js', 'js/modus.js', 'js/niveau.js', 'js/scenarios.js', 'js/scene.js', 'js/superuser.js', 'js/vergleich.js', 'js/versuche.js', 'js/weather.js', 'js/wiese.js', 'lernen.html', 'manifest.webmanifest', 'mediathek/mediathek.css', 'mediathek/mediathek.js', 'mediathek/mediathek.json', 'sitemap.xml', 'szenario/bilderbuch.html', 'szenario/foehn.html', 'szenario/heubilderbuch.html', 'szenario/heudauer.html', 'szenario/heufoehn.html', 'szenario/heugewitter.html', 'szenario/heutau.html', 'szenario/kleeheu.html', 'szenario/lueftermagnicht.html', 'szenario/nest.html', 'szenario/ohneaufbereiter.html', 'szenario/taenikon.html', 'szenario/tiefgemaeht.html', 'szenario/zuhoch.html', 'unterricht.html'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(DATEIEN)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
// Aus dem Cache antworten und im Hintergrund erneuern (stale-while-revalidate)
self.addEventListener('fetch', (e) => {
  const r = e.request, url = new URL(r.url);
  if (r.method !== 'GET' || url.origin !== location.origin) return;
  // Nur die eigenen Dateien; nicht die Anmeldung (anmelden/, abmelden) und nicht das Suchmodul für Lehrpersonen
  const basis = new URL('./', self.registration.scope).pathname;
  if (!url.pathname.startsWith(basis) || url.pathname.startsWith(basis + 'js/muster/') || url.pathname.startsWith(basis + 'anmelden/') || url.pathname === basis + 'abmelden') return;
  const schluessel = r.mode === 'navigate' ? new Request(url.origin + url.pathname) : r; // ?code=… und ?szenario=… teilen sich eine Seite
  e.respondWith(caches.open(CACHE).then(async (c) => {
    const treffer = await c.match(schluessel);
    const netz = fetch(r).then((res) => { if (res.ok) c.put(schluessel, res.clone()); return res; }).catch(() => treffer);
    return treffer || netz;
  }));
});
