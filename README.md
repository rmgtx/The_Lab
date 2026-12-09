<p align="center">
  <a href="https://the-lab.rmgtx.workers.dev"><img src="docs/banner.png" alt="The Lab: an interaction library of animated buttons, cards and carousels" width="100%"></a>
</p>

<p align="center">
  <a href="https://the-lab.rmgtx.workers.dev"><img alt="Live site" src="https://img.shields.io/badge/live-the--lab.rmgtx.workers.dev-D4FF3A?style=flat-square&labelColor=0A0A0A"></a>
  <img alt="123 components" src="https://img.shields.io/badge/components-123-2F45FF?style=flat-square&labelColor=0A0A0A">
  <img alt="Zero dependencies" src="https://img.shields.io/badge/dependencies-0-EF4444?style=flat-square&labelColor=0A0A0A">
  <img alt="Copy as HTML + CSS or React" src="https://img.shields.io/badge/copy%20as-HTML%20%2B%20CSS%20%C2%B7%20React-FFFFFF?style=flat-square&labelColor=0A0A0A">
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-FFFFFF?style=flat-square&labelColor=0A0A0A"></a>
</p>

<p align="center">
  <a href="https://the-lab.rmgtx.workers.dev"><b>Open the live site</b></a> ·
  <a href="#whats-inside">What's inside</a> ·
  <a href="#use-it-in-your-project">Use it</a> ·
  <a href="#the-workbench">Workbench</a> ·
  <a href="#add-your-own">Add your own</a>
</p>

---

**The Lab** is a single-page library of interactive pieces for websites and digital products. Hover, tab or tap anything to see it move, recolor the whole collection to your brand in one click, then copy the piece you like as self-contained **HTML + CSS** or a **React component**.

No framework, no build step, no dependencies: one HTML file and a little vanilla JavaScript.

<p align="center">
  <img src="docs/demo.gif" alt="A tour of The Lab: a holographic card tilting, a pricing card flipping, a deck fanning out, ripple buttons, a spotlight grid and accordion panels" width="100%">
</p>

## Highlights

|  |  |
| --- | --- |
| **123 components** | 111 buttons in 17 sections, plus 12 cards & carousels, each with a one-line description |
| **Your colors, everywhere** | Five palette variables (Ink, Paper, Accent, Pop, Signal) and a preview background, with presets and a randomizer that respects locked colors |
| **One-click copy** | Self-contained HTML + CSS, or a React component with its CSS included. Copies carry your current colors |
| **Workbench** | Restyle a button's label, size, corners, icon, colors and motion, compare five side by side, and save favorites |
| **Accessible by default** | Real buttons, visible focus, keyboard control for every carousel, correct ARIA states, live announcements, and no motion for people who prefer reduced motion |
| **Works on phones** | Tap any piece to preview it; every layout holds at phone width |

## What's inside

### Cards & Carousels

<p align="center"><img src="docs/cards.png" alt="The twelve cards and carousels" width="100%"></p>

| Section | Pieces | What's in it |
| --- | --- | --- |
| Cards | 6 | **Holo Foil** (a card that tilts while a rainbow foil follows the pointer), **Spotlight Grid** (one light shared across a feature grid), **Flip Plan** (a pricing card that flips to show what's included), **Fan Deck**, **Border Beam** and **Reveal Card** |
| Carousels | 6 | **Snap Rail** (a scroll-snapping shelf with a progress bar), **Cover Flow** (3D covers with reflections), **Swipe Deck** (drag to throw a card), **Story Reel** (stories with progress bars and a pause button), **Gallery Wipe** and **Accordion Panels** |

### Buttons

<details>
<summary><b>17 sections, 111 buttons</b> (click to expand)</summary>
<br>

| Section | Buttons | What it does |
| --- | --- | --- |
| Expanding Dot | 11 | A small dot grows into an arrow as the button wakes up |
| Pointer Follow | 5 | Buttons that lift toward, lean into or light up under the pointer |
| Liquid & Paint | 5 | Drips, sloshes, fizz and paint blobs |
| Moving Type | 5 | Marquees, tickers, slot-machine word reels and an orbiting badge |
| Code & Security | 5 | Scrambles, decryption, a typing terminal, glyph rain and a passcode unlock |
| Click Feedback | 5 | Loading into success, ripples, confetti, hold-to-confirm and add-to-cart |
| Menu Toggles | 5 | Menu icons that morph into an X, a back arrow or a dotted cross |
| Magnetic Physics | 10 | Spring-driven buttons that drift, stare, stretch, swing and swarm |
| Dashed Lines | 5 | Selection boxes, ticket stubs, wireframes and clip-out coupons |
| Glow & Light | 8 | Gradient halos, aurora glass, a neon tube, a broadcast pulse and glowing ripples that loop until you click |
| Splash & Ripple | 10 | Splashes, rain, paint splats, a reflection pool and rolling ripples |
| Spotlight | 5 | A pointer-tracking light that reveals, mixes colored beams, x-rays and casts long shadows |
| Soft UI | 5 | Neumorphic buttons: soft shadows, a press-in toggle, a clicking dial, clay and embossed type |
| Neubrutalism | 10 | Hard shadows and loud color: a stacked deck, a peeling sticker, a swinging price tag, a keycap, a rubber stamp, a ransom note and more |
| Folds & Corners | 6 | Dog-eared corners, a page curl, a viewfinder, an envelope, filling corners and a folded ribbon |
| Stars & Sparkle | 5 | Bursting stars, a self-drawing constellation, shooting stars, a twinkling night sky and a supernova click |
| 3D | 6 | A rolling cube, an extruded block, a flipping card, a split-flap departure board, an arcade button and a ringed planet |

</details>

<p align="center"><img src="docs/gallery.png" alt="All 111 buttons in their hover states" width="100%"></p>

## Use it in your project

1. Open the [live site](https://the-lab.rmgtx.workers.dev) and find a piece you like. Use the **Everything / Buttons / Cards & Carousels** filter or the **Sections** menu to get around.
2. Pick your colors under **Colors**, or press the dice to randomize them. Lock any color you want to keep.
3. Click **Copy HTML** or **Copy React** and paste. The copy carries your colors as CSS variables at the top, so you can still fine-tune them by hand.

```css
/* Every copy starts with your palette */
:root {
  --cta-ink: #0A0A0A;
  --cta-paper: #FFFFFF;
  --cta-accent: #2F45FF;
  --cta-pop: #D4FF3A;
  --cta-hot: #EF4444;
}
```

**Using several pieces on one page?** Click **Copy shared base** once, paste it into your page, then untick **Include shared base in copies** so each piece copies on its own.

**Triggering effects from code:** every hover effect also runs when you add the class `is-active`, so you can play it from your own scripts.

## The workbench

<p align="center"><img src="docs/workbench.png" alt="The workbench with five buttons in its comparison tray" width="100%"></p>

Open **Workbench** in the top bar, or select **Add to workbench** on any button.

- **Restyle:** change the label, size, corners, icon, palette and motion speed of any of the 111 buttons, and preview its loading and success states. Animated letters, circular text and JavaScript effects keep their structure.
- **Compare:** the tray holds five buttons side by side. When it's full, you choose which one to replace; removed buttons keep their edits.
- **Keep favorites:** save up to 24 named snapshots, including several versions of one button. Loading a favorite never changes the saved copy, and removing one can be undone.
- **Export:** workbench copies always include their CSS, with a scoped class so customized versions can live side by side. React exports forward native button props and accept `disabled`, `loading` and `success`.
- **Saved locally:** drafts, the tray and your settings survive reloads in this browser.

## Add your own

Every piece is one entry in a registry inside `index.html`. The page builds the card, the live preview, the code panel and both copy formats from it.

```js
{
  group: 'click',            // the section it appears in
  no: '31',
  name: 'Submit Morph',
  cls: 'cta-submit',         // unique class name
  note: 'What it does, in one sentence.',
  css: `/* styles for .cta-submit */`,
  html: `<button type="button" class="cta cta-submit">…</button>`,
  setup: setupSubmit,        // optional: JavaScript for interactive pieces
}
```

- **Buttons** go in `BUTTONS` and use the `.cta` base.
- **Cards & carousels** go in `COMPONENTS` with `kind: 'ui'`, a root with the classes `ui ui-yourname`, and an optional `wide: true` for a two-column preview.
- **Sections** live in `GROUPS`, and each names its category from `CATEGORIES`.
- **Setup functions** must be self-contained, because the copy buttons ship their source as-is.

## Project structure

```
index.html              The whole library: styles, registry, generators and page
workbench.js            The customize & preview workbench
workbench-adapters.js   Per-effect adapters that keep complex buttons intact
workbench.css           Workbench and top bar styles
tests/                  jsdom + esbuild + React checks for every component
docs/                   README images
wrangler.jsonc          Cloudflare Workers static-assets config
```

## Development

The site runs without installation. Open `index.html` in a browser, or serve it:

```bash
npx serve .        # or: python3 -m http.server
```

Optional development dependencies run the test suite, which compiles and renders every React export and runs every HTML export:

```bash
npm ci
npm test
```

Use a current Node LTS release (Node 24.15 or newer in the 24.x line). The checks cover the workbench (reload persistence, favorites, tray capacity, storage failures, scoped and escaped exports, React props, clipboard fallback) and the cards & carousels (category filter, inert flip sides, keyboard control and live announcements). DOM tests don't verify layout, so also check keyboard focus and narrow screens in a real browser.

### Deploy

The site is served from Cloudflare Workers as static assets at [the-lab.rmgtx.workers.dev](https://the-lab.rmgtx.workers.dev). `wrangler.jsonc` serves the repository root, and `.assetsignore` keeps tests, packages and config out of the upload.

```bash
npx wrangler deploy
```

## Browser support

Current Chrome, Edge, Safari and Firefox. The library relies on CSS custom properties, `color-mix()`, `:has()` and, for a few effects, `offset-path`, `mask`, 3D transforms and registered custom properties (`@property`).

## Credits

Some button sections began as riffs on open-source designs shared by the community on [Uiverse](https://uiverse.io), which publishes its elements under the MIT license. Thank you to everyone who shares their work there. Every piece in The Lab has been rebuilt from scratch for the shared palette, both copy formats and accessibility.

## License

[MIT](LICENSE). Use anything here in personal and commercial projects.
