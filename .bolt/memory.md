# Project memory

## Product intent & audience

- Queen fanclub fan page ("Queen Fanclub") — Y2K / Neocities / MySpace homage with intentional "UX Nightmare" frustrating usability.
- Audience: nostalgia / novelty users expecting chaotic, playful browsing.
- All user-facing copy in Spanish (confirmed requirement).

## Brand personality & voice

- Playful, chaotic, retro-web nostalgic; frustration is a feature.
- Spanish UI everywhere: marquees, pop-ups, tour dates, errors, guestbook, footer.

## Visual design & UX direction

- Fixed-width centered box layout, 850px max; border-radius 0, outset/inset or double borders, hard shadows, `<marquee>` tickers.
- Palette from *A Night At The Opera* cover: cream `#FAF8F5`, pastel pinks (`#FADADD`/`#F8BBD0`/`#F48FB1`), sky blues (`#D6EAF8`/`#85C1E9`/`#5DADE2`), pale yellows (`#FFF9C4`/`#FFF59D`). No black/dark backgrounds; navy `#1B4F72`/`#2874A6` for text contrast.
- Body: pastel pink/blue with repetitive retro pattern (stars, stripes, grid) in white + light yellow.
- Hero: real *A Night at the Opera* album photo as header crest; "Queen Fanclub" h1 in Pinyon Script (Google Font) with generous padding/line-height so the uppercase "Q" is never clipped; script font reserved for the h1 only — other text uses Verdana/Tahoma/Courier New/Comic Sans MS.
- Nav: misaligned 2000s buttons, light yellow fill, pink borders, intentionally unhelpful.
- Windows: Win98/Notepad pastel aesthetic — pink→blue title bar gradient, cream body, outset borders.
- Marquees: top (blue border) and bottom (pink border) on light yellow.
- Member cards: Freddie, Brian, Roger, John with alternating pastel borders and scrambled links.
- Footer: permanent Y2K-styled `<footer>` at container bottom — "Equipo: Belén Guzmán y Damaris Laura — 2026" plus retro closing line (Internet Explorer / no-exit-button joke).
- Guestbook/newsletter trap: Win98-style window form in Spanish — mandatory checkbox, rejects several attempts, absurd error messages, mocking "clear" button, fake save confirmation.
- Icons via lucide-react; no extra UI/icon packages.

## Decisions, constraints & rationale

- UX Nightmare mechanics (pastel only): pop-ups with fake tiny close "X"; cursor-evading "Buy Tickets" button (transition: none, instant jumps on hover/proximity/interval); cascading error windows; quiz that resets; unsolvable Freddie captcha; chaotic tour calendar with scattered/rotated dates, auto-changing tour year (~1.5s), self-moving slider.
- Initial/landing screen title renamed "Portal de fans" so "Queen Fanclub" stays exclusive to the main calligraphic h1.
- `.bolt/prompt` is authoritative: JSX + Tailwind + React hooks + lucide-react only; `@/` path alias; production-quality, non-cookie-cutter. Not restated further.
- Build passes cleanly (latest: footer + guestbook integration).

## Open questions & assumptions

- Assumed no real ticketing/tour data; dates/years intentionally absurd (footer year 2026 is a fixed placeholder per request).
- No backend/persistent state identified; guestbook is a client-side trap only.
- User request mentioned plain HTML/CSS/JS and GitHub structure (index.html root, separate styles.css/script.js); project currently remains the Vite React setup — unresolved whether a static-file restructure is genuinely wanted.