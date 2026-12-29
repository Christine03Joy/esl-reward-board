/* © 2026 Christine Joy Portuguez. All rights reserved. Star Class – ESL Reward Board & Flashcard Classroom. */
/*
 * Offline support for the live (GitHub Pages) site.
 * - App files (HTML/CSS/JS): network first, so updates show up right away; cached copy when offline.
 * - Pictures (assets/emoji): cached on first visit and served from the cache.
 * The list of files comes from index.html itself, so nothing here needs updating.
 */
const CACHE = 'star-class-v2';

async function precache() {
  const cache = await caches.open(CACHE);
  const add = (url) => cache.add(new Request(url, { cache: 'reload' })).catch(() => {});
  await add('./');
  try {
    const html = await (await fetch('index.html', { cache: 'reload' })).text();
    const files = Array.from(html.matchAll(/(?:src|href)="([^":#?]+\.(?:js|css|svg|webmanifest))"/g)).map((m) => m[1]);
    await Promise.all(['index.html'].concat(files).map(add));
    const list = await (await fetch('js/emoji-assets.js', { cache: 'reload' })).text();
    const keys = (list.match(/"([0-9a-f-]+)"/g) || []).map((k) => k.slice(1, -1));
    await Promise.all(keys.map((k) => add('assets/emoji/' + k + '.svg')));
    await Promise.all(['assets/brand/logo-mark.png', 'assets/brand/logo-full.png'].map(add));
    const world = await (await fetch('js/learn/data/world.js', { cache: 'reload' })).text();
    const flags = (world.match(/\['([a-z]{2})',/g) || []).map((m) => m.slice(2, 4));
    await Promise.all(flags.map((c) => add('assets/flags/' + c + '.svg')));
  } catch (e) { /* offline during install: runtime caching still works */ }
}

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(precache());
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

async function networkFirst(req) {
  const cache = await caches.open(CACHE);
  try {
    const res = await fetch(req);
    if (res && res.ok) cache.put(req, res.clone());
    return res;
  } catch (e) {
    return (await cache.match(req, { ignoreSearch: true })) || (req.mode === 'navigate' ? cache.match('index.html') : Response.error());
  }
}

async function cacheFirst(req) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
  return res;
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === self.location.origin) {
    e.respondWith(url.pathname.indexOf('/assets/') > -1 ? cacheFirst(req) : networkFirst(req));
  } else if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(cacheFirst(req));
  }
});
