# The Lab

**An interaction library: 111 animated buttons plus 12 cards and carousels. Preview them live, recolor all of them at once, and copy any one as HTML + CSS or a React component.**

**[Open the live site →](https://the-lab.rmgtx.workers.dev)**

![The Lab: the button library with its top bar](docs/preview.png)

The Lab is a single-page library of interactive pieces for websites and products: buttons, from quiet hover states to spring physics, water ripples and click feedback, plus cards and carousels that tilt, flip, swipe and glide. Everything reads from one shared five-color palette, so you can see the whole collection in your brand's colors before you copy a thing.

## Highlights

- **123 components in two categories:** 111 buttons in 17 sections, and 12 cards & carousels in 2 sections, each with a short description of what it does
- **Category filter:** show everything, or just buttons or just cards & carousels
- **Live palette:** five color variables (Ink, Paper, Accent, Pop, Signal) plus a preview background, all editable with color pickers
- **Randomizer with locks:** generate a matching palette in one click, and lock any color you want to keep
- **Presets:** Default, Midnight, Sunset, Forest and Mono
- **One-click copy** as self-contained HTML + CSS, or as a React component with its CSS included
- **Shared base option:** paste the shared variables and styles once, then copy slim per-button snippets
- **No dependencies:** plain HTML, CSS and a little vanilla JavaScript; nothing to install or build
- **Accessible by default:** real `<button>` elements, visible focus rings, keyboard support, correct ARIA states on toggles, and every animation switches off for people who prefer reduced motion
- **Works on phones:** tap any button to preview its effect

## The sections

### Buttons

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

### Cards & Carousels

| Section | Pieces | What it does |
| --- | --- | --- |
| Cards | 6 | A holographic foil card that tilts, a feature grid sharing one light, a pricing card that flips, a deck that fans open, a comet circling the border and an illustration that wakes up |
| Carousels | 6 | A scroll-snapping shelf, 3D cover flow, a swipe deck, stories with progress bars and a pause button, a wipe-in product gallery and accordion panels |

Every carousel works with a keyboard: arrow keys, real buttons, and status announcements for screen readers. Cards & carousels use their own shared base (the `.ui` class) and aren't part of the button workbench.

![All 111 buttons in their hover states](docs/gallery.png)

## Run it

Open `index.html` in any modern browser. That's it.

To serve it locally instead:

```bash
npx serve .
# or
python3 -m http.server
```

## Use a button in your project

### Customize & Preview workbench

![The workbench with five buttons in its comparison tray](docs/workbench.png)

Open **Workbench** in the top bar for the dedicated workbench.
The **Library** tab contains the gallery; its **Colors** menu holds the palette. Select **Add to
workbench** on any library card to open it in the comparison tray. Deep links and
browser Back/Forward select the appropriate section.
The tray holds up to five buttons with live previews. Select a button's name to
edit it; use its × to remove it. If the tray is full, choose which button to
replace. Removed buttons keep their saved edits for when you add them again.

- All 111 buttons support label, size, corners, icon, palette, slower/no motion,
  and loading/success previews. Animated letters, repeated text, circular SVG text,
  reflections, and JavaScript effects retain their structure. Icon-only controls
  get an editable caption. Alternate action messages (e.g. “Order placed”) retain
  their original wording.
- Size scales complex compositions proportionally, preserving their geometry.
  Preview frames fit wide designs to the available space; exported sizes are exact.
- Drafts, the comparison tray, selected button, and preview settings save
  automatically and survive reloads. Storage is local to this browser and address
  (including the port); it is not synced across devices. Storage failures show a
  visible notice, and malformed saved values are sanitized.
- Give a version a name under **RIPSlop favorites** and select **Save as favorite**.
  Up to 24 snapshots can be saved, including several versions of one button.
  Loading a favorite copies it into the editor; later edits do not change the
  saved snapshot. Save again to keep another version. Remove has an Undo action
  until the page reloads or you remove another favorite.
- **Reset this specimen** resets only the selected draft and takes the current
  library palette. Favorites remain intact. **Use library colors** updates just
  the draft's colors.
- Workbench copies always include their CSS, independently of the gallery's shared
  base checkbox. Each design has a scoped class so customized exports can coexist.
- Exports start at rest; pinned preview states and the canvas background are omitted.
  Loading and success previews are simulations, controlled by the consuming app.
- React exports forward native button props and accept `disabled`, `loading`, and
  `success`. The original five also accept `children`; other effects embed the
  workbench label to preserve animated markup. Effect setup/cleanup remains intact.
  HTML exports use native `disabled` and `data-status="loading"` / `data-status="success"`.

The workbench lives in `workbench.js`, `workbench-adapters.js`, and `workbench.css`,
and reads the existing button registry. Keep these files beside `index.html` when
sharing the Lab. Adapters preserve required effect nodes when changing icons and
use local clocks for slower JavaScript motion without changing browser globals.

### Copy from the full library

1. Find a button you like and pick your colors in the color bar (or press **Randomize**).
2. Click **Copy HTML** or **Copy React**.
3. Paste it. The copy carries your chosen colors as five CSS variables at the top, so you can still fine-tune them by hand.

Using several buttons on one page? Click **Copy shared base** once, paste it into your page, then untick **Include shared base in copies** so each button copies on its own.

Every effect also runs when you add the class `is-active` to the button, so you can trigger a hover effect from your own code.

## Add a button

Each button is one entry in the `BUTTONS` list inside `index.html`:

```js
{
  group: 'click',            // which section it appears in
  no: '31',
  name: 'Submit Morph',
  cls: 'cta-submit',         // unique class name
  note: 'What the button does, in one sentence.',
  css: `/* styles for .cta-submit */`,
  html: `<button type="button" class="cta cta-submit">…</button>`,
  setup: setupSubmit,        // optional: JavaScript for interactive buttons
}
```

The page builds the card, the live preview, the code panel and both copy formats from that entry. Sections live in the `GROUPS` list just above it, and each section names its category from `CATEGORIES`.

Cards and carousels live in the `COMPONENTS` list. Entries look the same, with `kind: 'ui'`, a root element with the classes `ui ui-yourname`, and an optional `wide: true` to give the preview two columns.

## Browser support

Current versions of Chrome, Edge, Safari and Firefox. The buttons rely on CSS custom properties, `color-mix()` and, for a couple of effects, `offset-path` and `mask`.

## Credits

Some sections began as riffs on open-source designs shared by the community on [Uiverse](https://uiverse.io), which publishes its elements under the MIT license. Thank you to everyone who shares their work there. Every button in The Lab has been rebuilt from scratch for the shared palette, both copy formats and accessibility.

## Deploy

The site is served from Cloudflare Workers as static assets at
[the-lab.rmgtx.workers.dev](https://the-lab.rmgtx.workers.dev). `wrangler.jsonc` serves the
repository root; `.assetsignore` keeps tests, packages and config out of the upload.

```bash
npx wrangler deploy
```

## Development checks

The site still runs without installation or a build. Optional development
dependencies exercise the workbench and compile/render its generated React exports:

```bash
npm ci
npm test
```

Use a current Node LTS release (Node 24.15 or newer in the 24.x line).
Checks cover reload persistence, immutable favorites, tray capacity and replacement,
storage failures, state semantics, scoped/escaped HTML, React props, and clipboard
fallback. Every registry entry is compiled as React and initialized as standalone HTML. Cards & carousels
are also checked for the category filter, inert flip sides, keyboard control and live announcements. Browser checks should
also cover keyboard focus and narrow layouts; DOM tests do not verify layout.

## License

[MIT](LICENSE). Use these buttons in personal and commercial projects.
