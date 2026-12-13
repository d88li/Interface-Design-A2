---
kind: component
component: Button
revision: 3
status: approved
source_kind: figma
source_url: https://www.figma.com/design/oyqfXIYhbYimPGmpuYbfyR/Airbnb-UI-Kit--Community-?node-id=238-2153
facts_complete: true
open_questions: 0
---

# Button — variant="primary" (Figma "Primary Buttons") and variant="secondary" (Figma "Secondary Buttons")

## Revision 3 — secondary colours at every size (Q-08)

- User report (2026-12-13): "The secondary button's fill is not black like it's meant to be. And it has a stroke, which it shouldn't." Cause: revision 2 restyled only `size="small"`; at `l`/`m`/`s` (stories Secondary, Matrix) secondary kept the starter look (white fill, 1px #DDDDDD border).
- Change: `variant="secondary"` at `l`, `m`, `s` and `small` uses the Figma secondary colours: fill `--color-secondary`, label `--color-on-secondary`, no visible border; focus ring as 238:2253; disabled fill `--color-bg-disabled` with `--color-on-primary` label; loading keeps the dark fill. Hover/Pressed: no change (Q-05). Each size keeps its own height, padding and type. `size="full"` is unchanged (not read, Q-07).

## Revision 2 — secondary (Figma "Secondary Buttons", 238:2188)

Revision 1 (primary) is unchanged and already built. Revision 2 adds only the secondary look.

- Request (2026-12-13): "Build the secondary button component" from 6 links: 238:2223 Default, 238:2225 Hover, 238:2227 Pressed, 238:2253 Focus, 238:2231 Loading, 238:2229 Disabled (all Size=Small, Icon=Off).
- Read: kit facts files `node_modules/.cache/ds-figma/facts-oyqfXIYhbYimPGmpuYbfyR-238-22{23,25,27,29,31,53}.md`, Figma screenshots of 238:2225, 238:2227, 238:2229, 238:2231, 238:2253, metadata of the set 238:2188, loading asset `5c2779ecc0e928af567ec6764dec9d42bd1b7399.svg`.
- Same role as the existing `Button` `variant="secondary"`, with the same Figma property names as primary (State, Size = Full Width / Small, Icon). So: restyle `variant="secondary"` at `size="full"` / `size="small"`, the same way revision 1 did for primary. `secondary` at l/m/s keeps today's look. No new props.
- The set also has Size=Full Width (238:2189, 2191, 2193, 2195, 2197, 2237) and Icon=On variants (238:2203, 2209, 2215, 2221, 2240, 2247). These were not linked or read in detail; Q-07 A: Small only, so secondary Full Width keeps today's generic look. Icon=On stays out, as for primary.

### R2 states (Size=Small, Icon=Off)

| Node | Event / state | Figma values | Code | Confirmed |
|---|---|---|---|---|
| 238:2223 Default | rest | 91×48, px 24 py 16, radius 8, fill #222222, text #FFFFFF 13pt Semibold | `.ds-button--secondary.ds-button--small` | facts |
| 238:2225 Hover | pointer over | **same as Default** (fill #222222; screenshot identical) | no visual change | Q-05 A |
| 238:2227 Pressed | pointer down | **same as Default**, size unchanged 91×48 | no visual change | Q-05 A |
| 238:2253 Focus | keyboard focus | 99×56: 4px #222222 frame, radius 12, inner button with 2px #D3D3D3 border, fill #222222 | `:focus-visible`, same box-shadow ring as primary | facts |
| 238:2229 Disabled | `disabled` | fill #DDDDDD, text #FFFFFF | `:disabled` | facts |
| 238:2231 Loading | `loading` | 84×48, **fill stays #222222**, label replaced by the 36×8 dots (#EBEBEB, white, white) in a 16-high box | existing `loading` prop, dark fill kept | facts |

### R2 colours

| Element | Figma value | Primitive | Semantic role | Note |
|---|---|---|---|---|
| Fill (Default/Hover/Pressed/Focus/Loading) | #222222 | shade-02 | `--color-secondary` **new** (Q-06) | same value as `--color-text`, `--color-control-active`, `--color-focus-ring`, but none of them is a button fill role |
| Label text, dots 2–3 | #FFFFFF | shade-01 | `--color-on-secondary` **new** (Q-06) | |
| Focus outer frame | #222222 | shade-02 | `--color-focus-ring` | as primary |
| Focus inner border | #D3D3D3 | neutral-04 | `--color-focus-ring-inner` | as primary |
| Disabled fill | #DDDDDD | neutral-03 | `--color-bg-disabled` | as primary |
| Disabled text | #FFFFFF | shade-01 | `--color-on-primary` | as primary disabled |
| Loading dot 1 | #EBEBEB | neutral-02 | `--color-loading-dot` | as primary |

Spacing and type as primary Small: px 24 = `calc(var(--spacing) * 6)`, py 16 = `* 4`, radius `--radius-md`, `--*-type-body-copy-13pt-semibold`, `line-height: normal`.

- Approved revision: 2 ("Approve revision 2", chosen in chat 2026-12-13). Approved revision: 3 ("Approve revision 3", chosen in chat 2026-12-13).
- Before building: colour plan revision 9 (`secondary`, `on-secondary`) approved and applied 2026-12-13.

### R2 verification

| Target | Expected | Method |
|---|---|---|
| Default | #222222 fill, white 13pt text, 91×48 | computed style + screenshot vs Figma |
| Hover / Pressed | no change from Default (Q-05 A) | Playwright real pointer |
| Focus | 4px #222222 ring outside, 2px #D3D3D3 inside | Tab in `play` + computed box-shadow |
| Disabled | #DDDDDD fill, white text, no callback | Disabled story `play` |
| Loading | dark fill, dots, no callback | story `play` |
| Primary and other variants | unchanged | `ai:verify Button` |

### R2 questions

| ID | Question | Options | Answer | Status |
|---|---|---|---|---|
| Q-05 | Figma Hover and Pressed look exactly like Default (#222222). | A) Follow Figma: no visual change on hover/press. B) Stop; I will change Figma first. | Q → A: Follow Figma (chosen in chat) | answered |
| Q-06 | Which colour roles for the dark fill and its white label? | A) New roles `secondary` → shade-02 and `on-secondary` → shade-01 (colour plan revision 9). B) Reuse `--color-control-active` for the fill and `--color-on-primary` for the text. | Q → A: new roles `secondary` / `on-secondary` (chosen in chat) | answered |
| Q-08 | Secondary at l/m/s still white with a stroke. Fix scope? | A) Dark at every size except Full Width. B) Only make the Secondary story show Small. | Q → A: Dark at every size (chosen in chat) | answered |
| Q-07 | Which sizes? | A) Small only, as linked. B) Also Full Width: read its 6 Icon=Off variants first (Pressed is 488 wide, ignored as for primary). | Q → A: Small only (chosen in chat) | answered |


## 1. 요청과 적용 규칙

- Request: build the Figma "Primary Buttons" set (238:2153) as the existing `Button` with `variant="primary"`, and update Storybook.
- Common rules read: `docs/ai-component-workflow.md` 1.0 / R01–R09.
- Spec read: `docs/ai-design-system-spec.md` 1.1.
- Figma: file oyqfXIYhbYimPGmpuYbfyR, node 238:2153. Read on 2026-11-19 through the kit's pre-analysis and the facts file `node_modules/.cache/ds-figma/facts-oyqfXIYhbYimPGmpuYbfyR-238-2153.md` (Figma desktop MCP).
- Tokens: the approved colour plan `docs/plans/tokens.md` rev 1. Gradient tokens `--gradient-primary-buttons-1..6` were imported with `pnpm ds:figma` on 2026-11-19.

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| Role | Existing `Button` (native `<button>`), Figma set name "Primary Buttons" | The main call-to-action button. Click runs the `onClick` callback. | Confirmed by request ("build the button") |
| Clickable area | The whole rounded rectangle (root frame) | The whole button | — |
| Click | Existing API: `onClick`, `type="button"` default | No change | — |
| Keyboard/focus | Figma Focus = dark 4px ring outside, plus a 2px light inner border | Shown on `:focus-visible` (Tab), not on mouse click | — |
| Disabled | Figma Disabled = grey bg #DDDDDD, white text | Native `disabled`. No hover/press/focus styles | — |
| Loading | Figma Loading = grey bg #DDDDDD, 3 dots, no label | New `loading` boolean: dots, `aria-busy`, clicks blocked | Q-03 A (chosen in chat) |

## 3. 기존 부품과 변경 범위

- Existing component: `src/components/Button/` (`Button.tsx`, `Button.css`, `Button.stories.tsx` [generator-owned; hand edits are kept and reported as a conflict], `Button.figma.tsx`). Used by `src/components/Text/Text.stories.tsx`.
- Current API: `variant: primary|secondary|outline|tertiary`, `size: l|m|s`, `hasIcon`, native button attributes.
- Change only the primary variant's look and behaviour. secondary, outline and tertiary keep their CSS, props and stories.
- Files: `Button.tsx`, `Button.css`, `Button.stories.tsx`. Tokens: `.ds/semantic.json` only if Q-02 adds roles, then `pnpm ds:tokens`.

## 4. Nested parts

No nested instances. Every variant is a frame with a text layer. Focus wraps an inner "Button" frame of the same set, which is an inner layer and not a nested part. Loading uses an image asset "ellipses" (not an instance). No other kit components are imported.

- Confirmed absence: kit facts list no instances for 238:2153.

## 5. Figma 상태·크기 전체 목록

| Node / combination | Read | Event | Area | Differences from Default | Icon | Code link | Confirmed |
|---|---|---|---|---|---|---|---|
| 238:2164 Default · Full Width | facts | — | root | 520×47, py 14, radius 8, text 16px/590 white, bg `--gradient-primary-buttons-5` | none | `size="full"` (width 100%) | yes (Q-01) |
| 238:2166 Default · Small | facts | — | root | 91×48, px 24 py 16, text 13px/590, bg `--gradient-primary-buttons-6` | none | `size="small"` | yes (Q-01) |
| 238:2154 Hover · Full Width | facts | pointer over | root | bg `--gradient-primary-buttons-1` | none | `:hover:not(:disabled)` | yes |
| 238:2156 Hover · Small | facts | pointer over | root | bg `--gradient-primary-buttons-2` | none | `:hover:not(:disabled)` | yes |
| 238:2160 Pressed · Full Width | facts | pointer down | root | bg `--gradient-primary-buttons-3`, **width 488 (vs 520)**. The width change is ignored (Q-04 A) | none | `:active:not(:disabled)` | yes (Q-04) |
| 238:2162 Pressed · Small | facts | pointer down | root | bg `--gradient-primary-buttons-4`, size unchanged 91×48 | none | `:active:not(:disabled)` | yes |
| 238:2180 Focus · Full Width | facts | keyboard focus | outside the button | 4px #222222 frame, radius 12. Inner button has a 2px #D3D3D3 border and the Default gradient | none | `:focus-visible` + `--color-focus-ring` / `--color-focus-ring-inner` | yes (Q-02) |
| 238:2183 Focus · Small | facts | keyboard focus | outside the button | same as above, Small gradient | none | `:focus-visible` | yes (Q-02) |
| 238:2186 Disabled · Full Width | facts | `disabled` | root | bg #DDDDDD, text #FFFFFF | none | `:disabled` + `--color-bg-disabled` | yes (Q-02) |
| 238:2158 Disabled · Small | facts | `disabled` | root | bg #DDDDDD, text #FFFFFF 13px | none | `:disabled` | yes (Q-02) |
| 238:2168 Loading · Full Width | facts | persistent | root | bg #DDDDDD, label replaced by 36×8 dots (box 19 high) | ellipses | `loading` + `ds-button--loading` | yes (Q-03) |
| 238:2174 Loading · Small | facts | persistent | root | bg #DDDDDD, px 24 py 16, dots in 16-high box (84×48) | ellipses | `loading` | yes (Q-03) |

- Focus ring: Figma wraps the whole button, with a 4px dark frame outside and a 2px light border inside. Planned as `box-shadow` (inset 2px inner + 4px outer spread) so the button's size does not change. 8px radius + 4px spread gives the 12px outer radius from Figma.
- Not in Figma: Icon=On for primary (only Icon=Off was given). The `hasIcon` behaviour stays as it is. Primary at the old sizes l/m/s is not in this set (Q-01).
- Missing reads: none. All 12 variants were read.

## 6. 색·alpha·디자인 토큰 대응

| Element / state | Figma value | primitive | semantic / role | Match | Note |
|---|---|---|---|---|---|
| Label text (all except Loading) | #FFFFFF α1 | shade-01 | `--color-on-primary` | value + role | — |
| Default/Hover/Pressed fill | gradients | — | `--gradient-primary-buttons-1..6` | exact (kit) | used as `background-image` |
| Focus outer ring | #222222 α1 | shade-02 | new `focus-ring` | exact | Q-02 A: new role, since `--color-text` is a different role |
| Focus inner border | #D3D3D3 α1 | neutral-04 | new `focus-ring-inner` | exact | Q-02 A |
| Disabled / Loading fill | #DDDDDD α1 | neutral-03 | new `bg-disabled` | exact | Q-02 A: new role, since `--color-border` is a different role |
| Loading dot 1 | #EBEBEB α1 | neutral-02 | new `loading-dot` | exact | Q-03 A |
| Loading dots 2–3 | #FFFFFF α1 | shade-01 | `--color-on-primary` | value + role (on grey) | — |

- New roles are added to `.ds/semantic.json` (human-owned; decided by the user in chat), then `pnpm ds:tokens`.

- Button fill vs parent: the button has its own fill in every state, so the white Storybook canvas does not hide anything. The parent frame's background was not needed.
- Text: `--text-type-body-copy-16pt-semibold` (16px) / `--text-type-body-copy-13pt-semibold` (13px), weight `--font-weight-type-body-copy-*-semibold` (590). Family stays `--font-sans` (system-ui renders SF Pro on macOS; the typography plan was not changed). Line height is `normal`, as in Figma.
- Spacing: py 14 = `calc(var(--spacing) * 3.5)`, py 16 = `* 4`, px 24 = `* 6`. Radius 8 = `--radius-md`. Inner border 2 = `--border-width-thick`. Outer ring 4 = `--spacing`.

## 7. 원본 아이콘·asset

| asset | source | size/colour | shown | not shown | confirmed |
|---|---|---|---|---|---|
| ellipses | `http://localhost:3845/assets/aac50ea5f69a7e204abc19c298f98def10992264.svg`. Three circles r=4 at cx 4/18/32, cy 4 | 36×8. Fills #EBEBEB, white, white | Loading (both sizes) | all other states | yes (Q-03) |

Planned: inline `<svg>` with the same circles. Fills set from CSS tokens, with no hex in the JSX. Static, because Figma has no animation.

## 8. 공개 API와 실제 기능

| prop | basis | values | behaviour | keyboard/disabled | confirmed |
|---|---|---|---|---|---|
| `variant="primary"` | existing | — | new gradient look | — | yes |
| `size` | Figma Size = Full Width / Small | adds `"full"` and `"small"` to `l/m/s` (default stays `m`) | full = width 100%, py 14, 16px. small = px 24 py 16, 13px | — | yes (Q-01) |
| `disabled` | native + Figma Disabled | boolean | no click, no hover/press/focus look | not focusable | yes |
| `loading` | Figma Loading | boolean, default false | shows the dots instead of the label (label kept for screen readers), `aria-busy="true"`, `aria-disabled="true"`, `onClick` not called | stays focusable, no callback | yes (Q-03) |
| `onClick` | existing | fn | called on click | Enter/Space natively | yes |

## 9. Q&A와 사용자 결정

| ID | Question | Options / impact | Answer | Status |
|---|---|---|---|---|
| Q-01 | Figma has sizes "Full Width" (stretches, py14, 16px) and "Small" (px24 py16, 13px). The current Button has `l/m/s` for every variant. How should the sizes map? | A) Add `size="full"` and `size="small"`. Primary gets the Figma look at those sizes, and l/m/s stay as they are. B) Map Small → `s` and Full Width → `l` + width 100% (changes how s/l look for primary only). | Add full + small (chosen in chat) | resolved |
| Q-02 | Focus ring #222222, focus inner border #D3D3D3 and disabled fill #DDDDDD have no matching role. | A) Add three roles in `.ds/semantic.json`: `focus-ring`→shade-02, `focus-ring-inner`→neutral-04, `bg-disabled`→neutral-03. B) Reuse same-value tokens (`--color-text` for the ring, `--color-border` for disabled) and add only `focus-ring-inner`. | Add 3 new roles (chosen in chat) | resolved |
| Q-03 | Loading (grey + 3 dots) is not in the current API. | A) Add a `loading` boolean that shows the static dots, hides the label for screen readers via `aria-busy`, and blocks clicks. Adds role `loading-dot`→neutral-02. B) Leave Loading out for now. | Add loading prop (chosen in chat) | resolved |
| Q-04 | Pressed · Full Width is 488 wide instead of 520 (Small does not shrink). | A) Ignore the width change; pressed changes only the gradient. B) Shrink the button slightly on press (scale ≈ 0.94) for Full Width only. | Colour change only (chosen in chat) | resolved |

## 10. 검증 계획

| Target | Expected | Method | Evidence |
|---|---|---|---|
| Default, both sizes | gradient token, white 16/13px text, 47/48 high | `ai:verify` + computed style | — |
| Hover / Pressed | gradient 1/2 and 3/4 | Playwright real pointer, read after transition | — |
| Focus | 4px #222 ring + 2px #D3D3D3 inner, radius 12 outside | Tab in `play` + computed `box-shadow` | — |
| Disabled | #DDDDDD bg, white text, no callback | Disabled story `play` | — |
| Loading (if Q-03 A) | grey + 3 dots, no callback | story `play` + DOM | — |
| Click / Tab | `onClick` called once; focus lands on the button | `play` with `fn()` | — |
| Other variants unchanged | secondary/outline/tertiary render as before | `ai:verify Button` | — |

Commands: `pnpm ai:check Button`, `pnpm ai:verify Button`, `pnpm typecheck`, `pnpm ds:guard`.

## 11. 사용자 검토

- User decisions: Q: Q-01 sizes → A: Add full + small (chosen in chat). Q: Q-02 colours → A: Add 3 new roles (chosen in chat). Q: Q-03 loading → A: Add loading prop (chosen in chat). Q: Q-04 pressed → A: Colour change only (chosen in chat).
- Approved revision: —
- Remaining before implementation: approval of revision 1 (all four questions answered in chat).
