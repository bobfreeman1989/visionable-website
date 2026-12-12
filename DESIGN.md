---
name: Visionable Landscaping
description: Bay Area outdoor living design and build, presented like an architecture studio at dusk.
colors:
  ink: "#131714"
  moss: "#1D2620"
  ivory: "#F3EFE8"
  sand: "#EAE5DB"
  stone2: "#E4DED3"
  bronze: "#B8935A"
  bronze-ink: "#7A5C2C"
  text: "#161916"
  muted: "#5B574F"
  muted-dark: "#A7A296"
  body-dark: "#B4AFA3"
typography:
  display:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(3.25rem, 9vw, 9rem)"
    fontWeight: 300
    lineHeight: 0.94
    letterSpacing: "-0.02em"
  h1:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(3rem, 7.4vw, 7.25rem)"
    fontWeight: 300
  h2:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(2.4rem, 5.2vw, 5.25rem)"
    fontWeight: 300
  statement:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "clamp(1.85rem, 3.4vw, 3.15rem)"
    fontWeight: 300
  title:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: "1.5rem–2rem"
    fontWeight: 400
  body:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "15px–17px"
    fontWeight: 400
    lineHeight: 1.65
  eyebrow:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 600
    letterSpacing: "0.26em"
rounded:
  everything: "0"
  pill-avatars-only: "9999px"
---

# Design System: Visionable Landscaping · Nocturne

## 1. Overview

**Creative North Star: "The studio at dusk."** The site reads like a landscape architecture practice, not a contractor. Large, light serif headlines over real project photography; a deep ink-green night tone for the dramatic moments; warm ivory for reading; one bronze accent for the action that matters. Persuasion is done by photographs, space and restraint.

The strategic line is unchanged from PRODUCT.md: a premium homeowner should finish a page thinking "these people have taste and will get it right." Every rule below serves that.

Rejected, as before: clip-art icons, stock people, "FREE QUOTE" banners and countdowns, badge soup, crowded template grids. New in this system: no rounded cards, no drop shadows, no coloured pill tags.

## 2. Colour

| Token | Hex | Use |
|---|---|---|
| `ink` | #131714 | Night sections: hero overlays, before/after, galleries, CTA, footer, contact panel |
| `moss` | #1D2620 | Second night tone: process, journey. Never next to `ink` without a photo between |
| `ivory` | #F3EFE8 | Page ground and reading surface |
| `sand` | #EAE5DB | Quiet bands: FAQ, nearby cities, related reading |
| `bronze` | #B8935A | The primary button fill, eyebrows and numerals on ink. Fill colour only on light grounds |
| `bronze-ink` | #7A5C2C | Bronze for text on light grounds (5.4:1 on ivory): eyebrows, numerals, arrows, links in prose |
| `text` | #161916 | All body and heading text on light grounds; the dark button fill |
| `muted` | #5B574F | Secondary text on light (6.3:1 on ivory) |
| `muted-dark` / `body-dark` | #A7A296 / #B4AFA3 | Secondary text on ink |

**The Bronze Rule.** Bronze means "act now" on dark grounds: one bronze button per view, plus eyebrows and step numerals. On light grounds the action is the ink button; bronze appears only as `bronze-ink` text. If bronze covers more than a sliver of the screen, the screen is wrong.

**Legacy names.** `primary`, `accent`, `surface` still exist in `tailwind.config.ts`, remapped into this palette so older markup cannot fall back to the old green and marigold. Do not use them in new work.

The logo keeps its own colours: `logo.png` on light grounds, `logo-white.png` on ink.

## 3. Typography

- **Display and headings:** Cormorant Garamond 300 (400 for small titles), self-hosted in `public/fonts` and declared in `globals.css`. Hierarchy comes from size, never weight. Italic is the emphasis device: one phrase per headline ("See it before *it's real.*").
- **Body and UI:** Manrope (variable, self-hosted).
- **Eyebrows:** Manrope 600, 11px, 0.26em tracking, uppercase, above every section title. `.eyebrow` on light, `.eyebrow-dark` on ink.
- **Classes:** `.t-display` (home hero, index page titles), `.t-h1` (sub-page heroes, CTA titles), `.t-h2` (section titles), `.t-h3`, `.t-statement` (the one big sentence a section opens on), `.t-title`.
- All-caps only for eyebrows, labels and buttons.

## 4. Space, lines and depth

- Container: `.container-x` (max 82rem, 20 / 32 / 64px gutters). Sections: `.section-y` (64 / 96 / 144px).
- Structure comes from **hairlines** (`border-ink/15`, `border-ivory/15` on dark), not boxes. Lists, FAQs, facts and steps are hairline-divided rows.
- No shadows, no rounded corners. Depth comes from photography and from the ink / ivory alternation.
- Images sit in `bg-sand` (or `bg-moss` on ink) frames so they never flash white while loading.

## 5. Components

- **Buttons** (`globals.css`): `.btn-bronze` (primary on dark), `.btn-ink` (primary on light), `.btn-ghost` (secondary on dark), `.btn-outline`. 52px tall, square, uppercase 12px. `.link-line` for text links with an arrow.
- **Nav** (`components/Nav.tsx`): fixed. `tone="dark"` floats transparent over a photo hero and turns ivory after 24px of scroll; `tone="light"` is ivory from the start and adds its own spacer. Five links: Work, Services, Studio (/about), Reviews, Journal. Phones get a full-screen ink menu.
- **Heroes:** `Hero` (home, full-bleed dusk photo), `PageHero` (sub-pages with a photo; facts strip, caption, bronze CTA), `PageHeader` (index pages that open on words: Services, Portfolio, Areas, Reviews, Journal).
- **Closing calls to action:** `CtaImage` (dusk photo, bronze button) or `CtaPlain` (ivory, ink button). Pages that end in the consultation form use `ContactCTA` instead — never both.
- **ContactCTA:** ink panel (title, three steps, founder, contact details) beside the form on ivory. Form logic, fields and analytics are unchanged from before the redesign.
- **Accordion:** hairline rows, serif questions; answers stay in the HTML for crawlers.
- **Section vocabulary:** `SectionHead`, `AlternatingFeatures`, `PhotoGallery` (big-first rhythm at five photos or more, equal pairs below that; `dark` variant), `RelatedCards`, `BeforeAfter` (ink section, drag slider), `Process` (moss, four steps), `Testimonials` (one large verbatim pull quote plus the featured reviews in a swipe row).

### Section reuse

| Section | Lives on | Never on |
|---|---|---|
| `Process` | Home, Services index | Detail pages |
| `Testimonials` | Home, About, city pages | — |
| `BeforeAfter` | Home, service pages, Portfolio | City pages |
| `ContactCTA` | Service, city, case study, Reviews, Contact | Home, index pages (they close on `CtaImage` / `CtaPlain`) |

## 6. Photography

- Real projects only, our own crew. No stock people, ever.
- All site photos carry one light grade: gentle white balance, highlights held back, a soft S-curve, calmer greens (turf toward olive) and calmer skies. Dusk shots keep their warmth. Before and after pairs get the same treatment so comparisons stay fair.
- Retouching is tonal only. Nothing is added to or removed from a photo: the yard shown is the yard built.
- A caption names what is in frame. A city is only named when the project is in that city (`gallery.ts` is the source).

## 7. Motion

CSS first; one feel (`cubic-bezier(0.22, 1, 0.36, 1)`, 0.3–0.7s). The hero photo comes up from dim once and drifts on scroll; images scale 3% on hover; the service list crossfades its photo on hover after a 90ms delay; the nav settles from transparent to ivory. Nothing loops. `prefers-reduced-motion` turns all of it off.

## 8. Mobile

Most first visits are on a phone. Check every visible change at 390px.
- Headlines scale with `clamp()`; nothing is set below 15px for body copy.
- Touch targets are at least 44px.
- The sticky ink contact bar (call + book) appears after the first screen, steps aside over the form and the footer, and never shows on /contact.
- Lists of links are text rows, not photo cards. Long photo sets go two-up.

## 9. Claims

Everything in PRODUCT.md and site-context.md §7 still holds: only real credentials (CSLB #1101860, Techo-Pro, NDS) as plain text, reviews verbatim with their platform, review counts from `content/reviews.ts`, no lifetime warranties, no invented figures.
