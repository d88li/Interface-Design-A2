---
kind: component
component: Card
revision: 3
status: approved
source_kind: figma
source_url: https://www.figma.com/design/oyqfXIYhbYimPGmpuYbfyR/My-Copy---Airbnb-UI-Kit?node-id=238-2494
facts_complete: true
open_questions: 0
---

# Component plan: Card (Figma "Card type" = Default Card, Sleep Card)


## Revision 3 — reservation card width hugs its content

- User request (2026-12-13): "the width of the card should hug the content and text".
- Change: `ds-card--reservation` is as wide as its widest content (`width: max-content`, never wider than its container: `max-width: 100%`), replacing Q-07's "fills its container". With the Figma text the widest line is the listing row (124 + 12 + title), giving Figma's 477. The story drops its 477 frame.
- Also noted: the missing text the user saw came from switching another story's `cardType` control to "reservation" (that story has no reservation content). The Reservation Card story shows all content.
- Approved revision: 3 ("Approve revision 3", chosen in chat 2026-12-13).

## Revision 2 — Reservation Confirmation Card (238:2420)

Revision 1 (default, sleep) is unchanged and built. Revision 2 adds the third "Card type" from the same Figma set.

- Request (2026-12-13): "Build the reservation confirmation card" from 238:2420 "Card type= Reservation Confirmation Card".
- Read: kit facts `node_modules/.cache/ds-figma/facts-oyqfXIYhbYimPGmpuYbfyR-238-2420.md` and `.tsx`, Figma metadata and screenshot of 238:2420, all 6 SVG assets and the PNG downloaded from the Figma desktop server.
- Nested parts: none (kit reader found no instances); star, dot, logo and badge are inner layers.

### R2 layout (Figma, 477×509)

| Area | Figma values | Code |
|---|---|---|
| Card | 477×509, fill white, 1px #DDDDDD border, radius 12, shadow "Elevation 03" (0 6 16 #0000001F), padding 24 | `ds-card--reservation`, fills its container (Q-07) |
| Listing row | picture 124×106 radius 12 #B0B0B0; 12 gap; text column 106 high: "Entire cabin" 12pt Regular #717171, 4 gap, title 14pt Regular #222222; rating row at the bottom | flex row; column `justify-content: space-between` |
| Rating row | star 16 #222222, 4, "4.66" 14 Regular #222222, 4, "(110 reviews)" 14 Regular #5E5E5E; 8; dot 2×2 #5E5E5E; 8; Superhost badge 16 (picture 12×15 at 2, 0.5), 4, "Superhost" 14 Regular #5E5E5E | star/dot inline SVG; badge Q-09 |
| Divider | 1px #DDDDDD across 429, 24 above and below | `<hr>` |
| Protection row | "Your booking is protected by" 14 Regular #5E5E5E, 4, AirCover logo 67×14 (#222222 + #FF385C) | Q-09 |
| Divider | as above | |
| "Price details" | Header/22pt Semibold #222222 | `<h3>` |
| Price lines | 24 below the header, 4 rows 19 high with 16 between: label Body Copy/16pt Regular Underlined #222222, amount 16 Regular #222222 right-aligned | list; labels Q-08 |
| Divider | as above | |
| Total | "Total (USD)" and "$2,400", 16pt Semibold #222222, right-aligned amount | |

Spacing: 24 = `calc(var(--spacing) * 6)`, 16 = `* 4`, 12 = `* 3`, 8 = `* 2`, 4 = `--spacing`; radius `--radius-lg`; border `--border-width-thin`.

### R2 colours

| Element | Figma value | Primitive | Semantic role | Match |
|---|---|---|---|---|
| Card fill | #FFFFFF | shade-01 | `--color-surface` | value + role |
| Card border, dividers | #DDDDDD | neutral-03 | `--color-border` | value + role |
| Picture placeholder | #B0B0B0 | neutral-06 | `--color-image-placeholder` | value + role (as default card) |
| Title, rating, price lines, total, star, logo dark parts | #222222 | shade-02 | `--color-text` | value + role |
| "(110 reviews)", "Superhost", protection text, dot | #5E5E5E | neutral-08 | `--color-text-placeholder` | value; same reuse as the default card (rev 1 Q-04) |
| "Entire cabin" | #717171 | neutral-07 | `--color-text-secondary` | value + role |
| AirCover logo pink parts | #FF385C (Primary 02) | primary-02 | `--color-primary` | value + role (brand pink, Q-09) |
| Shadow | Elevation 03 effect style | — | `--shadow-elevation-03` (imported, Q-10) | exact |

Type tokens: `--*-type-body-copy-12pt-regular`, `-14pt-regular`, `-16pt-regular`, `-16pt-regular-underlined`, `-16pt-semibold`, `--*-type-header-22pt-semibold`; `line-height: normal`.

### R2 assets

| Asset | Source | Size / colour | Plan |
|---|---|---|---|
| Star | `4d10d5cd….svg`, same path as the default card star | 16 box, #222222 | existing `StarIcon` |
| Dot | `1e555390….svg`, circle r1 | 2×2, #5E5E5E | inline `<svg>`, `--color-text-placeholder` |
| Divider | `c4c6fd1b….svg`, 1px line #DDDDDD | 429×1 | CSS border, `--color-border` |
| AirCover logo | `4e3ceda1….svg`, 67×14, 8 paths: 5 #222222, 3 #FF385C, white clip rect | as Figma | Q-09 |
| Superhost badge | `d1b1939c….png`, 350×362 raster medal (#222222), cropped into 12×15 | as Figma | Q-09 |

### R2 API (proposed)

`cardType="reservation"` with `imageSrc`/`imageAlt`, `listingType` ("Entire cabin"), `title`, `rating`, `reviewCount` text ("(110 reviews)"), `superhost` boolean, `priceLines: { label, amount }[]`, `totalLabel` ("Total (USD)"), `total`. Static content, no Tab stops (Q-08 A).

### R2 verification

| Target | Expected | Method |
|---|---|---|
| Layout | 477×509 at 477 wide; positions as the table above | computed style + bounding boxes + screenshot vs Figma |
| Colours, type, shadow | as tables | computed style |
| Assets | star, dot, logo, badge visible at their sizes | DOM + screenshot |
| Behaviour | per Q-08 | `play` |
| Other card types | unchanged | `ai:verify Card` |

- Decisions: Q-07 A, Q-08 A, Q-09 A, Q-10 A (chosen in chat 2026-12-13).
- Approved revision: 2 ("Approve revision 2", chosen in chat 2026-12-13).
- Before building: import Elevation 03 with `pnpm ds:figma` and confirm the token name.

### R2 questions

| ID | Question | Options | Answer | Status |
|---|---|---|---|---|
| Q-07 | Where does it go? | A) `cardType="reservation"` on the existing Card (same Figma set), filling its container; story 477 wide. B) A new component. | Q → A: `cardType="reservation"` on Card (chosen in chat) | answered |
| Q-08 | The four fee labels are underlined. Interactive? | A) Plain underlined text, not clickable (Figma has no states). B) Buttons that call `onPriceLineClick(index)`. | Q → A: plain underlined text (chosen in chat) | answered |
| Q-09 | AirCover logo and Superhost badge | A) Logo as inline SVG with paths copied, dark parts `--color-text`, pink parts `--color-primary` (#FF385C, Primary 02); badge PNG saved to `my-assets/images/superhost-badge.png`. B) Both saved as image files from Figma. | Q → A: inline SVG logo + PNG badge (chosen in chat) | answered |
| Q-10 | Card shadow "Elevation 03" (0 6 16 #0000001F) has no token | A) Import the Figma effect style with `pnpm ds:figma` (exact, becomes `--shadow-elevation-03`). B) Use no shadow. | Q → A: import from Figma (chosen in chat) | answered |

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
