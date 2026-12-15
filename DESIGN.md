---
name: Wagner Dominik
description: A Bauhaus Vorkurs worktable on loess linen, with three rationed forms and a dot grid.
colors:
  loess-linen: "#ebe3d2"
  loess-linen-deep: "#e1d6bf"
  warm-ink: "#1f1c18"
  warm-ink-soft: "#5a5145"
  construction-line: "rgba(31, 28, 24, 0.5)"
  grid-dot: "rgba(31, 28, 24, 0.17)"
  zweigelt-red: "#9b2f28"
  veltliner-green: "#48683a"
  wachau-apricot: "#d4893c"
  paper-on-form: "#f4ede1"
  night-olive: "#1f2418"
  night-olive-deep: "#283020"
  chalk: "#ece4d3"
  chalk-soft: "#b5ab99"
  night-construction-line: "rgba(236, 228, 211, 0.45)"
  night-grid-dot: "rgba(236, 228, 211, 0.13)"
  zweigelt-night: "#d0604c"
  veltliner-night: "#8aa870"
  apricot-night: "#e5a05a"
  dialog-wash: "rgba(24, 22, 18, 0.94)"
typography:
  display:
    fontFamily: "Jost, Futura, Century Gothic, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 1.4rem + 3.2vw, 4rem)"
    fontWeight: 500
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Jost, Futura, Century Gothic, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 1.5rem + 2.5vw, 3.5rem)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Jost, Futura, Century Gothic, system-ui, sans-serif"
    fontSize: "clamp(2rem, 1.4rem + 1.6vw, 2.75rem)"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.015em"
  title-small:
    fontFamily: "Jost, Futura, Century Gothic, system-ui, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 500
    lineHeight: 1.3
  greeting:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "clamp(2.5rem, 1.2rem + 4vw, 4.75rem)"
    fontWeight: 400
    lineHeight: 1.04
  body:
    fontFamily: "Jost, Futura, Century Gothic, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Jost, Futura, Century Gothic, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 500
    letterSpacing: "0.04em"
    fontFeature: "tnum"
  subhead:
    fontFamily: "Jost, Futura, Century Gothic, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 500
    lineHeight: 1.3
  lead:
    fontFamily: "Jost, Futura, Century Gothic, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.5
  body-small:
    fontFamily: "Jost, Futura, Century Gothic, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  caption:
    fontFamily: "Jost, Futura, Century Gothic, system-ui, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 400
    lineHeight: 1.4
  glyph:
    fontFamily: "Jost, Futura, Century Gothic, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 400
    lineHeight: 1
  mark:
    fontFamily: "Jost, Futura, Century Gothic, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1
rounded:
  none: "0"
  full: "50%"
spacing:
  tight: "8px"
  unit: "24px"
  double: "48px"
  triple: "72px"
  section: "120px"
components:
  button-primary:
    backgroundColor: "{colors.zweigelt-red}"
    textColor: "{colors.paper-on-form}"
    rounded: "{rounded.none}"
    padding: "0 8px 0 20px"
    height: "48px"
  button-primary-mark:
    backgroundColor: "{colors.paper-on-form}"
    textColor: "{colors.zweigelt-red}"
    rounded: "{rounded.full}"
    size: "32px"
  text-link:
    textColor: "{colors.warm-ink}"
    height: "48px"
  theme-switch-track:
    rounded: "{rounded.none}"
    width: "48px"
    height: "24px"
  theme-switch-knob-light:
    backgroundColor: "{colors.zweigelt-red}"
    rounded: "{rounded.full}"
    size: "14px"
  theme-switch-knob-dark:
    backgroundColor: "{colors.veltliner-night}"
    rounded: "{rounded.none}"
    size: "14px"
  footer:
    backgroundColor: "{colors.veltliner-green}"
    textColor: "{colors.paper-on-form}"
    padding: "72px 48px 48px"
  photo-dialog-close:
    textColor: "{colors.chalk}"
    rounded: "{rounded.none}"
    size: "48px"
---

# Design System: Wagner Dominik

## Overview

**Creative North Star: "The Vorkurs Worktable"**

The site is a Bauhaus foundation-course worktable laid on loess-coloured linen. A dotted notebook grid (one dot every 24px) runs under everything, and each project sits on it as a solved exercise in point, line and plane: a cut-paper form, a hairline construction line, and a flat plane holding the screenshot. Everything is at rest. Motion only lets a form settle the last unit into place.

The density is low and the space is deliberate. Each section leaves one field empty on purpose. Every composition snaps to whole grid units, so details line up because the grid makes them, not because someone nudged them. The palette is earthy and pinned: a Zweigelt red, a Veltliner green and a Wachau apricot on warm linen, with warm near-black ink. The dark theme is the same vineyard at night: dark olive ground, chalk ink, and the same three forms, brightened.

It refuses the category default of a hero headline over a grid of equal screenshot cards, and it refuses the mint/neon look this world replaced.

**Key Characteristics:**
- One 24px unit governs the dot grid, spacing, and composition geometry.
- Three forms with rationed roles: red circle, green square, apricot triangle.
- Flat cut paper: no shadows, no colour gradients, square corners unless the form is a circle.
- Jost throughout. Headings, nav and actions are lowercase; body copy keeps normal case.
- Working drawing beside the finished face: dashed outlines show where a form comes to rest.

## Colors

An earthy, pinned palette of three form colours on warm linen, each colour holding one job.

### Primary
- **Zweigelt Red** (light `zweigelt-red`, dark `zweigelt-night`): the active and primary role. It fills the primary button, the hero circle, the red disc behind project screenshots, the sheet circle behind the photos, the current-page nav underline, the theme knob in light mode, the year labels, and text selection.

### Secondary
- **Veltliner Green** (light `veltliner-green`, dark `veltliner-night`): structure. It is the plane a screenshot is set into, the footer block that closes every page, and the theme knob in dark mode.

### Tertiary
- **Wachau Apricot** (light `wachau-apricot`, dark `apricot-night`): notice only. It appears as the triangle in the wordmark's three-form signature and as the large triangle on the 404 page.

### Neutral
- **Loess Linen** (`loess-linen`, dark `night-olive`): the page ground under the dot grid.
- **Loess Linen Deep** (`loess-linen-deep`, dark `night-olive-deep`): the one deeper ground tone, held in reserve for a recessed field.
- **Warm Ink** (`warm-ink`, dark `chalk`): headings, body, hollow section markers, construction lines that are drawn solid, and the focus ring.
- **Warm Ink Soft** (`warm-ink-soft`, dark `chalk-soft`): secondary text such as place lines, project descriptions, dates and inactive theme labels.
- **Construction Line** (`construction-line`, dark `night-construction-line`): dashed outlines and register row rules.
- **Grid Dot** (`grid-dot`, dark `night-grid-dot`): the notebook dots only.
- **Paper on Form** (`paper-on-form`): text and marks placed on red or green in light mode. In dark mode, text on a form uses the night olive ground instead.

### Named Rules
**The Rationed Forms Rule.** Red means active or primary, green means structure, apricot means notice. A colour never appears outside its role, and a form never changes colour to decorate.

**The Hollow Marker Rule.** Section heads carry hollow ink markers (a 2px ink ring or box), so a section label never borrows a form colour's role.

## Typography

**Display Font:** Jost (self-hosted variable, 300–700, with Futura, Century Gothic, system-ui)
**Body Font:** Jost (same file)

**Character:** One geometric sans in a Bauhaus spirit. It sits at a medium weight (500) for headings and a regular weight (400) for reading, and it is set lowercase wherever it acts as a heading.

### Hierarchy
- **Display** (500, clamp 2.5rem→4rem, 1.12, −0.02em): the hero line. The footer's closing line uses the same voice, larger (clamp 2.5rem→5rem, line-height 1).
- **Headline** (500, clamp 2.25rem→3.5rem, 1): section heads, led by a hollow marker sized at 0.42em.
- **Title** (500, clamp 2rem→2.75rem, 1.1): project names in the exercises. The hero label uses 2rem.
- **Title Small** (500, 1.35rem): register entries and the photo dialog caption. The register head is 1.5rem.
- **Body** (400, 1.125rem, 1.6): reading text, capped at 34–42ch in the compositions and 65ch on plain pages. Supporting copy steps down to 1rem in soft ink.
- **Label** (500, 0.95rem, +0.04em, tabular numerals): years, set in red beside a title. Dates use 0.85rem soft ink, also with tabular numerals.

### Named Rules
**The Kleinschreibung Rule.** Headings, nav items, the wordmark, button and link labels are set lowercase. Body copy, photo titles and proper content keep their normal case.

**The One Family Rule.** Jost is the only face. Hierarchy comes from size and weight (400/500, with 600 only for the active theme label), never from a second family.

## Layout

Everything is measured in one unit: 24px, the dot-grid pitch. The content wrapper is 52 units wide (1248px), with 2 units of side padding, or 1 unit below 640px. Rhythm uses whole multiples: 1 unit between related items, 2 between groups, 3 above a project, and 5 (120px) above each section and the footer. Small internal gaps (8px, 12px, 14px) appear only inside a component.

The first viewport splits 5:7. The text sits on the left. On the right is a composition laid out in a local unit `k` (24px on desktop, a twentieth of the viewport width below 900px) so the circle, square, outline and drawn line scale as one piece. Forms may bleed past the page edge, and the main element clips them at the viewport.

Projects use a 12-column grid with 1-unit gutters: the figure spans 6 columns and the text 5, alternating sides, with the leftover column left empty on purpose. The photo strip uses the same 12 columns: a lead print spans 6 columns and 2 rows, and the others span 3. The photos page uses a 3-column masonry (min 16rem). Below 900px, everything stacks to one column and figures cap at 22 units.

**The Whole Unit Rule.** Positions, offsets and sizes in a composition are whole multiples of the unit. A construction outline sits exactly one unit off its plane.

**The Empty Field Rule.** Every section composition leaves one field deliberately empty. Do not fill it.

## Elevation & Depth

The system is flat. Depth comes from overlap and offset: a form laid over a plane, a dashed outline one unit behind a square, a screenshot inset into its plane. The only layered surface is the photo dialog, which dims the whole page to a near-black wash at 94% opacity rather than lifting a card.

**The Cut Paper Rule.** There are no shadows, at rest or on hover. When something responds, it slides (4px, or one unit onto its outline). It never lifts.

## Shapes

There are two corner states: square (0) and full circle (50%). The three forms are a filled circle, a filled square, and a CSS triangle (0.87em tall on a 1em base). Hollow versions (a 2px ink ring and a 2px ink box) serve as section markers. Lines are hairlines: 1.5px solid ink for construction lines that cross a form, 1.5px dashed for outlines that show where a form will rest, 1px for rules between rows, and 2px for the register's top rule and for frames such as the theme track and dialog close.

## Components

### Buttons
Tactile and decisive: a red block with a paper disc that carries the arrow.
- **Shape:** square block (0), 2 units tall (48px).
- **Primary:** red ground with paper text, lowercase, 500 weight, padding 0 8px 0 20px. A 32px paper disc on the right holds a 16px SVG arrow stroked in red (1.75 stroke, round caps). It is the only icon in the system.
- **Hover / Focus:** the disc settles 4px to the right (0.5s, settle easing). Focus shows the 2px ink outline at a 3px offset.
- **Use:** one per project, for the demo. "try it" is the primary action.

### Text Links
- **Style:** ink, lowercase, 500 weight, with a 1px underline at a 6px offset, and at least 48px tall (44px in the register).
- **Hover:** the underline thickens to 2px and turns red.
- **Use:** source code, GitHub, mail, "all photos". Footer links follow the same underline but keep normal case.

### Navigation
- **Style:** lowercase, 500 weight, 1 unit apart, with 10px vertical padding for touch.
- **Hover:** 1px underline at an 8px offset. **Current page:** 2px red underline.
- **Wordmark:** the three forms at 14px (circle, square, triangle, 5px apart) before the lowercase name.
- **Mobile:** the wordmark takes a full row, the nav gap tightens to 18px, and the theme switch drops its labels and moves to the right.

### Theme Switch
A 2×1-unit hollow ink track (2px border). In light mode the knob is a red circle on the left. In dark mode it slides one unit to the right and becomes a green square: position, radius and colour animate together (0.5s, settle easing). The active label goes to full ink at 600 weight, so state never rests on colour alone.

### Exercise Frames (signature)
Each project figure is a square figure built from point, line and plane.
- **Square frame (newest project):** a green plane, a dashed outline one unit down and right, the screenshot inset one unit, and a 5-unit red circle overlapping the top-right corner.
- **Circle frame (other projects):** a red disc holding the screenshot at 64% scale, a 1.5px solid ink line crossing it at mid-height and running one unit past its left edge, and a 4-unit green square at the lower left.
- **Hover:** the screenshot slides 4px down and right (0.8s).
- **Hero variant:** the hero square settles a full unit onto its dashed outline on hover or focus. Its screenshot is never cropped: the whole image is set into the plane with `object-fit: contain`, so no type is cut at the frame.

### Register
Earlier experiments appear as a ruled list, like a course register. A 2px ink top rule runs above 1px construction-line rows, with 1-unit padding and four columns: form, year, text and links. The register head runs a 1.5px ink line out to a single 1-unit red point.

### Photo Strip and Sheet Circle
Prints sit unframed on the grid at a 1:1 crop, with a lowercase caption below. A red disc (14 units, or 10 units on the photos page) bleeds off the right edge behind the first row. On the photos page only, one 1.5px ink line crosses it; on the homepage strip it would show only in the gutters between prints, so it is left out. On hover a print slides 4px up and left.

### Footer: Terraces
A green structure block closes every page. A large lowercase closing line, a meta line and underlined links sit in a 2-column grid. Behind them, the Wachau terrace contour lines are drawn as 1.25px paper strokes at 35% opacity, with non-scaling strokes.

### Photo Dialog
A native dialog dims the page to a 94% near-black wash. One print is shown up to 90% of the width and 80% of the viewport height, with the caption (1.35rem, 500) and the date in soft chalk. The close control is a 2-unit square, a hollow chalk box that fills chalk on hover. It enters by settling 12px upward (0.5s).

### Motion
There is one settling moment on load. The hero circle arrives one unit off on the x-axis and the green square one unit off on the y-axis (1.2s, the square delayed 0.1s). The hand-drawn W draws itself as a 7px round-capped ink stroke (2.4s, 0.4s delay). All motion uses a damped ease-out, `cubic-bezier(0.22, 1, 0.36, 1)`. Under reduced motion, every animation and transition is switched off.

## Do's and Don'ts

### Do:
- **Do** snap every composition position to whole 24px units, and offset construction outlines by exactly one unit.
- **Do** give each exercise exactly one overlapping form: the point placed against the plane's line.
- **Do** set headings, nav, buttons and link labels lowercase, and keep body copy in normal case.
- **Do** pair every colour-coded state with a second cue: weight, underline thickness, or form shape.
- **Do** use the 4px slide or one-unit settle for hover feedback, with the settle easing.
- **Do** keep the dot grid as the page ground in both themes.

### Don't:
- **Don't** use shadows of any kind, including hard offset shadows. Depth is overlap and offset only.
- **Don't** use colour gradients or fades on surfaces or forms. The radial dot pattern of the notebook grid is the only background image.
- **Don't** add kickers or eyebrow labels above headings. A section head is a hollow marker plus the lowercase heading.
- **Don't** use apricot decoratively. It marks a notice (such as the 404) and completes the wordmark's three forms, nothing else.
- **Don't** round corners. A shape is either square or a full circle.
- **Don't** add icon glyphs or icon fonts. The SVG arrow in the button disc is the only icon.
- **Don't** add a second typeface or a system display face.
- **Don't** write availability, for-hire or service copy, or add hire-me CTAs, pricing, availability badges, or pitch phrasing such as "Anfragen" or "Kontakt aufnehmen". The contact is the plain email address (binding NDA).
- **Don't** fill a section's deliberately empty field.
- **Don't** return to the mint/neon look this world replaced.

## Revision 2026-12-15: the green band

- **Band:** the homepage opens with a full-bleed Veltliner-green band under the header. The greeting is set in **Gloock** (self-hosted, sentence case; the only serif and the only exception to Kleinschreibung) in paper-on-form, with the place line and links below it.
- **Pen lines:** the Wachau terrace contours (solid lines plus dotted vine rows) step down across the bottom of the band, and the hand-drawn W sits top right. Both are drawn in paper colour through an SVG turbulence/displacement filter (`layouts/partials/rough-filters.html`). The terraces have no draw-on. The terraces "boil" too, like the W. The W (11px stroke) draws on in 1.4s, then "boils" by cycling three noise seeds every 0.5s. Under reduced motion it keeps a single rough frame.
- **Red on the band:** the greeting word "Servus," is a rubber stamp: a Zweigelt-red block tilted -4deg, synthetic italic Gloock in paper colour, an inset paper rule like a stamp frame, a fine-grain rough edge (`#rough-stamp`), and no animation. The inset rule is the one sanctioned box-shadow use, and it draws a line, not depth. It is the only red in the first viewport apart from the theme knob and wordmark.
- **Projects:** they get less space and carry no forms. The first three sit in a 3-column grid as a 3:2 screenshot with a 1.5px ink border, a title, a year, the text, and text links. The rest stay in the ruled register, now without row markers.
- **Band grid:** the 24px dot grid continues across the band in `--dot-on-green` (paper at 12% in light mode, night olive at 12% in dark mode). Its columns line up with the page grid.
- **Footer:** a plain green block. The terraces moved to the band.
- Hero circle, square frame, circle frame, exercise points and the register's construction line are retired. The 404 page keeps its circle and triangle.
- **Header (live session, 2026-12-15):** stripped to the name, the nav words and one switch. The wordmark forms and the light/dark words are gone; the switch shows state by the knob's shape (circle for light, square for dark) and the checkbox's label. Nav gap is 1.5 units, and items align on their baseline.
- **Headings in Gloock (live session, 2026-12-15):** every heading on the site is now set in Gloock 400 in sentence case: section heads, page titles, "early experiments", project and register titles, and the footer close. This replaces Jost lowercase for headings, so Kleinschreibung now covers only the nav and links. Section heads and page titles end on a red full stop (`.section_head_dot`) instead of the hollow box or ring marker. Years stay in Jost.
- **Footer close:** "Servus" ends on a stamped red disc (`.footer_dot`, 0.24em, with an inset paper rule like the greeting stamp). A plain red full stop would be too faint on the green.
- **Grid on forms:** the dot grid continues across the photo discs in `--dot-on-red`. `assets/js/gridalign.js` snaps every `.grid_on` surface (band, discs) to the page grid, so the dots line up exactly with the linen behind.

## Revision 2026-12-15 (after critique)

- **Band and footer tokens:** `--band` / `--on-band` / `--dot-on-band`. By day they are Veltliner #48683a with paper text. At night the band is a deep green slab, #2c3b24, with chalk text, never the light sage. `veltliner-night` stays for small accents such as the theme knob.
- **Band motion:** only the W boils. The terraces hold one still rough frame (`filter: url(#rough-0)`). The band is shorter: 3 units of top padding, 7 units of bottom padding, and an 11-unit terrace field.
- **Projects:** one lead and a staggered pair.
  - The lead, the first project, spans the width: an uncropped screenshot across 8 columns, the name at display size beside it, and a red "try it" button.
  - The next two sit side by side with the second set 4 units lower, and use text links.
  - Screenshots rest on a mat of `ground-deep` with a unit of padding; there is no ink border.
  - Each project's year sits beside its title in red Jost. The stamp is used exactly once on the site: "Servus," in the band.
- **Theme switch:** a 44px tap area around the 24px track.
- **Terraces climb, text gets a haze:** the hillside group is stretched to a 22-unit field (16 on mobile) with non-scaling strokes, so the contours rise behind the text. A `backdrop-filter: blur(10px)` layer behind `.band .hero_text`, feathered by a radial mask, turns the lines into a soft haze where the words sit.
- **Project cards have no hover motion.** The screenshots stay put.
- **Haze edges:** the blur layer reaches 16 units past the text on the left and feathers with intersecting linear masks, so it fades in as slowly on the left as it fades out on the right.
- **Phone header:** one row, with the name and the nav words at 1rem. The theme switch is hidden below 640px, where the theme follows the system setting.
- **W on a phone:** it signs off under the links, 7 units wide, set right over the terraces like a signature.
- **W haze on a phone:** the W sits in `.hero_sign`, which on a phone carries its own 10px backdrop blur, feathered round by a radial mask, so the terrace lines soften behind the signature too.
