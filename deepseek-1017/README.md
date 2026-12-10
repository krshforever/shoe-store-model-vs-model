# KINETIQ — Shoes that wake up with you

A fictional 2047 footwear label, built as a single-page storefront with no build step, no framework, no CDN and no image files. Every shoe is drawn live as inline SVG, and the concierge is a small lime orb named **Pip**.

- **Brand:** KINETIQ · Sole Labs, Neo-Kyoto
- **Tagline:** *Shoes that wake up with you.*
- **Theme:** Solstice Drop 014 — numbered runs, no restocks, very dubious lunar science.

## Run it

From this folder:

    python3 -m http.server 8000

Then open <http://localhost:8000>.

No install, no build, no network. Fonts are self-hosted in `assets/fonts/` and every visual is CSS or inline SVG, so the page renders identically offline. A direct `file://` open also works in most browsers, but a local server is recommended for correct font loading.

## What is in the box

### Storefront
- **Sticky glass header** with nav, search, wishlist and bag counters, and an "Ask Pip" shortcut.
- **Animated hero** with a mouse-tilt 3D stage, rotating feature ring, floating tech chips, live colourway switching and an auto-rotating featured pair.
- **Real countdown** for the Solstice Hour drop, persisted in `localStorage` and self-renewing if it ever expires.
- **Live floor feed** cycling real-looking purchase events, with a moving stock bar and visitor count.
- **Editorial marquee**, scroll reveals, ambient dust canvas, animated stat counters and lab meters.
- **14 products** across Runners, Street, Court, Boots and Concept, each with 3 colourways, stock, rating, badge and specs.
- **Working filters:** category chips, free-text search (name, tagline, tech, colour, specs), US size filter, and sorting by featured / price / rating / newest. Live result count and an empty state.
- **Quick view dialog:** recolourable SVG art, colourway swatches, size selection (sold-out sizes struck through), quantity stepper, wishlist toggle, fit note and spec list. Adding without a size is blocked with a visible error and a shake.
- **Bag drawer:** line items with art, size and colourway, quantity steppers, remove, subtotal, free-shipping progress bar, persisted in `localStorage`.
- **Wishlist drawer:** save/remove from cards or quick view, persisted.
- **Demo checkout:** validated email/name/address/city/postcode, three fictional payment rituals, order summary, fake fabrication delay, confirmation with order number `KQ-2047-XXXXX`, itemised receipt and cart clearing.
- **The Lab:** four invented technologies with animated counters, progress bars and orbital decoration.
- **Voices:** four testimonials plus a press strip.
- **Newsletter:** real validation, success state and toast.
- **Footer:** category shortcuts, help dialogs (shipping, returns, sizing, materials, contact, showroom, privacy, terms, accessibility), opening hours and © 2047.
- **Toasts** for every meaningful action.

### Pip, the concierge
A CSS/SVG orb with blinking eyes, five moods (`happy`, `excited`, `thinking`, `curious`, `proud`), bobbing idle animation, an antenna and a proactive speech bubble after ~7 seconds.

Pip is a fully client-side, rule-based chat that actually does things:
- Greets, answers who/what it is, jokes, reacts emotionally.
- **Recommends real products** with clickable mini-cards (view or add).
- **Filters the shop** by category on request.
- **Adds a recommended pair to the bag** using a remembered AI-fit size, and tells you how to change it (say "my size is 10").
- **Changes the hero shoe**, opens the bag, opens checkout, or opens policy dialogs.
- **Style quiz** with five answers, mapped to a category and two real recommendations.
- **Guided tour** of the shop, drops, lab and newsletter, with a next-stop button.
- Budget search ("under $200"), size questions, price/stock lookups, shipping, returns, materials and order status.
- Quick-reply chips, typing indicator, per-message timestamps, and live announcements when you place an order or join the newsletter.

## Controls

| Action | How |
| --- | --- |
| Search | Header search, mobile menu search, or the shop toolbar field |
| Filter | Category chips, size select, sort select, Reset |
| Quick view | Click a product name, Quick view, or Add on a card |
| Choose colour | Swatches in quick view, hero colour dots, or card swatches |
| Add to bag | Select a size in quick view, then Add to bag |
| Wishlist | Heart on a card or in quick view |
| Bag / wishlist | Header icons |
| Checkout | Bag → Checkout → fill the demo form |
| Pip | Lime orb bottom-right, any "Ask Pip" button, or Esc to close |
| Policies | Footer Help column |

Keyboard: `Tab` moves through every control with a lime focus ring, `Esc` closes dialogs, drawers and Pip, and the skip link jumps straight to the shop. Dialogs use native `<dialog>` semantics.

## Tech notes

- **Files:** `index.html`, `css/styles.css`, `css/fonts.css`, `js/products.js` (catalogue), `js/art.js` (SVG shoe generator), `js/app.js` (shop, cart, checkout, Pip), `assets/fonts/`, `favicon.svg`.
- **No dependencies.** Vanilla ES5-compatible JavaScript, modern CSS (custom properties, grid, `:has` in checkout payment cards, `clamp()`).
- **Art:** five parametric silhouettes (runner, street, court, boot, concept) composed from layered SVG paths, linear gradients and unique per-instance gradient IDs. Colourways recolour them instantly; no raster assets exist.
- **State:** cart, wishlist, drop deadline, last order, newsletter status and Pip's met-flag live in `localStorage`. Nothing is sent to a server.
- **Motion:** `prefers-reduced-motion` disables the dust canvas, tilt, marquees, reveal transitions and idle loops.
- **A11y:** landmarks, skip link, labelled icon buttons, `aria-live` result count and chat log, `aria-pressed` toggles, visible focus, reduced-motion support.

## Known limitations

- Checkout is a demo: no payment, no server, no email. Order numbers are generated in the browser.
- Pip is rule-based, not a language model. It handles the intents listed above; genuinely odd input gets a friendly fallback.
- Stock values are static fixtures, apart from the simulated live-feed counter. "Moving stock" is theatrical.
- The size filter treats sold-out sizes on a product as unavailable for that pair.
- Tested in Chromium; `dialog`, `:has` and `backdrop-filter` need a current browser.

Made on Earth. Assembled in orbit. No purple gradients were harmed.
