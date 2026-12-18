# just let me know.

Central digital identity and personal brand website of **Mohamed Shamil** at **[justletmeknow.app](https://justletmeknow.app/)**.

The site pairs with Mohamed Shamil's personal site at **[mohamedshamil.justletmeknow.app](https://mohamedshamil.justletmeknow.app/)**, keeping both deployments independent.

## Structure

Plain static HTML, CSS, and JavaScript with no build step:

- `public/index.html` - personal brand page (`Perspective`, `Focus`, `Direction`, `Connect`)
- `public/styles.css` - editorial layout, responsive rules, and print styles
- `public/main.js` - single `SITE_CONFIG.personName` variable, light/dark theme toggle, header scroll state, mobile navigation drawer, and scrollspy
- `public/favicon.svg` - brand icon
- `public/robots.txt` & `public/sitemap.xml` - search indexing metadata
- `wrangler.jsonc` - Cloudflare Workers static-assets deployment config

## Run locally

Open `public/index.html` in a browser, or serve the `public` directory locally:

```bash
python -m http.server 8000 -d public
```

## Deploy

Deployed via Cloudflare Workers static assets to `justletmeknow.app` and `www.justletmeknow.app`:

```bash
wrangler deploy
```

Typefaces: Plus Jakarta Sans and IBM Plex Mono (loaded from Google Fonts).
