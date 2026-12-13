---
kind: typography
revision: 1
status: approved
source_url: https://www.figma.com/design/oyqfXIYhbYimPGmpuYbfyR/My-Copy---Airbnb-UI-Kit?node-id=245-3517
typography_hash: 13b37da80762c900f0c5833c476258ca18b79b7f80481edf9b1bee8e344dbc92
base_hash: 0bbe81e2de29142dbda4ea833da4fd3e452fc54203abd0f1c05b2b1e36273fac
content_hash: 432efa2199c8170be1b535582f84a638f04cef049898bf84586cb2c98b0922a2
open_questions: 0
font_check: confirmed
---
# Typography plan: Airbnb UI Kit

Figma file/node · read time · source: My Copy - Airbnb UI Kit, Typography section `245:3517`, read 2026-12-13 through the Figma Desktop MCP (`pnpm ds:figma`). 16 text styles, all in family "SF Pro".
Font and roles the student chose, and why: SF Pro becomes the base font, and the title size and weights match the Figma type scale, so foundation text looks like the Airbnb kit. Line heights stay as they are because Figma sent no unit.

<!-- typography-mappings:start -->
| 기존 CSS 토큰 | Figma 스타일 이름 | 필드 | 원본 값 | 단위/참조 확인 | 근거 |
|---|---|---|---|---|---|
| --font-sans | Body Copy/16pt Regular | family | SF Pro | - | Every one of the 16 Figma text styles uses "SF Pro"; the student chose it as the base font |
| --text-title | Header/22pt Semibold | size | 22 | - | Largest Figma style (Header); the starter title size was 20 |
| --font-weight-medium | Body Copy/18pt Medium | weight | 510 | - | The only Medium style in Figma |
| --font-weight-bold | Header/22pt Semibold | weight | 590 | - | Semibold 590 is the heaviest weight in the Figma type scale |
<!-- typography-mappings:end -->

Kept as they are: `--text-body-1` (16, same as Body Copy/16pt Regular), `--text-body-2` (14, same as Body Copy/14pt Regular), `--font-weight-regular` (400, same as Figma Regular), `--leading-tight` (1.25), `--leading-normal` (1.5).

| 질문 | 선택지·영향 | 학생 답 | 상태 |
|---|---|---|---|
| 대표 글꼴 (base font) | SF Pro with system fallback / keep system-ui | Use SF Pro — AI proposal, chosen in chat | answered |
| Sizes and weights | Match Figma (title 22, medium 510, bold 590) / title only / no change | Match Figma — AI proposal, chosen in chat | answered |
| Font check (SF Pro Loaded in Storybook?) | Yes / not loaded, accept fallback / not loaded, stop | SF Pro installed on the student's Mac and accepted; no font files uploaded because the Apple SF Pro licence does not allow web distribution — visitors see the system fallback (2026-12-13) | answered |
| 줄높이 단위 (line height unit) | Figma sent "100" and "24" with no unit. Keep 1.25 / 1.5, or check the unit in Figma | Keep current — AI proposal, chosen in chat | answered |
