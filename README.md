# BLOOP website

The marketing site for BLOOP, the free period tracker. Plain HTML and CSS, no build step, two small scripts.

## Pages

| File | What it is |
|---|---|
| `index.html` | Landing page: hero with the falling-fruit bowl, pink "free" band, FAQ. "The app" swaps the copy for four auto-playing slides (one per fruit, with dots), then "And more…" and the pregnancy and privacy sections |
| `script.js` | The only script: expand/collapse for "The app", slide timer, fruit clicks. No tracking or storage |
| `roots.html` | Our goals (nav label; the page is still the Copenhagen map): Copenhagen map (free products, shops and prices) |
| `faq.html` | All common questions |
| `privacy.html` | Privacy policy (**draft**, see the yellow placeholders) |
| `contact.html` | Contact (**email still to be chosen**) |
| `support.html` | Support: common problems, deleting your data and account (the App Store support URL and the Google Play account-deletion link), urgent help |
| `404.html` | Shown by GitHub Pages for any missing address; uses absolute paths |
| `first-visit.js` | Runs in `<head>`: lets the fruit fall only on the first landing of a visit |
| `CNAME` | The custom domain for GitHub Pages: bloopperiodtracking.dk |
| `.nojekyll` | Tells GitHub Pages to publish the files as they are, including `.well-known/` |
| `.well-known/security.txt` | Where to report security problems |
| `robots.txt`, `sitemap.xml` | For search engines, on bloopperiodtracking.dk |
| `styles.css` | All styles. Tokens at the top: the bold purple & pink palette, plus the app's "Fruit pastel" colours still used on inner pages |

The landing page follows "BLOOP · Bold purple & pink website" inside the "WEBSITE" frame on the "Fruit bowl redesign" page in Figma. Bold versions of the features, sharing and Copenhagen sections sit next to it and are not built yet.

## Preview

Open `index.html` in a browser, or serve the folder:

```sh
cd website
python3 -m http.server 8000   # then open http://localhost:8000
```

## Before publishing

Search for `class="todo"`: every yellow placeholder must be filled in or removed.

- Contact email: info@bloopperiodtracking.dk is on the contact, support and privacy pages and in `.well-known/security.txt` (renew its Expires date each year). The mailbox must exist before launch.
- Data controller name and address, legal basis and retention periods (privacy policy).
- Remove the "Draft" note on the privacy policy once it has been reviewed.
- Swap the "Coming soon" store pills for real App Store and Google Play links.

## Privacy rules for this site

- No trackers, no analytics, no cookies, no third-party scripts or fonts.
- No inline `<script>` or `style="…"`: the content security policy `<meta>` at the top of every page blocks them. Every new page needs that `<meta>` too. Put code in a `.js` file and styles in `styles.css`.
- Never copy keys or secrets from the app (Supabase or anything else) into this folder.

## Assets

- `assets/og-image.png`: the 1200 × 630 picture shown when a link to the site is shared (logo, tagline, fruit bowl).
- `assets/apple-touch-icon.png`: 180 × 180 home-screen icon (the peach on lilac).
- `assets/map-copenhagen.png`: map preview, exported from Figma (584 × 410, 1x only).
- `assets/bold/*.svg`: outlined fruit bowl, shadow and pink-band figs for the landing page, exported from Figma.
