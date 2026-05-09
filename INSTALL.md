# Osmica Finance — PWA Install Guide

Complete guide to deploying your finance dashboard as an installable Android app.

---

## What you have

A complete Progressive Web App in this folder:

```
osmica-pwa/
├── index.html          ← Entry point
├── app.js              ← App logic (~2,000 lines)
├── storage.js          ← IndexedDB storage
├── backup.js           ← JSON export/import
├── service-worker.js   ← Offline cache
├── styles.css          ← All styling
├── manifest.json       ← PWA metadata
└── icons/              ← App icons (11 sizes + favicons)
```

The app works fully offline after first load. All data lives in IndexedDB on the phone. No external services. No accounts. No subscriptions.

---

## How to install on your phone

You have two practical paths. **Path A (Netlify)** is easier. **Path B (GitHub Pages)** is more permanent.

### Path A — Netlify Drop (recommended, 2 minutes)

1. Go to **https://app.netlify.com/drop** on your computer
2. Open this `osmica-pwa/` folder in File Explorer / Finder
3. **Drag the entire folder** onto the Netlify Drop page
4. Wait ~10 seconds. Netlify gives you a URL like `https://random-name-12345.netlify.app`
5. On your Android phone, open **Chrome** and go to that URL
6. Chrome shows a prompt: **"Add Osmica to Home Screen"** — tap it
   - If no prompt appears: tap the **⋮** menu (top right) → **"Install app"** or **"Add to Home Screen"**
7. The app appears on your home screen with the Osmica logo. Tap to launch.

**Pro tip:** Create a free Netlify account (just email + password) so you can later update the app by dragging the folder again to the same site, instead of getting a new random URL.

### Path B — GitHub Pages (permanent, free, one-time 15-min setup)

1. Create a free GitHub account at **https://github.com/signup**
2. Create a new repository: click **"+"** → **New repository** → name it `osmica-finance` → make it **Public** → **Create**
3. On the repository page click **"uploading an existing file"** link
4. Drag **all files from the `osmica-pwa/` folder** (not the folder itself — the contents) into the upload area
5. Scroll down, click **"Commit changes"**
6. Go to **Settings** tab → **Pages** (left sidebar)
7. Under **"Branch"** select `main` → click **Save**
8. Wait 1–2 minutes. Your app is now at `https://YOUR_USERNAME.github.io/osmica-finance/`
9. Open that URL on your Android phone in Chrome, follow step 6–7 from Path A

To update later: upload new files to the same repo (overwrites existing).

---

## After install on phone

The icon launches a fullscreen app — no browser bars, no URL. Feels native.

**First use:**
1. Go to **POS tab** → tap a table → add items → close the table with payment
2. Go to **Troškovi tab** to log the day's supply costs
3. Go to **Režije tab** when any utility bill arrives
4. **Dashboard** and **Savjeti** show insights once you have ≥6 days of data
5. **Backup tab** — set a weekly reminder to download a backup

---

## Backup strategy (important)

The app stores everything on your phone. If the phone is lost, stolen, or dies — data is gone unless you have a backup.

**Recommended routine (every Saturday evening):**

1. Open the **Backup** tab
2. Tap **"Preuzmi backup fajl"** — a file `osmica-backup-YYYY-MM-DD.json` downloads
3. Send it to yourself via one of:
   - **WhatsApp "Saved Messages"** (tap your own contact → send file)
   - **Email** to yourself
   - **Google Drive** (upload to a folder called "Osmica Backups")

Keep at least the last 4 backups. If anything goes wrong, install the app on any phone, go to Backup tab → "Izaberi backup fajl" → all data returns.

---

## Multi-device use (important caveat)

Because storage is local to each phone:

- If you want to use it on **two phones at the same time** (e.g., you and wife, simultaneously), **you need to coordinate.** Each phone has its own copy. If both add data at the same time, the data won't sync automatically.
- **Workable approach:** designate ONE phone as the "master" (where all real-time POS entry happens). The other phone reads the backup for viewing reports.
- If you want true multi-device sync later, you'd need Firebase or Supabase as a cloud database — that's a bigger project and introduces monthly costs above their free tier. Not recommended until the business is significantly larger.

---

## Updating the app

If I (Claude) give you an updated version:

1. Replace the files in your Netlify Drop (drag new folder on top of the site) OR upload new files to your GitHub repo
2. On your phone: open the app, wait 10 seconds (the service worker detects the update), then **fully close the app and reopen**. Android may take one reload to pick up changes.
3. **Your data is preserved** — updates don't touch IndexedDB.

---

## Troubleshooting

**"Add to Home Screen" doesn't appear in Chrome**
- Make sure the URL uses **https://** (not http://). Netlify and GitHub Pages both provide https by default.
- In Chrome, type `chrome://flags` → search "PWA" → enable any disabled PWA flags → restart Chrome

**App looks broken / icons wrong**
- Clear Chrome's cache for the site: `chrome://settings/content/all` → find the site → **Clear & reset**
- Reinstall from home screen

**Data disappeared**
- Before panicking, check: did you uninstall Chrome or clear all Chrome data? That wipes IndexedDB.
- Install from a backup file (Backup tab → Izaberi backup fajl).

**"Service worker failed to register"**
- This only matters for offline. The app still works online. Some older Android versions (<7) have flaky service worker support.

---

## What's inside (for the curious)

- **No build step.** All files are raw HTML/JS/CSS. If you want to change a translation, edit `app.js` and re-upload.
- **No dependencies pulled from CDN** except a Google Font (Playfair Display) for headings. This font is the only thing requiring internet on first load.
- **Total app size:** ~150 KB unzipped (~50 KB gzipped). Installs and launches in under a second.
- **IndexedDB database name:** `osmica-db`. Browser dev tools can inspect it at `chrome://inspect`.

---

## Summary of all files

| File | Purpose | Lines |
|------|---------|-------|
| `index.html` | HTML shell, loads scripts | ~35 |
| `styles.css` | All visual styling | ~700 |
| `storage.js` | IndexedDB wrapper (replaces Claude's window.storage) | ~100 |
| `backup.js` | JSON export/import logic | ~55 |
| `app.js` | All UI logic, state, analytics, insights | ~1,100 |
| `service-worker.js` | Offline asset cache | ~45 |
| `manifest.json` | PWA metadata (name, icons, colors) | ~30 |
| `icons/*.png` | 13 icon files in required sizes | — |

This is a complete, standalone, installable app. No backend. No licenses. Yours to use and modify.
