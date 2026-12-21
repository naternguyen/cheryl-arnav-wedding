# Cheryl & Arnav — Clickable Wedding Invitation

A static site: plain HTML, CSS and JS. There is no build step and nothing to install.

```
chau-wedding/
├── index.html          # structure + ornaments (no need to edit)
├── css/style.css       # theme: colours, fonts, effects
├── js/config.js        # ← ALL CONTENT lives here (names, date, venue, photos...)
├── js/main.js          # behaviour (envelope, countdown, gallery, routing)
└── assets/
    ├── images/         # couple.svg + gallery-*.svg are PLACEHOLDERS → replace them
    └── audio/          # (optional) background music
```

> Hướng dẫn tiếng Việt cho RSVP và nhạc nền: [HUONG-DAN.md](HUONG-DAN.md)

## 1. Edit the content

Open `js/config.js` and change:

| Field | Purpose |
|---|---|
| `bride`, `groom` | `shortName` (second page only), `firstName` (cover, invitation), full name, parents |
| `nameOrder` | `"bride-first"` or `"groom-first"` |
| `dateISO` | Event time, **including the time-zone offset**: `2026-12-26T17:00:00+07:00` |
| `events` | Order of the day. `icon`: `rings` · `glass` · `dinner` · `heart` |
| `venue` | Venue name, address and Google Maps link |
| `rsvp` | Google Form link, phone, email (leave `""` to hide) |
| `gallery` | List of wedding photos plus captions |
| `couplePhoto` | Photo shown inside the oval seal on the envelope |
| `invitationArtwork` | Artwork the invitation card is painted on: `hero` (portrait image for the top), `bridge` (short strip continuing it), `body` (tall seamless tile for the rest). Text inset: `--edge-l`/`--edge-r` in `css/style.css` |
| `invitation.introLead`, `invitation.intro` | The two short groups above the heart (`\n` = line break) |
| Bilingual text | Most text fields take a string or `{ vi: "…", en: "…" }`: Vietnamese first, English underneath |
| `galleryBackground` | Full-screen photo backdrop behind the album (`""` = plain theme) |
| `music` | Path to an mp3 (leave `""` to hide the music button). Changing it: `HUONG-DAN.md` |

**Photos:** put the files in `assets/images/` (e.g. `couple.jpg`, `01.jpg`...) and update the paths in `config.js`.
- Seal photo: portrait (3:4), with the faces in the middle.
- Gallery: 1600px on the long edge, JPG/WebP, < 400 KB each. Compress with [squoosh.app](https://squoosh.app).

**Colours:** the CSS variables at the top of `css/style.css` (`--blush`, `--gold`, ...).

**Social share preview (Zalo/Facebook):** in `index.html`, edit `og:title` and `og:description`, and set `og:image` to the **absolute** URL of a JPG of about 1200×630 (e.g. `https://<domain>/assets/images/og-cover.jpg`).

## 2. Run it locally

```bash
cd chau-wedding
python3 -m http.server 8000
# open http://localhost:8000
```

Deep links (they skip the envelope): `/#choose`, `/#invitation`, `/#gallery`.

## 3. Free hosting

All four options below are free, come with HTTPS, and need no server.

### Option A — GitHub Pages (recommended if you already use Git)

1. Create a new **public** repo on GitHub, e.g. `chau-wedding` (no README).
2. Push the code:
   ```bash
   cd chau-wedding
   git add .
   git commit -m "Wedding invitation"
   git remote add origin https://github.com/<username>/chau-wedding.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
4. After about 1 minute the site is live at `https://<username>.github.io/chau-wedding/`.
5. Every time you edit: `git add . && git commit -m "update" && git push`. It redeploys on its own.

> Free GitHub Pages requires a public repo. Do not put sensitive information in it (private phone numbers, home addresses).

### Option B — Netlify Drop (fastest, no Git needed)

1. Go to <https://app.netlify.com/drop> and log in.
2. Drag and drop the whole `chau-wedding` folder into the page. You get a link like `https://xxx.netlify.app` within seconds.
3. Rename it: **Site configuration → Change site name** → `chau-minh-wedding.netlify.app`.
4. To update, drag the folder in again under **Deploys**, or connect the GitHub repo for automatic deploys.

### Option C — Cloudflare Pages (fast CDN, good for guests in Vietnam)

1. <https://dash.cloudflare.com> → **Workers & Pages → Create → Pages**.
2. Choose **Upload assets** (drag the folder in) or **Connect to Git** (pick the repo).
3. Build settings: Framework `None`, Build command left empty, Output directory `/`.
4. The link is `https://<project>.pages.dev`.

### Option D — Vercel

```bash
npx vercel        # log in, then accept the defaults
npx vercel --prod
```

### Custom domain (optional)

Buy a domain (about 250k VND/year for a `.com`), then:
- GitHub Pages: Settings → Pages → Custom domain, and add a `CNAME` record pointing to `<username>.github.io`.
- Netlify / Cloudflare / Vercel: Domain settings → Add domain, then follow the DNS instructions.

## 4. Checklist before sending to guests

- [x] Replaced the gallery placeholders (`photo-01.jpg` … `photo-09.jpg`)
- [x] Replaced the seal placeholder (`seal-couple.jpg`, from WeddingPhoto7)
- [ ] Checked names, parents, date, time zone and venue in `config.js`
- [ ] The RSVP link works (Google Form): see `HUONG-DAN.md`
- [ ] Opened it on a real phone (iOS Safari plus Android Chrome / the Zalo in-app browser)
- [ ] Set `og:image` to an absolute URL and tested the preview by sharing the link in Zalo/Messenger
