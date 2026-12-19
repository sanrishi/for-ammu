# A Little World for Ammu

A keepsake birthday surprise website: a sealed envelope opens into a little world of seven
surprises — a birthday hero, a cake with candles to blow out, a scrapbook gallery, flippable
appreciation cards, a wax-sealed letter that types itself out, and a starry finale with one last
hidden message.

Built with **React 19 + Vite 8**, hand-written CSS, and zero UI/animation libraries. Everything
runs locally: fonts, images, SVG illustrations, confetti (canvas) and the ambient music
(Web Audio) are bundled in the project. No network requests are made after the page loads.

## Quick start

```bash
npm install        # first time only
npm run dev        # local dev server → http://localhost:5173
npm run build      # production build into dist/
npm run preview    # preview the production build
npm run lint       # oxlint
npm run deploy     # build and publish to GitHub Pages (gh-pages branch)
```

Open the printed URL in a modern browser (Chrome, Edge, Safari or Firefox). To share it, deploy the
contents of `dist/` to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages…).

## Live site

The site is published with GitHub Pages at **https://sanrishi.github.io/for-ammu/**.

- `vite.config.js` sets the production `base` to `/for-ammu/` so the build works from that project
  sub-path; `npm run dev` still serves at `http://localhost:5173/`.
- Asset URLs in code go through `asset()` in `src/lib/asset.js`, which prepends the base path.
- After editing content or photos, run `npm run deploy` — it rebuilds `dist/` and pushes it to the
  `gh-pages` branch, which Pages serves. (If you host the same build on a root domain or another
  service instead, set `base` back to `'/'` in `vite.config.js`.)

## What she will experience

1. **The secret envelope** — a full-screen gate with a wax-sealed envelope. Opening it lifts the flap,
   releases a burst of gold sparkles and dissolves into the hero. (The music toggle in the corner is
   available even here; it is off until pressed.)
2. **Happy Birthday, Ammu!** — an editorial hero with peonies, a rotating birthday stamp and a
   polaroid. “Let's celebrate” scrolls onward.
3. **Make a wish** — tap each of the five candle flames (or “Blow out the rest”) to blow them out.
   When the last flame goes out: confetti, a warm glow, the wish message, and a button to continue.
4. **Our little memories** — a scrapbook of six taped polaroids. On desktop it is a staggered collage;
   on phones it becomes a swipeable, snap-scrolling carousel with dots. Tap any photo for a
   full-screen viewer (← → / swipe to browse, Esc to close, focus is trapped and returned).
5. **A few little things I adore about you** — eight cards that flip on click / Enter to reveal a
   message, with a little progress line underneath.
6. **A little letter for you** — open the second wax-sealed envelope; the letter writes itself out
   in a calm typewriter rhythm. “Show the whole letter” skips ahead, “Read it again” re-seals it.
7. **Under the same sky** — a starry night finale. One star is still glowing; tapping it reveals the
   hidden message, launches a full confetti celebration and finally “Happy Birthday, Ammu!”.
   A **Replay the little world** button starts the whole journey again from the envelope.

The fixed header holds a brand pill (back to top) and the **Music off / on** toggle — an optional,
generative Web Audio lullaby (soft pad chords + music-box chimes) that only ever starts after a tap.

## Make it yours

### 1. Words, names and wishes — one file

Everything editable lives in **`src/data/ammu-content.js`**:

| Export | What it controls |
|---|---|
| `siteMeta` | Page title and description (also update `index.html` if you change them) |
| `intro` | Envelope gate: eyebrow, heading, button labels, wax-seal letter, footnote |
| `hero` | Title lines, subtitle, CTA, stamp text, handwritten note, hero photo paths |
| `wish` | Cake scene copy, wish messages, photo, button labels |
| `memoriesSection`, `memories` | Scrapbook heading/intro, six photos (`src`, `alt`) and captions (`title`, `note`, `tag`) |
| `adore` | Section heading + the eight cards (`title`, `message`, `tint`, `icon`). Icons: `heart`, `smile`, `leaf`, `sun`, `flower`, `star`, `cup`, `sparkle`. Tints: `blush`, `lavender`, `sage`, `cream`, `rose`, `peach`, `mist`, `butter` |
| `letter` | Envelope labels, greeting, paragraphs, closing, sign-off, keepsake photo |
| `finale` | Finale heading/message, star hint, hidden message, celebration words, replay label |
| `credits` | The “Credits & licences” panel in the finale footer |

The starter wording is loving and universal — personalise it with your own memories, inside jokes
and nicknames so it sounds like you.

### 2. Photos

- **Gallery photos:** drop your own portrait (4:5) JPGs into `public/assets/personal/`, overwriting
  `memory-01.jpg` … `memory-06.jpg`. Full instructions are in
  [`PHOTO_GUIDE.md`](PHOTO_GUIDE.md).
- **Other photos** (hero, intro, letter keepsake, wish scene) are plain paths in
  `ammu-content.js` / the scene components; put replacements in `public/assets/…` and update the path.
  The six gallery files are the only images meant to be swapped.

After editing photos or wording, publish the update with `npm run deploy`.

### 3. Colours & fonts

Design tokens (the blush / lavender / cream / sage / berry palette, type stacks, easing curves,
container width) are CSS custom properties at the top of `src/styles/base.css`. Fonts are declared in
`src/fonts.css` and stored in `public/fonts/`.

## Project structure

```
ammu_b/
├─ index.html                  page shell, meta tags, favicon, font preloads
├─ ASSET_SOURCES.md            every image/font source, creator and licence
├─ public/
│  ├─ favicon.svg  .nojekyll
│  ├─ fonts/                   self-hosted Fraunces, DM Sans, Caveat (woff2)
│  └─ assets/
│     ├─ backgrounds/  flowers/  illustrations/  textures/
│     └─ personal/             memory-01…06.jpg (gallery images)
└─ src/
   ├─ main.jsx  App.jsx        entry + chapter/state orchestration (intro gate, replay)
   ├─ index.css  fonts.css     global imports
   ├─ data/ammu-content.js     ALL editable content
   ├─ hooks/useReveal.js       scroll-reveal observer (respects reduced motion)
   ├─ lib/
   │  ├─ confetti.js           dependency-free canvas confetti / sparkle / petal rain
   │  ├─ ambient.js            generative Web Audio ambient music
   │  └─ candles.js            cake-candle geometry shared by the SVG cake and flame buttons
   ├─ components/
   │  ├─ Header.jsx            brand pill + music toggle
   │  ├─ IntroScene.jsx        Scene 1 · secret envelope gate
   │  ├─ HeroScene.jsx         Scene 2 · birthday hero
   │  ├─ WishScene.jsx         Scene 3 · cake + candles (CakeSvg.jsx)
   │  ├─ MemoriesScene.jsx     Scene 4 · scrapbook grid/carousel (+ Lightbox.jsx)
   │  ├─ AdoreScene.jsx        Scene 5 · flip cards
   │  ├─ LetterScene.jsx       Scene 6 · wax-sealed typewriter letter
   │  ├─ FinaleScene.jsx       Scene 7 · starry finale + hidden star + replay
   │  ├─ Envelope.jsx  Floating.jsx  Icons.jsx   shared art & ornament
   └─ styles/                  base.css + one stylesheet per scene
```

## Accessibility & polish

- Semantic landmarks and headings, an accessible name for every control, `aria-pressed` /
  `aria-expanded` / `aria-live` where state changes, decorative art hidden from assistive tech.
- Keyboard: all actions are real buttons; the lightbox traps Tab, closes on Esc/backdrop and returns
  focus to the polaroid that opened it; turning the envelope moves focus to the hero's first button.
- `prefers-reduced-motion`: petals and confetti are skipped, smooth scrolling is disabled, and 3D
  flips, lift/zoom moves and glints are replaced with short, gentle cross-fades — so envelope, cards,
  letter and the finale message still open softly instead of snapping, and the letter appears fully
  written.
- Touch-friendly 44 px targets, a horizontal scroll-snap gallery with dot navigation on small
  screens, and layouts tuned from 320 px phones to wide desktops.
- Below-the-fold images are lazy-loaded; only the hero peony is fetched eagerly.
- Ambient music is silent until the visitor turns it on; stopping it fades out and suspends audio.

## Credits

Photography, papers and illustrations are public-domain (CC0) or openly licensed works by Rawpixel,
rawpixel.com on Flickr (CC BY 2.0), and photographers Juskteez Vu and Greg Rakozy via Unsplash /
Picsum. Typefaces are Fraunces, DM Sans and Caveat under the SIL Open Font License 1.1.
See [`ASSET_SOURCES.md`](ASSET_SOURCES.md) for the complete, linked list — it is also summarised in
the “Credits & licences” panel at the bottom of the site.

Made with lots of love, just for Ammu. ♡
