---
kind: component
component: DiscountCallout
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/oyqfXIYhbYimPGmpuYbfyR/My-Copy---Airbnb-UI-Kit?node-id=409-5182
facts_complete: true
open_questions: 0
---

# Component plan: DiscountCallout (Figma "Discount Callout")

## 1. Request and rules applied

- Request (2026-12-13): "Implement this design from Figma" for component 409:5182 "Discount Callout" (my-docs task T006; spec answer "Build it from its Figma part").
- Common rules read: `docs/ai-component-workflow.md` R01–R09; spec `docs/ai-design-system-spec.md`.
- Figma: read 2026-12-13 by the kit reader; facts `node_modules/.cache/ds-figma/facts-oyqfXIYhbYimPGmpuYbfyR-409-5182.md`; tag icon SVG (Group 2) included there. Its paths are the same as `my-assets/icons/Icon Tags.svg` (used by Callout `icon="tag"`).
- Spec use: Booking Confirmation, bold "Get $200 USD in Airbnb credit after your stay".

## 2. Role and interpretation

| Item | Confirmed fact and source | AI interpretation | User decision |
|---|---|---|---|
| Part role | its own Figma component (not a variant of the "Callouts" set): pink box, tag icon, one bold sentence | a static highlight of a discount | Q-01 |
| Pressable areas | none | none | — |
| States | one variant | none | — |

## 3. Existing parts and change scope

- Similar part: `Callout` (Figma "Callouts" set: white, grey border, 24 padding, 16pt text). This one differs in fill, border, padding, text style and has no body text.
- New files (if Q-01 A): `src/components/DiscountCallout/DiscountCallout.tsx`, `.css`, `.stories.tsx`, `index.ts`. Class `ds-discountcallout`, `data-testid="ds-discountcallout"`.

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Callout Icons (357:4705) | Callout Icons | Icon Type=Tags | 409:5182 | none — drawn inside this part from the Figma SVG (Q-02 A) | confirmed |

## 5. States and sizes

| Node | Values (Figma) | Code |
|---|---|---|
| 409:5182 box | 451×48, fill #F6D7DF, no border, radius 12, padding 8 / 16, row, centred, gap 16 | `.ds-discountcallout`; width fills its container (451 in the page column) |
| Icon | 32×32 box, tag drawing 33.24×31.87 | inline SVG |
| Text 357:4706 | 14pt Semibold, line height normal, one line | `children` |

Spacing: 8 = `calc(var(--spacing) * 2)`, 16 = `* 4`; radius `--radius-lg` (12).

## 6. Colours and tokens

| Element | Figma value | Primitive | Semantic role | Note |
|---|---|---|---|---|
| Box fill | #F6D7DF (Colors/Accents/Accent 01) | accent-01 | `--color-callout-accent-bg` **new** | Q-03 A, colour plan revision 12 |
| Text | `text-black` #000000 in the read of 2026-12-13; the user changes it to Shade 02 (#222222) in Figma | shade-02 | `--color-text` | Q-04 A; re-read Figma before building |
| Icon strokes | #D03660 (Accent 02) | accent-02 | `--color-icon-accent-stroke` | existing role, same use as Callout |
| Icon inner fill | #F6D7DF (Accent 01) | accent-01 | `--color-icon-accent-fill` | existing role, same use |
| Icon tag bodies | #FFFFFF | shade-01 | `--color-surface` | as Callout Q-07 |

## 7. Icons and assets

| Asset | Source | Size / colour | Shown |
|---|---|---|---|
| Tag (Group 2) | Figma `502d48f5….svg` (Callout Icons, Icon Type=Tags); paths copied as they are | 32×32 box, 33.2441×31.8723 viewBox | always |

## 8. Public API (proposed)

| prop | values | behaviour |
|---|---|---|
| `children` | ReactNode | the bold sentence |

## 9. Q&A and decisions

| ID | Question | Options | User answer | Status |
|---|---|---|---|---|
| Q-01 | New part or a Callout variant? | A) New part `DiscountCallout` (Figma has it as its own component). B) Add `variant="discount"` to Callout (Callout plan revision 3). | Q → A: A, new part (chosen in chat) | answered |
| Q-02 | The icon is a "Callout Icons" instance; the kit has no part of that name (Callout draws its icons inside itself). | A) Draw the tag icon inside DiscountCallout from the Figma SVG. B) First make a shared `CalloutIcons` part from its Figma component, then plan this again. | Q → A: A, draw it inside (chosen in chat) | answered |
| Q-03 | Colour role for the pink fill #F6D7DF. | A) New role `callout-accent-bg` → accent-01 (colour plan revision 12). B) Use `--color-icon-accent-fill` (same value, but it means an icon fill). | Q → A: A, new role `callout-accent-bg` (chosen in chat) | answered |
| Q-04 | The text is plain black #000000 (no colour variable). | A) I change it to Shade 02 in Figma; then it uses `--color-text`. B) Add black #000000 as a new colour with role `text-strong`. | Q → A: A, the user changes it to Shade 02 in Figma (chosen in chat); re-read before building | answered |

## 10. Verification plan

| Target | Expected | Method |
|---|---|---|
| Layout | 451×48 at 451 wide; icon 32×32 at 16,8; text 14pt semibold | computed style, boxes, screenshot vs Figma |
| Icon | the Figma tag drawing, colours as §6 | DOM + screenshot |
| Common rules | tokens only | `pnpm ai:check DiscountCallout`, `pnpm ai:verify DiscountCallout`, `pnpm typecheck`, `pnpm ds:guard` |

## 11. User review

- Decisions: Q-01 A, Q-02 A, Q-03 A, Q-04 A (chosen in chat 2026-12-13).
- Before building: colour plan revision 12 (`callout-accent-bg`) approved and applied; Figma re-read shows the text in Shade 02.
- Approved revision: 1 ("Approve revision 1", chosen in chat 2026-12-13).
