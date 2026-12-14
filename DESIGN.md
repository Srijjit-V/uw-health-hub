# UW Health Hub design system

Student prototype for INFO 200 (Autumn 2026, Section BF). Not an official UW website.

Credits: Edward Lucero wrote the final style guide (fonts and colors). Abby Johnson designed the three onboarding screens (Welcome, Features, Privacy) in Figma. Edward's guide wins over Figma if they ever disagree.

All tokens live in `src/styles/tokens.css`. Change a value there and the whole site updates.

## Colors

| Token | Value | Role |
|---|---|---|
| `--purple` | `#32006E` Husky Purple | Banners, large sections, bold text, text on white, primary buttons |
| `--gold` | `#B7A57A` Husky Gold | Lines only: header rule, dash before eyebrows, completed stepper bars, dividers, left edge of the help box |
| `--white` | `#FFFFFF` | Page background, text inside purple areas |
| `--tint` `#EFE9F7`, `--tint-strong` `#E3D9F2` | Light purple | Icon tiles, illustration panel, note boxes, chips (Abby's screens use these) |
| `--text-muted` `#61576C` | Gray-purple | Body copy (value read from Figma) |
| `--page` `#FDFCFF` | Near-white | Page background in Abby's frames |
| `--border` `#E4DEEC` | Light gray-purple | Card borders, dividers |
| `--border-strong` `#8A7F98` | Gray-purple | Form control borders |
| `#1D1329` | Dark purple-black | Card headings and key text, as in Abby's card titles |
| `--demo-ink` `#2B2B2B` | Dark gray | Prototype mode callouts only. Not part of the site. |

No green, yellow, orange or other hues in the site UI. Gold is never used for text on white.

### Contrast (measured with the WCAG relative luminance formula)

| Pair | Ratio | Needs | Result |
|---|---|---|---|
| Purple `#32006E` on white | **15.43 : 1** | 4.5 | Pass. The doc's "about 15 to 1" is correct. |
| Purple on page `#FDFCFF` | 15.10 : 1 | 4.5 | Pass |
| Purple on tint `#EFE9F7` | 12.98 : 1 | 4.5 | Pass |
| White on purple (header, banner, buttons) | 15.43 : 1 | 4.5 | Pass |
| White on purple hover `#4B2488` | 11.01 : 1 | 4.5 | Pass |
| Body `#61576C` on white | 6.80 : 1 | 4.5 | Pass |
| Body `#61576C` on page `#FDFCFF` | 6.65 : 1 | 4.5 | Pass |
| Body `#61576C` on tint | 5.72 : 1 | 4.5 | Pass |
| Dark `#1D1329` on white | 17.84 : 1 | 4.5 | Pass |
| Placeholder / disabled letter `#6F657C` on white | 5.49 : 1 | 4.5 | Pass |
| Form border `#8A7F98` on white | 3.77 : 1 | 3 (non-text) | Pass |
| Demo ink `#2B2B2B` on white | 14.16 : 1 | 4.5 | Pass |
| Gold `#B7A57A` on white | 2.42 : 1 | n/a | **Fails for text, so gold is lines only** |
| Gold on purple | 6.38 : 1 | n/a | Lines only anyway |

## Type

Fonts are bundled with `@fontsource` so they work offline and load fast.

- Headings: **Encode Sans** Bold (700). Abby's headline measures the same width as plain Encode Sans Bold with -0.034em tracking (about 586px for "Your health information," at 54px). Semi Condensed was about 8% narrower, so we use plain Encode Sans.
- Body: **Open Sans** 400, 500, 600, 700.

| Style | Size | Notes |
|---|---|---|
| Display | 54px (fluid down to 40px) | Encode Sans 700, tracking -0.034em, line height 1.08 |
| H1 | 48px (fluid to 34px) | |
| H2 | 30px (fluid to 24px) | |
| H3 | 22px | |
| Lead | 19px (fluid from 17px) | Open Sans 400, #61576C. Matches Figma body 19/31 |
| Body | 17px / 1.65 | |
| Small | 15px | |
| Eyebrow | 13px, bold, 0.16em tracking, uppercase | Purple, with a 22px gold dash before it |

## Spacing, radii, shadows

- Spacing scale (4px base): 4, 8, 12, 16, 24, 32, 48, 64, 96.
- Radii: 8 (buttons, inputs), 12 (tiles, notes), 16 (cards), 24 (illustration panel), pill for chips.
- Shadows: `--shadow-card` is almost flat. `--shadow-lift` appears on card hover with a 3px rise.

## Layout and breakpoints

- Content max width 1240px with fluid side gutters (20px to 72px).
- Desktop: 1440px design size from Figma. Three-column card grids, two-column step cards.
- 980px and down: grids collapse to one column, sticky checklist sidebar becomes static.
- 640px and down: phone layout. Designed by us from the same tokens (Figma is desktop only). Tested at 390px with no sideways scroll.

## Components and states

| Component | States |
|---|---|
| Primary button | default, hover (lighter purple), active (darker), focus (white gap plus 3px purple ring), disabled (45% opacity) |
| Ghost button | white with purple border, hover tint |
| Text link | purple, underline on hover |
| Card | white, 1px border, hover lift (links and cards that open) |
| Icon tile | 56px, light purple, purple icon |
| Stepper (onboarding) | idle gray bar, current purple bar, done gold bar |
| Guide progress | same three states plus step labels. On phones only the current label shows. |
| Search bar | focus ring, live suggestions (arrow keys, Enter, Esc) |
| A to Z strip | available, current (filled purple), disabled (no terms, struck through) |
| Chips and filters | `aria-pressed` filled purple when active |
| Checklist item | unchecked, checked (title struck through), tags: Required, Optional, If you are 21 or younger, If not in English |
| Drawer | slides in from the left, focus trapped, Esc and scrim close, focus returns to the menu button |
| Privacy banner | full-width purple bar on every hub screen |
| Callout (prototype mode only) | white pill with dark gray outline and number badge |

## Accessibility

WCAG 2.2 AA target: contrast table above, 44px minimum targets, real `button`, `a`, `label`, `fieldset` and landmarks (`header`, `main`, `nav`, `aside`, `footer`), a skip link, visible focus on everything, full keyboard use, `prefers-reduced-motion` turns off page fades, drawer slide and card lift, one `h1` per page, descriptive link text, external links say they open in a new tab.

## Do and don't

Do
- Use purple for text on white and for large sections.
- Use gold only for thin lines.
- Keep sentences short. Aim for a 6th to 8th grade reading level.
- Show the full text on every card. Cards grow. Never cut text off.
- Say "explanations, not diagnoses" near medical words.

Don't
- Don't use gold for text.
- Don't add green, yellow, orange or other hues to the UI.
- Don't use the official UW "W" logo or a UW wordmark image.
- Don't ask for a login or store personal information.
- Don't copy Epic's or MyChart's real interface or branding. Our mock screens are drawn examples.
