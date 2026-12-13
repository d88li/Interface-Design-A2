---
kind: component
component: BreadcrumbTrail
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/oyqfXIYhbYimPGmpuYbfyR/My-Copy---Airbnb-UI-Kit?node-id=409-5181
facts_complete: true
open_questions: 0
---

# Component plan: BreadcrumbTrail (Figma "Bread crumb")

## 1. Request and rules applied

- Request (2026-12-13): "Implement this design from Figma" for component 409:5181 "Bread crumb" (my-docs task T005; spec answer "Build it from its Figma part").
- Common rules read: `docs/ai-component-workflow.md` R01–R09; spec `docs/ai-design-system-spec.md`.
- Figma: read 2026-12-13 by the kit reader; facts `node_modules/.cache/ds-figma/facts-oyqfXIYhbYimPGmpuYbfyR-409-5181.md`; chevron SVG "Keyboard arrow right" included there.
- Spec use: Booking Confirmation, "Home" (goes to /), "Listing Detail" (no action), "Booking Confirmation" (the current page, no action).

## 2. Role and interpretation

| Item | Confirmed fact and source | AI interpretation | User decision |
|---|---|---|---|
| Part role | Figma "Bread crumb": "Home" › "Listing Detail" › "Booking Confirmation" | the trail to the current page | Q-01 B: a new part; the kit `Breadcrumb` stays as it is |
| Pressable areas | Figma draws all three alike (pink text) | "Home" is a real link (`<a href="/">`); the last item is the current page (`aria-current="page"`, not a link) | specs FR-011, FR-013 |
| Items with no action | "Listing Detail" has no page (specs: no action) | a `<button type="button">` with no action: Tab reaches it, clicking does nothing | Q-03 B |
| States | one variant; no hover, focus or disabled drawn | no hover look; the link keeps a keyboard focus ring (accessibility, as in Link) | — |

## 3. Existing parts and change scope

- Same-role component: kit `Breadcrumb` (`src/components/Breadcrumb/`), starter look ("/" separators, blue links, grey text). Used by no other component or page (only `src/docs/Overview.stories.tsx`, generated).
- Q-01 B: the kit `Breadcrumb` is **not changed** (keeps its look, `size` and `noTrailingSlash`; Q-02 B). A new part draws the Figma look.
- New part `BreadcrumbTrail` (Q-05 A): `src/components/BreadcrumbTrail/BreadcrumbTrail.tsx`, `.css`, `.stories.tsx`, `index.ts`; class `ds-breadcrumbtrail`, `data-testid="ds-breadcrumbtrail"`. Same structure as the kit one: `<nav aria-label>` + `<ol>`, `items: { label, href?, onSelect? }[]`.

## 4. Nested parts

No nested instances: the three "Links" layers (356:4582, 356:4588, 356:4594) are inner layers drawn by this part (kit reader). No kit component is imported.

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Keyboard arrow right (×2) | icon inside "Links" | — | 409:5181 | none — drawn inside this part from the Figma SVG | confirmed |

## 5. States and sizes

| Node | Values (Figma) | Code |
|---|---|---|
| 409:5181 row | 271×17, items in a row, centred, gap 8 between items | `.ds-breadcrumb__list` gap `calc(var(--spacing) * 2)` |
| "Links" item | label + chevron, gap 4 | `.ds-breadcrumb__item` gap `var(--spacing)` |
| Label | 14pt Semibold (Body Copy/14pt Semibold), line height normal, #D03660 | 14pt semibold tokens |
| Chevron | 16×16, path "M6 12L10 8L6 4", stroke 1.33333, round caps/joins, #D03660; after every item but the last | inline SVG, `stroke="currentColor"` |
| Last item | label only, no chevron, same pink | current page |

The new part has no hover look (none in Figma) and no `size` / `noTrailingSlash` props (Figma has none; the kit Breadcrumb keeps its own, Q-02 B).

## 6. Colours and tokens

| Element | Figma value | Primitive | Semantic role | Note |
|---|---|---|---|---|
| Labels, chevrons | #D03660 (Accent 02 variable) | accent-02 | `--color-link-accent` **new** | Q-04 A, colour plan revision 12 |
| Focus ring | not in Figma | — | `--color-focus-ring` | same as Link |
| Background | none (transparent) | — | — | page shows through |

Same-value roles already exist (`--color-primary-active`, `--color-icon-accent-stroke`) but mean a pressed button and an icon stroke, so Q-04 proposes its own role.

## 7. Icons and assets

| Asset | Source | Size / colour | Shown |
|---|---|---|---|
| Keyboard arrow right | Figma `1c00dbaf….svg` (409:5181), path copied as it is | 16×16, stroke 1.33333, currentColor | between items |

## 8. Public API (new part)

| prop | values | behaviour |
|---|---|---|
| `items` | `{ label, href?, onSelect? }[]` | last item = current page (text, `aria-current="page"`); `href` → `<a>`; otherwise `<button type="button">` calling `onSelect` if given (Q-03 B) |
| `label` | string | the `<nav>` aria-label (unchanged) |

## 9. Q&A and decisions

| ID | Question | Options | User answer | Status |
|---|---|---|---|---|
| Q-01 | Change the kit Breadcrumb or make a new part? | A) Change the kit `Breadcrumb` to the Figma look (same role; nothing else uses it). B) New part. | Q → A: B, new part; the kit Breadcrumb stays (chosen in chat) | answered |
| Q-02 | The kit Breadcrumb has `size` (sm/md) and `noTrailingSlash` props; Figma has no sizes and no chevron after the last item. | A) Remove both props. B) Keep them (sizes look the same). | Q → A: B, keep them; with Q-01 B the kit Breadcrumb keeps them unchanged, the new part has none (chosen in chat) | answered |
| Q-03 | "Listing Detail" has no action. Today an item with no `href` becomes an empty `<button>`. | A) Plain pink text (not focusable, nothing happens). B) A button that does nothing (focusable). | Q → A: B, a button that does nothing (chosen in chat) | answered |
| Q-04 | Colour role for the pink #D03660 text and chevrons. | A) New role `link-accent` → accent-02 (colour plan revision 12). B) Use `--color-primary-active` (same value, but it means a pressed button). | Q → A: A, new role `link-accent` (chosen in chat) | answered |
| Q-05 | Name of the new part (the kit already has `Breadcrumb`). | A) `BreadcrumbTrail`. B) `PageTrail`. | Q → A: A, `BreadcrumbTrail` (chosen in chat) | answered |

## 10. Verification plan

| Target | Expected | Method |
|---|---|---|
| Layout | 271×17 with the Figma text; gaps 8 / 4; chevrons 16×16 | computed style, boxes, screenshot vs Figma |
| "Home" | `<a href>`; Tab focus shows the ring | `play` |
| "Listing Detail" | `<button>`, Tab reaches it, clicking does nothing | `play` |
| Current page | `aria-current="page"`, no chevron after it | `play` |
| Common rules | tokens only | `pnpm ai:check BreadcrumbTrail`, `pnpm ai:verify BreadcrumbTrail`, `pnpm typecheck`, `pnpm ds:guard` |

## 11. User review

- Decisions: Q-01 B, Q-02 B, Q-03 B, Q-04 A, Q-05 A (chosen in chat 2026-12-13).
- Before building: colour plan revision 12 (`link-accent`) approved and applied.
- Approved revision: 1 ("Approve revision 1", chosen in chat 2026-12-13).
