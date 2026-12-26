# Architecture

Hexakinetica marketing site — React 18 + TypeScript + Vite + TailwindCSS.
Current revision: **"Investor redesign + mobile typography readability pass"** — eight media-first sections, ~400 words of visible copy. The version number lives in `package.json` only.

## Entry

- `src/index.tsx` — mounts `<App />`, logs the running version to the browser console (`__APP_VERSION__` is injected from `package.json` via `define` in `vite.config.ts`).
- `src/App.tsx` — composes the eight landing-page sections in order.

## Page structure (`src/App.tsx`)

| # | Section | Component | Media |
|---|---------|-----------|-------|
| 1 | Hero | `Hero.tsx` | Full-bleed system photo (`/media/system-hero-*`); headline `WE BUILD ROBOTS. / DIFFERENTLY` in the photo's upper black zone; page-load CSS choreography; real-spec strip pinned to the bottom |
| 2 | Exploded view | `ExplodedView.tsx` | Scroll-scrubbed disassembly: 420vh pinned section, wheel drives `video.currentTime` on the all-keyframe `exploded-scrub.mp4`, 4:5 crop, accent progress hairline; poster fallback under reduced motion |
| 3 | Market | `Market.tsx` | Typographic IFR stats, no imagery |
| 4 | Platform | `Platform.tsx` | "One system, three layers" — HexaArm / HexaCore / HexaStudio. Desktop pins ~2.4 viewports and scrubs one move: the HexaStudio tile (`/media/studio-*`) grows from its place in the row into a large panel on the left while the siblings, heading and standards strip fly back and the description + Windows 64-bit download resolve on the right; phones/reduced-motion get the static stacked layout (tablet alone in frame, copy + CTA beneath) |
| 5 | HexaStudio × AI | `AiProgramming.tsx` (`#ai`) | "From words to motion": the arm drawn with the AI's logged HexaStudio commands, the letters fusing into metal along the forearm (`/media/ai-arm-*`), pitch, links to the film, the paper and the benchmark, three results with their limits. |
| 6 | Lineup | `Lineup.tsx` | Typographic spec table Mini / Medium / Heavy |
| 7 | Roadmap | `Roadmap.tsx` | Hairline timeline 2025 / 2026 [NOW] / 2027 |
| 8 | Contact | `Contact.tsx` | Two ask rows (investors / engineers) over dimmed system photo |

`Navbar.tsx` is transparent over the hero and gains background + hairline on scroll. `Footer.tsx` is a single mono line.

## Shared primitives

- `Button.tsx` — `primary` (solid white, dark text; one per screen) and `secondary` (hairline ghost).
- `Reveal.tsx` — scroll reveal with variants `rise` (default), `blur-rise` (headings), `scale-media` (photo/video), `fade`; out-expo easing, honors `prefers-reduced-motion` via `useInView`.

## Design tokens

- Colors (`tailwind.config.js`): `hexa.bg #000000`, `surface #141416`, `ink #f4f4f5`, `ink2 #9c9da3`, `ink3 #6e6f76`, `accent = var(--accent)` (default `#ff4d00`, set in `src/index.css`).
- Fonts: `font-display` Michroma (headings only — owner decision), `font-sans` Inter (body), `font-mono-plex` IBM Plex Mono (figures, eyebrows, captions). Self-hosted woff2 latin subsets in `public/fonts/`, preloaded in `index.html`.
- Motion: `ease-out-expo cubic-bezier(0.16,1,0.3,1)`, `ease-swift`; durations 200 / 500 / 800 / 1100 ms. Hero choreography keyframes live in `src/index.css`.
- Prohibited by design direction: gradient text, colored glows, blur orbs, textures, hover scale on text/buttons, blueprint frames.
- Responsive typography rule: base font sizes are intentionally larger on screens below Tailwind `sm` (`<640px`) for readability. Existing `sm`, `md`, and `lg` typography remains unchanged so tablet and desktop layouts keep their previous scale.

## Media pipeline

Masters live in `new_pictures/` (git-ignored). `npm run media` (`scripts/build-media.mjs`, sharp + ffmpeg-static) rebuilds everything the site serves from `public/media/`:

- `system-hero-{2560,1600}.{avif,webp}` + `system-hero-1600.jpg` — hero sources, preloaded in `index.html`. Master `new_pictures/hexakinetica controller and robot.png` (current cabinet + arm, no tablet; 4000×2000 cut from the 4K render so the product sits where the previous master had it — the cabinet tile, og-cover and LinkedIn crops reuse the same coordinates).
- `exploded-scrub.mp4` + `exploded-poster.webp` — 1080×1920 all-keyframe (`-g 1`) encode (~4.5 MB) for the scroll-scrub section (instant `currentTime` seeks) and its poster.
- `platform-{arm,cabinet}.webp` — the two sibling tiles in the Platform section (HexaArm wrist photo, HexaCore cabinet crop of the system photo).
- `studio-{2560,1600}.{avif,webp}` + `studio-1600.jpg` — HexaStudio tablet render (1.646, flattened on black); the card that grows in the pinned Platform section (it replaced the old HMI tile). Master `new_pictures/HexaStudio Tablet.png`.
- `ai-arm-{1600,1000}.{avif,webp}` + `ai-arm-1000.jpg` — the AI section's picture. Master `new_pictures/AI arm.png` (3200×3200), made in `new_pictures/ai-agents/scene/`: `arm.py` renders the real HexaArm Medium, lit like the first screen (dark, from behind and the sides), in a pose recorded from the AI's own program, `letters.py` sets the logged commands (`commands.txt`) over it.
- Brand icons in `public/` from `new_pictures/logo-master.png` — `logo-nav.png` (navbar mark), `favicon-{48x48,96x96}.png` + `favicon.ico`, `apple-touch-icon.png`, `logo-{192,512}.png` (PWA maskable, padded on black). Trimmed transparent margin; favicons stay transparent, touch/PWA icons sit on black.
- `public/og-cover.jpg` — 1200×630 social card (WhatsApp/Telegram/Google). The **hero system photo** (zoomed so the bottom black crops off) with a small logo + `HEXAKINETICA` lockup top-left, rendered from HTML with the real Michroma font. Messengers cache the card by its address: after changing the picture raise `?v=` in the two image tags of `index.html`, and refresh Telegram by sending the site's link to @WebpageBot. Not regenerated by `npm run media` (sharp has no browser/font pipeline) — regenerate manually if the brand or photo changes. Last done for the tablet-free system photo: master window `{left 293, top 70, 3390×1780}` → 1200×630, the lockup carried over from the previous card (it sits on pure black).
