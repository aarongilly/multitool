# Multitool

A suite of self-contained, offline-first utility tools. No build step, no
CDN dependencies, no framework. Each tool is one HTML file you can double-click
to open locally, or install as an app on your phone.

## What's in here

```
index.html          ← hub page + PWA shell (install this one on your phone)
manifest.json        ← PWA metadata (name, icons, display mode)
sw.js                 ← service worker — precaches every tool for offline use
case-transform.html  ← standalone tool, double-click-able on its own
file-metadata.html   ← standalone tool, double-click-able on its own
icons/                ← app icons used by manifest.json and Apple touch icon
```

## Using it locally on your computer

Just double-click `case-transform.html` or `file-metadata.html` — each one
opens and runs entirely on its own, with no server and no other files
required. `index.html` also opens fine locally as a simple links page, but
the "install as an app" step below only works once it's hosted over `https`.

## Deploying to GitHub Pages

1. Create a new GitHub repo (or use an existing one) and push this whole
   folder's contents to it.
2. In the repo settings, go to **Pages**, and set the source to your
   default branch, root folder (`/`).
3. GitHub will publish it at `https://<your-username>.github.io/<repo-name>/`.
   That URL should load `index.html` automatically.

## Installing on your iPhone

1. Open the GitHub Pages URL in **Safari** (must be Safari — other iOS
   browsers can't trigger the install).
2. Tap the **Share** icon, then **Add to Home Screen**.
3. After that first load, every tool works completely offline — no
   connection needed.

## Adding a new tool later

1. Write it as a new single self-contained `.html` file at the repo root,
   following the same shared brand tokens block (`:root { --paper: ...`)
   at the top of the other tool files' `<style>` tags.
2. Add a `<li class="tool-card">` link to it in `index.html`.
3. Add its filename to `PRECACHE_URLS` in `sw.js` **and** bump `CACHE_NAME`
   (e.g. `jm-tools-v1` → `jm-tools-v2`) so installed phones actually fetch
   and cache the new file instead of serving a stale list.
