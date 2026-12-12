# Solo — cat supplies, Luxor

A one-page shop for a cat-supplies business in Luxor. Static site, no build step, no
dependencies, no backend. Arabic by default with an English switch; the whole page flips
direction and language.

## What is where

| File | What it holds |
| --- | --- |
| `data.js` | **Everything you would ever change.** Brand, contact details, delivery prices, both languages, the catalogue, the boxes. |
| `index.html` | The page skeleton. Text nodes carry a `data-t` key that `data.js` fills. |
| `style.css` | All styling. Logical properties throughout, so Arabic and English share one stylesheet. |
| `app.js` | Cart, filters, product sheet, language switch, motion. No copy, no prices. |
| `img/` | Product photos, 900 × 900 JPEG. `1-hero.jpg` is 800 × 1000. Names carry an upload index; see `PHOTO-SLOTS.md`. |

## Before it goes live

1. **Contact details** — in `data.js`, `CONFIG`: `whatsapp` (digits only, with the country
   code, e.g. `201012345678`), `phone`, `instagram`. Until `whatsapp` is set, the order
   button copies the order text instead of opening a chat, and the footer says the number
   is still to come.
2. **Prices** — every product has a `price` in EGP, and some have `variants` (1.5 kg / 5 kg,
   one can / twelve). Check them against what the shop actually charges today.
3. **Delivery** — `CONFIG.delivery`: `inside` (Luxor city), `outside` (rest of Egypt),
   `freeOver` (free inside Luxor from this subtotal). The cart's progress bar and the
   checkout total both read these.
4. **Photos** — see `PHOTO-SLOTS.md`. The current images are studio-style illustrations for
   the demo; the owner's own photos replace them one for one, same file names.

## Language

`CONFIG.defaultLang` is `"ar"` or `"en"`. That is the whole switch. A visitor's own choice
is remembered in `localStorage` under `solo.lang`, and the button in the header flips it.

All copy lives in `COPY` in `data.js` as `{ ar, en }` pairs, keyed the same way as the
`data-t` attributes in `index.html`. Product names, specs and descriptions are `{ ar, en }`
on each product. Nothing in `app.js` or `index.html` hard-codes a sentence.

Arabic is Egyptian Arabic, not Modern Standard. Brand name stays Latin: `Solo`.

## Orders

There is no server, so there is no order database. The flow is the one local shops actually
use: build the cart, fill in name, phone, area and address, then send the finished order on
WhatsApp. The button opens `wa.me` with the whole order written out, item by item, with the
delivery fee and the total. If no number is configured, the same text is copied to the
clipboard instead.

Payment is cash on delivery; nothing is charged online.

## Local preview

```
python3 -m http.server 8000
```

Then open `http://localhost:8000`. Opening `index.html` straight from disk also works, but
some browsers block `localStorage` on `file://`, which only costs you the remembered cart.

## Deploy

Any static host. On GitHub Pages: push to `main`, then Settings → Pages → Deploy from a
branch → `main` / root.
