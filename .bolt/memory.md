# Project memory

## Product intent & audience

- Queen fanclub app ("Queen Fanclub") built as an explicit two-mode comparison: "Lado Pesadilla de UX (Y2K)" vs "Lado Buena UX (Usabilidad y Accesibilidad)".
- Audience: nostalgia/novelty users plus a didactic UX contrast — the good-UX side must always be predictable, honest, and reachable at any moment.
- All user-facing copy in Spanish.
- Mandatory persistent `<footer>`: team name ("Equipo: Belén Guzmán y Damaris Laura") and year `2026`.

## Brand personality & voice

- Nightmare side: playful, chaotic, retro-web nostalgic; frustration is a feature but must stay "safe" (no real harm, no data loss).
- Good-UX side: clear, honest, high-contrast, professional Spanish copy — deliberate contrast as the project's core concept.

## Visual design & UX direction

- Fixed mode toggle always visible and functional, even with the intro/announcement modal open.
- **Nightmare side (Y2K):** fixed-width centered container (850px max), border-radius 0, outset/inset/double borders, hard shadows, `<marquee>` tickers (top blue border, bottom pink border on light yellow).
- Palette from *A Night At The Opera*: cream `#FAF8F5`, pastel pinks (`#FADADD`/`#F8BBD0`/`#F48FB1`), sky blues (`#D6EAF8`/`#85C1E9`/`#5DADE2`), pale yellows (`#FFF9C4`/`#FFF59D`); navy `#1B4F72`/`#2874A6` for text; no dark backgrounds.
- Hero: real *A Night at the Opera* album photo as header crest; "Queen Fanclub" h1 in Pinyon Script with generous padding/line-height (uppercase Q never clipped); script font only for that h1 — rest Verdana/Tahoma/Courier New/Comic Sans MS.
- Win98/Notepad pastel windows (pink→blue title-bar gradient, cream body, outset borders); misaligned 2000s nav buttons (light yellow fill, pink borders); member cards (Freddie, Brian, Roger, John) with alternating pastel borders and scrambled links.
- **Good-UX side:** clean layout, high contrast, legible typography, clear visual hierarchy, anchor-based direct navigation, readable member cards, organized date table, trivia, contact, predictable accessible controls — no tricks.
- Icons via lucide-react; no extra UI/icon packages.

## Decisions, constraints & rationale

- Nightmare mechanics (pastel-safe only): pop-ups with fake tiny close "X"; cursor-evading "Buy Tickets" button (transition: none, instant jumps on hover/proximity/interval); cascading error windows; quiz that resets; unsolvable Freddie captcha; chaotic tour calendar (scattered/rotated dates, auto-changing tour year ~1.5s, self-moving slider); guestbook/newsletter trap (mandatory checkbox, mocking errors, fake save).
- "Queen Fanclub" name reserved for main calligraphic h1; landing/initial title is "Portal de fans" on the nightmare side.
- Images use relative paths (`./queen.jpg` from `public/`) with `base: './'` in Vite config — required for subfolder/GitHub Pages deployments.
- `.bolt/prompt` is authoritative (JSX + Tailwind + hooks + lucide-react only; `@/` alias; production-quality, non-cookie-cutter). Not restated further.
- Build and type-check pass cleanly.

## Open questions & assumptions

- Assumed no real ticketing/tour data; dates/years intentionally absurd; footer year 2026 is a fixed placeholder per request.
- No backend/persistent state; guestbook and trivia are client-side only.
- Earlier user mention of plain HTML/CSS/JS + GitHub static structure appears superseded by this Vite React TS request; relative `base: './'` covers the subfolder deployment concern.