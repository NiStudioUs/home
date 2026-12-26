// Opens the app without the server. Only app files are kept here, never
// anything about the family: that is in the app's own store.
//
// Does nothing until offline_app.js has made the cache, which it does when the
// person chose to keep data on this computer. Also part of
// firebase-messaging-sw.js, as a page has one service worker only.
(() => {
  const CACHE = 'iky-app';
  const base = new URL(self.registration.scope);
  // Files that never change under their address.
  const lasting = (url) =>
    url.host === 'fonts.gstatic.com' ||
    (url.host === 'www.gstatic.com' &&
      /^\/(flutter-canvaskit|firebasejs)\//.test(url.pathname));
  const ours = (url) =>
    url.origin === base.origin &&
    url.pathname.startsWith(base.pathname) &&
    !/^(api|admin|health)(\/|$)|(_worker|-sw)\.js$/.test(
      url.pathname.slice(base.pathname.length),
    );
  // After one failure the rest does not wait for the server again.
  let awayUntil = 0;

  async function fromServer(request, waitMs) {
    const stop = new AbortController();
    const timer = setTimeout(() => stop.abort(), waitMs);
    try {
      return await fetch(request, { signal: stop.signal });
    } finally {
      clearTimeout(timer);
    }
  }

  async function answer(event, url) {
    const { request } = event;
    if (!(await caches.has(CACHE))) return fetch(request);
    const cache = await caches.open(CACHE);
    // Every address of the app is the same page.
    const key = request.mode === 'navigate' ? base.href : url.href;
    const copy = await cache.match(key, { ignoreSearch: !lasting(url) });
    if (copy && (lasting(url) || Date.now() < awayUntil)) return copy;
    let response;
    try {
      response = copy
        ? await fromServer(request, 4000)
        : await fetch(request);
    } catch (error) {
      if (!copy) throw error;
      awayUntil = Date.now() + 15000;
      return copy;
    }
    if (copy && response.status >= 500) return copy;
    if (response.status === 200) {
      const kept = response.clone();
      event.waitUntil(cache.put(key, kept).catch(() => {}));
    }
    return response;
  }

  self.addEventListener('install', () => self.skipWaiting());
  self.addEventListener('activate', (event) =>
    event.waitUntil(self.clients.claim()),
  );
  self.addEventListener('fetch', (event) => {
    if (event.request.method !== 'GET' || event.request.headers.has('range')) {
      return;
    }
    const url = new URL(event.request.url);
    if (ours(url) || lasting(url)) event.respondWith(answer(event, url));
  });
})();
