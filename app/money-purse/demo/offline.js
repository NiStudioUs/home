// Keeps the app's own files on the device, so that it opens without a
// connection. Records never pass through here: they are in the database.
//
// scripts/build_web.sh fills in the three values below after a build. Without
// them, as in `flutter run`, this does nothing and takes itself away.
'use strict';

const BUILD = "9502b5d173ca48ee";
const FILES = {"assets/AssetManifest.bin": "sha256-plls3Lt3Wp4dwCVPKHRCWusjsfGHWNbzUNZkcsHq9os=", "assets/AssetManifest.bin.json": "sha256-CqQ6MvPyWnFS++QQCQ+iWdAdMEUhgbVqaOyZzrwZCY0=", "assets/FontManifest.json": "sha256-d1KIqbevVYBUEDzlRJ+a0sh4aDM/FxWiVcDzeRUwhD0=", "assets/NOTICES": "sha256-6x+t9nFecP889jH504EpU74g7EIz/gQRDJx6uGYeZuY=", "assets/assets/fonts/Inter.ttf": "sha256-KRYKgP9J3cqyyXcRJH4IsfqyekhKMpzouBPYINxVkDE=", "assets/assets/fonts/OFL.txt": "sha256-KZKqIfkqb+ICHW+OjqP2dppInCBmuvpT8kjqXtEyoJI=", "assets/assets/icon/prod_icon.png": "sha256-ybXQmUrwkO+3db2QT210OStZr2KNFtVqcjNpYYrX4KQ=", "assets/fonts/MaterialIcons-Regular.otf": "sha256-Xlj9zOFmwhFcwtmtQhcrvGOd62ekRw2hNasx9LZ3Y7Y=", "assets/fonts/fallback/Roboto-Regular.ttf": "sha256-eehRQEZX2sIQaz0irSVtR4JKmldlRY7bcskQKkWBbZU=", "assets/packages/material_ui/shaders/ink_sparkle.frag": "sha256-LcpauT1Owp6WP5lvORYyC6YIJelTffsUmmgAjHoWsCY=", "assets/packages/pdfrx/assets/pdfium.wasm": "sha256-Wyy7GOncNh2uN16XHH519zBtObd0mtT87UdVeealSd8=", "assets/packages/pdfrx/assets/pdfium_client.js": "sha256-GshynAHdZ9AwCPQQ/afi+ZKNaVwKgeZevWW99iKuXmU=", "assets/packages/pdfrx/assets/pdfium_worker.js": "sha256-ZYJBr635Qr9Rvc64ad3LoKag0j1EP845ceuRCIrY4VY=", "assets/shaders/ink_sparkle.frag": "sha256-LcpauT1Owp6WP5lvORYyC6YIJelTffsUmmgAjHoWsCY=", "assets/shaders/stretch_effect.frag": "sha256-q0EvB6W5tQtnqIWyTb4Wkpc4rihjBAfWSQySTK8KMiA=", "canvaskit/canvaskit.js": "sha256-u1WfYIDH0xKsKpErSr7J9o/z0wItSmA8d5a5sxRgZCs=", "canvaskit/canvaskit.wasm": "sha256-++1RekPoJFJAREZoPwDy6HbYNa7YRBBpV1nme2uwHNM=", "canvaskit/chromium/canvaskit.js": "sha256-YBixK9jtN+aVLu5y1Zwc961wfM23SgpFGQAQ937dkGg=", "canvaskit/chromium/canvaskit.wasm": "sha256-ro/x2FgUD3sTAM7T+on7jJ3OCkAKD08eEfbc+zMV/c8=", "drift_worker.js": "sha256-B8RvksWgo2a+SwaoIStkHJ9DNXRXRQk2wFFFMNrMaC4=", "favicon.png": "sha256-7y12OfIYnaNqywOb77K5cRI63bwS4iX8hVLA68pix1M=", "flutter_bootstrap.js": "sha256-VzqCN6v+RJcso+kZKNH1G2kkaEg3Am1MUzxdv55wbFk=", "icons/Icon-192.png": "sha256-dCyehXuOweiDYdzjMauxXclTBaEYJQ/H1/txnF9mHZM=", "icons/Icon-512.png": "sha256-xrpet4+LOIX89lhQ9ueofsCsK7ijfWWRL6G6MRRsU/A=", "icons/Icon-maskable-192.png": "sha256-dCyehXuOweiDYdzjMauxXclTBaEYJQ/H1/txnF9mHZM=", "icons/Icon-maskable-512.png": "sha256-xrpet4+LOIX89lhQ9ueofsCsK7ijfWWRL6G6MRRsU/A=", "index.html": "sha256-8K1VuHZiGXeP/aRfyVSDY10GqcxFocOpEpg5FExjm/E=", "main.dart.js": "sha256-im97G0GUmTHkd7+R+XLR6rbpN5jO0PznKBRmgtVED+0=", "manifest.json": "sha256-EZi4KZzWPLUuZaS60WrzjpkaB//wwSuE4J5Rxkzn2fo=", "sqlite3.wasm": "sha256-E9PxHQWzm6BhinEV+0FkCl1ItjAPXT8yX1VLQr1miKQ="}; // Path to its sha256.
const FONTS = ["https://fonts.gstatic.com/s/notosansmath/v15/7Aump_cpkSecTWaHRlH2hyV5UHkD-V048PW0.woff2", "https://fonts.gstatic.com/s/notosanssymbols/v43/rP2up3q65FkAtHfwd-eIS2brbDN6gxP34F9jRRCe4W3gfQ8gb_VFRkzrbQ.woff2", "https://fonts.gstatic.com/s/notosanstamil/v27/ieVc2YdFI3GCY6SyQy1KfStzYKZgzN1z4LKDbeZce-0429tBManUktuex7vGo70UqKDt_EvT.woff2"]; // For letters the app's own font lacks.

const SCOPE = self.registration.scope;
const PREFIX = `money-purse ${SCOPE} `;
const CURRENT = PREFIX + BUILD;
// Files from Google with a version in their address, so they never change.
const SHARED = `${PREFIX}shared`;
const LIST = `${SCOPE}__files`;

const keepsForever = (url) =>
  url.startsWith('https://fonts.gstatic.com/s/') ||
  url.startsWith('https://www.gstatic.com/firebasejs/');

// The drawing engine comes in two forms, and only the one Flutter's loader
// picks is stored. Should this guess wrong, `used` below adds the right one.
const chromium =
  typeof Intl.v8BreakIterator !== 'undefined' &&
  typeof Intl.Segmenter !== 'undefined';
const needed = (path) =>
  !path.startsWith('canvaskit/') ||
  path.startsWith('canvaskit/chromium/') === chromium;

async function install() {
  // What did not change since the last version is not fetched again.
  const held = new Map();
  for (const name of await caches.keys()) {
    if (!name.startsWith(PREFIX) || name === SHARED) continue;
    const old = await caches.open(name);
    const list = await old.match(LIST);
    if (!list) continue;
    for (const [path, hash] of Object.entries(await list.json())) {
      held.set(hash, () => old.match(SCOPE + path));
    }
  }
  const cache = await caches.open(CURRENT);
  await Promise.all(
    Object.entries(FILES).filter(([path]) => needed(path)).map(
      async ([path, hash]) => {
        const url = SCOPE + path;
        // The hash makes sure that all files are of the same version: if one
        // is not, this fails as a whole and is tried again at the next visit.
        const file = (await held.get(hash)?.()) ??
          (await fetch(url, { cache: 'no-cache', integrity: hash }));
        if (!file.ok) throw new Error(`${path}: ${file.status}`);
        await cache.put(url, file);
      },
    ),
  );
  await cache.put(LIST, new Response(JSON.stringify(FILES)));
  await store(FONTS);
}

// Failing here is no reason to go without the rest.
async function store(urls) {
  const cache = await caches.open(SHARED);
  await Promise.all(urls.map(async (url) => {
    try {
      if (await cache.match(url, { ignoreVary: true })) return;
      const file = await fetch(url, { mode: 'cors', credentials: 'omit' });
      if (file.ok) await cache.put(url, file);
    } catch (_) {}
  }));
}

async function activate() {
  for (const name of await caches.keys()) {
    if (name.startsWith(PREFIX) && name !== CURRENT && name !== SHARED) {
      await caches.delete(name);
    }
  }
  await self.clients.claim();
}

async function fromDevice(cacheName, url, request) {
  const cache = await caches.open(cacheName);
  const file = await cache.match(url, { ignoreVary: true });
  if (file) return file;
  const fetched = await fetch(request);
  if (cacheName === SHARED && fetched.ok) {
    await cache.put(url, fetched.clone());
  }
  return fetched;
}

// The page tells which files it used before this ran.
async function used(urls) {
  const own = await caches.open(CURRENT);
  for (const url of urls) {
    const hash = url.startsWith(SCOPE) && FILES[url.slice(SCOPE.length)];
    if (!hash || (await own.match(url))) continue;
    try {
      await own.put(url, await fetch(url, { integrity: hash }));
    } catch (_) {}
  }
  const wanted = urls.filter(keepsForever);
  await store(wanted);
  const isFirebase = (url) => url.includes('/firebasejs/');
  if (!wanted.some(isFirebase)) return;
  const cache = await caches.open(SHARED);
  for (const { url } of await cache.keys()) {
    if (isFirebase(url) && !wanted.includes(url)) await cache.delete(url);
  }
}

// A new version takes over only when no other window is using the old one.
async function takeOver() {
  const open = await self.clients.matchAll({
    type: 'window',
    includeUncontrolled: true,
  });
  const ours = open.filter((c) => c.url.startsWith(SCOPE));
  if (ours.length <= 1) await self.skipWaiting();
}

if (BUILD === '') {
  self.addEventListener('install', () => self.skipWaiting());
  self.addEventListener('activate', (event) =>
    event.waitUntil(self.registration.unregister()));
} else {
  self.addEventListener('install', (event) => event.waitUntil(
    install().catch(async (e) => {
      await caches.delete(CURRENT);
      throw e;
    })));
  self.addEventListener('activate', (event) => event.waitUntil(activate()));
  self.addEventListener('message', (event) => {
    if (event.data === 'take over') event.waitUntil(takeOver());
    if (event.data?.used) event.waitUntil(used(event.data.used));
  });
  self.addEventListener('fetch', (event) => {
    const { request } = event;
    if (request.method !== 'GET') return;
    const url = request.url.split(/[?#]/)[0];
    if (url.startsWith(SCOPE)) {
      let path = url.slice(SCOPE.length);
      // Any address of the app itself opens the same page.
      if (request.mode === 'navigate' && !path.includes('.')) {
        path = 'index.html';
      }
      if (path in FILES) {
        event.respondWith(fromDevice(CURRENT, SCOPE + path, request));
      }
    } else if (keepsForever(request.url)) {
      event.respondWith(fromDevice(SHARED, request.url, request));
    }
  });
}
