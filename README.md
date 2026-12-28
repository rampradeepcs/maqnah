# Maqnah — Data & AI · Saudi Arabia & GCC

A redesign of [maqnah.com](https://www.maqnah.com), repositioning Maqnah as an
**AI-native data and intelligence partner** for enterprises and startups across
Saudi Arabia and the GCC.

Built with Next.js 16 (App Router), React 19, Tailwind CSS v4, Three.js and
Lenis.

```bash
npm run dev     # http://localhost:3000
npm run build
npx eslint src
```

## Sources

- **Copy** is taken verbatim from the content wireframe ("Maqnah Website
  Wireframe" v1). It lives in `src/lib/i18n/en.ts`; the wireframe's yellow
  creative notes are design direction, so they appear there as comments, not
  on the page.
- **Visual direction** comes from the brief's Figma feedback board
  (`Maqnah_Website_Brief_Oct10`, node 11-2): reference screenshots per section
  with "What I like?" notes.

```
Nav → Hero → Agentic expertise → About → What we do → Industries
→ Our work → Clients → Contact → Footer
```

## How the board's notes are carried

(R3) marks a change from the Round 3 feedback board (22 Dec 2026).

| Section | Note | Where |
| --- | --- | --- |
| Nav | Official lock-up top left, simple navigation | `components/Nav.tsx`, `ui/Logo.tsx` |
| Hero | Opens with "Homegrown in Saudi Arabia." and a small Saudi flag (28 Dec); keep the cube-wall texture; detailed 3D lens on top; two small colour graphics in the title; opacity overlay; one "See our work" button; headline sized so title, lead and button stand as tall as the lens (R3) | `sections/Hero.tsx`, `visuals/HeadlineGraphic.tsx`, `visuals/WaveGrid.tsx` |
| Metrics | Metrics in one horizontal row, large light numerals, in a frosted panel over an indigo gradient with amber and lavender glows, a dot grid and fanned lines (R3) | `sections/Agentic.tsx` |
| About | Gradient line strokes; white cards with heavy indigo icon tiles on the left; strengths in an indigo panel with amber icon tiles, ending level with the left column (R3) | `sections/About.tsx`, `visuals/GradientLines.tsx` |
| What we do | 160px racing-car collage strip after the copy, in indigo with amber for contrast; isometric indigo + amber pillar illustrations (`public/img/pillar-*.jpg`, R3) | `sections/Services.tsx` |
| Industries | One matched set of isometric illustrations (deep indigo ground, amber/peach/lavender objects), 3 × 2 (R3) | `sections/Industries.tsx` |
| Our work | Clean white cards: the product on a device in its own photoreal setting (phone at an oil field, laptop in an R&D workshop, lifted tablet layers on coral, tablet in a tractor cab, phone + watch on plinths, stage-lit laptop), each product in its own colours and typeface (only the analytics laptop stays violet + amber, by request), always visible with no scroll reveal (28 Dec), then the sector in a deep purple capsule and the story, 3 × 2 (R3) | `sections/Work.tsx` |
| Clients | Greyscale logo strip (testimonials off for now) | `sections/Clients.tsx` |
| Contact | Two columns: frosted invitation over a night sky, white form card | `sections/Contact.tsx` |
| Footer | Plain solid Maqnah indigo, thin line icons, copyright, policies | `components/Footer.tsx` |
| Generic | Geometric title face (Urbanist); mobile landing with a pinned CTA bar | `lib/fonts-en.ts`, `sections/Hero.tsx` |

The hero backdrop, `visuals/WaveGrid.tsx`, is a 40×40 wall of instanced cubes
seen from above, rippling wherever the cursor has been. Three.js loads lazily
on the client and the loop pauses when the hero scrolls away. The lens render
is a transparent cut-out (`public/img/hero-lens.webp`): the ring and glass are
opaque, the data streams and floor shadow carry soft alpha.

The old `/light` URL permanently redirects to `/` (`next.config.ts`).

## Arabic version — `/ar`

The header toggle ("العربية" / "English") links between `/` and `/ar` and
keeps the section you were on. Each is a complete, statically rendered page
in its own language, with `lang`/`dir` on `<html>`, canonical and hreflang
alternates, both in the sitemap, and its own share image (`og-ar.jpg`).

- **Dictionaries** — every string, including form labels, API messages and
  accessibility text, lives in `src/lib/i18n/en.ts` and `ar.ts`; the
  `Dictionary` type (`types.ts`) makes a missing Arabic string a type error.
  `app/(en)` and `app/ar` are two root layouts rendering the same
  `SiteShell` and `HomePage` with their dictionary.
- **Translation** — two independent translators (faithful and idiomatic),
  merged string by string, then reviewed for accuracy and for Saudi
  business style. The brand name, LinkedIn/X and technical acronyms (ERP,
  RPA, IoT, PDPL, LLMs) stay in Latin; figures use Western digits.
- **RTL** — layout mirrors through logical utilities (`ms-`, `ps-`, `start-`,
  `border-s`…); the hero veil, lens, contact sky and gradient lines flip
  with `rtl:`; arrows point the way the line reads; figures, phone numbers
  and emails stay left-to-right.
- **Type** — Alexandria (titles) and IBM Plex Sans Arabic (body); no letter
  spacing (it breaks Arabic joins), taller line heights, and roomier reveal
  masks for Arabic ascenders and descenders.
- **Form** — a hidden `locale` field makes `/api/contact` answer in the
  visitor's language, including its no-JavaScript result page.

## Design system

Everything lives in `src/app/globals.css`: tokens under Tailwind v4's `@theme`,
element styles in `@layer base`, and component classes (type scale, buttons,
pills, surfaces, reveals) in `@layer components`, so utilities always win.

- **Ground** — cool light grey `#F4F4F7`, white surfaces, lavender tint `#ECEBF8`
- **Signal** — Maqnah indigo `#3D3887`, the logo's own colour (Round 2
  feedback: every green became Maqnah blue/purple); it marks where
  intelligence is active (metrics, icons, CTAs)
- **Accent** — amber `#F2A53A`, the indigo's contrast, so the page never
  reads as one colour: the collage strip, the line-art highlights, the
  metric labels and the contact checkmarks. Fills and marks only — it is
  too light for text on white
- **Night** — `#07071A`, the contact section's sky
- **Type** — Urbanist (titles), Inter (body)
- **Logo** — the official lock-up from the brief, in `public/brand/`, in its
  own indigo and charcoal; reversed to white in the footer with a CSS filter

## Motion

Entrance work via `ui/Reveal.tsx` (`useInView`, `MaskLines`), a word-by-word
rise on the hero headline, smooth scroll via Lenis (`ui/SmoothScroll.tsx`,
which honours `scroll-padding-top` to clear the fixed nav). The pointer is the
system's own (the custom cursor was removed in Round 2).

Every animated surface honours `prefers-reduced-motion`: Lenis doesn't mount,
counters jump to their final value, the gradient lines appear drawn, and the
wave grid renders a single settled frame.

## Before launch

Marked in `src/lib/i18n/en.ts` (and so in `ar.ts`):

- `ILLUSTRATIVE` — the three "up to" metrics need Maqnah's own results behind
  them; the work stories need confirming with the project leads.
- `PLACEHOLDER` — Qudrat National's logo (a stand-in mark until the official
  file arrives; Elite International, Inzkar Tech and ZiZi Logistics use simple
  marks drawn for the site, as briefed), the phone number and mailbox, and
  the X account URL. "Privacy Policy" and "Cookie Policy" need real pages.
- **Work stories** — copy from the Round 2 feedback; confirm each with the
  project leads, and swap the illustrative UI screens for real product
  screenshots where clients allow.
- **Arabic** — have a native-speaking reviewer at Maqnah sign off the
  translation, and confirm the brand's official Arabic name (the page keeps
  "Maqnah" in Latin script until then).

## Contact form

`POST /api/contact` sends through Resend's REST API. Set:

```
RESEND_API_KEY=...
CONTACT_TO=mohsin@maqnah.com      # optional, this is the default
CONTACT_FROM="Maqnah Website <hello@maqnah.com>"
```

Without `RESEND_API_KEY` the route returns 503 and the form points the visitor
at the mailbox directly — enquiries are never silently swallowed.

## Imagery

The photographs and renders in `public/img/` were generated for this build
(Pixelcut · Nano Banana Pro and Nano Banana 2.1) to one art direction: light
grey and white, silver materials and brand-colour accents, no text or logos.
Their green accents were recoloured to indigo, blue and amber in Round 2. The
six Our work images are application UI screens, built in HTML and composited
onto generated device scenes (Figma AI); their product names and data are
illustrative. All are stand-ins until real photography and project visuals
are available. The Saudi flag (`flag-sa.svg`) is the flag-icons artwork.

Client logos live in `public/brand/clients/`: Qiddiya's official artwork,
plus the simple marks described above.

The share images (`og.jpg`, `og-ar.jpg`) are composed from the hero (lock-up,
tag, headline and lens), and the favicon set (`src/app/icon.svg`,
`favicon.ico`, `apple-icon.png`) uses the official mark in white on Maqnah
indigo.
