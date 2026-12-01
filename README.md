# BLOOP website

The marketing site for BLOOP, the free period tracker. Plain HTML and CSS, no build step, no JavaScript.

## Pages

| File | What it is |
|---|---|
| `index.html` | Landing page: hero with the falling-fruit bowl, pink "free" band, FAQ. "The app" swaps the copy for four auto-playing slides (one per fruit, with dots), then "And more…" and the pregnancy and privacy sections |
| `script.js` | The only script: expand/collapse for "The app", slide timer, fruit clicks. No tracking or storage |
| `roots.html` | Our goals (nav label; the page is still the Copenhagen map): Copenhagen map (free products, shops and prices) |
| `faq.html` | All common questions |
| `privacy.html` | Privacy policy (**draft**, see the yellow placeholders) |
| `contact.html` | Contact (**email still to be chosen**) |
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

- Contact email (contact page and privacy policy).
- Data controller name and address, legal basis and retention periods (privacy policy).
- Hosting provider name (privacy policy, "This website").
- Remove the "Draft" note on the privacy policy once it has been reviewed.
- Swap the "Coming soon" store pills for real App Store and Google Play links.

## Privacy rules for this site

- No trackers, no analytics, no cookies, no third-party scripts or fonts.
- Never copy keys or secrets from the app (Supabase or anything else) into this folder.

## Assets

- `assets/map-copenhagen.png`: map preview, exported from Figma (584 × 410, 1x only).
- `assets/bold/*.svg`: outlined fruit bowl, shadow and pink-band figs for the landing page, exported from Figma.
