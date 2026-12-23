<!-- Copy of the Our Kitchen design system v2 (https://claude.ai/artifact/74nMW9Q9JHZBVAYrUaAESK, version 1797411346-257b). Edit the design system there, then copy tokens.json, tokens.css, and this file here again. -->

Our Kitchen is a shared recipe app for two people who cook together. The look is a set of glazed ceramics on warm paper: plates hold the food photos, each cook owns one glaze color, and everything else stays quiet so the food leads.

## How the tokens are layered

- **Primitives** are the raw palette and scales: `neutral-0` to `neutral-900`, five glazes (`terracotta`, `celadon`, `saffron`, `cobalt`, `plum`) in steps 100 to 900, see-through inks like `black-a25`, and the type, space, and radius scales. They describe what a value looks like.
- **Roles** say what a value is for: `bg`, `surface`, `text`, `text-muted`, `line`, `border`, `me`, `partner`. Every role has a light and a dark value.
- **Component tokens** belong to one thing: `plate-band`, `rim-gold`, `stamp-ink`, `shadow-plate`.
- Build screens from roles and component tokens. Reach for a primitive only inside an illustration (a pin, the kitchen timer, a share-card scene), where the value is part of the drawing.
- Never type a hex, rgba, radius, or font size into a screen. If nothing fits, add a token here first.

## Content fundamentals

- Plain and direct. Short sentences, everyday words. "Written for 6." rather than "This recipe was originally written to serve 6 people."
- Say what happens, then stop. A hint appears only when it changes what someone does.
- Buttons name the action: Save recipe, Log it, Start cooking. Never "Submit" or "OK".
- Sentence case everywhere, buttons and headings included.
- Numbers as numerals: 2 servings, 18 min, 3 of 6.
- Recipe text keeps the source's words. Cook mode underlines amounts and times so a cook can scan a step from the counter.
- Pins and recaps celebrate real things the two of you did. No invented rarity, rankings, or comparisons with strangers.

## Color

- Set every screen as `text` on `bg`. Cards and sheets sit on `surface`. Chips, search, list rows, and secondary buttons sit on `field`. Inputs use `input-bg` with a 2px `border` edge.
- `text-muted` is for secondary information. Never put anything someone needs to finish a task in it alone.
- `line` is decorative. A control's edge is always `border`, which meets 3:1 against `bg`.
- **Cook colors.** Each person picks one glaze. `me` and `partner` point at those picks, so a screen never names a glaze. `me` fills the main button, the selected chip, and your plate rim; `on-me` is the text on it. `me-tint` with `me-deep` text makes a soft highlight. `me-ground` is the full block behind cook mode on your step, with `on-me-ground` on top.
- Defaults are terracotta for the first cook and celadon for the second. Two people can't pick the same glaze.
- Each glaze carries its own `-on` color. White sits on terracotta, celadon, cobalt, and plum. Saffron takes espresso (`neutral-900`), because white on saffron is only 3.6:1.
- In dark mode a cook color switches to its 300 step and its text to `neutral-900`.
- The tab bar is `nav-bg` (espresso) in both themes. Its selected tab is `nav-active`, your glaze's 300 step, with `on-nav-active`. The 500 steps fall under 3:1 on espresso, so they never mark the selected tab.
- `error` is a deeper red than terracotta, so an error always comes with words and an icon.
- Color is never the only cue. Whose step it is shows the cook's initial and name beside their color.

## Type

- One family, the device's system font: `font-sans`. Hierarchy comes from size, weight, and tracking.
- Use the type styles: `title` on screen titles, `display` for the home title and big stats, `heading` and `subheading` for sections, `card-title` and `plate-title` for recipe names, `body` and `lead` for text, `label`, `chip`, `button`, `meta`, `eyebrow`, and `caption` for the small parts.
- Cook mode goes bigger because the phone sits on the counter: `cook-step` at 24px and `display-xl` for the step number.
- Anything that counts or ticks (timers, stats, amounts, step numbers) uses tabular numbers (`font-variant-numeric: tabular-nums`) so digits don't jump.
- Tracking tightens as type grows: `tracking-tightest` at 38px and up, `tracking-tighter` from 30px, `tracking-snug` on headings.
- `text-12` is the smallest UI text. `text-11` is only for tab labels, and `text-10` only for share cards, which export at three times the size.

## Space and shape

- Spacing runs on a 4px grid (`space-1` is 4px, `space-5` is 20px), with half steps (`space-1-5`, `space-2-5`, and so on) up to 18px for small controls.
- Phone screens keep a `space-5` side margin. Sections sit `space-6` apart. Scrolling screens end with `space-30` so the floating tab bar never covers content.
- Corners: `radius-pill` on buttons, chips, search, and the tab bar. `radius-lg` on inputs and cards, `radius-md` on list rows, `radius-xl` on share cards, `radius-2xl` on sheet tops and the cook block, and `radius-round` on plates, pins, and initials.
- Every tap target is at least `target` (44px) both ways.

## Depth

- Plates are the one place with real depth: `shadow-plate` on the plate, `shadow-well` around the photo, and `shadow-well-inner` over it.
- Pins sit on the page with `shadow-medal`. Floating controls use `shadow-float` (tab bar) and `shadow-fab` (add button). A bottom sheet uses `shadow-sheet` over `scrim`.
- Everything else is flat. Cards separate from the page by `surface` against `bg`, without a shadow.

## Motion

- `dur-press` with `ease-out` for presses, `dur-quick` for small state changes, and `dur-settle` for anything that appears.
- `ease-spring` and `dur-celebrate` belong to earning a pin and nothing else.
- With reduced motion on, swap movement for a fade at `dur-quick`.

## Iconography

- Lucide icons: 24 grid, 2px stroke, round caps and joins, drawn in `currentColor` so they follow the text. One custom icon, two chef hats, is drawn to the same rules for two-chef mode.
- 18px beside text, 22px in the tab bar. An icon sits next to a word; an icon-only control (close, back) carries an accessible name.
- No emoji in the interface.

## Imagery and pins

- Food photos are the only imagery. They sit in a plate's well, cropped round, with `photo-edge`. A recipe without a photo shows an empty well and a camera prompt.
- There are no avatars. People appear as their initial in a circle of their cook color.
- Pins have a rim that shows the level: `rim-copper` (5), `rim-brass` (10), `rim-silver` (25), `rim-gold` (50), and `rim-glaze` (100). Personal records always take `rim-gold`. Each rim is a three-stop gradient from its `-hi` stop to its `-lo` stop.
- A pin not yet earned is `pin-locked` with a dashed `pin-locked-edge` and a lock.
- Monthly share cards change scene each month (order ticket, menu, plates, recipe book, fridge, post). Every scene is built from the glazes and neutrals, so it reads as this app. The header, the stat strip, and the stamp pins (`stamp-bg`, `stamp-ink`) stay the same in every scene.

## Accessibility

- Text meets 4.5:1 in both themes, and every glaze passes as a cook color in both. Control edges, focus rings, and the selected tab meet 3:1.
- The focus ring is `focus`, 2px solid with a 2px gap, on everything interactive.
- Two cook colors may look alike with color blindness, so names and initials always go with them.

## Components

The redesigned screens live as boards on the Our Kitchen screens canvas, on its Redesign page. The Components page there still shows the first MVP versions. They move to these tokens when the redesign ships.
