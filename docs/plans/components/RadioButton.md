---
kind: component
component: RadioButton
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/oyqfXIYhbYimPGmpuYbfyR/My-Copy---Airbnb-UI-Kit?node-id=213-1944
facts_complete: true
open_questions: 0
---

# Component plan: RadioButton (Figma "Radio Button")

## 1. Request and rules applied

- Request: "Build the radio button component" from Figma component set 213:1944 "Radio Button" (6 variants).
- Common rules read: `docs/ai-component-workflow.md` 1.0 / R01–R09.
- Spec read: `docs/ai-design-system-spec.md`.
- Figma: My Copy - Airbnb UI Kit, read 2026-12-13 by the kit hook; facts file `node_modules/.cache/ds-figma/facts-oyqfXIYhbYimPGmpuYbfyR-213-1944.md` with all 5 state SVGs.
- Code baseline: existing `src/components/RadioButton` (starter baseline "RadioButton (core)"), colour plan `docs/plans/tokens.md` revision 7.

## 2. Role and interpretation

| Item | Confirmed fact and source | AI interpretation | User decision |
|---|---|---|---|
| Part role | Figma set "Radio Button", Status Unchecked/Checked | choose one option from a set | existing RadioButton role |
| Pressable area | the circle | native `input[type=radio]` (plus its label) | existing API |
| Click / keyboard | — | native radio: click selects; arrow keys move within a group; `onSelectedChange` for groups | existing API |
| States | Default, Hover, Focus × Unchecked/Checked | Hover = `:hover`, Focus = `:focus-visible`, Checked = `:checked` | Q-01 (restyle, chosen in chat) |
| Disabled | not in Figma | grey circle (see §5) | Q-03 (chosen in chat) |
| Label | Figma radio has no label | existing label kept, Body Copy/14pt Regular | Q-04 (chosen in chat) |

## 3. Existing parts and change scope

- Same-role component: `src/components/RadioButton` (props `orientation`, `label`, `items`, `selected`, `defaultSelected`, `onSelectedChange`, input attributes). Used nowhere else in `src/`.
- Change: only the look of the circle (`.ds-radiobutton__field`) and the label text style in `RadioButton.css`. No prop or behaviour changes. Legend and group layout unchanged.
- Files: `RadioButton.css`, `RadioButton.stories.tsx` (generator-made; a hand edit is reported as a conflict and kept). Colour plan revision 8.

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|

- Confirmed absence of nested instances: the kit reader found none in the 6 variants. "Ellipse 2" and "Group 1" are inner shapes of the radio SVGs (dot, focus ring), drawn by this part's CSS.

## 5. States and sizes

| Node | Event / state | Values (from the Figma SVGs) | Code |
|---|---|---|---|
| 157:2614 Default · Unchecked | rest | 24×24 circle, fill white, 1px #DDDDDD outline | default |
| 157:2619 Hover · Unchecked | `:hover` | outline #222222 | `:hover` |
| 157:2718 Default · Checked | `:checked` | fill #222222, outline #222222, white dot r4 (8×8) centred | `:checked` |
| 213:1527 Hover · Checked | `:checked:hover` | same as Default · Checked | — |
| 157:2633 Focus · Unchecked | `:focus-visible` | outline #222222 (as Hover) + ring: 2px #222222 circle at radius 14–16 with a 2px white gap (32×32 overall) | `:focus-visible` |
| 157:2711 Focus · Checked | `:focus-visible:checked` | Checked + the same ring | |
| Disabled · Unchecked (not in Figma) | `:disabled` | fill #DDDDDD, outline #DDDDDD, no hover change; label grey | Q-03 |
| Disabled · Checked (not in Figma) | `:disabled:checked` | outline and fill #DDDDDD with the white dot | Q-03 |

- Implementation: `appearance: none` circle 24 (`calc(var(--spacing) * 6)`), 1px border; checked dot drawn with an inset shadow (outer radius 12 − border 1 − 7 = white centre radius 4); focus ring as outer shadows (2px white gap, 2px ring), so the 32px focus size never moves the layout.

## 6. Colours and tokens

| Element | Figma value | Primitive | Semantic role | Resolved | Match | Note |
|---|---|---|---|---|---|---|
| Unchecked fill, checked dot, focus gap | #FFFFFF (Shade 01) | shade-01 | `--color-surface` | #FFFFFF | value + role | |
| Resting outline | #DDDDDD (Neutral 03) | neutral-03 | `--color-border` | #DDDDDD | value + role | |
| Hover outline, checked fill/outline, focus outline | #222222 (Shade 02) | shade-02 | `--color-control-active` **new** | #222222 | value + role | Q-02, colour plan revision 8 |
| Focus ring | #222222 | shade-02 | `--color-focus-ring` | #222222 | value + role | |
| Disabled fill/outline (not in Figma) | — | neutral-03 | `--color-bg-disabled` / `--color-border` | #DDDDDD | role | Q-03 |
| Label / disabled label | — | | `--color-text` / `--color-text-disabled` | | | Q-04 / existing |

Label type: `--*-type-body-copy-14pt-regular`, `line-height: normal`, gap to the circle 8 (`calc(var(--spacing) * 2)`, as today).

## 7. Icons and assets

The 5 Figma SVGs are plain circles (outline, fill, dot, ring); they are reproduced with CSS on the native input, not embedded as images. No other icons.

## 8. Public API

No change.

## 9. Q&A and decisions

| ID | Question | Options | User answer | Status |
|---|---|---|---|---|
| Q-01 | How to apply the design | restyle the circle / new component | Q → A: restyle the existing RadioButton circle (chosen in chat) | answered |
| Q-02 | Colour roles | new control-active / reuse text | Q → A: new role control-active → shade-02 (chosen in chat) | answered |
| Q-03 | Disabled look | grey circle / normal circle, grey label | Q → A: grey circle with existing roles (chosen in chat) | answered |
| Q-04 | Label style | 14pt Regular / leave as today | Q → A: Body Copy/14pt Regular (chosen in chat) | answered |

## 10. Verification plan

| Target | Expected | Method | Evidence |
|---|---|---|---|
| Unchecked / Checked | 24px circle, colours and 8px dot as §5 | iframe, computed style, screenshot vs Figma 213:1944 | pending |
| Hover | outline #222222 on unchecked; checked unchanged | Playwright real pointer | pending |
| Focus | ring 32px overall, 2px white gap, dark outline; no layout shift | real Tab key, computed style, screenshot | pending |
| Selection | click selects; arrow keys move within a group; `onSelectedChange` called | Storybook `play` | pending |
| Disabled | grey circle, cannot be selected | `play` + computed style | pending |
| Common rules | tokens only | `pnpm ai:check RadioButton`, `pnpm ai:verify RadioButton`, `pnpm typecheck`, `pnpm ds:guard` | pending |

## 11. User review

- Decisions: Q-01–Q-04.
- Approved revision: 1 ("Approve revision 1", chosen in chat 2026-12-13)
- Before building: colour plan revision 8 (control-active) approved and applied 2026-12-13.
