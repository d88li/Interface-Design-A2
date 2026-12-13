---
kind: component
component: Link
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/oyqfXIYhbYimPGmpuYbfyR/My-Copy---Airbnb-UI-Kit?node-id=238-2309
facts_complete: true
open_questions: 0
---

# Component plan: Link (Figma "Links")

## 1. Request and rules applied

- Request: "Build the link components" from Figma component set 238:2309 "Links" (8 variants).
- Common rules read: `docs/ai-component-workflow.md` 1.0 / R01–R09.
- Spec read: `docs/ai-design-system-spec.md`.
- Figma: My Copy - Airbnb UI Kit, read 2026-12-13 by the kit hook; facts file `node_modules/.cache/ds-figma/facts-oyqfXIYhbYimPGmpuYbfyR-238-2309.md` and the 8 per-variant code files.
- Code baseline: existing `src/components/Link` (starter baseline "Link (core)"), colour plan `docs/plans/tokens.md` revision 6.

## 2. Role and interpretation

| Item | Confirmed fact and source | AI interpretation | User decision |
|---|---|---|---|
| Part role | Figma set "Links": Subtle Link, Legal Link | text link that goes to another page | existing Link role |
| Pressable area | the text (and chevron) | native `<a href>` | existing API |
| Click result | — | browser navigation to `href` | existing API |
| Keyboard / focus | State=Focus draws a 2px ring around the link | `:focus-visible` shows the Figma ring | Figma |
| Hover | Figma has no Hover | Subtle Medium (not underlined at rest) gets an underline on hover; others unchanged | Q-03: underline on hover (chosen in chat) |
| Disabled / external | not in Figma | keep the existing code features (no `href` + `aria-disabled`; new-window icon) | existing API, code-owned |

## 3. Existing parts and change scope

- Same-role component: `src/components/Link` (`Link`, props `variant`, `size`, `disabled`, `external`, anchor attributes). Used nowhere else in `src/` (only in generated docs).
- Change (Q-01): `variant` becomes `"subtle" | "legal"` (replaces the starter's `"default" | "inline"`), `size` `"sm" | "md"`, new `icon` (chevron after the text). Allowed combinations only (Q-04): subtle+sm, subtle+md (icon optional), legal+sm.
- Files: `Link.tsx`, `Link.css`, `Link.stories.tsx` (generator-made; a hand edit is reported as a conflict and kept). Colour plan revision 7.
- Affected users: none in `src/`.

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|

- Confirmed absence of nested instances: the kit reader found no nested instances in the 8 variants. In 238:2319 the layer "Content=text_icon_after, Size=large, Type=subtle link, State=default" is an inner frame of this part (text + chevron), not a kit part; the chevron is drawn inside this part from the Figma SVG.

## 5. States and sizes

| Node | Event / state | Values | Icon | Code |
|---|---|---|---|---|
| 238:2310 Default · Small · Subtle · Icon Off | default | 33×14 "Show": 12px Semibold underlined (style "Body Copy/12pt Semibold Underlined"), #222222 | none | `variant="subtle" size="sm"` |
| 238:2312 Focus · Small · Subtle | `:focus-visible` | 37×18: 2px #222222 ring directly around the text (inside-stroke frame, padding 2), corner radius 4 | none | ring |
| 238:2325 Default · Medium · Subtle · Icon Off | default | 83×17 "Cleaning fee": 14px Semibold, #222222, no underline | none | `variant="subtle" size="md"` |
| 238:2327 Focus · Medium · Subtle · Icon Off | `:focus-visible` | 90×21 ring as above, radius 4 | none | ring |
| 238:2314 Default · Medium · Subtle · Icon On | default | 97×17 "Show more" + gap 4 + chevron 16×16 | chevron | `icon` |
| 238:2319 Focus · Medium · Subtle · Icon On | `:focus-visible` | 101×21 ring as above, radius 4 | chevron | ring |
| 238:2329 Default · Small · Legal · Icon Off | default | 100×14 "Terms of Service": 12px Semibold underlined, #004CC4 | none | `variant="legal"` |
| 238:2331 Focus · Small · Legal | `:focus-visible` | 104×18: 2px #004CC4 ring, radius 2 | none | ring |
| Hover (user decision, not in Figma) | `:hover` | subtle md: text underlined; others unchanged | — | `:hover` |

- Ring: 2px, drawn outside the text box with no gap (the Figma frame is 4 larger in each direction with a 2px inside stroke and 2px padding). Implemented as a box-shadow so nothing moves; outer corner radius 4 (subtle) / 2 (legal).
- Underline: Figma "from-font" position, skip-ink off.
- Not in Figma: hover (only the Q-03 underline), active, Legal Medium, chevron on Small/Legal (not allowed in types, Q-04).

## 6. Colours and tokens

| Element | Figma value | Primitive | Semantic role | Resolved | Match | Note |
|---|---|---|---|---|---|---|
| Subtle text, chevron | #222222 (Shade 02) | shade-02 | `--color-text` | #222222 | value + role | |
| Subtle focus ring | #222222 | shade-02 | `--color-focus-ring` | #222222 | value + role | |
| Legal text and focus ring | #004CC4 (Figma variable "Link") | link | `--color-text-link` **new** | #004CC4 | value + role | Q-02, colour plan revision 7 |
| Disabled (existing, not in Figma) | — | neutral-05 | `--color-text-disabled` | #C2C2C2 | — | kept |

Type: 12 Semibold Underlined → `--*-type-body-copy-12pt-semibold-underlined`; 14 Semibold → `--*-type-body-copy-14pt-semibold`; `line-height: normal`. Gap 4 → `var(--spacing)`; ring width 2 → `calc(var(--spacing) * 0.5)`.

## 7. Icons and assets

| Asset | Source | Size · colour · stroke | Appears |
|---|---|---|---|
| imgKeyboardArrowRight (238:2316, 238:2322) | Figma SVG 16×16, path `M6 12L10 8L6 4` | stroke #222222, 1.33333, round caps/joins | Subtle Medium with `icon` only |

Drawn as inline `<svg>` with `stroke="currentColor"`. The existing external (new window) icon is kept as is.

## 8. Public API

| prop | Values | Default | Note |
|---|---|---|---|
| `variant` | `"subtle"` \| `"legal"` | `"subtle"` | Figma Type |
| `size` | `"sm"` \| `"md"` | `"md"` | Figma Size; legal only `"sm"` |
| `icon` | boolean | false | chevron after the text; subtle + md only |
| `disabled`, `external`, `href`, anchor attributes | as today | | kept |

## 9. Q&A and decisions

| ID | Question | Options | User answer | Status |
|---|---|---|---|---|
| Q-01 | Mapping onto the existing Link | replace styles with Figma's / add alongside | Q → A: replace with subtle/legal, sm/md, icon; keep disabled and external (chosen in chat) | answered |
| Q-02 | Role for the blue #004CC4 | new text-link / reuse info | Q → A: new role text-link → link (chosen in chat) | answered |
| Q-03 | Hover | no change / underline on hover | Q → A: underline on hover for links not underlined at rest (chosen in chat) | answered |
| Q-04 | Combinations not in Figma | not allowed / best effort | Q → A: not allowed in code (chosen in chat) | answered |

## 10. Verification plan

| Target | Expected | Method | Evidence |
|---|---|---|---|
| 4 default looks | sizes, colours, underline as §5 | iframe, computed style, screenshot | pending |
| 4 focus looks | 2px ring, right colour and radius, no layout shift | real Tab key, computed box-shadow, screenshot | pending |
| Hover | subtle md underlined on real pointer hover | Playwright | pending |
| Link works | `href` set; Tab reaches each link | Storybook `play` | pending |
| Combinations | TypeScript rejects legal+md and icon on sm/legal | `pnpm typecheck` with a `@ts-expect-error` check in stories | pending |
| Common rules | tokens only | `pnpm ai:check Link`, `pnpm ai:verify Link`, `pnpm typecheck`, `pnpm ds:guard` | pending |

## 11. User review

- Decisions: Q-01–Q-04.
- Approved revision: 1 ("Approve revision 1", chosen in chat 2026-12-13)
- Before building: colour plan revision 7 (text-link) approved and applied 2026-12-13.
