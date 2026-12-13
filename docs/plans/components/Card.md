---
kind: component
component: Card
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/oyqfXIYhbYimPGmpuYbfyR/My-Copy---Airbnb-UI-Kit?node-id=238-2494
facts_complete: true
open_questions: 0
---

# Component plan: Card (Figma "Card type" = Default Card, Sleep Card)

## 1. Request and rules applied

- Request: "Build these card components" from 238:2494 (Card type= Default Card) and 238:2379 (Card type= Sleep Card).
- Scope: both requested Figma nodes, as the student asked (the kit reader links each node separately, so no scope_nodes line is used).
- Common rules read: `docs/ai-component-workflow.md` 1.0 / R01–R09.
- Spec read: `docs/ai-design-system-spec.md`.
- Figma: My Copy - Airbnb UI Kit, read 2026-12-13 through the kit reader; facts files `node_modules/.cache/ds-figma/facts-oyqfXIYhbYimPGmpuYbfyR-238-2494.md` and `-238-2379.md`; heart, star and dots SVGs downloaded and inspected.
- Code baseline: existing `src/components/Card` (generic surface; generator-made stories and Code Connect for another Figma node 0:5400); colour plan `docs/plans/tokens.md` revision 5.

## 2. Role and interpretation

| Item | Confirmed fact and source | AI interpretation | User decision |
|---|---|---|---|
| Part role | Figma set "Card", property "Card type": Default Card (listing), Sleep Card (room) | listing card and room card | Q-01: add `cardType` to the existing Card (chosen in chat) |
| Pressable areas | Default: heart icon over the picture. Both: whole card | heart = `<button>`; card = link when `href` is given | Q-02, Q-06 (chosen in chat) |
| Click result | Figma shows no states | heart calls `onFavoriteClick`; card link goes to `href` | Q-02 |
| Keyboard / focus | Figma draws no focus | Tab: card link, then heart. Browser default focus outline | Q-02 |
| Carousel dots | 5 dots, first white | decorative only (no image switching) | Q-02 |
| Picture | grey #B0B0B0 rectangle, radius 12 | `imageSrc`/`imageAlt` photo (cover); grey placeholder when no image | Q-03 |
| Disabled | none in Figma | none | — |

Link + button structure: a `<button>` cannot be inside an `<a>`. The card root is an `<article>`; the title is an `<a href>` whose `::after` covers the whole card (so the whole card is clickable), and the heart button sits above it. Without `href` the title is plain text.

## 3. Existing parts and change scope

- Same-role component: `src/components/Card` (`Card`, props: HTML div attributes + `children`). Used nowhere else in `src/`.
- Change: add optional `cardType?: "default" | "sleep"` and content props. Without `cardType`, Card renders exactly as today (generic surface with children) — no change for existing use.
- Files: `Card.tsx`, `Card.css`, `Card.stories.tsx` (generator-made; a hand edit is reported as a conflict and kept). `Card.figma.tsx` unchanged (it maps another Figma node).
- Colour plan revision 6: one new role.

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|

- Confirmed absence of nested instances: the kit reader found no nested instances in 238:2494 or 238:2379; heart, star and dots are drawn inside this part from the Figma SVGs.

## 5. States and sizes

| Node / combination | Read evidence | Event / state | Area | Values | Icons | Code API/CSS | Confirmed |
|---|---|---|---|---|---|---|---|
| 238:2494 Default Card | design context + SVGs | default | card | 303×387. Picture 303×287 radius 12. Heart 24×24 at 16 from top/right. Dots 49×6 centred, 8 above picture bottom. Text block 16 below picture: title 14 Semibold #222; 2 lines 14 Regular #5E5E5E; gap 4; then gap 8; price "$289" 14 Semibold + " night" 14 Regular #222. Rating top-right of the text block: star 16 + gap 4 + "4.91" 14 Regular #222 | heart, star, dots | `cardType="default"` | yes |
| 238:2379 Sleep Card | design context | default | card | 319×268. Picture 319×212 radius 12. "Bedroom 2" 16px weight 510 #222, 16 below picture; "2 single beds" 14 Regular #5E5E5E, 4 below | none | `cardType="sleep"` | yes |

- Width (Q-03): cards fill their container; the picture keeps Figma's ratio (303:287, 319:212). Stories show 303 and 319 wide to compare with Figma.
- Not in Figma: hover, focus, pressed, saved heart. None are drawn; native focus outline only.

## 6. Colours and tokens

| Element | Figma value | Primitive | Semantic role | Resolved | Match | Note |
|---|---|---|---|---|---|---|
| Picture placeholder | #B0B0B0 | neutral-06 | `--color-image-placeholder` **new** | #B0B0B0 | value + role | Q-04, colour plan revision 6 |
| Title, price, rating, "Bedroom 2" | #222222 | shade-02 | `--color-text` | #222222 | value + role | |
| Secondary lines, "2 single beds" | #5E5E5E | neutral-08 | `--color-text-placeholder` | #5E5E5E | value | Q-04: reuse the role that already maps #5E5E5E |
| Star | #222222 | shade-02 | `--color-text` | #222222 | value + role | |
| Heart fill | #222222 at 30% (`fill-opacity="0.3"` in the Figma SVG) | shade-02 | `--color-text` + SVG `fill-opacity` 0.3 from the source | #222222 / 30% | value + alpha | Q-04 |
| Heart outline, active dot | white | shade-01 | `--color-surface` | #FFFFFF | value | Q-04 |
| Other dots | #DDDDDD | neutral-03 | `--color-border` | #DDDDDD | value | Q-04 |
| Card background | none (transparent) | — | — | — | — | Storybook canvas white `--color-bg` |

Type: 14 Semibold → `--*-type-body-copy-14pt-semibold`; 14 Regular → `--*-type-body-copy-14pt-regular`; "Bedroom 2" (Q-05, no Figma text style): size `--text-type-body-copy-16pt-regular` (16), weight `--font-weight-type-body-copy-18pt-medium` (510), family `--font-type-body-copy-16pt-regular`. Radius 12 → `--radius-lg`. Spacing as `--spacing` multiples.

## 7. Icons and assets

| Asset | Source | Size · colour · stroke | Appears |
|---|---|---|---|
| imgHeart | Figma SVG 24×24 path (heart) | fill #222222 opacity 0.3, stroke white 2, round caps/joins | Default only |
| imgStar1 | Figma SVG 13.99×13.36 path in a 16 box (inset 4.19% top, 6.28% sides) | fill #222222 | Default only |
| imgGroup1 | Figma SVG 49×6: circles r3 at x 3/14/25/36, r2 at x 47 | first white, others #DDDDDD | Default only |

All drawn as inline `<svg>` with Figma's paths; colours from tokens through CSS.

## 8. Public API

| prop | Basis | Default | Result |
|---|---|---|---|
| `cardType` | Figma "Card type" | none (generic card as today) | `"default"` or `"sleep"` layout |
| `imageSrc`, `imageAlt` | Q-03 | none | photo; grey placeholder without `imageSrc` |
| `title` | Figma text | — | Default: "Groveland, California"; Sleep: "Bedroom 2" |
| `subtitle`, `dates` | Default card lines 2–3 | — | grey lines |
| `price`, `priceUnit` | Default price | — | "$289" + " night" |
| `rating` | Default rating | — | star + "4.91" |
| `description` | Sleep card line 2 | — | "2 single beds" |
| `href` | Q-02, Q-06 | none | whole card is a link |
| `onFavoriteClick` | Q-02 | none | heart `<button aria-label="Save to wishlist">` (Default only) |

Existing `children` and HTML attributes still work for the generic card.

## 9. Q&A and decisions

| ID | Question | Options | User answer | Status |
|---|---|---|---|---|
| Q-01 | Structure | add a type to Card / two new components / replace Card | Q → A: add cardType to Card (chosen in chat) | answered |
| Q-02 | Behaviour | heart button + card link / heart only / static | Q → A: heart button, card link, dots decorative (chosen in chat) | answered |
| Q-03 | Picture and width | image prop + grey fallback, fluid / grey fixed | Q → A: image prop + grey fallback, cards fill their container (chosen in chat) | answered |
| Q-04 | Colours | reuse roles + image-placeholder / new card roles | Q → A: reuse roles + 1 new role image-placeholder → neutral-06 (chosen in chat) | answered |
| Q-05 | "Bedroom 2" has no Figma text style | exact values / 16pt Semibold / add a Figma style | Q → A: use exact values (16 from the 16pt token, 510 from the 18pt Medium token) (chosen in chat) | answered |
| Q-06 | Sleep card link | optional href / static | Q → A: optional href on both types (chosen in chat) | answered |

## 10. Verification plan

| Target | Expected | Method | Evidence |
|---|---|---|---|
| Default card | 303×387 at 303 wide; positions and colours as §5–6 | iframe, computed style, screenshot vs Figma 238:2494 | pending |
| Sleep card | 319×268 at 319 wide | same vs 238:2379 | pending |
| Icons | Figma paths, colours, heart opacity | DOM + screenshot | pending |
| Heart click | calls `onFavoriteClick`, not the link | Storybook `play` with `fn()` | pending |
| Link | card link has `href`; Tab order link → heart | `play` with `userEvent.tab` | pending |
| Generic card | unchanged look without `cardType` | existing story | pending |
| Common rules | tokens only | `pnpm ai:check Card`, `pnpm ai:verify Card`, `pnpm typecheck`, `pnpm ds:guard` | pending |

## 11. User review

- Decisions: Q-01–Q-06.
- Approved revision: 1 ("Approve revision 1", chosen in chat 2026-12-13)
- Before building: colour plan revision 6 (image-placeholder) approved and applied 2026-12-13.
