---
kind: tokens
revision: 12
status: approved
source_url: https://www.figma.com/design/oyqfXIYhbYimPGmpuYbfyR/Airbnb-UI-Kit--Community-?node-id=245-3518
palette_hash: 3b360f66eb5e362645eb0247d4db02d2493ae3d668330c2b4e1408f1add41013
content_hash: ab0e99e79d87bb51d62dce5a4b992ed88d68e869b9d0a89f1bcc391e0028fb39
open_questions: 0
---
# 학생 색 역할 제안

학생 Figma 파일/노드·조회 시점: Airbnb UI Kit (Community), node 245:3518, imported 2026-11-19 via `pnpm ds:figma`.

역할 선택의 근거와 학생이 결정할 질문:
- Figma declares 20 color variables but no semantic roles, so every row below is an AI proposal based on the Figma names and values.
- Figma has no yellow/amber color. `warning` reuses `error-02` until a warning color is added in Figma.
- Figma has no darker primary step. `primary-hover` uses the other brand step (`primary-01`), and `primary-active` uses the darker pink `accent-02`.
- `shade-01` (white) on `primary-02` is about 3.3:1, which is below 4.5:1 (G8 warning). Figma pairs these colors, so the pairing is kept.
- Several roles share a primitive. `bg`, `surface`, `surface-raised` and `on-primary` all use white `shade-01` because the kit has a single white surface. `danger` and `warning` both use `error-02` (see above).

<!-- token-mappings:start -->
| 역할 | 학생 primitive | 가져온 Figma 노드 번호 (예: 0:1) | 원시 값 | 근거 |
|---|---|---|---|---|
| bg | shade-01 | 245:3518 | #FFFFFF | Page background is white (Shade 01) |
| surface | shade-01 | 245:3518 | #FFFFFF | Cards/sheets are white in the kit; no separate surface step |
| surface-raised | shade-01 | 245:3518 | #FFFFFF | Raised surfaces use white plus elevation shadow |
| border | neutral-03 | 245:3518 | #DDDDDD | Light divider/border gray |
| border-strong | neutral-06 | 245:3518 | #B0B0B0 | Darker gray for input outlines |
| text | shade-02 | 245:3518 | #222222 | Darkest neutral (Shade 02) for body text |
| text-secondary | neutral-07 | 245:3518 | #717171 | Mid gray for secondary text |
| text-disabled | neutral-05 | 245:3518 | #C2C2C2 | Light gray for disabled text |
| primary | primary-02 | 245:3518 | #FF385C | Main brand color (Primary 02) |
| primary-hover | primary-01 | 245:3518 | #F6475F | Other brand step defined in Figma |
| primary-active | accent-02 | 245:3518 | #D03660 | Darkest brand pink for pressed state |
| on-primary | shade-01 | 245:3518 | #FFFFFF | White text on brand color (3.3:1, G8 warning) |
| danger | error-02 | 245:3518 | #C13515 | Figma "Error 02" |
| success | discounts | 245:3518 | #008A05 | Only green; used for discounts/positive |
| warning | error-02 | 245:3518 | #C13515 | No yellow/amber in Figma — temporary reuse of Error 02 |
| info | link | 245:3518 | #004CC4 | Only blue; Figma "Link" |
| focus-ring | shade-02 | 238:2153 | #222222 | Primary Buttons Focus outer frame (238:2180/2183). Same value as text, different role (Button plan Q-02) |
| focus-ring-inner | neutral-04 | 238:2153 | #D3D3D3 | Primary Buttons Focus inner 2px border (238:2181/2184) (Button plan Q-02) |
| bg-disabled | neutral-03 | 238:2153 | #DDDDDD | Primary Buttons Disabled/Loading fill (238:2186/2158/2168/2174). Same value as border, different role (Button plan Q-02) |
| loading-dot | neutral-02 | 238:2153 | #EBEBEB | First dot of the Loading ellipses asset (238:2168/2174) (Button plan Q-03) |
| border-subtle | neutral-02 | 8:297 | #EBEBEB | Main Navigation search pill and profile pill outlines, search pill dividers (27:9260, I8:194;6:747). Same value as loading-dot, different role (Navigation plan Q-05) |
| text-placeholder | neutral-08 | 8:297 | #5E5E5E | Main Navigation "Add guests" text (I27:9260;27:9206) (Navigation plan Q-06) |
| bg-hover | neutral-01 | 245:3518 | #F7F7F7 | Hover background for Navigation buttons, chosen by the student in chat (Figma "Neutral 01"; Figma draws no hover state) (Navigation plan Q-10) |
| tab-inactive | neutral-07 | 245:3518 | #717171 | Unselected tab text at rest; no Figma Line=Off variant, student chose Neutral 07 for contrast (Tabs plan Q-05/Q-06) |
| tab-hover | neutral-06 | 245:3518 | #B0B0B0 | Underline Tabs Hover/Pressed text and underline (229:2087, 229:2082) (Tabs plan Q-06) |
| image-placeholder | neutral-06 | 245:3518 | #B0B0B0 | Card picture placeholder before a photo loads (Card 238:2494 image 238:2495, 238:2379 image 238:2380) (Card plan Q-04) |
| text-link | link | 245:3518 | #004CC4 | Legal Link text and focus ring (Links 238:2329, 238:2331); Figma variable "Link" (Link plan Q-02) |
| control-active | shade-02 | 245:3518 | #222222 | Radio Button hover outline and checked fill (157:2619, 157:2718, 213:1527, 157:2633, 157:2711). Same value as text, different role (RadioButton plan Q-02) |
| secondary | shade-02 | 245:3518 | #222222 | Secondary Buttons fill, Small Default/Hover/Pressed/Focus/Loading (238:2223, 238:2225, 238:2227, 238:2253, 238:2231). Button plan Q-06 |
| on-secondary | shade-01 | 245:3518 | #FFFFFF | Secondary Buttons label and loading dots 2–3 on the dark fill (238:2224, 238:2231). Button plan Q-06 |
| icon-accent-fill | accent-01 | 245:3518 | #F6D7DF | Callout "Callout Icons" diamond upper facet fill (235:2614 in 235:2640). Callout plan Q-03 |
| icon-accent-stroke | accent-02 | 245:3518 | #D03660 | Callout "Callout Icons" diamond strokes (235:2614 in 235:2640). Same value as primary-active, different role. Callout plan Q-03 |
| divider-subtle | colors-shades-shade-02-5 | 406:5138 | #2222220D | Payment card dividers below each option (357:4709, 357:4714), Figma variable "Colors/Shades/Shade 02 - 5%". PaymentCard plan Q-05 |
| link-accent | accent-02 | 245:3518 | #D03660 | Bread crumb (409:5181) labels and chevrons, Figma variable "Accent 02". Same value as primary-active, different role. Breadcrumb plan Q-04 |
| callout-accent-bg | accent-01 | 245:3518 | #F6D7DF | Discount Callout (409:5182) box fill, Figma variable "Colors/Accents/Accent 01". Same value as icon-accent-fill, different role. DiscountCallout plan Q-03 |
| border-card | neutral-04 | 238:2153 | #D3D3D3 | Outlined payment cards 2 and 3 border (357:4723, 357:4725), Figma variable "Colors/Neutrals/Neutral 04". Same value as focus-ring-inner, different role. PaymentCard plan Q-09 |
<!-- token-mappings:end -->

<!-- token-contrast:start -->
Normal text needs 4.5:1; disabled text is exempt. Colors are never adjusted automatically.
| Text | Background | Contrast | Result |
|---|---|---|---|
| text | bg | 15.91:1 | pass |
| text | surface | 15.91:1 | pass |
| text | surface-raised | 15.91:1 | pass |
| text-secondary | bg | 4.88:1 | pass |
| text-secondary | surface | 4.88:1 | pass |
| text-secondary | surface-raised | 4.88:1 | pass |
| text-disabled | bg | 1.78:1 | disabled (exempt) |
| text-disabled | surface | 1.78:1 | disabled (exempt) |
| text-disabled | surface-raised | 1.78:1 | disabled (exempt) |
| text-placeholder | bg | 6.48:1 | pass |
| text-placeholder | surface | 6.48:1 | pass |
| text-placeholder | surface-raised | 6.48:1 | pass |
| text-link | bg | 7.42:1 | pass |
| text-link | surface | 7.42:1 | pass |
| text-link | surface-raised | 7.42:1 | pass |
| on-primary | primary | 3.52:1 | warning |
| on-primary | primary-hover | 3.51:1 | warning |
| on-primary | primary-active | 4.80:1 | pass |
| on-secondary | secondary | 15.91:1 | pass |
| danger | bg | 5.54:1 | pass |
| danger | surface | 5.54:1 | pass |
| warning | bg | 5.54:1 | pass |
| warning | surface | 5.54:1 | pass |
| success | bg | 4.53:1 | pass |
| success | surface | 4.53:1 | pass |
| info | bg | 7.42:1 | pass |
| info | surface | 7.42:1 | pass |
<!-- token-contrast:end -->

## 학생 검토

- 질문에 대한 학생 결정과 선택 이유: student accepted the full recommended table, including warning → error-02 and the 3.3:1 on-primary contrast.
- Q: Use the proposed role table (all 16 roles)? → A: Use these roles (AI proposal, chosen in chat)
- Revision 2: Q: Button plan Q-02, how to name the focus ring, focus inner border and disabled fill colours? → A: Add 3 new roles: focus-ring, focus-ring-inner, bg-disabled (AI proposal, chosen in chat). Q: Button plan Q-03, add Loading? → A: Add loading prop, with role loading-dot → neutral-02 (AI proposal, chosen in chat).
