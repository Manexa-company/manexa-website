> **Note (12/11/2026)** : proposition initiale (Astro). Le site a ensuite été construit avec **Next.js** à la demande du client, avec le même design et le même storyboard. Voir README.md.

# Manexa website — proposal (for approval)

Hero preview: `proposal/hero.html` (open in a browser; `?lang=ar` for Arabic).
Screenshots: `hero-fr-desktop.png`, `hero-ar-desktop.png`, `hero-fr-mobile.png`, `hero-ar-mobile.png`.

## 1. Stack and dependencies

| Need | Choice | New dependency? |
|---|---|---|
| Site | Astro 7.4 (static output) + TypeScript, plain CSS with custom properties | listed |
| Scroll animation | GSAP 3.15 + ScrollTrigger, Lenis 1.3 wired to ScrollTrigger | listed |
| Fonts | Astro's built-in **Fonts API** downloads Cairo 700/800 and Tajawal 400/500/700 from Google Fonts at build time, self-hosts them, subsets them (latin + arabic) and adds preload links | no (ships with Astro) |
| AVIF/WebP images | `astro:assets` `<Image>` / `<Picture>` (uses `sharp`, which ships with Astro) | no |
| sitemap.xml, robots.txt | small Astro endpoints in the project | no (no `@astrojs/sitemap`) |
| OG images 1200×630 | one HTML template per page rendered to PNG by `tools/og.mjs` (headless Chrome, Node's built-in WebSocket), committed to `public/og/` | no |
| Review screenshots | `tools/shoot.mjs` (same technique, already used for the hero shots) | no |

JS budget on the home page: GSAP core ≈ 27 KB gz + ScrollTrigger ≈ 18 KB + Lenis ≈ 4 KB + our scripts ≈ 20–30 KB → **≈ 75 KB gz** (target < 120 KB). Section scripts load only on the pages that use them.

## 2. File structure

```
manexa_website/
├─ astro.config.mjs            # static output, i18n routing (fr default, /ar/), fonts, site URL
├─ package.json  tsconfig.json
├─ public/
│  ├─ favicon.svg  og/*.png  downloads/ (optional local trial files)
├─ tools/
│  ├─ shoot.mjs                # review screenshots (desktop/mobile, FR/AR, scroll positions)
│  ├─ og.mjs                   # generates public/og/*.png from src/og/template.html
│  └─ todos.mjs                # builds the TODO checklist appended to the README
├─ src/
│  ├─ assets/brand/manexa-logo.png      # your reference PNG
│  ├─ assets/software/                  # real screenshots later (replace the HTML mockups)
│  ├─ config/
│  │  ├─ site.ts               # domain, phone, WhatsApp, email, socials, legal identity,
│  │  │                        # META_TECH_PROVIDER_STATUS, legal update dates, analytics hook
│  │  └─ software.ts           # trial downloads (falls back to WhatsApp while "TODO")
│  ├─ i18n/
│  │  ├─ fr.json               # all French copy
│  │  ├─ ar.json               # all Arabic copy ("À relire")
│  │  └─ index.ts              # t(), localized paths, alternate-language URL of the same section
│  ├─ layouts/
│  │  ├─ Base.astro            # <html lang dir>, SEO head, hreflang, canonical, JSON-LD, header/footer
│  │  └─ Legal.astro
│  ├─ components/
│  │  ├─ brand/Logo.astro              # SVG mark with IDs: sq-tl sq-tr sq-bl sq-br, bar-*, dot
│  │  ├─ brand/SquareCluster.astro     # small corner squares
│  │  ├─ brand/SegmentDivider.astro    # coloured segmented line
│  │  ├─ brand/PixelBand.astro         # band of squares that lights up → gathers into the logo
│  │  ├─ ui/Button.astro  ui/WhatsAppLink.astro  ui/CopyPhone.astro  ui/PauseButton.astro
│  │  ├─ demo/AppWindow.astro  demo/StepPills.astro  demo/Cursor.astro   # scripted product demos
│  │  ├─ demo/Ticker.astro             # "Exemples d'activité" strip (labelled illustration)
│  │  ├─ mockups/PhoneChat.astro  mockups/PosWindow.astro  mockups/AtelierWindow.astro  mockups/PaymentsWindow.astro
│  │  ├─ home/Hero.astro  Vision.astro  Services.astro  ServiceCard.astro  Software.astro
│  │  │  Assistant.astro  Requirements.astro  HowWeWork.astro  WhoWeHelp.astro  FinalCta.astro
│  │  ├─ Header.astro  Footer.astro  LangSwitch.astro  ContactForm.astro
│  ├─ scripts/
│  │  ├─ motion.ts             # Lenis + ScrollTrigger setup, gsap.matchMedia (desktop/mobile/reduced), cleanup
│  │  ├─ home/*.ts             # one file per section timeline
│  │  ├─ demo.ts  ticker.ts  countup.ts  contact-form.ts
│  ├─ styles/ tokens.css  base.css  blueprint.css
│  └─ pages/
│     ├─ index.astro  logiciels.astro  assistant-ia.astro  contact.astro
│     ├─ mentions-legales.astro  confidentialite.astro  conditions.astro  suppression-des-donnees.astro
│     ├─ 404.astro  sitemap.xml.ts  robots.txt.ts
│     └─ ar/ (same pages, same slugs, rendered from the same components with lang="ar")
└─ README.md (French, with the generated TODO checklist)
```

URLs keep the French slugs in both languages (`/ar/logiciels/`), so the language switch maps 1:1 and keeps the section anchor (`#services` → `/ar/#services`).

## 3. Global motion system

- **No-JS / reduced motion = final state.** Every section is fully laid out in HTML/CSS. JavaScript only *adds* "from" states (`gsap.from`, `fromTo`), so nothing is hidden waiting for a script. With `prefers-reduced-motion: reduce`: no Lenis, no pins, no scrub; elements show their final state and get at most a 200 ms fade.
- **Breakpoints** via `gsap.matchMedia()`: desktop ≥ 768 px (pins, scrubs, horizontal track); mobile < 768 px (short pins only for Vision and the Assistant phone, stacked cards, scroll-snap carousels); reduced motion overrides both.
- **Only `transform` / `opacity`** are animated. SVG lines "draw" with `stroke-dashoffset`, which is also compositor-friendly.
- **RTL:** a `dir` multiplier (`x * (rtl ? -1 : 1)`) applied to every horizontal move, horizontal track reversed, logical CSS properties everywhere. **Exception: the logo itself never mirrors** (it's a brand mark), so labels around it use physical sides. That bug showed up in the first Arabic screenshot and is fixed.
- **Auto-play elements** (demos, ticker): visible pause button, paused when off-screen (IntersectionObserver), off when reduced motion is set.
- **Signature motifs:** blueprint frame (centred 1200 px column, 1 px light borders), graph-paper behind mockups, corner square clusters, segmented divider whose segments slide in, and the pixel band.

## 4. Scroll storyboard (home)

The **persistent logo**: one SVG mark (`#hero-mark`) is the actor of sections 4.1 → 4.3. On desktop it stays in a pinned stage and is handed between sections with `Flip`-style transforms (it's never cloned visibly). On mobile each section has its own small copy (lighter, no cross-section travel).

| # | Section | Pin / scroll length | What moves, and when | Mobile (< 768 px) | Reduced motion |
|---|---|---|---|---|---|
| 4.1 | **Hero** | none; content height | On load (1.2 s, once): the 4 squares fly in from scattered positions (rotated, scaled 0.6) → assemble; the 4 bars draw (scale from the joint) one after another; the dot pops (overshoot). Service tags fade in last. The segmented divider slides in under the hero. | Same intro, smaller travel distances | Static logo |
| — | **Pixel band** (transition) | 60 vh, scrubbed | A full-width band of ~120 rounded squares (navy/blue/cyan/teal) lights up left→right as you scroll (RTL: right→left), then the lit squares collapse toward the centre into the 2×2 logo, which becomes the Vision actor. | Shorter band (40 squares), no collapse | Static coloured band |
| 4.2 | **Vision** | pinned, ≈ 300 vh, scrubbed | 0–15 %: the logo's bars retract, the squares break apart to the 4 corners of the stage, grey-tinted ("problems"). 15–75 %: each square in turn comes forward with its problem sentence (1 → 4); as it's "solved" it regains its colour and slides back toward the centre, and its bar redraws. 75–90 %: the logo snaps back together, dot pops. 90–100 %: the vision statement reveals line by line. | Pinned 200 vh; the sentences replace each other in one place; squares move only a little | 4 problems as a list with coloured squares, then the vision statement |
| — | **Segmented divider** | — | Segments slide in from alternating sides | same | static |
| 4.3 | **Services** | pinned ≈ 400 vh (desktop) | Start: the logo grows; each square expands into a card (shared rounded-square shape, scale/translate only). Card 1 (Visibilité, blue): phone with map search; a grey pin turns into a full business card (photos, stars, Appeler / WhatsApp); QR code draws. Card 2 (Gestion, navy): messy notebook slides into a clean table, totals count up, monthly chart draws, "Rapport mensuel" PDF pops. Card 3 (Logiciels, navy): window flips FR → AR (mirroring), a new field slides in, scanner + printer connect with drawn lines. Card 4 (WhatsApp, cyan): salon chat appears message by message. Checklist items tick in; objective highlighted. End: cards shrink back to 4 squares, bars draw, line « Quatre services, une seule équipe qui les connecte. » | Stacked cards; each illustration plays once when it enters (no pin); checklists static | Cards in final state; illustrations show their end frame |
| — | **Pixel band (short)** | 40 vh | Quick version as transition into products | hidden | static |
| 4.4 | **Logiciels** | pinned, horizontal track (3 panels ≈ 300 vh) | Track slides horizontally (RTL reversed). In each panel a **scripted demo** (app window + animated cursor + step pills that fill like progress bars, pause button): POS = scan → add to ticket → payment → receipt prints; Atelier = order → materials → production steps → invoice; Payments = installment plan → payment received → reminder sent. Download buttons + version / platform / size from `software.ts`. | Swipe cards (`scroll-snap`), demo auto-plays only for the card in view | Panels stacked vertically, demos show the last step, pills static |
| — | **Activity ticker** | none | Continuous strip of example events + one big monospace number card, clearly labelled « Exemples d'activité », pause button | same, slower | static row |
| 4.5 | **Assistant** | pinned phone ≈ 300 vh, scrubbed | Tabs (WhatsApp / Messenger / Instagram, text + generic icons) restyle the phone. Conversation scrubs message by message (5 steps; FR subtitles under the phone on the French page). At step 5 a second, smaller phone slides in with « Nouveau client à rappeler ». The 3 points beside the phone appear one per stage. After unpin: the "how it works" diagram draws its arrows (message → assistant → 4 outcomes). | Short pin (150 vh) for the chat; points and diagram below, drawn on enter | Full conversation visible, diagram drawn |
| 4.6 | **Activer l'assistant** | none | Checklist ticks itself item by item (≈ 120 ms apart) when it enters | same | ticked |
| 4.7 | **Comment nous travaillons** | none (scrub over its own height) | A line draws through the 4 steps; each step's number square fills as the line reaches it (RTL: right→left) | vertical line | drawn |
| 4.8 | **Qui nous aidons** | none | 7 line icons light up in sequence (stroke colour → cyan, one by one) | 2-column grid, same effect | lit |
| — | **Pixel band → logo** | 50 vh | Squares light up and gather into the logo that sits in the CTA band | short | static |
| 4.9 | **CTA + footer** | none | Navy band, logo already assembled, bars glow once; phone with copy button; footer static | same | static |

Counters (monospace, accent colour) are used only for real figures: « 4 services », « 3 logiciels », « 3 langues ».

## 5. Decisions taken by default (tell me if you disagree)

1. **Arabic URLs** reuse the French slugs under `/ar/` (`/ar/logiciels/`), simpler for the language switch and for Meta (stable URLs).
2. **Hero layout:** text on the left, logo on graph paper on the right (mirrored in Arabic); on mobile the logo panel sits under the text, so the headline is the first paint (good for LCP).
3. **Service labels on the hero logo**: Visibilité · Gestion · Logiciels · Clients (short names; full names in section 4.3).
4. **Fictional business for the assistant demo**: « Centre Auditif El Amel » (hearing centre, Sétif), with prices marked as an example.
5. **Wordmark:** "Manexa" set in Cairo 800 next to/under the SVG mark (your PNG uses a different bold sans; if you want the exact wordmark, send the font name or an SVG and I'll vectorise it).

## 6. Open questions

- Do you have the **exact wordmark** font, or should Cairo 800 be the official website wordmark?
- **Domain** to use in `site.ts` (needed for canonical URLs, sitemap and OG), e.g. `manexa.dz`?
- Any **email / city / social links** you already know (otherwise they stay `TODO`).
