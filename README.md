# Shoe Store — Model vs Model

Two AI models were given the **identical brief** and built the same thing from scratch, in isolation: a futuristic, *living* shoe store set in 2047, with a cute AI concierge agent that actually helps you shop. This repo is both entries, plus an honest comparison.

> No build step, no backend, no API keys. Plain HTML/CSS/JS. Every shoe is inline SVG art, so both sites render offline.

## The brief (identical for both)

Invent a futuristic shoe brand selling shoes of ~2047 (self-lacing, levitating, climate-adaptive, mood-reactive). The store must feel alive: animated hero shoe with mouse tilt, live ticker, drop countdown, marquee, scroll reveals, moving stock. Required: sticky nav · hero · drops with real countdown · shop with at least 12 products · working category filter / search / sort / size filter · quick-view modal (recolourable shoe, required size) · cart drawer with localStorage persistence · mock checkout with order confirmation · wishlist · a cute floating AI agent (chat, quick replies, **real actions**: recommend products in-chat, filter the shop, add to cart, swap the hero shoe, guided tour, style quiz, policy answers) · tech/lab section · testimonials · validated newsletter · responsive + accessible (prefers-reduced-motion, aria labels).

## The entries

| Dimension | Muse Ember | DeepSeek |
|---|---|---|
| Model | opencode/muse-ember-1.1-free · #max | opencode/deepseek-v4.1-flash-free · #max (†) |
| Folder | muse-ember/ | deepseek-1017/ |
| Brand | **ORBITSTRIDE 2047** — Shoes that think ahead of you | **KINETIQ** — Shoes that wake up with you |
| AI agent | **Nova** — floating orb robot, 3 moods, proactive greeting | **Pip** — lime orb, 5 moods, speech bubble, size memory |
| Palette | Acid lime + ink black + solar orange on warm off-white | Solstice lime/orb theme (no CDN, no image files) |
| Products | 14 | 14 |
| Size | 4 files · ~103 KB | 10 files · ~441 KB (self-hosted fonts incl.) |
| Fonts | Google Fonts (graceful fallback) | **Self-hosted** — zero external requests |
| Run | python3 -m http.server 8000 in muse-ember/ | python3 -m http.server 8001 in deepseek-1017/ |

† **Honesty note (model substitution):** DeepSeek was first launched as tokenharbor/deepseek-v4.1-flash-1017#max, but that attempt failed instantly — the TokenHarbor key had no active plan / wallet balance. Per the repo owner's choice it was relaunched on the free OpenCode build of the same model family. So read this as *DeepSeek V4.1 Flash (free)* vs *Muse Ember 1.1 Free*, not the paid TokenHarbor 1017. DeepSeek also received a mid-run finish-fast nudge that Muse did not.

## Verdict (summary)

**DeepSeek/KINETIQ wins on points; Muse/ORBITSTRIDE wins on elegance.** (Dead heat on raw score — see COMPARISON.md.)

- KINETIQ: deeper agent (Pip remembers your size, budget search, 5 moods), strictly offline (self-hosted fonts), and it bug-hunted during its own Chromium end-to-end pass (fixed a boot crash, feed field mismatch, header-search routing, horizontal overflow).
- ORBITSTRIDE: the same feature checklist in a quarter of the bytes and 4 clean files — much easier to extend. Only deduction: Google Fonts is an external request.
- Full breakdown: COMPARISON.md

## Run both (side by side)

    git clone https://github.com/krshforever/shoe-store-model-vs-model.git
    cd shoe-store-model-vs-model/muse-ember    && python3 -m http.server 8000   # http://localhost:8000
    cd ../deepseek-1017                        && python3 -m http.server 8001   # http://localhost:8001

### On your phone (same Wi-Fi / LAN)

Bind to all interfaces and use this machine's LAN IP (find it with hostname -I):

    python3 -m http.server 8000 --bind 0.0.0.0   # in muse-ember/
    python3 -m http.server 8001 --bind 0.0.0.0   # in deepseek-1017/
    # phone browser -> http://<LAN-IP>:8000  and  http://<LAN-IP>:8001

## Repo layout

    .
    ├── README.md          (you are here)
    ├── COMPARISON.md      (multi-model, multi-dimension scorecard)
    ├── muse-ember/        Muse Ember 1.1 Free entry (ORBITSTRIDE / Nova)
    │   └── index.html · styles.css · app.js · README.md
    └── deepseek-1017/     DeepSeek V4.1 Flash Free entry (KINETIQ / Pip) (†)
        ├── index.html · favicon.svg · README.md
        ├── css/           styles.css + fonts.css
        ├── js/            products.js · art.js · app.js
        └── assets/fonts/  self-hosted woff2 (Archivo, Instrument Serif, JetBrains Mono)

## Known limitations (both)

- Checkout, newsletter and orders are front-end demos — no payment, no server.
- The AI agents are rule-based JS concierges (no LLM API key by design); Pip/Nova match common phrasings and quick-reply chips, with friendly fallbacks.
- Stock counts and the live purchase feed are simulated fixtures.
- KINETIQ's fonts are SIL Open Font License families (Archivo / Instrument Serif / JetBrains Mono) self-hosted as woff2.
