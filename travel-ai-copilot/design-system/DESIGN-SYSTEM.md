# Concierge design system

A token-driven component library for the Al Hateem trip concierge (`../trip-agent.html`). The visual language was taken from the reference screen recording of a travel-agent app (17 Nov 2026, 96 s, 1920×1080). Open `index.html` to see every component live, switch themes, and copy markup.

## Files

| File | Role |
|---|---|
| `tokens.json` | Source of truth. W3C DTCG format: `primitive`, `semantic`, `component`, `themes`. |
| `build-tokens.py` | Generates `tokens.css` and `tokens.js` from `tokens.json`. Run `python3 build-tokens.py` after editing tokens. |
| `tokens.css` | Generated CSS custom properties. Don't edit by hand. |
| `tokens.js` | Same data as `window.DS_TOKENS`, used by the docs page (works from `file://`). |
| `components.css` | The library. Uses tokens only. |
| `index.html` | Documentation and live demos. Code snippets are read from the demos at runtime, so they always match. |

To use it in a page:

```html
<link rel="stylesheet" href="design-system/tokens.css">
<link rel="stylesheet" href="design-system/components.css">
<body class="ds">
```

The library default is the reference blue. The app uses `data-theme="taif-rose"`: a deep rose (`color.taif.600` `#A3325B`, white text 6.6:1) named for the roses grown in Taif near Makkah, chosen so the app doesn't read like another blue product. Add `data-theme="al-hateem"` to `<html>` (or any container) for the gold brand.

## App colour: Taif rose

The Al Hateem concierge runs on `data-theme="taif-rose"`. The docs page opens in it too.

| Step | Hex | Role |
|---|---|---|
| `taif.50` | `#FDF3F6` | tint, chat wash start |
| `taif.100` | `#FBE4EC` | subtle brand fill, strong tint |
| `taif.200` | `#F5C9D8` | subtle hover, disabled fill |
| `taif.300` | `#EAA2BB` | accent on the dark surface |
| `taif.500` | `#C4486F` | vivid brand, non-text use |
| `taif.600` | `#A3325B` | primary fill, link, focus ring (white 6.6:1) |
| `taif.700` | `#85264A` | hover, brand text |
| `taif.800` | `#651D39` | pressed |
| `taif.900` | `#3F1224` | darkest step, not used by a role yet |

The theme also moves the info status roles to rose. Accent tags (blue, pink, green, orange, yellow) and the violet AI labels keep their own colours, because each tone carries a meaning.

## What was extracted from the recording

Frames were pulled every 2 seconds and colours sampled from flat areas, then grouped into ramps.

| Observed | Sampled | Became |
|---|---|---|
| Primary buttons, selected budget tile, selected dates | `#2F8FF2` | `primitive.color.sky.500` (vivid); text-bearing fills use `sky.600` `#1A6FD0` |
| Step-card shell, booking summary panel | `#ECF8FE` | `primitive.color.sky.50` → `semantic.background.tint` |
| "Refer a friend", "Add to trip", user bubble | `#D6EEFE` | `primitive.color.sky.100` → `semantic.background.brand.subtle.default` |
| Chat column wash (top to bottom) | `#ECF2FE` → `#F0F0FE` | `semantic.background.gradient.chat.start` → `semantic.background.gradient.chat.end` |
| Rank badges, map pins | `#7C6EE0` | `primitive.color.iris.500`, darkened to `#6A5BD6` for white text |
| Featured hotel card gradient end | `#D4C6FC` | `primitive.color.iris.200` |
| Rooms modal, second-rank cards, skeleton base | `#F4F0EC`, `#E0DCDC` | `primitive.color.sand.100`, `sand.200` |
| Caveat banner above results | `#FEFADC` | `primitive.color.amber.50` |
| Rating badge, success toast, "Why I picked" icon | `#12B074`, `#209C6A` | `primitive.color.mint.*` |
| "What to know" icon | `#C27E1A` | `primitive.color.amber.600` |
| Rate tags: Only 5 left / Pay at check-in / Free cancellation / Breakfast included | orange, blue, pink, green tints | `semantic.background.accent.orange.subtle`, `.blue`, `.pink`, `.green` |
| Headline text | `#0E1317`–`#051524` | `primitive.color.ink.900` `#0E1520` |
| Secondary text | `#778CA1` | `primitive.color.ink.500`, darkened to `#5D6F84` |
| Hero glow | peach `#FEEEDC` + blue `#CCE4F0` | `semantic.background.gradient.glow.warm`, `semantic.background.gradient.glow.cool` |

Type: a rounded geometric sans. Figtree is the open-licence face closest to it; Google Sans is listed as fallback. Scale observed: 44 hero, 28 page title, 20–16 card titles, 14 body, 12 meta, 11 tags.

Shape: pill buttons and chips; 28px step cards and modal; 20px result cards; 16px tiles, inner panels and toasts; 8px inputs and plan cards; 4px tags and inner tiles. Every radius is a multiple of 4.

### Changes from the reference, and why

- **Contrast.** White on the reference blue is 3.3:1, below WCAG AA for 14px text. Buttons, selected tiles, toasts and links use `sky.600` (4.97:1). The bright blue is kept as `semantic.background.brand.vivid` for non-text use. Muted text moved from 3.5:1 to 5.2:1. The success toast and rating badge use `mint.700` (5.7:1).
- **No raw brand names.** Booking sites shown in the recording are labelled "Source A/B" in demos.
- **Al Hateem theme.** Swaps the semantic brand, link, focus, tint and chat roles to the logo gold. Gold fills carry dark text (`gold.900`, 7.6:1), because white on gold fails.

## Architecture

Three tiers, the standard primitive / semantic / component split used by Atlassian, GitHub Primer and Material 3, in the W3C design-token (DTCG) format. Each tier references only the tier below it.

```
primitive                     semantic                                component                                        class
#1A6FD0              →        background.brand.default           →    button.primary.background.default          →    .ds-btn
color.sky.600                 (themes override here)
```

- **primitive**: raw values with no meaning, named by what they are (`color.sky.600`, `space.16`, `size.40`, `radius.28`, `duration.slow`). Product code and component tokens don't use them directly when a semantic token exists.
- **semantic**: roles, named by what a value is for. Property first, then role, variant and state: `background.brand.default`, `background.brand.subtle.hover`, `text.muted`, `text.on-brand`, `border.focus`, `background.success.bold`, `radius.card`, `shadow.float`. Themes override only this tier.
- **component**: decisions for one component, always pointing at semantic tokens (or a primitive size for a height). They are declared on `:root, [data-theme]` so they re-resolve inside a themed subtree.

Current counts: 134 primitive, 91 semantic and 81 component tokens, plus two themes (`al-hateem`, `taif-rose`) that override semantic tokens only.

### Naming

| Tier | Pattern | Examples |
|---|---|---|
| Primitive | `primitive.{category}.{family}.{step}` | `primitive.color.gold.500`, `primitive.space.16`, `primitive.font.line-height.snug` |
| Semantic | `semantic.{property}.{role}.{variant}.{state}` | `semantic.text.on-brand`, `semantic.background.accent.orange.subtle`, `semantic.border.control` |
| Component | `component.{name}.{part}.{property}.{variant}.{state}` | `component.button.primary.background.hover`, `component.input.border.focus`, `component.button.padding.x` |

- **JSON** uses the dotted path. **CSS** joins it with hyphens: `--component-button-primary-background-hover`.
- **Property first.** The property is one of `background`, `text`, `border`, `shadow`, `radius`, `font`, `motion`. Never abbreviate: `background`, not `bg`; `text`, not `fg`.
- **Roles and variants** describe purpose, not appearance: `subtle` and `bold` for emphasis, `on-brand` for content that sits on a brand fill, `inverse` for the dark surface.
- **State is always last**: `default`, `hover`, `pressed`, `selected`, `disabled`, `focus`.
- **No skipped tiers.** A component token never points at a primitive colour. Sizes are the exception: a control height points at a `primitive.size` step.
- **Old names to new** (the system was renamed from `ref/sys/cmp` abbreviations): `sys.bg.canvas` is now `semantic.background.canvas`, `sys.brand.default` is `semantic.background.brand.default`, `sys.status.success.fg` is `semantic.text.success`, `cmp.button.primary-bg-hover` is `component.button.primary.background.hover`.
- Classes: `.ds-block`, `.ds-block__part`, `.ds-block--variant`. State uses ARIA where one exists (`aria-pressed`, `aria-current`, `aria-invalid`, `disabled`) and `is-*` otherwise (`is-loading`, `is-start`).

### Adding something

1. Need a new colour? Add it to a primitive ramp, then point a semantic role at it. Don't put hex values in `components.css`.
2. Need a component value that differs from the semantic default? Add a component token that points at a semantic one.
3. Run `python3 build-tokens.py`, then add a demo section to `index.html` (give it `class="demo"` and the snippet appears automatically; add `data-cmp="name"` to list its tokens).

## Component inventory

| Group | Components |
|---|---|
| Actions | Button (primary, tonal, ghost, outline; sm/md/lg; icon; disabled; loading), Chip, Filter bar |
| Display | Tag (7 tones + outline), Mark, Rating, Rank, Count, Score, Price, Notice (warm, info), Toast (info, success), Tooltip |
| Inputs | Text field, Select, Phone field, Textarea with counter, Error state, Count stepper, Budget tiers, Range calendar |
| Conversation | Chat panel, User message, Agent message with ask, Status line, Suggested replies, Composer, Step card |
| Travel | Hotel card (featured, standard), Info panel (reasons, caveats), Rate table, Booking summary, Booking steps |
| Feedback | Typing dots, Spinner, Orb, Skeleton card, Search strip |
| Overlay & layout | Modal with scrim, Icon rail, Itinerary list, Hero glow |

## Spacing and borders

- Every padding, margin and gap is a multiple of 4px: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64. The 2, 6 and 10px steps were removed from `primitive.space`, so an off-grid value can't come from a token. Control heights follow the same grid (20, 24, 32, 40, 48).
- Containers get a 1px `semantic.border.subtle` edge: step cards and their inner panel, result and room cards, info panels, summaries, tiles, modals, popovers, dropdowns. Tint groups related content; the border defines its edge. Selected tiles swap the border to the brand colour.
- Related content sits in one bordered group, for example hotel facts and rooms are two groups in the detail panel.

## Behaviour rules

- One primary button per card; the second action is tonal, the exit is ghost.
- Group with tint, not borders or shadows. Shadows are for floating layers only.
- Brand colour marks action and selection. Headings stay ink.
- Tag tones carry meaning: orange scarcity, blue payment, pink cancellation, green inclusion, yellow status.
- Show nightly and total price together, with what the total includes.
- Every change the agent makes to the trip gets a toast (`role="status"`) and a status line in the chat.
- Motion is for things arriving (step cards, toasts, results) and for waiting (skeleton, dots, search strip). All of it is inside `prefers-reduced-motion: no-preference`.

## Accessibility

- Text pairs meet WCAG AA (4.5:1). Checked: white on `sky.600`, `mint.700`, `iris.500`; `ink.500` on white, sky-50 and sand-100; every tag fg on its bg (4.85–6.04:1).
- Focus is a 2px ring in `semantic.border.focus` (sky-500 in blue, gold-700 in the Al Hateem theme, 6.3:1 on white); inputs add a 3px brand-soft halo.
- Field and composer outlines use `semantic.border.control` (ink-450, at least 3.17:1 on every surface) so the boundary of an input is visible (WCAG 1.4.11). Decorative card borders stay `border.subtle`.
- Placeholders use `text.muted` (5.0:1), not the disabled grey.
- On touch screens, buttons, chips and calendar days grow to 44px.
- Toggles use `aria-pressed`, the booking steps use `aria-current="step"`, invalid fields use `aria-invalid` with `aria-describedby` pointing at the error.
- The modal sets `role="dialog"` and `aria-modal`, focuses its close button, closes on Esc and scrim click, and returns focus to the opener.
- Icon-only buttons carry `aria-label`.

## Used by

`../trip-agent.html` links `tokens.css` and `components.css` and sets `data-theme="taif-rose"` on `<html>`. Its own stylesheet keeps the app's class names (the script generates them) but every value is a token, and the old short variable names (`--ink`, `--sig`, ...) are aliases to semantic tokens. Swap the attribute to `al-hateem` for the gold theme, or delete it for the reference blue.

## Not done yet

- No dark theme. The reference is light only, and so is the app.
- Icons are an inline sprite in the docs page; production use should import Lucide or copy the sprite into the app.
