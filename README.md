# Inn website: draft mock

A first-draft, static mock website for a small Vermont village inn, made for the owner to review. It is **not** the inn's website:

- the preview is behind a simple password screen (`site/assets/js/gate.js`);
- every page carries a yellow "draft mock" banner and `noindex`;
- many photos are borrowed placeholders that are **not** cleared for use (see `site/credits.html` and the photo manifests).

## View it

The preview is published with GitHub Pages from the `site/` folder on every push to `main` (`.github/workflows/pages.yml`).

To run it locally:

```sh
cd site && python3 -m http.server 8080   # then visit http://localhost:8080
```

Use **"Show what we need from you"** in the yellow banner to switch on review mode. In review mode:
- every detail still needed from the owner turns into a yellow tag with the question beside it;
- every photo that isn't cleared for publication shows a "Draft photo" chip.

Add `?review=1` to any URL to open it in review mode.

## What's here

| Path | What it is |
|---|---|
| `site/` | The mock: plain HTML + CSS, no build step |
| `site/assets/css/site.css` | Design system ("Main Street Register"): tokens, components, and the mock-only review styles at the bottom |
| `site/assets/js/gate.js` | Mock-only password screen. Not real security: the files in this repo are public |
| `site/assets/js/mock.js` | Mock-only review-mode toggle |
| `site/assets/photos/{inn,vermont}/` | `web/` holds the 1600px copies the pages use; `manifest.json` records each photo's source, author, license and rights class |

## Placeholder conventions

- `<span class="tbc" data-ask="question">stand-in</span>`: a detail to confirm with the owner.
- `.draft-chip`: a photo that is a placeholder. Check `site/credits.html` and the manifests before publishing anything.
- External links use these constants (find-and-replace when real):
  - `https://book.example.com/saxtons-river-inn` (booking engine)
  - `https://www.opentable.com/r/the-saxtons-river-inn-saxtons-river` (tables)
  - `tel:+18028692110`

## Before this goes live

1. Replace every `.tbc` with real details, or remove it.
2. Replace or license every draft photo.
3. Remove the mock banner, `gate.js`, `mock.js`, the review styles (section 8 of `site.css`) and `noindex`.
4. Wire the events form to a real form handler, and the newsletter to a real list.
