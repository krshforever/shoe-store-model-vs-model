# Comparison — multiple models, multiple dimensions

Same brief, two isolated builds, scored across the things that actually differ. Scores are out of 10 and based on the delivered folders in this repo (features checked against the brief, file/code inspection, and each agent's own verification run, re-checked independently: node --check clean on every JS file, both sites served HTTP 200).

## 1. Identity

| Dimension | Muse Ember 1.1 Free (#max) | DeepSeek V4.1 Flash Free (#max) (†) |
|---|---|---|
| Brand | ORBITSTRIDE 2047 | KINETIQ (Sole Labs, Neo-Kyoto) |
| Tagline | Shoes that think ahead of you | Shoes that wake up with you |
| Art direction | Acid lime + ink + solar orange, warm off-white | Solstice/lime orb theme, editorial serif + grotesk + mono |
| Agent | Nova — orb robot, antenna, blink/bob animation | Pip — lime orb, blink/bob, speech bubble |

## 2. Feature matrix (brief checklist)

| Brief requirement | Muse | DeepSeek |
|---|---|---|
| Sticky glass header, counters | Yes | Yes |
| Hero with 3D mouse-tilt shoe | Yes + orbit rings/particles | Yes + colourway switching, auto-rotate |
| Real drop countdown | Yes, persisted across reloads | Yes, persisted, self-renewing |
| Live activity feed / moving stock | Yes, ticker + rotating stock pill | Yes, live floor feed + stock bar |
| Shop at least 12 products | Yes, 14 | Yes, 14 |
| Category / search / sort / size filters | Yes, all | Yes, all (+ header search routed in) |
| Quick-view: recolour, required size, qty, specs | Yes | Yes (size gate tested with error) |
| Cart drawer, free-shipping bar, localStorage | Yes | Yes |
| Mock checkout to order number, cart clears | Yes OS-2047-###### | Yes KQ-2047-##### |
| Wishlist + counter | Yes | Yes |
| Tech/Lab section, animated meters | Yes, 4 techs | Yes, 4 techs |
| Testimonials / newsletter validation | Yes, 3 + validated | Yes, 4 + validated |
| Toasts, a11y, reduced-motion, responsive | Yes | Yes |

## 3. The cute AI agent, in depth

| Agent ability | Nova (Muse) | Pip (DeepSeek) |
|---|---|---|
| Proactive greeting bubble | Yes, ~3.5 s | Yes |
| Typing indicator / quick-reply chips | Yes | Yes |
| Mood states | happy / excited / thinking | 5 moods |
| Recommend with in-chat product cards | Yes | Yes |
| Add recommended shoe to cart from chat | Yes | Yes |
| Filter shop from chat (show me runners) | Yes | Yes |
| Budget parsing (under $200) | Yes | Yes, budget search |
| Change hero shoe from chat | Yes, cycles hero | Yes, hero swapping |
| Guided tour | Yes, scroll tour | Yes, guided tour |
| Style quiz | Yes, budget to mission to pick | Yes, style quiz |
| Size memory across the chat | No | **Yes, remembers your size** |
| Shipping / returns / sizing answers | Yes | Yes, policy answers |
| Reacts to add-to-cart / checkout / subscribe | Yes | Yes |

Agent depth: **Muse 9/10 · DeepSeek 9.5/10**

## 4. Engineering

| Dimension | Muse Ember | DeepSeek |
|---|---|---|
| Files / total size | 4 files · ~103 KB | 10 files · ~441 KB |
| JS structure | 1 file (app.js, 549 lines per its README) | 3 modules (products.js, art.js, app.js ~1,785 lines) |
| External requests | Google Fonts only | **None — fonts self-hosted, fully offline** |
| Maintainability | **10/10 — lean, single-file logic** | 7/10 — richer, heavier, more surface area |
| Syntax / serving verified | node --check OK · HTTP 200 | node --check OK x3 · HTTP 200 |

Engineering: **Muse 9/10 · DeepSeek 8.5/10** (DeepSeek wins offline purity, Muse wins leanness)

## 5. Verification rigour (self-reported by each agent)

| | Muse | DeepSeek |
|---|---|---|
| Automated checks | node --check; headless-browser pass; jsdom re-test of Nova flows; zero JS errors | node --check x3; Chromium end-to-end, every step passed |
| Bugs found and fixed during test | Timing artefact investigated and explained | Boot crash, feed field mismatch, header-search routing, 15px overflow, runner count — all fixed pre-ship |
| End-to-end flows proven | filter, quick-view, size gate, cart, checkout, cleared; Nova recommend to add | filters/search/sort/empty-state, size gate, cart ($356, free-ship), checkout, cleared; Pip recommend/add/size-memory/tour/budget |

Verification: **Muse 9/10 · DeepSeek 9.5/10**

## 6. Scorecard

| Category | Muse | DeepSeek |
|---|---|---|
| Brief completeness | 10 | 10 |
| Cute AI agent depth | 9 | **9.5** |
| Living-store feel | 9.5 | 9.5 |
| Offline / zero-dependency | 8 | **10** |
| Code leanness and maintainability | **10** | 7 |
| Verification rigour | 9 | **9.5** |
| **Total** | **55.5 / 60** | **55.5 / 60** |

Dead heat on points — the split is philosophical: **DeepSeek shipped the maximal, strictly-offline build; Muse shipped the minimal, elegant one.** If forced to one winner for a real store: KINETIQ, because Pip's size memory + zero external requests matter at scale. If forced to one codebase to build on: ORBITSTRIDE, because 103 KB and 4 files is a gift to the next developer.

## 7. Fairness / method notes

- (†) DeepSeek's first launch (tokenharbor/deepseek-v4.1-flash-1017#max) failed on billing (no active plan / wallet balance on that TokenHarbor key) before writing any code. It was relaunched as opencode/deepseek-v4.1-flash-free#max at the owner's direction. Its folder keeps the original deepseek-1017/ name.
- DeepSeek received one mid-run finish-fast nudge; Muse ran uninterrupted. (DeepSeek still shipped the larger build.)
- Neither agent could see the other's folder; briefs were byte-identical apart from the output directory.
- Visual design was not scored by screenshot (terminal capture is unavailable on the test machine) — art direction is judged from the CSS/DOM deliverables and each site's own README.
- Prices, stock, reviews, checkout and order numbers are fictional demo data in both builds.
