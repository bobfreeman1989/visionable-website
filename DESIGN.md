---
name: Visionable Landscaping
description: Premium South Bay and Peninsula outdoor living design and build, drawn with the calm of a garden atelier.
colors:
  cultivated-forest-green: "#1B6B2A"
  forest-green-dark: "#145520"
  forest-green-light: "#238636"
  golden-marigold: "#E8960C"
  marigold-dark: "#A56804"
  marigold-light: "#FCD34D"
  background: "#FEFDFB"
  surface: "#FAFAF8"
  surface-alt: "#F5F5F2"
  foreground: "#1A1917"
  ink-body: "#57534E"
  ink-muted: "#78716C"
  border: "#E7E5E4"
  border-subtle: "#F5F5F4"
typography:
  display:
    fontFamily: "Jost, system-ui, sans-serif"
    fontSize: "clamp(3rem, 7vw, 6rem)"
    fontWeight: 500
    lineHeight: 0.98
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Jost, system-ui, sans-serif"
    fontSize: "clamp(1.875rem, 4vw, 2.25rem)"
    fontWeight: 500
    letterSpacing: "-0.01em"
    lineHeight: 1.15
  title:
    fontFamily: "Jost, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 500
    letterSpacing: "-0.01em"
    lineHeight: 1.3
  body:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    letterSpacing: "0.05em"
  eyebrow:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    letterSpacing: "0.12em-0.2em"
rounded:
  button: "8px"
  tile: "12px"
  card: "16px"
  pill: "9999px"
spacing:
  field-y: "0.75rem"
  field-x: "1rem"
  card: "2rem"
  section-y: "3.5rem"
  container-x: "1rem"
components:
  button-accent:
    backgroundColor: "{colors.golden-marigold}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.button}"
    padding: "16px 32px"
  button-primary:
    backgroundColor: "{colors.cultivated-forest-green}"
    textColor: "#FFFFFF"
    rounded: "{rounded.button}"
    padding: "10px 20px"
  button-primary-hover:
    backgroundColor: "{colors.forest-green-dark}"
  button-ghost-on-dark:
    backgroundColor: "transparent"
    textColor: "#FFFFFF"
    rounded: "{rounded.button}"
    padding: "16px 32px"
  button-inverse:
    backgroundColor: "{colors.background}"
    textColor: "{colors.cultivated-forest-green}"
    rounded: "{rounded.button}"
    padding: "14px 32px"
  input-field:
    backgroundColor: "#FFFFFF"
    textColor: "{colors.foreground}"
    rounded: "{rounded.button}"
    padding: "12px 16px"
  card-service:
    backgroundColor: "#FFFFFF"
    textColor: "{colors.ink-body}"
    rounded: "{rounded.card}"
    padding: "32px"
  chip-filter:
    backgroundColor: "#FFFFFF"
    textColor: "{colors.ink-body}"
    rounded: "{rounded.pill}"
    padding: "10px 20px"
  chip-filter-active:
    backgroundColor: "{colors.cultivated-forest-green}"
    textColor: "#FFFFFF"
  chip-tag:
    backgroundColor: "#EDF3EE"
    textColor: "{colors.cultivated-forest-green}"
    rounded: "{rounded.pill}"
    padding: "2px 10px"
---

# Design System: Visionable Landscaping

## 1. Overview

**Creative North Star: "The Garden Atelier"**

This is the visual language of a refined maker's studio, not a contractor's flyer. Headlines are set in a clean geometric sans, in the architectural tradition, and given room to breathe; body copy is a clean humanist sans; surfaces are warm off-white rather than clinical white. The work of persuasion is done by full-bleed project photography and generous space, not by loud chrome. The feeling a premium homeowner should get is "these people have taste and will get the details right," which is exactly the strategic line in PRODUCT.md: refined and confident, quiet luxury, craftsmanship without shouting.

Color is disciplined. Cultivated Forest Green carries the brand and the everyday chrome (links, nav, secondary actions). Golden Marigold is the scarce conversion color, used for the one action that matters on a given view and almost nothing else. Depth is restrained: cards sit flat with a hairline border at rest and lift on hover, so motion reads as a quiet response to intent rather than decoration. A near-invisible fractal noise texture (0.03 opacity) warms the larger light sections and reinforces the handmade, atelier feel.

The system explicitly rejects the generic home-services look named in PRODUCT.md: clip-art icons, stock (not real) crew photography, loud "FREE QUOTE" banners, badge soup, and crowded template layouts. Restraint is the premium signal. When in doubt, remove an element and add space.

**Key Characteristics:**
- Geometric display sans (Jost 500) over humanist sans body (Source Sans 3); hierarchy by size, not weight.
- Warm neutral world: backgrounds tint warm, never pure clinical white at the page level.
- Two-color discipline: forest green for brand chrome, marigold for the single most important action.
- Flat surfaces with hairline borders that lift on hover; no resting drop-shadows except nav and menus.
- Photography-led, space-rich, calm. Proof over promises, show the vision before selling the service.

## 2. Colors

A warm, horticultural palette: a deep cultivated green and a golden accent set against warm off-whites and a quiet neutral text scale.

### Primary
- **Cultivated Forest Green** (#1B6B2A): The brand spine. Used for nav links, primary (green) buttons, service icons, focus rings, link hovers, and selected states. This is the color of everyday brand chrome.
- **Forest Green Dark** (#145520): Hover and pressed state for green surfaces and buttons.
- **Forest Green Light** (#238636): Sparing use only, for a lighter green moment where #1B6B2A would feel heavy. Not a general-purpose tint.

### Secondary
- **Golden Marigold** (#E8960C): The conversion accent. Reserved for the single most important action on a view (the hero CTA, the form submit) and for the rating stars. Its scarcity is the entire point.
- **Marigold Dark** (#A56804): Hover and pressed state for marigold actions, and the marigold used for *text on a light ground* (4.6:1 on white). Plain #E8960C is 2.4:1 on white and fails AA.
- **Marigold Light** (#FCD34D): The marigold used for *small text on a forest-green ground* (5.0:1 on #1B6B2A), such as section eyebrows and the hero rating stars. Plain #E8960C is about 3.1:1 on that green and fails AA below display sizes.

### Neutral
- **Warm Off-White Background** (#FEFDFB): The page canvas. Warmer than white, it is the default ground everything sits on.
- **Surface** (#FAFAF8): Warm off-white for panels and quiet containers (the contact form card sits on this).
- **Surface Alt** (#F5F5F2): A half-step deeper warm neutral for zone separation.
- **Warm Ink** (#1A1917, `--foreground`): The one near-black. Page default text and the text on marigold buttons. Headings use Tailwind `stone-900` (#1C1917), which is visually identical; treat the two as one token and do not introduce a third near-black.
- **Ink Body** (#57534E), **Ink Muted** (#78716C): The rest of the text scale, the warm Tailwind stone ramp (`stone-600`, `stone-500`), for body and meta so text agrees with the warm photography.
- **Border** (#E7E5E4) and **Border Subtle** (#F5F5F4): Hairline borders on cards, inputs, nav, and dividers. Borders, not shadows, do the resting separation.

### Named Rules
**The Marigold Rarity Rule.** Golden Marigold (#E8960C) means "act now." It belongs to one action per view and the rating stars, nothing else. If marigold covers more than roughly 10% of a screen, the screen is wrong. Forest green carries everything else. Marigold buttons carry warm-ink text (#1A1917), not white: white on marigold is about 2.4:1 and fails WCAG AA.

**The Marigold Ground Rule.** #E8960C is a *fill* color, not a text color. As a fill behind warm ink it is fine anywhere. As text it only clears AA over a dark scrim, which is why the hero word "Visionable" can keep it at display size (3.8:1 against a 3:1 large-text bar). For marigold text anywhere else, pick by ground: #A56804 on light, #FCD34D on forest green. Never plain #E8960C.

**The Token Parity Rule.** Every color named in this document must exist under the same name in `tailwind.config.ts` before a component uses it. A class that references an undefined color (for example `text-accent-light`) compiles to nothing and silently falls back to the inherited color; that is how the hero stars and every sub-page eyebrow rendered dark until October 2026.

**The Warm Neutral Rule.** Neutrals tint warm, on the Tailwind stone ramp. That includes borders: use `stone-200` (#E7E5E4) and `stone-100` (#F5F5F4), never the cool `gray-*` ramp. The page ground is #FEFDFB and large panels are #FAFAF8 or #F5F5F2, never a clinical pure white field. Pure #FFFFFF is allowed only for crisp content cards sitting on a warm ground.

## 3. Typography

**Display Font:** Jost, self-hosted variable file, weights 400 to 600 (with a metric-matched Arial fallback, then system-ui)
**Body Font:** Source Sans 3 (with system-ui, sans-serif fallback)

**Character:** A geometric display sans in the Futura line, the voice of an architecture or landscape-architecture studio, paired with a calm, highly legible humanist sans for reading. Jost's round, even forms read modern and exact without going cold; Source Sans 3 keeps long-form reading effortless. The contrast between geometric and humanist carries the hierarchy. The display face replaced DM Serif Display in 2026-12: the owner read the serif as Times and as ordinary.

### Hierarchy
- **Display** (Jost 500, clamp(3rem, 7vw, 6rem), line-height 0.98, tracking -0.02em): Hero headline only ("We Make It Visionable"). The accent word is set in Golden Marigold.
- **Headline** (Jost 500, clamp(1.875rem, 4vw, 2.25rem), tracking -0.01em): Section titles ("Every Vision Needs a Plan").
- **Title** (Jost 500, 1.25rem; CTA banners step to 1.5rem): Card titles, form headings.
- **Body** (Source Sans 3 400, 1rem, line-height ~1.65): Paragraph copy, set in Ink Body with relaxed leading. Cap measure at 65 to 75 characters; section intros already cap around max-w-2xl.
- **Label** (Source Sans 3 600, 0.75rem, letter-spacing 0.05em, uppercase): Tags and chips ("Most Requested"). The smallest tags drop to 11px.
- **Eyebrow** (Source Sans 3 600, 0.75rem, letter-spacing 0.12em to 0.2em, uppercase): Section and hero eyebrows and fact-strip labels. Wider tracking than tags, because these sit alone above a headline rather than inside a pill.

### Named Rules
**The Heading Weight Rule.** Headings sit at Jost 500, set once in the base layer for h1 to h3 and `.font-heading`. The self-hosted file covers 400 to 600 only: never set a heading bolder than 600, which would be synthesized, and do not use weight to separate two heading levels. Hierarchy comes from size. Lines inside a heading that act as a lede (the hero subline) step down to 400.

**The Label Caps Rule.** All-caps is for labels, tags and eyebrows only (Source Sans 3 600; 0.05em on tags, 0.12em to 0.2em on eyebrows). Never set headings or body copy in all caps.

## 4. Elevation

Depth is quiet and earned. Surfaces are flat at rest, separated by warm hairline borders (#E7E5E4) rather than shadows. A soft shadow and a small upward translate appear only as a response to interaction (hover, focus). The fixed navigation and floating dropdown menus are the only elements that carry a resting shadow, because they genuinely float above the page.

### Shadow Vocabulary
- **Resting Float** (`box-shadow: 0 1px 2px rgba(0,0,0,0.05)`, Tailwind shadow-sm): The fixed nav bar only.
- **Menu / Action** (`box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1)`, shadow-md): Dropdown menus, the active filter pill, the form submit button.
- **Lift** (`box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1)`, shadow-lg): Cards and CTAs on hover, mobile menu.
- **Marigold Glow** (`box-shadow: 0 20px 25px -5px rgba(232,150,12,0.3)`, shadow-xl tinted): The hero conversion button on hover only. The one place a colored shadow is allowed.

### Named Rules
**The Flat-by-Default Rule.** A surface is flat with a 1px warm border until the user interacts with it. On hover or focus it earns a Lift shadow and a translate-y of 4px (cards) or 2px (CTAs), returning to flat on release. Never ship a resting drop-shadow on a card.

### Motion
Motion confirms what the visitor did, or shows them where they are. It never carries meaning on its own, and every effect has a still fallback.

**Where it lives**
- **Hero:** the dusk photograph comes up from dim once on load, then moves slower than the page on scroll (CSS only, no JavaScript). Browsers without scroll-driven animation show a still image after the fade.
- **Process and Services stages:** a list beside one large photo. On desktop with a mouse, hovering or focusing a row selects it and the new photo wipes in from the right. Process also autoplays every 5s while in view, with a progress hairline; it pauses on hover and stops for good after a click. Touch screens get a tap accordion (Process) or a swipeable row of photo cards (Services).
- **Portfolio:** cards rise in the first time they're seen; filtering slides the remaining cards into their new slots; a card opens into a lightbox that grows out of the card itself.
- **Before/after:** hovering a case card selects it.
- **Reviews:** on desktop the strip scrolls only while the pointer rests near either edge, faster the closer it gets (up to about one card a second). The middle is a dead zone, so a card never moves while it's being read.
- **Status feedback:** the contact button steps through Sending… and Sent ✓ before the success panel; a failed send shakes the error row once.

**Rules**
- **CSS first.** Hover, fades and anything a keyframe can do stay in CSS. Reach for `motion` only for layout and shared-element animation, wrapped in `components/motion/MotionRoot` (lazy-loaded features, `m.*` elements, `reducedMotion="user"`).
- **Hover never moves the layout.** Rows that respond to hover keep a fixed height. If hovering one row could shift another under the cursor, the hover would re-trigger. Hover selection waits 80–120ms, so a cursor passing through doesn't fire.
- **One feel.** Easing is a fast start with a long, soft settle: `ease` from `MotionRoot` for Motion, `cubic-bezier(0.22, 1, 0.36, 1)` in CSS. No bouncy springs. Most transitions run 0.25–0.7s.
- **Nothing loops forever.** The Process autoplay is the only timed motion, and it yields to the visitor.
- **Reduced motion:** `prefers-reduced-motion` turns off transforms, the autoplay, the edge scrolling, the hero fade and drift, and the shake, and shows the final state. Content is never hidden behind an animation that might not run.

## 5. Components

### Buttons
- **Shape:** Gently rounded (8px, rounded-lg). Pills (9999px) are reserved for chips and badges, not buttons.
- **Accent (primary conversion):** Golden Marigold fill, warm-ink text (#1A1917, since white on marigold fails AA), 16px by 32px padding, large label (1.125rem, 600), trailing arrow icon. Hover lifts (translate-y plus the Lift or Marigold Glow shadow); it does not darken, since a darker marigold would drop the dark-text contrast. This is the hero and form submit button.
- **Primary (green):** Forest Green fill, white text, compact 10px by 24px padding, 0.875rem 600 label. The nav "Book Consultation" button. Hover to Forest Green Dark, transition-colors only.
- **Ghost on dark:** Transparent with a 2px white/30 border and white text, for secondary actions over photography or green ("See 200+ Visions Built"). Hover fills white/10.
- **Inverse on green:** White fill, Forest Green text, for the primary action inside a green CTA banner. Hover lightens slightly and lifts 2px.

### Chips
- **Filter pill:** Pill shape (9999px), 0.875rem 500. Idle is white with a hairline border and Ink Body text; hover shifts border and text to Forest Green. Active is solid Forest Green, white text, with a Menu shadow. Uses aria-pressed.
- **Tag chip:** Tiny uppercase label (11px, 600, 0.05em tracking) in Forest Green on a pale green tint (#EDF3EE, green at 8%), pill shaped, 2px by 10px padding. For "Most Requested" style tags.

### Cards / Containers
- **Corner Style:** Generous (16px, rounded-2xl). Icon tiles inside cards use 12px (rounded-xl).
- **Background:** White content card on a warm ground. The contact form container instead sits on Surface (#FAFAF8).
- **Border:** 1px hairline (#E7E5E4, `stone-200`). On hover the border tints to Forest Green at 30%.
- **Shadow Strategy:** Flat at rest, Lift shadow plus translate-y 4px on hover (see Elevation).
- **Internal Padding:** Roomy (32px, p-8) on featured cards and the form.
- **Signature detail:** A 2px Forest Green hairline along the top edge that animates in from the left on hover (scale-x 0 to 1, origin-left). This is a top-edge accent, never a side stripe.

### Inputs / Fields
- **Style:** White fill, 1px #E7E5E4 border, 8px radius, 12px by 16px padding, 1rem text (16px, so iOS does not zoom the page on focus). Personal fields carry `autoComplete`. Labels are 0.875rem 500 in Ink Body, 4px above the field.
- **Focus:** Border goes transparent and a 2px Forest Green ring appears (focus:ring-2 focus:ring-primary). Always visible, never removed.
- **Error:** Inline row with an alert icon, red-600 text on a red-50 tint, 8px radius, role="alert".

### Navigation
- **Style:** Fixed top bar, white, 1px bottom border (#F5F5F4, `stone-100`), Resting Float shadow. Logo left, links center-right, phone plus green "Book Consultation" CTA far right.
- **Links:** 0.875rem 500, Ink Body, hover to Forest Green (transition-colors). Dropdowns are white panels (12px radius, Menu shadow, hairline border) revealed on hover with a 2px pad bridge.
- **Mobile:** Hamburger toggles a full white sheet with grouped, eyebrow-labeled sections and the green CTA pinned at the bottom.

### Sub-page hero
- Every sub-page opens on a project photograph, never a flat colour band. `PageHero` carries an eyebrow, display h1, lede, the two standing CTAs, and an optional four-item fact strip.
- **Scrim is two layers, not one.** A flat `green-950/55` base plus a left-weighted `from-green-950/90 via-green-950/75 to-transparent` gradient. The base is what makes it safe: a gradient alone leaves white text at about 1:1 where a bright sky or pale paving sits directly behind a headline. Measured worst-case (brightest pixel behind each text box) the current pairing runs 8:1 to 14:1.
- The fact strip states only what the page already proves elsewhere — timelines, costs and warranties come from the service's own published answers, never an estimate.

### Sub-page section vocabulary
- `AlternatingFeatures` — image/text rows that flip sides, for explaining something next to evidence of it.
- `PhotoGallery` — project grid whose first tile runs double-wide, so a gallery opens on one strong image rather than a uniform grid of tiles.
- `RelatedCards` — cross-links that carry a photograph, so a related service reads as work rather than a menu item.
- `Accordion` — shared FAQ interaction; collapsed answers stay in the HTML for crawlers but take `visibility: hidden` so a screen reader follows the open state.
- Imagery is selected from `src/content/gallery.ts` by tag, ranked by how many of a service's tags a photo carries. Every catalogue entry was checked against the actual photograph before being tagged.

### Hero (signature)
- **The dusk courtyard.** A real Palo Alto project photographed at dusk, deck and path lights on (`/hero-dusk.webp`, portrait crop `/hero-dusk-mobile.webp`). Daylight phone shots of the same quality read as a contractor's job photos; the evening light is what reads as a place someone lives.
- **Copy on ink, not on a scrim.** The copy sits on a Warm Ink (#1A1917) field: the left column from `lg` up, below the photo on smaller screens. The photo melts into the ink along one edge (a quarter of its width on desktop, the bottom two-fifths on phones) and is otherwise untouched, so nothing dims the lights. White and marigold on ink clear AA with room to spare.
- **Order:** display headline at up to 6rem with "Visionable" in Golden Marigold, the plain-language subline inside the h1, the 3D and fixed-price line, the Accent button (plus a Ghost button from `sm` up), a one-line note on what the button costs, then a hairline and the proof: one star rating line (drawn star icons, never ★ glyphs) and the three credentials as one plain-text line. No label above the headline.
- **Caption:** the city and what was built sit on the photo (bottom-right on desktop, top-right on phones). It must name the project actually shown.
- **Motion:** the photo comes up from dim over about two seconds on first paint, like the lights turning on (`.hero-lights-on`), and drifts slower than the page on scroll. That is the hero's only motion; the copy is static.

### Section reuse
Shared sections are written once and placed deliberately, not dropped onto every template. Each one has a home:

| Section | Lives on | Never on |
|---|---|---|
| `Process` (four steps) | Home, Services index | About, city pages, service detail pages |
| `Testimonials` | Home, About, city pages | — |
| `BeforeAfter` | Home, service detail pages, Portfolio | City pages |
| `CTABanner` | Pages that do **not** end in the contact form | Directly above `ContactCTA` (the form is the call to action) |
| `ContactCTA` contact cards | Every page with the form, except `/contact` | `/contact`, which lists the same details above the form |

### Mobile
The site is designed at desktop width, but most first visits are on a phone. On screens under 640px:
- A page should stay within roughly eight screens (about 7,000px at 390px wide). If it does not, cut a repeated section before shrinking type.
- More than six cards of the same kind collapse: show six and link to the full list, or switch to a text list.
- Photo cards are for evidence. A list of links (services in a city, cities for a service) is a text list with hairline dividers, not a grid of photo cards that reuse the same images.

## 6. Do's and Don'ts

### Do:
- **Do** lead with real, full-bleed project photography and let the dark green gradient scrim carry hero text contrast.
- **Do** reserve Golden Marigold (#E8960C) for the single primary action per view, with warm-ink text (#1A1917) on it for AA contrast; use Cultivated Forest Green (#1B6B2A) for brand chrome, links, and secondary actions.
- **Do** keep surfaces flat with a hairline border (#E7E5E4) at rest and lift them (translate-y, shadow-lg) only on hover or focus.
- **Do** give elements room: 32px card padding, generous section spacing, one clear path to the free consultation per section.
- **Do** pair Jost headings with Source Sans 3 body, and separate two headings by size, not weight.
- **Do** prefer warm surfaces (#FEFDFB page, #FAFAF8 panels) over pure white for large areas, and keep focus rings visible (focus:ring-2 focus:ring-primary).
- **Do** write descriptive alt text on every project image; the imagery carries the brand.
- **Do** show the real people: the founder and our own crew, photographed on our own job sites. A premium buyer is deciding who will be in their backyard for weeks; the About page must show them. Stock people are never acceptable; real people are required.

### Don't:
- **Don't** use clip-art service icons or stock "happy crew" photography. Use real project photos and thin line icons (strokeWidth 1.5).
- **Don't** add loud "FREE QUOTE" banners, countdown urgency, or hard-sell pricing blocks.
- **Don't** pile up badge soup: rows of trust seals, review-platform logos, or certification logos. One quiet rating line plus up to three plain-text credential lines is the ceiling, and only for credentials the business holds and can link to.
- **Don't** build crowded, busy layouts that read as a default template or a bargain operator. Restraint is the premium signal.
- **Don't** set headings bolder than Jost 600 (font-bold synthesizes past the file's range), and don't bring back a display serif; the owner rejected it as Times-like. Use size for hierarchy.
- **Don't** use a colored border-left or border-right thicker than 1px as a stripe accent; the only edge accent is the top hairline that animates in on hover.
- **Don't** use gradient text (background-clip: text); emphasize the word "Visionable" with solid Golden Marigold, as the hero already does.
- **Don't** reach for glassmorphism, a modal as the first thought, the big-number hero-metric template, or identical icon-heading-text card grids repeated down the page.
- **Don't** let Golden Marigold spread across a screen; its scarcity is what makes it mean "act."
