# BLOOP website

The marketing site for BLOOP, the free period tracker. Plain HTML and CSS, no build step, no JavaScript.

## Pages

| File | What it is |
|---|---|
| `index.html` | Landing page: hero with the falling-fruit bowl, free / download block, features, cycle phases, sharing, pregnancy, privacy, Copenhagen map, FAQ |
| `faq.html` | All common questions |
| `privacy.html` | Privacy policy (**draft**, see the yellow placeholders) |
| `contact.html` | Contact (**email still to be chosen**) |
| `styles.css` | All styles. Colour tokens at the top mirror `lib/theme.dart` ("Fruit pastel") |

The design is the second "BLOOP · Website" version inside the "WEBSITE" frame on the "Fruit bowl redesign" page in Figma.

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

- `assets/fruit/*.svg`: fruit bowl illustration, exported from Figma.
- `assets/bowl_cycle.png`: fruit bowl nav art, copied from the app's `assets/nav/`.
- `assets/map-copenhagen.png`: map preview, exported from Figma (584 × 410, 1x only).
