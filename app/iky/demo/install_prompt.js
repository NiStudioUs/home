// Keeps the browser's install prompt for Settings > Install App.
// Read by lib/core/platform/app_install_web.dart. A file of its own because the
// server's content security policy blocks inline scripts.
(() => {
  let promptEvent = null;
  let installed = false;
  const changed = () => window.ikyInstall.onchange?.();

  window.ikyInstall = {
    onchange: null,
    state() {
      // Running as the installed app: nothing left to offer.
      if (
        matchMedia('(display-mode: standalone)').matches ||
        navigator.standalone === true
      ) {
        return 'unavailable';
      }
      if (installed) return 'installed';
      if (promptEvent) return 'ready';
      if (!window.isSecureContext) return 'insecure';
      // iPads report themselves as Macs, but only they have a touch screen.
      const apple =
        /iPhone|iPad|iPod/.test(navigator.userAgent) ||
        (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
      return apple ? 'appleMobile' : 'browserMenu';
    },
    async prompt() {
      const event = promptEvent;
      if (!event) return;
      // Each event can be used once; the browser sends another if declined.
      promptEvent = null;
      try {
        await event.prompt();
        await event.userChoice;
      } finally {
        changed();
      }
    },
  };

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    promptEvent = event;
    changed();
  });
  window.addEventListener('appinstalled', () => {
    promptEvent = null;
    installed = true;
    changed();
  });
})();
