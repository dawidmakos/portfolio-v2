---
name: damyco
description: Dawid Makos, Front-end Engineer. A portfolio built from real interface objects you handle.
colors:
  signal-yellow: "#ffc300"
  night-ground: "#070708"
  bone-ink: "#f3f1ea"
  dusk-muted: "#9c9ea6"
  night-window: "#141416"
  haze-blue: "#a6c1ee"
  cornflower: "#5b84cc"
  day-ground: "#fafafa"
  slate-ink: "#020617"
  slate-muted: "#334155"
  day-window: "#ffffff"
typography:
  display-kinetic:
    fontFamily: "Anybody, sans-serif"
    fontSize: "min(15.2vw, 280px)"
    fontWeight: 600
    lineHeight: 0.82
    letterSpacing: "-0.025em"
    fontVariation: "\"wdth\" 60..150, \"wght\" 300..900 (rest: wdth 105, wght 600)"
  headline:
    fontFamily: "Anybody, sans-serif"
    fontSize: "clamp(44px, 4.4vw, 64px)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.025em"
  headline-section:
    fontFamily: "Anybody, sans-serif"
    fontSize: "clamp(34px, 3.2vw, 44px)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Jost, sans-serif"
    fontSize: "26px"
    fontWeight: 600
    lineHeight: 1.25
  lead:
    fontFamily: "Jost, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.4
  body:
    fontFamily: "Jost, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Jost, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.4
  wordmark:
    fontFamily: "Jost, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.015em"
rounded:
  full: "9999px"
  window: "16px"
  panel: "12px"
  inset: "8px"
spacing:
  gutter-sm: "20px"
  gutter-md: "32px"
  gutter-lg: "3vw"
  split-gap: "5vw"
  window-bar: "44px"
  section: "112px"
components:
  button-primary:
    backgroundColor: "{colors.signal-yellow}"
    textColor: "{colors.night-ground}"
    rounded: "{rounded.full}"
    padding: "0 28px"
    height: "56px"
  button-primary-light:
    backgroundColor: "{colors.slate-ink}"
    textColor: "{colors.day-ground}"
    rounded: "{rounded.full}"
    padding: "0 28px"
    height: "56px"
  button-round:
    textColor: "{colors.bone-ink}"
    rounded: "{rounded.full}"
    size: "48px"
  chip:
    textColor: "{colors.bone-ink}"
    rounded: "{rounded.full}"
    padding: "2px 12px"
  window:
    backgroundColor: "{colors.night-window}"
    rounded: "{rounded.window}"
  window-bar:
    height: "{spacing.window-bar}"
    padding: "0 16px"
  window-url-pill:
    textColor: "{colors.dusk-muted}"
    typography: "{typography.label}"
    rounded: "{rounded.inset}"
    padding: "4px 14px"
  timeline-bar-product:
    textColor: "{colors.bone-ink}"
    rounded: "{rounded.panel}"
    padding: "0 10px"
    height: "76px"
  timeline-bar-engineering:
    backgroundColor: "{colors.signal-yellow}"
    textColor: "{colors.slate-ink}"
    rounded: "{rounded.panel}"
    padding: "0 10px"
    height: "76px"
  theme-toggle:
    backgroundColor: "{colors.night-ground}"
    rounded: "{rounded.full}"
    width: "64px"
    height: "36px"
  nav-link:
    textColor: "{colors.bone-ink}"
    padding: "6px 0"
---

# Design System: damyco

## Overview

**Creative North Star: "The Handled Interface"**

The site proves front-end craft by handing the visitor real interface objects: a home headline that resolves from square pixels into live type and answers the pointer with a pixel lens, a deck of browser windows they can drag and flick, a career they can scrub, a "New message" window that sends. The recurring object is the browser window; the logo's square-pixel grid is the material of the home hero. Everything else stays quiet so the objects carry the page: a near-black ground, off-white ink, generous gutters, one yellow for whatever is actionable or selected, and type that is loud on the home page and calm everywhere else.

Dark is the default (the html element ships with `.dark`). Light is a real second theme, not an inversion of yellow: the light accent is a cool haze blue, light headings are cornflower, and the primary CTA turns to ink because yellow on the light ground does not hold contrast. Motion is physical and short: a pixel boot for the home headline, springs for the deck, a shared-element morph between the deck and its case study, and a theme switch that grows as a circle from the toggle. Every motion respects `prefers-reduced-motion`.

The site reads as an engineer's interaction work, never as a graphic-design metaphor. There are no eyebrow labels, card grids, scroll-driven reveals, or 3D type.

**Key Characteristics:**
- The browser window is the one recurring object: 16px radius, hairline ink border, 44px bar, long soft shadow.
- Yellow marks action, selection and identity in dark; light swaps it for haze blue and an ink CTA.
- Anybody moves (kinetic width and weight) only in the home hero; every other heading is static Anybody 800 in ink.
- The home hero borrows the logo's square-pixel grid: the headline boots as gapped square cells and a pointer lens re-pixelates it.
- Jost carries all reading text, at a comfortable 18px with relaxed leading.
- Spring physics and view transitions, always gated by reduced-motion.

## Colors

A two-theme palette of near-black or near-white ground, one warm off-white or slate ink, and a single accent per theme.

### Primary
- **Signal Yellow** (signal-yellow): dark-theme accent, heading colour and CTA fill. It marks primary actions (pill CTAs), the selected and current state (timeline "now" marker, focus outlines, caret), the logo pixels, the home display type, the theme toggle, the disc behind the About avatar, and the engineering category on the About career timeline. Text selection uses it in both themes.
- **Haze Blue** (haze-blue): light-theme accent. It takes over every accent role in light (the theme toggle's hover fill, the selected engineering timeline bar, now marker) but never the CTA fill, nor the toggle's border and thumb or the engineering bars' resting ring, which take the cornflower heading colour so they hold 3:1 on the light ground. The toolkit's lit path and the engineering bars' text stay in ink. Focus outlines and the caret take the CTA colour, Slate Ink.
- **Cornflower** (cornflower): light-theme heading colour for the kinetic display type. Darkened from haze blue to keep large-text contrast.

### Neutral
- **Night Ground** (night-ground): dark page background; also the text colour on yellow CTAs.
- **Bone Ink** (bone-ink): dark-theme text, static headings and hairlines (as 6 to 20 percent alpha tints for borders, fills and dividers). It is the logo's lit pixel in dark.
- **Dusk Muted** (dusk-muted): secondary text, labels, URL pills, meta values in dark.
- **Night Window** (night-window): window surface in dark, one step above the ground.
- **Day Ground** (day-ground), **Slate Ink** (slate-ink), **Slate Muted** (slate-muted), **Day Window** (day-window): the light-theme equivalents. Slate Ink is also the light CTA fill and the light logo colour.

### Named Rules
**The One Accent Rule.** Each theme has exactly one accent, and it means "act here", "this is selected", or "this is me" (logo, toggle, the About avatar disc: a cut-out photo on the accent). The About timeline is the one categorical use: engineering roles take an accent ring at rest and the accent fill when selected, and product and web roles take a neutral ink ring. In light the engineering ring is cornflower, because haze blue is too pale for a 1px ring. The one sanctioned exception is the About toolkit graph, where a lit tool pill shows its brand mark in its brand colour (marks are ink at rest); the accent marks the lit path in dark, and Slate Ink marks it in light.

**The Ink CTA Rule.** In light, the primary pill is Slate Ink on Day Ground, never yellow or haze blue. Contrast decides the CTA, not brand colour.

**The Alpha Hairline Rule.** Borders, dividers and quiet fills are the ink at low alpha (6, 8, 10, 15, 20 percent), never a separate grey token, so they follow the theme automatically.

## Typography

**Display Font:** Anybody (variable, wdth axis loaded), with sans-serif fallback
**Body Font:** Jost, with sans-serif fallback

**Character:** Anybody's width axis gives the home page a living, elastic voice; at weight 800 and static it becomes a compact, confident heading face. Jost is geometric and friendly, and keeps reading text plain.

### Hierarchy
- **Display, kinetic** (Anybody, width 60 to 150 and weight 300 to 900, rests at the midpoint; 16.4vw on mobile, 15.2vw from sm, capped at 280px; line-height 0.82): the home hero headline only. Each letter breathes on a sine wave for 10 seconds after the pixel boot ends (or after the headline appears when there is no boot), then settles to rest over the next 3; the pause button stops it at any time (WCAG 2.2.2); it swells gently near the pointer (at most 60 percent of the axis range, fading out over 28vw); words are rebalanced so lines never re-wrap. Coloured with the theme heading colour. It arrives through the pixel boot and carries the pixel lens (see Pixel Headline).
- **Headline** (Anybody 800, clamp 44 to 64px, line-height 0.95): page h1s on Projects, About and Contact, in ink. Case-study h1 runs larger (clamp 44 to 72px); deck project titles slightly smaller (clamp 40 to 56px).
- **Headline, section** (Anybody 800, clamp 34 to 44px, line-height 1): section headings on About. Case-study section headings are 30px, 36px from sm, at line-height 0.95.
- **Title** (Jost 600, 26 to 28px): role titles in the timeline detail panel and similar sub-heads.
- **Lead** (Jost 400, 20px, line-height 1.4, muted): project subtitles. Page intros differ: About 19 to 23px (max 48ch) and Contact 21 to 26px (max 24ch), both fluid and in ink, and the Projects intro 18px muted.
- **Body** (Jost 400, 18px, line-height 1.625): prose in ink at 80 percent, max 44 to 65ch.
- **Label** (Jost 400, 13 to 15px, muted): meta keys (Role, Year, Built with), year ticks, URL pills, counts in tabular numerals. Sentence case, never letter-spaced.

### Named Rules
**The Home-Only Motion Type Rule.** Kinetic Anybody appears in exactly one place: the home hero headline. Everywhere else headings are static Anybody 800 in ink.

**The Sentence-Case Meta Rule.** Small labels are sentence case and muted. No uppercase, no tracking, no eyebrow above a heading.

## Layout

Pages sit in a centred container (max 96rem) with gutters of 20px, 32px from sm, and 3vw from lg. From sm the header is a three-column grid (logo, centred nav, locale and theme); below sm it is one 48px row (logo, locale and theme) and the nav moves to a tab bar docked at the bottom of the screen. The page scrolls under a fixed header and tab bar, so neither ever moves, and scroll padding keeps focused content and Page Down clear of them.

The dominant desktop composition is a **5/7 split** (5fr information, 7fr object) with a 4 to 5vw gap: Projects (info column beside the window deck), case studies (text beside the window), About intro, the timeline detail panel, and Contact (heading beside the "New message" window). Under lg the split stacks; on Projects the deck and its controls come first and the info sits below. On short desktop screens (64rem wide and up, 50rem tall or less) the Projects page tightens its top spacing and the gaps inside the project text, and the deck windows narrow to 480px, so the index and the call to action stay in the first view.

About sections are separated by large vertical space (96 to 112px), case-study sections by 15 percent ink hairlines with 40px either side, not by panels or background bands. The career timeline is a proportional, horizontally scrollable track below lg, with a right-edge fade mask as the scroll cue; its scroll opens at the right end, on the latest job. Whenever About is shown, and whenever arrow keys, Home or End move the selection, the track scrolls just far enough to show the selected job clear of the fade.

## Elevation & Depth

The ground is flat. Depth belongs to objects: windows float on long, soft, offset shadows, and a dragged pill lifts. Shadows are deep and diffuse, never hard-edged.

### Shadow Vocabulary
- **Window, light** (`0 30px 60px -30px rgb(2 6 23 / 0.35)`): every browser window in light.
- **Window, dark** (`0 40px 80px -30px rgb(0 0 0 / 0.85)`): every browser window in dark.
- **Selected lift** (`0 18px 30px -12px rgb(0 0 0 / 0.6)` in dark, `rgb(2 6 23 / 0.3)` in light): a dragged toolkit pill (scale 1.06) and the tab bar pill while dragged (scale 1.1).
- **Popover**: the locale menu uses a large soft shadow over a 10 percent ink border.
- **Card** (`0 30px 60px -20px rgb(0 0 0 / 0.55)`, both themes): the hobby card.

### Named Rules
**The Objects Float Rule.** Only handled objects (windows, a dragged toolkit or tab bar pill, the locale popover, the hobby card) cast shadows. Text, sections and the ground never do.

**The Stacked Deck Rule.** Depth in the deck is position, scale and dimming: each back window steps 34px right and 30px up, rotates 4 degrees, scales by 0.94, and sits under a ground-coloured veil at 0.42 opacity. At most two back windows show; deeper ones sit hidden under the second, so the stack keeps its shape at any project count.

## Shapes

Soft, consistent rounding that reads as software chrome. Windows are 16px; inner panels, timeline bars and the popover are 12px; the URL pill and menu items are 8px; buttons, chips, the toggle, round controls, avatars and window dots are fully round. Borders are 1px ink hairlines at low alpha; the theme toggle is the only 2px border, in the heading colour. The headline pause button's 2px heading-colour ring is a meter, not a border: it shows only while the letters move.

The pixel is the one hard-edged form. The logo is a 6 by 7 grid of square cells with a small gap between them, and the home hero reuses that grid as its material: the pixel boot and the pixel lens cut the headline into square cells separated by a clear gap.

**The Square Pixel Rule.** Pixels are square cells with a visible gap, never round dots, blur or dithering, and they belong only to the logo and the home hero headline.

## Components

### Buttons
Rounded, warm and responsive: the arrow pulls away as you approach.
- **Shape:** full pill, 56px tall, 28px side padding, Jost 600 18px, trailing arrow icon.
- **Primary:** accent CTA fill (Signal Yellow in dark, Slate Ink in light) with ground-coloured text.
- **Hover / Focus:** the pill keeps its size and the label stays put; only the arrow slides 6px right into the padding (an external pill's new-tab glyph keeps its box still and its inner arrow slips 2px out of the corner), over 500ms on the house ease. Nothing beside the pill moves. Focus is a 2px CTA-coloured outline at 4px offset. Disabled drops to 60 percent opacity.
- **Round control:** 48px circle, 20 percent ink border; hover brightens the border to full ink and adds a 6 percent fill. Used for deck previous and next.
- **Text link:** medium weight, a 1px underline in 35 percent of the text colour under the label only; on hover or keyboard focus a 2px line in the CTA colour (yellow in dark, ink in light) scales in from the left and out to the right (scaleX, 500ms, house ease; instant under reduced motion), the same motion as the nav. The glyph nudges its way: the new-tab glyph's inner arrow slips out of its box corner, the back chevron moves left. External links add a screen-reader note. Muted links (back, send another) brighten to ink on hover. Pills and links share the classes in `src/components/ui/link-button.tsx`.

### Chips
- **Style:** full pill, 1px 15 percent ink border, ink text at 80 percent, 14px, 2px by 12px padding. No fill.
- **State:** static; chips label a stack, they are not filters.

### Browser Window (signature)
- **Corner Style:** 16px, clipped.
- **Background:** the window token for the theme.
- **Border:** 1px ink at 10 percent; the bar has an 8 percent bottom divider.
- **Bar:** 44px, three 11px dots in 15 percent ink on the left, and either a URL pill (6 percent ink fill, 8px radius, 13px muted text) or a centred title ("New message") in muted 14px.
- **Shadow Strategy:** the window shadows in Elevation.
- **Use:** project deck, case-study hero, the contact form and its "Message sent" window, and the 404 and error pages, whose URL pill shows the requested path. Web screenshots fill a 16:11 frame anchored to the top. App projects (`app: true`) show the whole screenshot (object-contain): in a bar-less window with a 32px inset in the deck, and with no window on their case study.

### Window Deck (signature)
Front window up to 640px wide. Drag or flick it with a spring (stiffness 260, damping 24) and velocity throw; a thrown window fades past 220px and tucks behind. Back windows follow the Stacked Deck Rule. Under the windows sits an index strip of every project, newest first: the year above the title, the current one in ink with a 2px underline that slides between tabs, scrolling sideways with an edge fade when the titles do not fit. Choosing a title brings that window to the front. The drag hint sits under the strip. The previous and next round controls open the info column, followed by the count, so they sit where the visitor reads and stay in one place for every project; under lg they sit under the windows, before the strip. The info column shows only the current project's block, and blocks differ in length, so the call to action follows the text; the new block enters with the swap animation (10px rise, 450ms). The count never fades: its digits roll like an odometer inside the line, tied to the front window. Dragging turns the next or previous number in, fully turned at the 140px throw point, and letting go early springs it back with the window; a throw, a button, an arrow key or an index pick finishes the roll on the deck spring, spinning through every number in between on a jump, while "/ 14" stays still and slides over only when the number gains or loses a digit. Reduced motion swaps the number. One polite live region announces the current project. The front window shares a view-transition name with the case-study window of the same project, so a site link between the two morphs one into the other (550ms, house ease): opening the case study from the deck, and "All projects" or the Projects link in the nav or tab bar on the way back. Browser back and forward carry no transition type, so they get no morph or crossfade.

### Career Timeline (signature)
A tabs pattern drawn as proportional bars on a month scale with dashed year ticks. The track starts in January of the first job's year, and a dashed stub fills the lead-in before the first job. Bars are 76px tall; the company and the role can each take two lines. At rest every bar has a faint fill: product and web roles a 5 percent ink fill with a 30 percent ink inset ring and muted text; engineering roles a 15 percent accent fill (10 percent in dark) with an accent ring (half strength in dark, cornflower in light) and accent text in dark. Selection is a stronger fill: the accent with slate text for engineering, 15 percent ink with a 60 percent ink ring and ink text for product. There is no lift. A 2px accent line with a dot marks "now". The detail panel below (5/7 split, hairline top) enters with the swap animation. A mouse selects a bar by moving over it, never by scrolling; touch and pen select on tap; arrow keys, Home and End move between tabs. The legend shows the resting fills and rings.

### Toolkit Graph (signature, About)
A live module graph, full width below the Toolkit heading, after Experience. The pixel d is the root node (a window-coloured disc that replays the logo's pixel run on hover); six category hubs are pills (Jost 600, 20 percent ink border), and each tool is a smaller pill (Jost 500) with its mark in the pill's ink. Tools Dawid uses day to day (the `everyday` list) are full ink with a 20 percent border; the rest are 70 percent ink with a 12 percent border. A lit tool shows its mark in brand colour, falling back to ink when the colour is too dark or too light for the theme. Edges are curved ink hairlines at 15 percent. Every name is readable at rest, and there are no counts.
- **Wide (container 56.25rem and up, 900px at the default text size):** hubs are pinned on an ellipse, each given an arc in proportion to its tools, and tools settle outward from their hub through a force simulation run before first paint, then passes nudge any tool an unrelated edge would pass under and pull back any tool that sits nearer another hub than its own. The stage is max(620px, min(820px, 62vw, 100svh minus 200px)) tall so the whole graph fits one screen. On first view the nodes spring out from near the root, with collisions off until they arrive.
- **Narrow:** the server-rendered nested list (an h3 per category, then a list of tools) stays in flow as an indented tree; edges become rounded elbows: down one spine per level and into the first pill of each row.
- **Handling:** any pill can be dragged (horizontally on touch, so the page still scrolls); it lifts with the selected shadow and scales to 1.06, its neighbours react through the edge springs, and everything springs back to its home layout. A dragged hub carries its tools with it, and the root never moves unless it is the one dragged. Hovering a tool lights its path to the root (accent in dark, Slate Ink in light) and dims the rest (text and icon to 28 percent, the pill itself stays opaque so lit edges never show through); hovering a hub lights its cluster. The hint line appears only once the graph is live and on fine pointers.
- **Accessibility:** the list is the content and the no-JS layout; the edges, the root and the hint line are aria-hidden. Reduced motion drops the spring-out, and a dragged pill snaps home.

### Hobby Cards (About, Outside work)
The Outside work sentence stays word for word; each hobby word is a button with a small stroke icon and a dashed ink underline that turns solid accent on hover, focus or open. Hover, focus or tap opens one popover card above the word (below it when there is no room): 12px radius, hairline border, card shadow, an icon disc and a title with one muted line. Esc, blur (unless the mouse is on the card), moving the mouse away, tapping the word again or tapping anywhere else, and leaving About all close it. With a mouse the card is hoverable (WCAG 1.4.13): a 14px bridge carries the pointer from the word onto the card, which stays open while hovered and so covers the words above it. On touch it ignores the pointer, so taps reach the words under it. A card opened from the keyboard ignores mouse hover and leave.

### Inputs / Fields
- **Style:** fields live inside the "New message" window as mail-style rows: a 72 to 88px muted key column, a transparent borderless control, and a 10 percent ink row divider. No boxed inputs.
- **Focus:** the key brightens from muted to ink, a 2px inset bottom rule in the CTA colour marks the row, and the caret is the CTA colour. No outline on the bare control; the row is the field.
- **Error:** a 2px inset bottom rule in red (red-700 light, red-400 dark) plus a red 14px message in the row (the form's status line is 15px). The red rule wins over the focus rule.
- **Send moment:** on success the window dips, then lifts up and right, shrinking, rotating and blurring away (750ms); a "Message sent" window takes its place, with a CTA-coloured circle (Signal Yellow in dark, Slate Ink in light) whose ground-coloured check draws in (500ms, 800ms delay).

### Pixel Headline (signature, home hero)
The kinetic display headline, drawn through two SVG pixelate filters over live variable-font text. The real h1 stays the accessible text; the lens layer is an aria-hidden copy.
- **Pixel boot:** 250ms after the fonts are ready, the headline steps through square cells of 96, 48, 24, 12 and 6px (gaps 11, 7, 5, 4 and 2px; held 320, 190, 150, 120 and 100ms), then the filter drops away and crisp type remains. Gated by reduced-motion and by scripting, so without either the headline is simply crisp. If the boot has not started within 3 seconds of the page starting to load (scripts slow or blocked), an inline script in the layout sets `data-intro="off"` on the html element: the headline turns crisp, the line and pill appear at once, and the intro never plays when the scripts do arrive.
- **Pixel lens:** when the pointer comes within 40px of the headline and the boot is not running (the lens stays shut while `data-intro` is `run`), a circle of up to min(170px, 14vw) opens at the pointer and shows the same letters as 10px cells: 7px squares with 3px gaps; the radius eases towards its target at 0.14 per frame and closes the same way when the pointer leaves. The lens copy breathes with the headline, so the two never drift apart. Off under reduced-motion.
- **Pause button:** a 40px round toggle in the bottom-right corner of the home screen, where people look for the pause on autoplaying hero media. Its right edge lines up with the theme toggle's: 16, 24 and 32px in from the edge and the bottom at the header's breakpoints. At rest it is a 1px ink hairline (20 percent) with a muted icon; hover tints it with the accent and turns the icon to the heading colour. A 2px heading-colour arc on the rim is a live meter of the breathing: full while the letters move, it drains in step as they settle, so the switch from pause to play never comes as a surprise. The icons swap with a stroke draw: the old one undraws in 150ms, then the new one traces in over 280ms on the house ease. It shows pause while the letters breathe and play once they rest. Pause settles them over 600ms and is remembered across visits; play makes them breathe until paused. A remembered pause skips the intro: an inline script sets `data-intro="off"` before first paint, so the headline arrives crisp and still with the line and pill already in place, never as a static pixel boot. It appears with the booted headline and is hidden under reduced motion, where nothing moves.
- **Below it:** one centred line: the tagline in Jost 500 ink at clamp(22px, 2vw, 32px), then the primary pill 32px after it (stacked on narrow screens). No hairline, no intro paragraphs. The headline is centred too, and the whole group is centred vertically. The gap under the headline is a quarter of the headline's size, never less than 28px, so it keeps clear of the "g" descender on large screens, and the line sits a further 80px lower on screens 650px tall or more. After the pixel boot the line arrives in three beats: "Enhancing the web," rises at 150ms, "one pixel at a time" builds pixel by pixel from 450ms, and the pill rises last at 2050ms, a beat after the phrase turns crisp. The rises are transitions keyed to the booted state, not keyframe animations, so they never replay.
- **Once per visit:** the intro (boot, tagline build, rises) plays on the first load only. Cache Components keeps Home alive in a hidden Activity when you navigate away, so coming back shows the finished state; a full reload plays it again.
- **Fit:** the headline is also capped at 30svh, and the 80px above the line shrinks below 650px of height to 0 at 400px (clamp(0px, (100svh - 400px) * 0.32, 80px)), so the hero never scrolls, even on short and landscape screens.
- **Pixel build:** "one pixel at a time" stays hidden until 450ms after the boot, then builds as pixel art in the headline colour (yellow in dark, cornflower in light): 3px squares on a 4px grid, lit where the real glyphs cover at least 30 percent of a cell, in random order. The first six land one at a time, 80ms apart, popping in larger and shrinking into place; the rest pour in over 700ms with an accelerating rate. Once the mosaic is whole it holds 100ms, then sharpens to a gapless 2px grid lit at 50 percent coverage (so it carries the same weight as the type) for 100ms and swaps to the crisp text. The text is already in ink underneath; an aria-hidden copy in the headline colour sits exactly on top and fades out over 700ms (opacity, so it runs on the compositor and stays smooth while the kinetic headline keeps the main thread busy). White text and pixels never share the screen. The grid is built in device pixels from the text's measured baseline, so the last pixel frame registers with the real glyphs at any display scale. Off under reduced motion and in forced-colors mode; without scripting the text is simply there.

### Navigation
- **Style:** from sm, four Jost 500 links in the header (15px, 18px from lg), spaced 24 to 32px. Below sm they live in the tab bar.
- **States:** the link for the current section (Projects on a case study) carries a 2px underline in the text colour; on hover the underline scales in from the left and out to the right (scaleX, 500ms, house ease; instant under reduced motion). Focus is a 2px outline in the CTA colour, as on every focusable element except the product and web timeline bars, which take a 60 percent ink outline, and the contact fields, which mark the row instead. Haze blue is too faint on the light ground (1.75:1) to mark focus.
- **Transitions:** site links (nav, tab bar, logo, pills, the deck and the case study's "All projects") all carry one `nav` transition type, which crossfades the page (150ms out, 250ms in after 100ms) in either direction; browser back and forward carry no type and get no crossfade. The header and the tab bar stay still across navigation.
- **Locale switcher:** rounded trigger showing the locale code (EN or PL), opening a 12px-radius popover of language names that scales in from 95 percent (no animation under reduced motion). It and the theme toggle extend their hit areas to at least 44px tall with an invisible pseudo-element, so the slim mobile header stays tappable.

### Tab Bar
Below sm the nav is a 64px bar fixed to the bottom of the screen, with a hairline top border in ink at 10 percent. It has four equal tabs, each a 22px stroke icon (home, browser window, person, envelope) over a 12px Jost 500 label: muted when idle, ink when selected.
- **Selection:** a 56 by 32px pill in the accent (yellow in dark, haze blue in light) sits behind the selected icon, and that icon turns near-black on it. Inside the pill, a full-width copy of the icons slides the opposite way, so the dark icon is exactly the part the pill covers, even mid-move. Both move with translate only, so the motion stays on the compositor. The pill glides between tabs on the house spring (stiffness 260, damping 24, as a CSS linear() curve) and moves the moment a tab is tapped, not when the page arrives.
- **Grab and slide:** press anywhere on the bar and slide. Past 6px the pill lifts (scale 1.1 with the selected shadow, so it magnifies the icon under it) and follows the finger with a 100ms glide, rubber-banding at a quarter of the overshoot beyond the end tabs. Crossing a tab ticks the vibration motor where the platform has one. Release snaps to the tab under the finger and navigates. A drag never fires a link click, and a plain tap stays an ordinary link.
- **Touch:** a pressed tab squishes to 0.9 (100ms) and springs back. The icon then redraws itself once, one stroke-draw vocabulary for all four: Home's roof draws out from the peak and its door rises from both jambs; the Projects window traces round and its two dots pop in; the person's head traces and the shoulders draw out from the middle; the envelope traces and its flap seals from both corners to the centre (700ms, house ease). Tapping the current tab scrolls the page back to the top.
- **Reduced motion:** the pill jumps, a pressed tab shrinks to 0.9 without easing, nothing redraws, and scrolling to the top is instant.

### Theme Toggle
A pill switch (56 to 64px by 32 to 36px) with a 2px border and a thumb carrying a sun or moon, both in the heading colour (yellow in dark, cornflower in light at 3.58:1, where haze blue managed only 1.75:1). On hover the track fills with the accent at 15 percent and the thumb peeks 4px toward the side it would switch to (300ms). Switching grows the new theme as a circle from the toggle over 650ms; the header changes with the circle. Under reduced motion the thumb moves without a transition and the theme switches at once.

### Logo
A bold 6 by 7 pixel "d" in the logo colour (Signal Yellow in dark, Slate Ink in light) beside "damyco" in Jost 600. It is still at rest. On hover or focus, and once a minute, a lit pixel runs through the letter: each pixel in turn shrinks to 0.4 scale and flashes to the highlight colour (Bone Ink in dark, Signal Yellow in light), 24ms apart. The favicon is the same pixel d in yellow on a night-ground rounded square.

## Do's and Don'ts

### Do:
- **Do** present web work inside the browser window component (16px radius, 44px bar, hairline border, window shadow) rather than as bare screenshots; app projects are the one exception.
- **Do** keep the accent for actions, the selected or current state, the logo, the toggle and the engineering category, and nothing else.
- **Do** use Slate Ink for the primary CTA in light and Signal Yellow in dark.
- **Do** set non-home headings in static Anybody 800 in ink (clamp 44 to 64px for page titles).
- **Do** lay out pages as the 5/7 split, stacking under lg.
- **Do** draw borders and dividers as ink at low alpha so both themes follow.
- **Do** make motion physical and short (springs, 450 to 800ms on cubic-bezier(0.16, 1, 0.3, 1)) and gate every motion behind reduced-motion.
- **Do** keep copy word for word in both English and Polish, and size layouts for the longer Polish strings.

### Don't:
- **Don't** use kinetic or yellow display type outside the home hero.
- **Don't** use the pixel treatment (boot, lens, pixel grid) outside the logo and the home hero headline.
- **Don't** use uppercase eyebrow or kicker labels above headings.
- **Don't** lay out projects or content as card grids.
- **Don't** add 3D type, scroll-driven reveals, or rewrite headlines into statements.
- **Don't** put yellow CTAs on the light ground.
- **Don't** use hard, unblurred offset shadows or shadows on text and sections.
- **Don't** turn the site into a graphic-design metaphor (labels, posters, print artefacts); it reads as a front-end engineer's interaction craft.
