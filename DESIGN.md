---
name: Dendy Dharmawan
description: A personal ledger in one monospace voice on stone, with a contact-sheet room for the photographs.
colors:
  sulfur: "#d4af0a"
  stone: "#ecece8"
  ink: "#1d1d1b"
  ink-quiet: "#67675f"
  rule: "rgb(29 29 27 / 0.14)"
typography:
  display:
    fontFamily: "Gloock, serif"
    fontSize: "clamp(2.5rem, 1rem + 3.1vw, 4rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.01em"
  identity:
    fontFamily: "Fragment Mono, ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.55
  headline:
    fontFamily: "Fragment Mono, ui-monospace, monospace"
    fontSize: "clamp(1.125rem, 0.9rem + 0.7vw, 1.375rem)"
    fontWeight: 400
    lineHeight: 1.45
  entry:
    fontFamily: "Fragment Mono, ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.55
  body:
    fontFamily: "Fragment Mono, ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "\"tnum\" 1"
  metadata:
    fontFamily: "Fragment Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Fragment Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.14em"
  caption:
    fontFamily: "Fragment Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    letterSpacing: "0.04em"
rounded:
  none: "0"
spacing:
  gutter: "clamp(1rem, 4vw, 3.5rem)"
  row: "0.6rem"
  entry: "3rem"
  block: "2.5rem"
  section: "6rem"
components:
  link:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
  record-label:
    textColor: "{colors.ink-quiet}"
    typography: "{typography.body}"
    width: "8ch"
  archive-row:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    padding: "0.7rem 0"
  rail:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.stone}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    width: "28px"
  title-plate:
    backgroundColor: "{colors.stone}"
    textColor: "{colors.ink}"
    typography: "{typography.display}"
    rounded: "{rounded.none}"
    padding: "0.08em 0.18em 0.02em"
  contact-thumb:
    backgroundColor: "{colors.rule}"
    rounded: "{rounded.none}"
    height: "44px"
  text-button:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    padding: "8px 0"
---

# Design System: Dendy Dharmawan

## Overview

**Creative North Star: "The Ledger and the Contact Sheet"**

The system is a record, not a pitch. Everything sits on a pale stone ground in near-black ink, set in one monospace face with tabular figures. Body copy stays at 13px; a restrained 600 weight marks identity and titles, while size, position, columns, and quiet ink do the rest. The page reads like a ledger: an index card held still on the left, a single column of entries on the right, hairlines between records.

One mineral accent, a Kawah Ijen sulfur yellow, does all the signalling: selection, hover underline, focus fill, the clock's tick, the photography playhead. It never carries text. The photography room borrows the darkroom: ink side rails like a film carrier, the desktop stage ruled into eighths like a contact sheet, a thin strip of frames scrubbed by a sulfur playhead, and one display serif, Gloock, used only for frame titles. On phones, one contained full-screen print replaces the collage; the contact strip stays at the bottom, with horizontal swipe navigation.

Depth is never simulated. Things overlap, as prints overlap on a table, but nothing casts a shadow and nothing has a rounded corner. Motion is short and eased out hard: type wipes in, underlines thicken, the collage re-lays itself toward the playhead. Every motion has a reduced-motion branch whose end state is the complete page.

**Key Characteristics:**
- One monospace face; 400 for body copy, 600 for identity and titles.
- Stone ground, ink text, quiet-ink labels, 14% ink hairlines.
- Sulfur is a signal, never text and never a surface.
- Square corners, no shadows, no cards.
- Gloock only for photograph titles, never on the home page.
- Effects enhance; the plain page is always complete.

## Colors

A warm, near-monochrome mineral palette: grey stone and soft black ink, struck once by volcanic sulfur.

### Primary
- **Kawah Ijen Sulfur** (`{colors.sulfur}`): selection fill, link underline on hover (thickening to 2px), the background fill of a focused element, the clock's per-second tick, the playhead line and its triangle caps, and the at-rest underline of links on ink rails. At 1.78:1 on stone it is never text and never a focus indicator on its own.

### Neutral
- **Stone** (`{colors.stone}`): page ground everywhere, the full-frame viewer and its backdrop, the title plate behind Gloock titles, text on ink rails and the mobile ink bar. Also the browser theme color.
- **Ink** (`{colors.ink}`): all primary text, the photography rails, the mobile bottom bar, focus outlines.
- **Quiet Ink** (`{colors.ink-quiet}`): record labels (`Role.`, `Info.`), secondary columns, places, the city line, captions. About 5:1 on stone, so it holds small text.
- **Hairline** (`{colors.rule}`): ink at 14%. Row dividers, the index/record borders, at-rest link underlines on the home page, contact-sheet ruling, and the placeholder fill behind images that have not loaded.

### Named Rules
**The Sulfur Is a Signal Rule.** Sulfur marks state and position (hover, focus, selection, now, playhead). It never fills a surface, never sets text, and never stands alone as a focus ring; on stone it is always paired with an ink outline.

**The Stone and Ink Rule.** Surfaces are stone or ink, nothing else. Inverting to ink is reserved for the photography rails and the mobile control bar.

## Typography

**Display Font:** Gloock (with serif)
**Body Font:** Fragment Mono (with ui-monospace, monospace)

**Character:** A plain, slightly mechanical monospace carries everything, like a typed index. Gloock is the one high-contrast voice, given only to the names of photographs, so a frame title reads like a caption set in a print annual.

### Hierarchy
- **Display** (Gloock 400, `clamp(2.5rem, 1rem + 3.1vw, 4rem)` on desktop; 1.875rem below 900px, line-height 1, -0.01em): photograph titles only, on a stone plate.
- **Identity** (Fragment Mono 600, 0.8125rem): the name at the top of the home index.
- **Headline** (Fragment Mono 400, `clamp(1.125rem, 0.9rem + 0.7vw, 1.375rem)`): the home intro and closing email address.
- **Entry** (Fragment Mono 600, 0.8125rem): section, company, and Archive titles.
- **Body** (Fragment Mono 400, 0.8125rem, line-height 1.55, tabular figures): descriptive copy and values. The record column caps at 64ch.
- **Metadata** (Fragment Mono 400, 0.75rem): film-rail labels, frame ids, and viewer captions.

Fragment Mono ships at weight 400 only; the selected 600 weight is synthesized by the browser for the title roles.
- **Label** (Fragment Mono 400, 0.75rem, 0.14em, uppercase, line-height 1): edge print on the photography rails and the viewer's Close control. Nowhere else.
- **Caption** (Fragment Mono 400, 0.75rem, 0.04em): frame-id superscripts and the viewer figcaption.

### Named Rules
**The One Voice Rule.** Fragment Mono carries supporting text throughout: 400 for body copy and a restrained 600 for identity and titles. Size, position, columns, and quiet ink provide the remaining hierarchy.

**The Period Label Rule.** Record labels end in a period and sit in an 8ch quiet-ink column: `Role.` `Info.` `Stack.` `Where.` `When.`

**The Gloock Belongs to Photographs Rule.** The display serif names photographs and nothing else.

## Layout

Home is a two-part ledger. At 900px and up the page is a grid of 15% / 35% / remainder: the index card sits in the second column, sticky at full viewport height, with identity and clock at the top and links plus email pinned to the bottom; the record runs in the third column at up to 64ch. Below 900px it collapses to one column in the same order, with the gutter (`{spacing.gutter}`) as side padding and the email repeated at the close.

Rhythm is generous between records and tight within them: 6rem between sections, 2.5rem between a section head and its first entry and between index blocks, 3rem between work entries, 0.6rem between definition rows. Columns inside records are measured in `ch` (an 8ch label column, a 2ch indent, a 6ch year column in the archive), which keeps the monospace grid honest.

The desktop photography room is a fixed full-viewport grid: a 48px rail track each side and a stage between. The stage is ruled with hairlines at every eighth of its height; the 44px strip of frames crosses it, thumbnails 2px apart, edge to edge between the rails; the bottom eighth holds the readout bar. Below 900px, one contained full-screen photo replaces the collage while the 44px contact strip stays just above the ink readout bar. The 44px rail remains as an ink overlay; swipe left for the next frame, right for the previous one, or tap a thumbnail.

## Elevation & Depth

The system is flat. There is no box-shadow anywhere. Depth in the photography room comes from literal stacking: neighbouring frames overlap at deterministic offsets with z-order and opacity, the title plate sits on stone above them, and the playhead line runs behind the prints while a short cursor redraws it over the strip.

### Named Rules
**The Prints on a Table Rule.** Things may overlap; nothing floats. Layering is z-order and opacity, never shadow or blur.

## Shapes

Every corner is square (`{rounded.none}`). Borders are 1px hairlines, used as horizontal dividers only, never as boxes. The only non-rectangular forms are the playhead's two triangle caps (11px by 8px, clip-path) and the clock's small sulfur square tick.

## Components

### Links
Quiet and always findable. On stone in the ledger, links carry a 1px hairline underline at rest, offset 0.25em, which turns sulfur and thickens to 2px on hover over 0.3s. On ink rails the at-rest underline is sulfur. Focus fills the element with sulfur behind ink text, with a 1px ink outline at a 3px offset.

### Text Buttons
Buttons are typed words, not shapes: no background, no border, 8px vertical padding for the hit area. `View frame` underlines in ink at rest (offset 0.35em) and goes sulfur and 2px on hover. On the mobile ink bar it turns stone with a sulfur underline.

### Record Entry
A company name, then a definition list indented 2ch: an 8ch quiet-ink label column ending in periods, values in ink, 0.6rem between rows.

### Archive Row
A three-column disclosure (6ch year, title over kind, context over stack) between hairlines, 0.7rem padding. The native disclosure marker is hidden. Hover (on hover-capable pointers) and keyboard focus peek at the info line; tap or Enter opens it.

### Live Clock
Two rows in the same 8ch label grid: the home city with `hh:mm:ss` and zone, then `You` with the visitor's time and GMT offset. A sulfur square pulses once each second; reduced motion stills it.

### Film Rails
28px ink bands inset 12px from the viewport edge, stone text in the uppercase label style, set vertically: name and room title on the left (read bottom to top), the index link and frame count on the right. Below 900px they become one horizontal 44px ink bar.

### Contact Strip and Playhead
The 44px strip uses thumbnails 2px apart, desaturated (grayscale 0.85, opacity 0.8) until hovered or current. On desktop, the playhead is a 1px full-height sulfur line with triangle caps top and bottom; wheel, scroll, drag, arrow keys and clicks move it, and the collage eases toward it. On phones, the same strip sits just above the readout bar with a short sulfur cursor; swipe or tap a thumbnail to change frames. A focused thumbnail takes a 2px ink outline at a 2px offset, because a sulfur fill would sit invisible behind the image.

### Title Plate
The active frame's Gloock title on a stone plate that sits over the collage, with the frame id as superscript and the place in quiet ink.

### Frame Viewer
On desktop, a native full-screen dialog in stone holds the photo contained, a quiet caption line (id, title in ink, place) and an uppercase `Close` at the top right. On mobile, the route itself shows one full-screen frame with swipe navigation and the filmstrip at the bottom.

### Effects
Effects are enhancement layers over a complete plain page. The intro's Decrypt Reveal and the collage's Retro Dither lens run only where html-in-canvas exists (with a fine pointer for the reveal); elsewhere the intro does a short glyph scramble, or nothing under reduced motion. The doorway image is a 1-bit Bayer dither mapped to ink and stone, with the plain grayscale photo shown until the dither renders. Every effect is tuned to the palette: ink dark, stone light, no added color.

## Do's and Don'ts

### Do:
- **Do** set every surface in stone or ink, and use Fragment Mono 400 for body copy and 600 only for identity and titles.
- **Do** keep sulfur to selection, hover underline, focus fill, the clock tick and the playhead.
- **Do** pair a sulfur focus fill with a 1px ink outline (3px offset); use a 2px ink outline on images.
- **Do** measure record columns in `ch` and divide records with 1px hairlines.
- **Do** ease motion with `cubic-bezier(0.16, 1, 0.3, 1)` and give every animation a reduced-motion branch whose static state is complete.
- **Do** keep each effect optional: the plain page must read fully without html-in-canvas or WebGL.

### Don't:
- **Don't** set text in sulfur, fill a surface with it, or use it as the only focus signal.
- **Don't** use Gloock on the home page or for anything that is not a photograph title.
- **Don't** add arbitrary sizes, weights beyond the documented 600, or italic; use the documented roles, position, and quiet ink.
- **Don't** use box-shadow, rounded corners, cards, or bordered boxes.
- **Don't** use decorative icons or section numbers; counts in headings name real items only.
- **Don't** let the uppercase tracked label spread beyond the film rails and the viewer's Close.
