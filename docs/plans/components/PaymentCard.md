---
kind: component
component: PaymentCard
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/oyqfXIYhbYimPGmpuYbfyR/My-Copy---Airbnb-UI-Kit?node-id=406-5138
facts_complete: true
open_questions: 0
---

# Component plan: PaymentCard (Figma "Payment card")

## Revision 2 — cards 2 and 3 without a shadow

Revision 1 (the full card, 406:5138) is unchanged and built.

- Request (2026-12-13): spec answer "cards 2 and 3 should have no shadow" (my-docs task T007).
- Read: `get_design_context` 357:4723 ("2. Add a payment method"); 357:4725 ("3. Review your reservation") has the same layer layout (page layers `my-website/figma/BookingConfirmation.layers.xml`). They are **plain frames on the page**, not instances of the "Payment card" component.

### R2 facts (357:4723)

| Item | Figma value | Revision 1 card |
|---|---|---|
| Size | 451×69 | 451 wide |
| Fill | none (transparent; the page is white) | white |
| Border | 1 solid #D3D3D3 (Colors/Neutrals/Neutral 04) | none |
| Shadow | none | `--shadow-elevation-03` |
| Radius | 16 (`--radius-400`) | 12 |
| Padding | 24 | 24 |
| Title | "2." + "Add a payment method", 16pt Semibold, `text-black` #000000 | same style, `--color-text` |

### R2 change (proposed)

| prop | values | behaviour |
|---|---|---|
| `appearance` | `"raised"` (default, revision 1) \| `"outlined"` | outlined: border `--border-width-thin` solid `--color-border-card`, radius `--radius-400`, no fill, no shadow (Q-08 A). Cards 2 and 3 use `appearance="outlined"` with `step` and `title` only |

### R2 colours

| Element | Figma value | Primitive | Semantic role | Note |
|---|---|---|---|---|
| Outlined border | #D3D3D3 (Neutral 04 variable) | neutral-04 | `--color-border-card` **new** | Q-09 A, colour plan revision 12. `--color-border` is #DDDDDD (neutral-03), a different value |
| Title | #000000 in the read of 2026-12-13; the user changes it to Shade 02 in Figma | shade-02 | `--color-text` (as revision 1) | Q-10 A; re-read Figma before building |

- Approved revision: 2 ("Approve revision 2", chosen in chat 2026-12-13).

### R2 questions

| ID | Question | Options | User answer | Status |
|---|---|---|---|---|
| Q-08 | Cards 2 and 3 in Figma also have a grey border, radius 16 and no white fill. What should "no shadow" look like? | A) Match the Figma frames: `appearance="outlined"` = border, radius 16, no fill, no shadow. B) Only remove the shadow (`appearance="flat"`: white, radius 12, no border). | Q → A: A, match the Figma frames (chosen in chat) | answered |
| Q-09 | (if Q-08 A) Colour role for the #D3D3D3 border. | A) New role `border-card` → neutral-04 (colour plan revision 12). B) Use `--color-border` (#DDDDDD, close but not the same). | Q → A: A, new role `border-card` (chosen in chat) | answered |
| Q-10 | The card 2 and 3 titles are plain black #000000 in Figma. | A) I change them to Shade 02 in Figma (like card 1); they use `--color-text`. B) Keep `--color-text` (#222222) without changing Figma. | Q → A: A, the user changes them to Shade 02 in Figma (chosen in chat); re-read before building | answered |

## 1. Request and rules applied

- Request (2026-12-13): "Implement this design" for Figma component 406:5138 "Payment card" (my-docs task T004, "Payment step card" in `my-docs/specs/plan.md`).
- Common rules read: `docs/ai-component-workflow.md` R01–R09; spec `docs/ai-design-system-spec.md`.
- Figma: read 2026-12-13 by the kit reader; facts `node_modules/.cache/ds-figma/facts-oyqfXIYhbYimPGmpuYbfyR-406-5138.md`; radio SVGs (checked/unchecked) included there.
- `pnpm ds:figma` run first: added primitives Colors/Shades/Shade 01, Colors/Neutrals/Neutral 07, Colors/Shades/Shade 02 - 5% and radius values 100/300/400/600/800. Approved roles unchanged.
- Spec use: Booking Confirmation cards "1. Choose when to pay" (full), "2. Add a payment method" and "3. Review your reservation" (left as in Figma, not clickable).

## 2. Role and interpretation

| Item | Confirmed fact and source | AI interpretation | User decision |
|---|---|---|---|
| Part role | Figma "Payment card": numbered title "1. Choose when to pay", two pay options with radios, "More Info" link, "Next" button | one numbered checkout step with options to choose from | Q-01 |
| Pressable areas | radios, "More Info", "Next" | radios: a pair (selecting one unselects the other, specs FR-012). "More Info", "Next": no action (specs FR-013) | specs |
| States | one variant; radios drawn checked (first) and unchecked (second) | the radios' own states come from RadioButton | — |
| Disabled | none in Figma | none | — |

## 3. Existing parts and change scope

- Same-role component: none (Card is the listing/reservation card; Tile is a clickable surface). Q-01 decides between a new part and a Card type.
- Uses existing parts through their public API only (no restyling from this part's CSS).
- New files (if Q-01 A): `src/components/PaymentCard/PaymentCard.tsx`, `.css`, `.stories.tsx`, `index.ts`. Class `ds-paymentcard`, `data-testid="ds-paymentcard"`.

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Radio (×2) | Radio Button (213:1944) | State=Default, Status=Checked (157:2718) / Unchecked (157:2614) | 406:5138 | `RadioButton` (single, no label; `checked`, `name`, `onChange`) | confirmed |
| "Next" | Secondary Buttons (238:2188) | State=Default, Size=Small (357:4722 → 238:2223) | 406:5138 | `Button variant="secondary" size="small"` | confirmed |
| "More Info" | Links (238:2309) | Small, Subtle (238:2311) with text colour #717171 overridden | 406:5138 | `Link variant="subtle" size="sm"` as it is (Q-03 B) | confirmed |

## 5. States and sizes

| Node | Values (Figma) | Code |
|---|---|---|
| 406:5138 card | 451×278, fill white, radius 12, padding 24, column gap 16, items aligned right (button at the right), drop shadow 0 6 8 rgba(0,0,0,0.25) | `.ds-paymentcard`, `--shadow-elevation-03` (Q-04 B) |
| 357:4709 block 1 | title "1. Choose when to pay" (16pt Semibold, numbered: "1." marker, text indented 24), 16 gap, row "Pay $2,000 USD now" (14pt Regular) ↔ radio 24, centred; bottom border 1 rgba(34,34,34,0.05), padding-bottom 16 | title + first option |
| 357:4714 block 2 | text column 347 wide: "Pay in 4 payments with Klarna" (14pt Regular), 8 gap, "4 payments of $500 every 2 weeks for 6 weeks. Interest free." (12pt Regular #717171), 4 gap, "More Info"; 32 gap; radio 24 at the top; bottom border as above, padding-bottom 16 | second option |
| 357:4722 "Next" | Secondary Small button, right-aligned | `Button` |

Spacing: 24 = `calc(var(--spacing) * 6)`, 16 = `* 4`, 32 = `* 8`, 8 = `* 2`, 4 = `--spacing`; radius `--radius-lg`; border `--border-width-thin`.

## 6. Colours and tokens

| Element | Figma value | Primitive | Semantic role | Note |
|---|---|---|---|---|
| Card fill | #FFFFFF (Colors/Shades/Shade 01) | shade-01 | `--color-surface` | value + role |
| Title, option labels | `text-black` (#000000) in the read of 2026-12-13; the user changes it to Shade 02 (#222222) in Figma | shade-02 | `--color-text` | Q-02 A; re-read Figma before building |
| Option description | #717171 (Colors/Neutrals/Neutral 07) | neutral-07 | `--color-text-secondary` | value + role |
| "More Info" | #717171 (override on the Link) | — | Link as it is (#222222, `--color-text`) | Q-03 B: differs from Figma on purpose |
| Dividers | rgba(34,34,34,0.05) (Colors/Shades/Shade 02 - 5%) | colors-shades-shade-02-5 | `--color-divider-subtle` **new** | Q-05 A, colour plan revision 11 |
| Shadow | drop shadow 0 6 8 rgba(0,0,0,0.25), not an effect style | — | `--shadow-elevation-03` (0 6 16, 12%) | Q-04 B: differs from Figma on purpose |

## 7. Icons and assets

Radio circles come from the RadioButton part (same Figma radio). No other icons.

## 8. Public API (proposed)

| prop | values | behaviour |
|---|---|---|
| `step` | number | the "1." before the title |
| `title` | ReactNode | "Choose when to pay" |
| `options` | `{ value, label, description?, linkLabel?, linkHref? }[]`, optional | one row each, divider below; radio on the right |
| `selected` / `defaultSelected` / `onSelectedChange` | string | radio pair: selecting one unselects the others; not saved |
| `actionLabel` / `onAction` | ReactNode / fn, optional | the "Next" button at the bottom right |

Cards 2 and 3 on the page use only `step` and `title` (as in Figma, not clickable).

## 9. Q&A and decisions

| ID | Question | Options | User answer | Status |
|---|---|---|---|---|
| Q-01 | New part or Card type? | A) New part `PaymentCard` (Figma has it as its own component, not a "Card type"). B) `cardType="payment"` on Card. | Q → A: A, new part `PaymentCard` (chosen in chat) | answered |
| Q-02 | Title and labels are plain black #000000 (no colour variable). | A) I change them to Shade 02 in Figma; then they use `--color-text`. B) Add black #000000 as a new colour with role `text-strong` (recorded as an unlinked Figma colour). | Q → A: A, the user changes them to Shade 02 in Figma (chosen in chat); re-read before building | answered |
| Q-03 | "More Info" is #717171 here, but the Link part (subtle, small) is #222222. | A) Add a muted colour option to Link (`tone="muted"`, Link plan revision 2). B) Use the Link as it is (#222222). | Q → A: B, Link as it is (chosen in chat) | answered |
| Q-04 | The card shadow is not an effect style. | A) I create an effect style in Figma; then `pnpm ds:figma` imports it. B) Use the existing `--shadow-elevation-03`. C) No shadow. | Q → A: B, `--shadow-elevation-03` (chosen in chat) | answered |
| Q-05 | Dividers: colour role for Shade 02 - 5%. | A) New role `divider-subtle` → colors-shades-shade-02-5 (colour plan revision 11). B) Use `--color-border` (#DDDDDD). | Q → A: A, new role `divider-subtle` (chosen in chat) | answered |

## 10. Verification plan

| Target | Expected | Method |
|---|---|---|
| Layout | 451×278 at 451 wide; positions as §5 | computed style, boxes, screenshot vs Figma |
| Radios | first checked; clicking the second selects it and unselects the first; `onSelectedChange` called | `play` |
| "More Info", "Next" | rendered; no action | `play` |
| Common rules | tokens only | `pnpm ai:check PaymentCard`, `pnpm ai:verify PaymentCard`, `pnpm typecheck`, `pnpm ds:guard` |

## 11. User review

- Decisions: Q-01 A, Q-02 A, Q-03 B, Q-04 B, Q-05 A (chosen in chat 2026-12-13).
- Before building: colour plan revision 11 (`divider-subtle`) approved and applied; Figma re-read shows the title and labels in Shade 02.
- Approved revision: 1 ("Approve revision 1", chosen in chat 2026-12-13).
