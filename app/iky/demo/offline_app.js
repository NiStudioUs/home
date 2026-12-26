// Keeps the app's own files, so that it opens without the server. Called by
// lib/core/platform/offline_app_web.dart.
(() => {
  const CACHE = 'iky-app';
  const possible = () =>
    window.isSecureContext && 'serviceWorker' in navigator && 'caches' in window;
  const engine = /^https:\/\/(fonts\.gstatic\.com|www\.gstatic\.com\/(flutter-canvaskit|firebasejs))\//;

  async function mark(url) {
    const response = await fetch(url, { method: 'HEAD', cache: 'no-cache' });
    return response.headers.get('etag') ?? response.headers.get('last-modified');
  }

  window.ikyOffline = {
    possible,

    // Keeps the page, everything it has loaded, and [assets].
    async keep(assets) {
      if (!possible()) return;
      const base = document.baseURI;
      const current = await navigator.serviceWorker.getRegistration(base);
      const script = (current?.active ?? current?.waiting ?? current?.installing)
        ?.scriptURL;
      // The one for push messages does this work too.
      if (!script?.includes('firebase-messaging-sw.js')) {
        await navigator.serviceWorker.register('offline_worker.js', {
          scope: new URL(base).pathname,
          updateViaCache: 'none',
        });
      }
      // Only now, as the worker is idle until there is one.
      const cache = await caches.open(CACHE);
      const main = new URL('main.dart.js', base).href;
      const before = await cache.match(main);
      const was =
        before?.headers.get('etag') ?? before?.headers.get('last-modified');
      const changed = !before || was !== (await mark(main));
      const loaded = performance
        .getEntriesByType('resource')
        .map((entry) => entry.name)
        .filter(
          (name) =>
            engine.test(name) ||
            (name.startsWith(base) &&
              !/^(api|admin|health)(\/|$|\?)|(_worker|-sw)\.js/.test(
                name.slice(base.length),
              )),
        );
      const files = [
        ...new Set([
          base,
          main,
          ...['index.html', 'manifest.json', 'version.json', 'install_prompt.js',
            'offline_app.js', 'flutter_bootstrap.js', 'favicon.png',
            ...assets].map((name) => new URL(name, base).href),
          ...loaded,
        ]),
      ];
      // The program last: until it is there, everything is asked for again.
      const rest = files.filter((file) => file !== main);
      const save = async (file) => {
        try {
          if (await cache.match(file)) {
            if (!changed || engine.test(file)) return;
          }
          const response = await fetch(file, { cache: 'no-cache' });
          if (response.status === 200) await cache.put(file, response);
        } catch (_) {
          // Kept when it is used.
        }
      };
      const next = async () => {
        while (rest.length) await save(rest.shift());
      };
      await Promise.all([next(), next(), next(), next()]);
      await save(main);
    },

    // Forgets the files. The worker then does nothing.
    async forget() {
      if (!possible()) return;
      await caches.delete(CACHE);
      const current = await navigator.serviceWorker.getRegistration(
        document.baseURI,
      );
      if (current?.active?.scriptURL.includes('offline_worker.js')) {
        await current.unregister();
      }
    },
  };
})();
