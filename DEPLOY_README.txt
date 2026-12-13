# PrepWeek — Deployment Guide (v12.0.5)

Live site: https://rowanjmedlock.github.io/MealPrepTool/
Repo:      https://github.com/rowanjmedlock/MealPrepTool  (GitHub Pages: main branch, root folder)

## Files in this folder
- index.html     — the app (PrepWeek v12.0.5)
- sw.js          — service worker: network-first (always loads the newest version when online,
                   falls back to the last saved copy when offline)
- manifest.json  — PWA metadata (name, colors, icons)
- icon-192.png   — app icon, 192×192
- icon-512.png   — app icon, 512×512
- DEPLOY_README.txt — this file

(icon-160.png in the repo isn't used by anything; it can stay or be deleted.)

## Deploying an update
1. On github.com open the repo → Add file → Upload files.
2. Drop in the changed files (usually just index.html). Keep the same file names.
3. Commit changes. The "pages build and deployment" run in the Actions tab finishes in ~1 minute.
4. Open the app once while online — it loads the new version.

No cache-name bump is needed any more: sw.js is network-first, so a new index.html shows up on
the next open. Only change CACHE_NAME in sw.js if you ever need to force-clear every device's
offline copy.

## Your data
Saved weeks, history, filters and settings live in each browser's own storage for this site
address. Updating the files never touches them. Don't use "Clear website data" (or Safari →
Advanced → Website Data → Remove) to fix a stale page — that also erases your data.

## Rolling back
Re-upload the previous index.html (same name), or `git revert` the commit and push.

## Install on iPhone
Open the site in Safari → Share → Add to Home Screen → Add. It works offline after the first load.
