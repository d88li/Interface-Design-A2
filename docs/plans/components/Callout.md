---
kind: component
component: Callout
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/oyqfXIYhbYimPGmpuYbfyR/My-Copy---Airbnb-UI-Kit?node-id=235-2640
facts_complete: true
open_questions: 0
---

# Component plan: Callout (Figma "Callouts", Property 1=Property Highlight)

## 1. Request and rules applied

- Request (2026-12-13): "Build this callout component" from Figma node 235:2640 "Property 1=Property Highlight".
- Common rules read: `docs/ai-component-workflow.md` 1.0 / R01–R09.
- Spec read: `docs/ai-design-system-spec.md`.
- Figma: My Copy - Airbnb UI Kit, read 2026-12-13 by the kit hook; facts file `node_modules/.cache/ds-figma/facts-oyqfXIYhbYimPGmpuYbfyR-235-2640.md`, icon asset `4877cbc44fd2b0863f065dbc3eabb419b61a0dac.svg`.
- The set has a second variant, "Property 1=Cancelation" (235:2639, 361 wide: "Your reservation" title, 108×72 grey picture box, red "CANCELED", name and reservation code). It was not linked (Q-02).

## 2. Role and interpretation

| Item | Confirmed fact and source | AI interpretation | User decision |
|---|---|---|---|
| Part role | Figma set "Callouts"; a bordered box with a sentence and an icon | a static information box that highlights one fact about a listing | Q-01 |
| Pressable area | none in Figma (no states, no link) | not interactive: no button, no link, no Tab stop | Q-01 |
| States | one variant, no Hover/Focus/Disabled | none | — |
| Text | "This is a rare find." in 16pt Semibold, then "Hope's place on Airbnb is usually fully booked." in 16pt Regular, one paragraph | `title` (bold lead) + `children` (body), in one `<p>` | Q-01 |
| Icon | "Callout Icons" (235:2614), a pink diamond, 32×32, right of the text | fixed decorative icon (`aria-hidden`) | Q-03 |

## 3. Existing parts and change scope

- Same-role component: none. `Tile` is a clickable/selectable/expandable surface; `Card` is the listing card; `Notification` is a status message with tones and dismiss.
- New files: `src/components/Callout/Callout.tsx`, `Callout.css`, `Callout.stories.tsx`, `index.ts`. Class `ds-callout`, `data-testid="ds-callout"`.
- No existing component changes.

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|

- Confirmed absence of nested instances: the kit reader found none. "Callout Icons" (235:2614) is an inner layer drawn by this part's own code.

## 5. States and sizes

| Node | Event / state | Values (Figma) | Code |
|---|---|---|---|
| 235:2640 Property Highlight | rest | 349×86 box, fill white, 1px #DDDDDD border, radius 12, padding 24, gap 8, items top-aligned; text fills the width, icon 32×32 at the right | `.ds-callout` |

- Width: Figma frame is 349 wide. Code fills its container (`width: 100%`); the story shows it in a 349-wide frame (Q-04).
- Text: 16px, line-height `normal`, #222222. Lead `--*-type-body-copy-16pt-semibold`; body `--*-type-body-copy-16pt-regular`. A space separates them.
- Spacing: padding 24 = `calc(var(--spacing) * 6)`, gap 8 = `calc(var(--spacing) * 2)`, icon 32 = `calc(var(--spacing) * 8)`, radius 12 = `--radius-lg`, border `--border-width-thin`.

## 6. Colours and tokens

| Element | Figma value | Primitive | Semantic role | Resolved | Match | Note |
|---|---|---|---|---|---|---|
| Box fill | #FFFFFF (bg-white) | shade-01 | `--color-surface` | #FFFFFF | value + role | |
| Box border | #DDDDDD (Neutral 03) | neutral-03 | `--color-border` | #DDDDDD | value + role | |
| Text | #222222 (Shade 02) | shade-02 | `--color-text` | #222222 | value + role | |
| Icon fill (upper facets) | #F6D7DF (Accent 01) | accent-01 | `--color-icon-accent-fill` **new** | #F6D7DF | value + role | Q-03, colour plan revision 10 |
| Icon strokes | #D03660 (Accent 02) | accent-02 | `--color-icon-accent-stroke` **new** | #D03660 | value + role | Q-03, colour plan revision 10; same value as `--color-primary-active`, different role |

## 7. Icons and assets

| asset | source | size/colour | shown | confirmed |
|---|---|---|---|---|
| diamond | `http://localhost:3845/assets/4877cbc44fd2b0863f065dbc3eabb419b61a0dac.svg`, 4 paths (one filled facet, a masked inner-stroke outline, two stroke lines) | 30.88×30.39 inside a 32×32 box (offset 0.56, 0.50); fill Accent 01, strokes Accent 02 | always | yes (Q-03) |

Planned: inline `<svg>` with the same paths copied as they are, colours from CSS tokens (no hex in JSX), mask id made unique per instance with `useId`, `aria-hidden="true"`.

## 8. Public API

| prop | basis | values | behaviour |
|---|---|---|---|
| `title` | Figma bold lead | ReactNode, optional | Semibold lead, followed by a space |
| `children` | Figma body text | ReactNode | Regular body |
| native `div` attributes | — | `className`, `id`, … | passed to the root |

## 9. Q&A and decisions

| ID | Question | Options | User answer | Status |
|---|---|---|---|---|
| Q-01 | Is a new static `Callout` (bold `title` + `children` text + diamond icon, not clickable) right? | A) New `Callout`, static. B) Reuse `Tile` base variant with this look. | Q → A: new static Callout (chosen in chat) | answered |
| Q-02 | Build the "Cancelation" variant too? | A) Property Highlight only, as linked. B) Also Cancelation (read 235:2639 first). | Q → A: Property Highlight only (chosen in chat) | answered |
| Q-03 | Colour roles for the diamond icon (#F6D7DF fill, #D03660 strokes). | A) New roles `icon-accent-fill` → accent-01 and `icon-accent-stroke` → accent-02 (colour plan revision 10). B) New fill role, reuse `--color-primary-active` for strokes. | Q → A: two new roles `icon-accent-fill` / `icon-accent-stroke` (chosen in chat) | answered |
| Q-04 | Width | A) Fill the container; story frame 349. B) Fixed 349. | Q → A: fill the container (chosen in chat) | answered |

## 10. Verification plan

| Target | Expected | Method | Evidence |
|---|---|---|---|
| Rest | 349×86 in a 349 frame, white fill, #DDDDDD 1px border, radius 12, padding 24, gap 8 | computed style + screenshot vs Figma 235:2640 | pending |
| Text | 16px, Semibold lead + Regular body, #222222 | computed style | pending |
| Icon | 32×32 box, colours as §6, hidden from screen readers | DOM + screenshot | pending |
| Static | no focusable element | `play`: Tab does not land inside | pending |
| Common rules | tokens only | `pnpm ai:check Callout`, `pnpm ai:verify Callout`, `pnpm typecheck`, `pnpm ds:guard` | pending |

## 11. User review

- Decisions: Q-01 new static Callout, Q-02 Property Highlight only, Q-03 two new icon roles, Q-04 fill the container (all chosen in chat).
- Approved revision: 1 ("Approve revision 1", chosen in chat 2026-12-13).
- Before building: colour plan revision 10 (`icon-accent-fill`, `icon-accent-stroke`) approved and applied 2026-12-13.
