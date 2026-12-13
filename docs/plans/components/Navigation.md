---
kind: component
component: Navigation
revision: 6
status: approved
source_kind: figma
source_url: https://www.figma.com/design/oyqfXIYhbYimPGmpuYbfyR/My-Copy---Airbnb-UI-Kit?node-id=8-297
facts_complete: true
open_questions: 0
---

# Component plan: Navigation

## Revision 6 — the bar can stick to the top

Revisions 1–5 are unchanged and built.

- Request (2026-12-13): website specs FR-004 "The navigation search box MUST stay at the top of the page in the same position (sticky)", on Home and Booking Confirmation.
- Problem found while planning the pages: a page may make its section sticky (`position: sticky`) but may not give it a layer (`z-index` is not a page layout property). Tested in Chromium 2026-12-13: with a sticky bar and no layer, a later positioned box (like a Card picture or heart) covers the bar while scrolling (`elementFromPoint` at the bar returned the picture).
- Figma 8:297 draws the bar only; it has no sticky or scrolled state. The look does not change.

### R6 change

| Item | Value | Code |
|---|---|---|
| New prop `sticky?: boolean` | default `false` (today's behaviour) | adds `ds-navigation--sticky`: `position: sticky; top: 0; z-index: 10` (above Card's heart layer, z-index 1) |
| Page use | the page section that holds the bar uses `display: contents`, so the bar sticks to the page, not to its own section | page layout only |
| Look, keyboard, links | unchanged | — |
| Story | new `Sticky` story: the bar stays at the top after scrolling a tall page; `play` checks it is still the top element at its place | — |

No new colours, icons or assets. No open questions.

- Approved revision: 6 ("Approve revision 6", chosen in chat 2026-12-13).

## Revision 5 — the logo links to Home

Revision 4 (look, four buttons, hover) is unchanged and built.

- Request (2026-12-13): website specs FR-005 "The navigation logo MUST go to /"; answer "1a: Navigation revision 5 makes the logo a real link" (chosen in chat).
- Figma 8:297 draws the logo as a picture with no link state, hover or focus (revision 1 facts).

### R5 change

| Item | Value | Code |
|---|---|---|
| New prop `logoHref?: string` | an address, e.g. `/` | when set, the logo picture is wrapped in `<a href={logoHref}>`; its name is the picture's alt "Airbnb". Without it the logo stays a plain picture (today's behaviour) |
| Look | unchanged: 102×32 at the same place | the link fills the logo box; no hover look (none in Figma) |
| Keyboard | Tab: logo link first, then search → Host → globe → menu | browser's default focus outline, like the other Navigation buttons (no invented focus style) |
| Story | Default story gets `logoHref`; `play` checks the link's `href` and that Tab reaches it first | — |

No new colours, icons or assets. No open questions.

- Approved revision: 5 ("Approve revision 5", chosen in chat 2026-12-13).

## 1. Request and rules applied

- Request: "build the navigation for me and update the storybook" from Figma node 8:297.
- Common rules read: `docs/ai-component-workflow.md` 1.0 / R01–R09.
- Spec read: `docs/ai-design-system-spec.md`.
- Figma: My Copy - Airbnb UI Kit, node `8:297` (component set variant `Type= Main Navigation`), read 2026-12-13 through the kit reader (`scripts/figma-context.mjs`), facts file `node_modules/.cache/ds-figma/facts-oyqfXIYhbYimPGmpuYbfyR-8-297.md`. SVG assets downloaded from the Figma desktop asset server and inspected.
- Code/token baseline: commit `8521f16` plus the uncommitted `--text-type-*` import; colour plan `docs/plans/tokens.md` revision 2.

## 2. Role and interpretation

| Item | Confirmed fact and source | AI interpretation | User decision |
|---|---|---|---|
| Part role | Figma set variant `Type= Main Navigation`, 1440×81, white with 1px #DDDDDD border; contains Logo, "Drop down" search pill, "Login" group | Site top navigation bar | Q-01: name `Navigation` (chosen in chat) |
| Pressable areas | Search pill (Anywhere / Any week / Add guests + pink search circle), "Become a Host" text, globe icon, menu/profile pill | Four separate pressable areas | Q-02: 4 buttons with callbacks (chosen in chat) |
| Click result | Figma shows no menus, popups or other states | Each `<button>` calls its own callback; nothing else is drawn | Q-02 (chosen in chat) |
| Keyboard / focus | Figma draws no focus state | Tab order: search → Become a Host → globe → menu. Native `<button>` focus with the browser's default focus outline; no invented focus style | Part of this plan |
| Disabled | Figma has no disabled state | No disabled prop or story | Part of this plan |

## 3. Existing parts and change scope

- Same-role kit component: none. Kit list has no Navigation/Header/AppBar. `Button` is not reused because the Figma layers are not Button instances (inner layers, see §4).
- New files: `src/components/Navigation/Navigation.tsx`, `Navigation.css`, `Navigation.stories.tsx`, `index.ts`.
- New asset: `my-assets/images/navigation-logo.png` (Figma `imgLogo`, 1200×375 PNG, saved unchanged). Q-04.
- Token inputs: colour plan revision 3 (approved and applied 2026-12-13) added `--color-border-subtle` and `--color-text-placeholder`; `--shadow-search` imported from the Figma Effect style.
- Existing users affected: none (new roles only; no existing role changes).

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Logo (8:227) | unknown (not exposed by Figma) | none confirmed | Type= Main Navigation (8:297) | none — drawn inside this part as `<img>` from the Figma PNG saved to my-assets/images | confirmed |

- Logo row confirmed by the user in Q-04 (chosen in chat).
- "Drop down" (27:9260) and "Login" (8:194) are inner layers drawn inside this part's own code (kit reader), not nested parts.

## 5. States and sizes

| Node / combination | Read evidence | Event / state | Area | Differences | Icons | Code API/CSS | Confirmed |
|---|---|---|---|---|---|---|---|
| 8:297 Type= Main Navigation (base) | design context + metadata + assets | default | whole bar | — (the only variant) | search, hamburger, avatar, dot, globe, dividers | default render | yes |
| Hover (user decision, not in Figma) | Q-09–Q-14 in chat | CSS `:hover` | search items, Become a Host, globe, profile pill | background `--color-bg-hover` only. Search items (revision 4, Q-15, reference: Airbnb search bar screenshot from the student): rounded pill filling the pill's full inner height (48) and its whole section — Anywhere from the pill's left inner edge to the first divider, Any week between the dividers, Add guests from the second divider to the pill's right inner edge with the pink circle on top; hovering the pink circle also highlights Add guests. Dividers next to the highlighted item hidden (`visibility: hidden`, no layout shift). Profile pill keeps shape and border, background turns Neutral 01. Host: 38px-tall pill, 12px side padding. Globe: 38px circle. Text, icons, pink circle, avatar and borders unchanged; layout does not shift | unchanged | `:hover` in CSS, no prop | yes |

- Figma has no hover, active, focus, selected or disabled variants. Buttons keep native Tab focus with the browser default outline.
- **Hover (revision 3, user request in chat 2026-12-13, not drawn in Figma):** on `:hover` a `--color-bg-hover` (Neutral 01 #F7F7F7) background with rounded edges appears (Q-09–Q-14). Search pill: each of Anywhere / Any week / Add guests is its own hover area inside the one search button; the hovered item gets the background and the divider(s) beside it are hidden (Q-12, Q-13); the pill itself stays white. Host, globe and profile pill: as Q-09/Q-11. No active, focus or other new states.
- Width: Q-03 full width. The bar stretches to its container; logo left, search pill centred, actions right. Figma's 1440px is used in Storybook for comparison.

### Measured layout (Figma, base)

| Element | Value | Token |
|---|---|---|
| Bar | height 81, bg #FFFFFF, border 1px #DDDDDD all sides | `--color-surface`, `--border-width-thin`, `--color-border`; height `calc(var(--spacing) * 20.25)` |
| Logo | 102×32, left 79, top 20 | `calc(var(--spacing) * 25.5)` × `calc(var(--spacing) * 8)`, left `calc(var(--spacing) * 19.75)` |
| Search pill | top 16, padding 8 / 8 / 8 / 28 (t r b l), gap 24, radius 500, border 1px #EBEBEB, bg #FFFFFF, centred (left 543 ≈ centre 720) | `--spacing` multiples, `--radius-full`, `--color-border-subtle` (new), `--color-surface`, `--shadow-search` |
| Pill text group | gap 16; dividers 1×24 #EBEBEB | `--color-border-subtle` |
| "Anywhere", "Any week" | 13px SF Pro Semibold 590, #222222 | `--text-type-body-copy-13pt-semibold` set, `--color-text` |
| "Add guests" | 13px SF Pro Regular 400, #5E5E5E | `--text-type-body-copy-13pt-regular` set, `--color-text-placeholder` (new) |
| Search circle | 32×32 | see §7 |
| Login group | 249×38, top 20, right gap 81 | `calc(var(--spacing) * 20.25)` |
| "Become a Host" | 14px SF Pro Semibold 590, #222222 | `--text-type-body-copy-14pt-semibold` set, `--color-text` |
| Gaps Host→globe→pill | 24, 24 | `calc(var(--spacing) * 6)` |
| Globe | 16×16, stroke 1.5 #222222 | `--color-text` |
| Profile pill | 81×38, radius 29 (≥ half height → pill), border 1px #EBEBEB, bg #FFFFFF | `--radius-full`, `--color-border-subtle`, `--color-surface` |
| Hamburger | 14×8 (9.5 with stroke) at 12,15; 3 lines stroke 1.5 #222222 | `--color-text` |
| Avatar | 30 circle at 44,4 in pill; dot 10 (12 with stroke) at 65,1 | see §7 |

## 6. Colours and tokens

| Element | Figma value | Primitive | Semantic role | Resolved | Match | Note |
|---|---|---|---|---|---|---|
| Bar bg, pill bgs | #FFFFFF | shade-01 | `--color-surface` | #FFFFFF | value + role | |
| Bar border | #DDDDDD | neutral-03 | `--color-border` | #DDDDDD | value + role | |
| Pill borders, dividers | #EBEBEB | neutral-02 | `--color-border-subtle` **new** | #EBEBEB | value + role | Q-05: `loading-dot` has the value but another role |
| Anywhere, Any week, Host, icons | #222222 | shade-02 | `--color-text` | #222222 | value + role | |
| Add guests | #5E5E5E | neutral-08 | `--color-text-placeholder` **new** | #5E5E5E | value + role | Q-06: no role had this value. Contrast on white ≈ 6.5:1 |
| Search circle, notification dot | #FF385C | primary-02 | `--color-primary` | #FF385C | value + role | |
| Search glass strokes | white | shade-01 | `--color-on-primary` | #FFFFFF | value + role | on the primary circle |
| Avatar circle | #717171 | neutral-07 | `--color-text-secondary` | #717171 | value | Q-07: reuse existing role (chosen in chat) |
| Avatar person, dot ring | white | shade-01 | `--color-surface` | #FFFFFF | value | Q-07 |
| Hover background (4 buttons) | Neutral 01 #F7F7F7 (user choice, not drawn in Figma) | neutral-01 | `--color-bg-hover` **new** | #F7F7F7 | value + role | Q-10: colour plan revision 4 |
| Avatar mask circle | #737373 | — | — | — | — | mask shape only, not visible colour; no token |
| Search pill shadow | Effect style "Shadow Search": drop shadow x0 y4 blur 4 spread 0, #0000000A (black 4%) | — | `--shadow-search` (layout, declared from Figma) | 0px 4px 4px 0px #0000000A | value | Q-08: imported 2026-12-13 with `pnpm ds:figma` on 8:297. Figma blur 4 = CSS box-shadow blur 4px (the generated code showed drop-shadow 2px, which is the same shadow as a filter) |

- Component fill vs parent: the bar has its own white fill; Storybook canvas uses the same white `--color-bg`.
- New roles go through `docs/plans/tokens.md` revision 3 (`pnpm ds:apply-token-plan`), not by editing `.ds/semantic.json`.

## 7. Icons and assets

| Asset / node | Source | Size · colour · stroke | Appears |
|---|---|---|---|
| imgLogo (8:192) | PNG 37640204… 1200×375 | shown 102×32, object-fit cover | base |
| imgLine1/2 (dividers) | SVG line 24 long | stroke 1 #EBEBEB, rotated 90° | base |
| imgGroup2 (search) | SVG 32×32: circle r16 fill #FF385C; circle cx15 cy15 r4 stroke 2 white; line 21.29,21.71→17.05,17.46 stroke 2 white | as drawn | base |
| imgFrame17 (hamburger) | SVG 14×9.5: 3 lines y 0.75 / 4.75 / 8.75, stroke 1.5 #222222 | as drawn | base |
| imgGroup3 (avatar circle) | SVG circle r15 fill #717171 | 30×30 | base |
| imgGroup5 + imgGroup6 (person) | mask circle d 24.375 at 4.81,4.81; head circle r6.5625, body circle r11.25 white, offset 5.75,8.56 | drawn as one SVG with a clipPath | base |
| imgEllipse8 (dot) | circle r5.5 fill #FF385C stroke 1 white | 12×12 | base |
| imgEllipse11/12 + imgLine8 (globe) | circle r8, ellipse rx3 ry8, horizontal line; stroke 1.5 #222222 | 16×16 | base |

All icons are inline `<svg>` with Figma's paths; colours come from tokens through CSS (single-colour strokes use `currentColor`).

## 8. Public API

| prop / event | Basis | Default | Result | Keyboard |
|---|---|---|---|---|
| `onSearchClick` | Q-02 | — | whole search pill `<button>` calls it | Enter/Space, Tab |
| `onHostClick` | Q-02 | — | "Become a Host" `<button>` calls it | Enter/Space, Tab |
| `onLanguageClick` | Q-02 | — | globe `<button>` (aria-label "Choose a language") calls it | Enter/Space, Tab |
| `onMenuClick` | Q-02 | — | profile pill `<button>` (aria-label "Open menu") calls it | Enter/Space, Tab |

Text is fixed as in Figma (Anywhere, Any week, Add guests, Become a Host). Root `<header>` with `data-testid="ds-navigation"`.

## 9. Q&A and decisions

| ID | Question | Options | User answer | Status |
|---|---|---|---|---|
| Q-01 | Component name | Navigation / Header | Q: name → A: Navigation (chosen in chat) | answered |
| Q-02 | What each area does | 4 buttons / split search / Host as link | Q: behaviour → A: 4 buttons with callbacks (chosen in chat) | answered |
| Q-03 | Width | Full width / fixed 1440 | Q: width → A: full width (chosen in chat) | answered |
| Q-04 | Logo | Figma picture / slot prop / leave out | Q: logo → A: use Figma picture (chosen in chat) | answered |
| Q-05 | #EBEBEB borders | new border-subtle / use border | Q → A: new role border-subtle → neutral-02 (chosen in chat) | answered |
| Q-06 | #5E5E5E text | new text-placeholder / use text-secondary | Q → A: new role text-placeholder → neutral-08 (chosen in chat) | answered |
| Q-07 | Avatar colours | reuse roles / new avatar-bg | Q → A: reuse existing roles (chosen in chat) | answered |
| Q-09 | Hover shape for Host and globe | 38px pill + 38px circle / small rounded rect | Q → A: pill + circle, 38px (chosen in chat) | answered |
| Q-10 | Hover colour role | new bg-hover / new nav-hover | Q → A: new role bg-hover → neutral-01 (chosen in chat) | answered |
| Q-11 | What changes inside a hovered pill | only background / also remove borders | Q → A: only the background (chosen in chat) | answered |
| Q-12 | Dividers next to a hovered item | 3 hover areas in 1 button / 3 separate buttons | Q → A: 3 hover areas, 1 button; adjacent dividers hidden on hover; whole pill no longer turns grey; `onSearchClick` unchanged (chosen in chat) | answered |
| Q-13 | Search item hover shape | full-height rounded pill / small rounded rect | Q → A: rounded pill, 32px tall, 12px side padding (chosen in chat) | answered |
| Q-14 | Other changes to the hover plan | none / something else | Q → A: no, just the dividers (chosen in chat) | answered |
| Q-15 | Search item hover size (student: highlight did not fill the pill height or the item width; Airbnb screenshot as reference) | Add guests reaches pill right edge / stops before circle | Q → A: full inner height, sections reach the dividers and pill edges; Add guests reaches the pill's right edge under the circle (chosen in chat). Replaces Q-13's 32px / 12px sizing | answered |
| Q-08 | Search pill shadow | leave out / add via Figma first | Q → A: add via Figma first (chosen in chat). Student created Effect style "Shadow Search"; imported as `--shadow-search` | answered |

## 10. Verification plan

| Target | Expected | Method | Evidence |
|---|---|---|---|
| Default render and canvas | white bar, 81 high, all elements at Figma positions on a 1440 canvas | real iframe, computed style, screenshot | pending |
| States | default + user-requested hover only | real pointer hover in Chromium (Playwright), computed background after hover | pending |
| Icons | Figma paths and colours | DOM + screenshot | pending |
| Clicks | each of the 4 buttons calls its own `fn()` | Storybook `play` with `userEvent.click` | pending |
| Tab / Focus | Tab moves search → Host → globe → menu | `play` with `userEvent.tab` | pending |
| Nested parts identity | none (logo is drawn inside) | — | — |
| Common rules | tokens only, no literals | `pnpm ai:check Navigation`, `pnpm ai:verify Navigation`, `pnpm typecheck`, `pnpm ds:guard` | pending |

## 11. User review

- Decisions: Q-01–Q-08 above.
- Approved revision: 4 ("Approve revision 4", chosen in chat 2026-12-13). Earlier: 3 ("Approve revision 3", chosen in chat 2026-12-13). Earlier: 1 ("Approve revision 1", chosen in chat 2026-12-13). Revision 2 only changes the Nested parts Status cell to the exact word `confirmed` for the kit check; content is unchanged. Revision 2 approved ("Approve revision 2", chosen in chat 2026-12-13).
- Before building revision 3: colour plan revision 4 (bg-hover) approved and applied 2026-12-13. Nothing left.
- Earlier: nothing left. Shadow imported; colour plan revision 3 applied.
