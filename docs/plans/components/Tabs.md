---
kind: component
component: Tabs
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/oyqfXIYhbYimPGmpuYbfyR/My-Copy---Airbnb-UI-Kit?node-id=229-2085
facts_complete: true
open_questions: 0
---

# Component plan: Tabs (Figma "Underline Tabs", line style)

## 1. Request and rules applied

- Request: "build the underline tab component" from 4 Figma variants: 229:2085 (State=Default), 229:2087 (State=Hover), 229:2082 (State=Pressed), 229:2083 (State=Focus), all `Line=On, Icon=Off`.
- Common rules read: `docs/ai-component-workflow.md` 1.0 / R01–R09.
- Spec read: `docs/ai-design-system-spec.md`.
- Figma: My Copy - Airbnb UI Kit, read 2026-12-13 through the kit reader (`scripts/figma-context.mjs`), facts files `node_modules/.cache/ds-figma/facts-oyqfXIYhbYimPGmpuYbfyR-229-20{85,87,82,83}.md`; underline SVGs downloaded and inspected; screenshots of 229:2083 and 229:2085 taken.
- Scope: all four requested Figma nodes, as the student asked (the kit reader only links 229:2085 as this part's variant, so no scope_nodes line is used).
- Code baseline: existing `src/components/Tabs` (starter baseline "Tabs (core)"), colour plan `docs/plans/tokens.md` revision 4.

## 2. Role and interpretation

| Item | Confirmed fact and source | AI interpretation | User decision |
|---|---|---|---|
| Part role | Figma code name `UnderlineTabs`; one tab label + 2px underline | A tab in a row of tabs | Q-01: restyle the existing `Tabs` `line` variant (chosen in chat) |
| Pressable area | the tab label (and its underline) | each tab is the existing `<button role="tab">` | existing Tabs API |
| Click result | Figma shows none | existing Tabs behaviour: clicking selects the tab, shows its panel, calls `onTabChange(id)` | Q-01 (keep behaviour) |
| Keyboard / focus | Figma State=Focus draws a double ring | existing roving tabindex: Tab enters the list on the selected tab, arrow keys/Home/End move and select. `:focus-visible` shows the Figma ring | Q-02 |
| States mapping | Default: #222 text + #222 underline. Hover/Pressed: #B0B0B0 text + #B0B0B0 underline. Focus: Default + double ring | Selected tab = Default. Unselected tab on `:hover`/`:active` = Hover/Pressed look. Focus ring on `:focus-visible` | Q-02: selected = black, hover = grey (chosen in chat) |
| Unselected at rest | no Line=Off variant exists in Figma | no underline, text #717171 | Q-03/Q-05: student chose Neutral 07 #717171 (chosen in chat) |
| Disabled | Figma has none | keep the existing disabled look and behaviour (text-disabled, not clickable) | unchanged existing API |

## 3. Existing parts and change scope

- Same-role component: `src/components/Tabs` (public `Tabs`, props `variant`, `size`, `orientation`, `items`, `defaultTab`, `onTabChange`, `label`). Used nowhere else in `src/` (checked with grep).
- Change: only the `line` variant's look in `Tabs.css`. No prop or behaviour changes. `contained` variant untouched.
- `line` + horizontal: full Figma layout (no tab padding, 24px gap, 16px text→underline gap, 2px underline as wide as the text). `line` + vertical: same colours and focus ring; its existing side-indicator layout kept (Figma has no vertical design). `size` no longer changes the `line` look (Figma has one size); it still applies to `contained`.
- Files: `src/components/Tabs/Tabs.css`, `src/components/Tabs/Tabs.stories.tsx` (a generator-made file; a hand edit is reported as a conflict and kept), colour plan revision 5.
- Affected users: none in `src/`.

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|

- Confirmed absence of nested instances: the kit reader found no nested instances in 229:2085, 229:2087, 229:2082 or 229:2083; the Icon=On "Dome" layers are in other variants, out of scope (Q-04).

## 5. States and sizes

| Node / combination | Read evidence | Event / state | Area | Differences from Default | Icon | Code API/CSS | Confirmed |
|---|---|---|---|---|---|---|---|
| 229:2085 State=Default | design context, SVG, screenshot | selected tab (`aria-selected="true"`) | tab | — 37×33: text 14 Regular #222, gap 16, underline 2px #222 full text width | none | `[aria-selected="true"]` | yes |
| 229:2087 State=Hover | design context, SVG | `:hover` on an unselected tab | tab | text #B0B0B0, underline 2px #B0B0B0 | none | `:hover` | yes (Q-02) |
| 229:2082 State=Pressed | design context, SVG | `:active` on an unselected tab | tab | same as Hover | none | `:active` | yes (Q-02) |
| 229:2083 State=Focus | design context, SVG, screenshot | `:focus-visible` | ring around the tab | Default look plus a 72×51 frame: outer 2px #222 ring, inner 2px #D3D3D3 ring, radius 8; frame reaches 16 above the text, 16 each side, 2 below the underline | none | `:focus-visible` | yes |
| Unselected at rest (not in Figma) | user decision | unselected tab | tab | text #717171, no underline | none | default | yes (Q-03, Q-05) |

- Focus ring range: drawn as a ring around the tab (pseudo-element), so it never moves the layout; the underline paints above the inner ring at the bottom, as in the Figma screenshot.
- Not in Figma: Line=Off, disabled, selected+hover (selected stays Default on hover), Icon=On (out of scope).
- Row line: the existing 1px `--color-border` line under the whole row stays (Q-08). The tab's underline sits directly on top of it (underline bottom = row line top).

## 6. Colours and tokens

| Element / state | Figma value | Primitive | Semantic role | Resolved | Match | Note |
|---|---|---|---|---|---|---|
| Selected text, selected underline | #222222 | shade-02 | `--color-text` | #222222 | value + role | underline shares the label colour |
| Hover/Pressed text and underline | #B0B0B0 | neutral-06 | `--color-tab-hover` **new** | #B0B0B0 | value + role | Q-06. Contrast on white ≈ 2.2:1 (below 4.5:1; kept because it is the Figma value) |
| Unselected text at rest | — (user choice) | neutral-07 | `--color-tab-inactive` **new** | #717171 | role | Q-05/Q-06. 4.9:1, passes. Note: hover #B0B0B0 is lighter than rest |
| Focus outer ring | #222222 | shade-02 | `--color-focus-ring` | #222222 | value + role | same role as Button focus |
| Focus inner ring | #D3D3D3 | neutral-04 | `--color-focus-ring-inner` | #D3D3D3 | value + role | same role as Button focus |
| Row line | (existing, not in Figma) | neutral-03 | `--color-border` | #DDDDDD | role | Q-08 keep |
| Background | none (transparent) | — | — | — | — | the tab has no fill; Storybook canvas white `--color-bg` |

- New roles go through `docs/plans/tokens.md` revision 5 (`pnpm ds:apply-token-plan`).
- Sizes: text 14 Regular → `--text-type-body-copy-14pt-regular` set; gap 16 → `calc(var(--spacing) * 4)`; underline and ring width 2 → `calc(var(--spacing) * 0.5)` (the 2px border token is synthesized, not declared); tab gap 24 → `calc(var(--spacing) * 6)`; radius 8 → `--radius-md`.

## 7. Icons and assets

| Asset | Source | Size · colour · stroke | Appears |
|---|---|---|---|
| imgLine5 (Default) | SVG line 37 wide | stroke 2 #222222 | 229:2085 |
| imgLine5 (Hover/Pressed) | SVG line 39 wide | stroke 2 #B0B0B0 | 229:2087, 229:2082 |
| imgLine5 (Focus) | SVG line 40 wide | stroke 2 #222222 | 229:2083 |

The underline is a 2px CSS bar as wide as the label (the SVG is only a straight line; its width follows the text). No icons (Icon=Off).

## 8. Public API

No change: `Tabs` keeps `variant`, `size`, `orientation`, `items`, `defaultTab`, `onTabChange`, `label`. Only the `line` look changes.

## 9. Q&A and decisions

| ID | Question | Options | User answer | Status |
|---|---|---|---|---|
| Q-01 | Reuse or new component | restyle Tabs line / new UnderlineTabs | Q → A: restyle Tabs "line" (chosen in chat) | answered |
| Q-02 | State meaning | selected=black, hover=grey / all states on one tab | Q → A: selected = Default; unselected hover/press = grey (chosen in chat) | answered |
| Q-03 | Unselected tab at rest | send Line=Off / find them / no underline | Q → A: no Line=Off variant exists; use a neutral colour for unselected tabs (student, in chat) | answered |
| Q-04 | Icon tabs | not now / include | Q → A: not now (chosen in chat) | answered |
| Q-05 | Low contrast of Neutral 04 | keep / use Neutral 07 | Q → A: use Neutral 07 #717171 (chosen in chat) | answered |
| Q-06 | Colour roles | 2 new tab roles / reuse roles | Q → A: add tab-inactive and tab-hover (chosen in chat); tab-inactive → neutral-07 per Q-05 | answered |
| Q-07 | Space between tabs | 24 / 32 / 16, no padding | Q → A: 24px gap, no padding (chosen in chat) | answered |
| Q-08 | Row line under all tabs | remove / keep | Q → A: keep it (chosen in chat) | answered |

## 10. Verification plan

| Target | Expected | Method | Evidence |
|---|---|---|---|
| Default and canvas | selected tab 33 tall, text #222, 2px #222 underline as wide as text, transparent tab on white canvas | iframe, computed style, screenshot vs Figma 229:2085 | pending |
| Hover / Pressed | unselected tab text + underline #B0B0B0 | Playwright real pointer hover / mouse down, computed style | pending |
| Focus | ring frame around a "Stays" tab: outer #222, inner #D3D3D3, radius 8 | real Tab key, computed style, screenshot vs 229:2083 | pending |
| Click / keyboard | click selects and calls onTabChange; arrows move selection | Storybook `play` with `fn()`, `userEvent` | pending |
| Layout | 24px between tabs, nothing shifts on hover/focus | measured boxes | pending |
| Common rules | tokens only | `pnpm ai:check Tabs`, `pnpm ai:verify Tabs`, `pnpm typecheck`, `pnpm ds:guard` | pending |

Stories: the `Line` story gets `onTabChange: fn()` and a `play` that clicks a tab, checks the callback and selection, and checks arrow-key movement; a `FigmaStays` story shows one selected "Stays" tab to compare with Figma 229:2085/229:2083. No static Hover/Pressed/Focus stories.

## 11. User review

- Decisions: Q-01–Q-08.
- Approved revision: 1 ("Approve revision 1", chosen in chat 2026-12-13)
- Before building: colour plan revision 5 (tab-inactive, tab-hover) approved and applied 2026-12-13.
