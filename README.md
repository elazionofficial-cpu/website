# Elazion — elazionmusic.com

Rebuild of the Elazion artist website. Plain HTML/CSS/JS — no build step, no framework,
no dependencies. Three pages: Home, Music (full catalog), Resources (gear & books).
No blog, no contact form (booking/promo emails only).

## Project structure

```
index.html          Home — hero, streaming stats, bio, favorite projects, podcast/mix-master CTAs
music.html           Full discography grid (data lives in script.js, CATALOG array)
resources.html       Gear + book recommendations
styles.css            All styling
script.js             Mobile nav toggle, shared footer, catalog grid rendering
assets/               Images (brand assets pulled from the current live site)
vercel.json            Enables clean URLs (/music instead of /music.html)
serve.py               Local dev server that mimics Vercel's clean URLs
```

## Running it locally

No install needed — just Python (already on your Mac):

```bash
python3 serve.py
```

Then open http://localhost:8765

## Editing content

- **Catalog / discography**: edit the `CATALOG` array at the top of [script.js](script.js) —
  each entry is `{ title, img, url }`. Cover art lives in `assets/catalog/`.
- **Stats, bio, featured projects**: edit directly in [index.html](index.html).
- **Gear & book lists**: edit directly in [resources.html](resources.html).
- **Colors/fonts/spacing**: CSS custom properties at the top of [styles.css](styles.css)
  (`:root { --bg, --accent, ... }`).

## Deploying: GitHub + Vercel

This part needs your own GitHub and Vercel accounts (I can't log into those for you).
From this folder:

### 1. Push to GitHub

Create a new **empty** repo at https://github.com/new (no README/gitignore/license —
this project already has its own). Name it whatever you like, e.g. `elazion-website`.

Then, back in this folder:

```bash
git add -A
git commit -m "Initial rebuild of elazionmusic.com"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

(If you have the `gh` CLI installed and authenticated, you can instead run
`gh repo create elazion-website --source=. --public --push` to do all of the above in one step.)

### 2. Deploy on Vercel

1. Go to https://vercel.com/new and sign in with your GitHub account.
2. Import the repo you just pushed.
3. Framework preset: **Other** (it's static HTML — no build command, no output directory needed).
4. Click **Deploy**. You'll get a `*.vercel.app` URL within a minute.

### 3. Point www.elazionmusic.com at it

In the Vercel project → **Settings → Domains**, add `elazionmusic.com` and `www.elazionmusic.com`.
Vercel will show you the DNS records to add at your domain registrar (usually an `A` record
for the root domain and a `CNAME` for `www`). Once DNS propagates, both will serve this site
over HTTPS automatically.

## Notes

- The hero shows a static photo, not a video — the original site's hero video was served
  from Squarespace's video host and couldn't be pulled down. Drop an `.mp4`/`.webm` into
  `assets/` and swap the `<img>` inside `.hero-media-frame` for a `<video>` tag if you want it back.
- Design (colors, fonts, layout) matches the live elazionmusic.com as closely as a static
  rebuild reasonably can: white body sections, black header/footer/bio/projects bands,
  Poppins font, and the same teal (`#1095b3`) accent used for buttons.
- All streaming links (Spotify, Apple Music, fanlink.to, etc.) were carried over from the
  live site as of the rebuild date.
