# Site base path

This site is built and deployed with `flutter build web --base-href "/home/"` (see the `publish-to-website.yml` workflow in the `edgewise_launcher` repo, and any other source repo's equivalent sync workflow). It is served at `nistudious.github.io/home/...`, not at the domain root.

- Any absolute path in app content (markdown links, `demoUrl`, in-app route references, etc.) **must include the `/home/` prefix** — e.g. `/home/apps/edgewise-launcher/how-to`, not `/apps/edgewise-launcher/how-to`. A path missing that prefix 404s on the live site even though it looks plausible in isolation.
- Check existing sibling entries in `apps/portfolio/assets/data.json` (e.g. `demoUrl` values) for the current correct prefix before adding a new absolute path.

# Source of truth for synced app entries

Several apps in `apps/portfolio/assets/data.json` (and `howto.json`) are synced in automatically from each app's own repo (e.g. `edgewise-launcher` from the `edgewise_launcher` repo's `docs/website/`) via a scheduled PR workflow in that source repo. For those apps:

- Don't hand-edit the synced content here for anything the source repo's `docs/website/` covers — fix it in the source repo instead, so the fix survives the next sync (a direct edit here gets overwritten on the next auto-sync PR).
- It's fine to patch here directly only as an emergency fix for an already-deployed bug (e.g. a broken live link) ahead of the next sync — but still fix the source repo in the same pass, and say so in the commit/PR description.
