# JPJ Fix — Style Guide

> The canonical design + editorial system for jpjfix.com. This codifies the chosen direction (**B "Bright Studio"**) as actually built. Tokens live in [`site/src/styles/global.css`](../site/src/styles/global.css); copy lives in [`site/src/i18n/ui.ts`](../site/src/i18n/ui.ts). When code and this doc disagree, fix one to match the other — don't let them drift.
>
> Companion: [`SPEC.md`](SPEC.md) (engineering). Background: [`../research/jpjfix-design-brief.md`](../research/jpjfix-design-brief.md).

---

## 1. Brand in one line

**JPJ Fix** — custom cabinetry & carpentry (*ebanistería*), designed with you and built by hand in **Puerto Rico**, also serving the **U.S. mainland** for larger projects.

The job of the site: look *crafted and certain*, make enquiring effortless, and let the work (photography) carry the emotion. Punch above our size through restraint, not noise.

## 2. Voice & tone

**Principles**
- **Warm & plain-spoken.** Talk like a maker, not a brochure. Short sentences.
- **Confident, never boastful.** State what we do and that it lasts; don't oversell.
- **Concrete over abstract.** "Walk-in closets fitted to the inch" beats "premium storage solutions."
- **Invite, don't pressure.** CTAs are open doors ("Start your project", "Book a free consultation"), never hard-sell.

**Do** → "Designed with you and built by hand." · "You deal with the maker, not a call center."
**Don't** → "Industry-leading", "world-class", "synergy", exclamation marks, ALL-CAPS shouting.

### Bilingual rules
- **Two languages, equal care:** Spanish (`es`, default — PR-first) and English (`en`, mainland). Every visible string exists in both (see SPEC §i18n).
- **Transcreate, don't translate.** Match tone per language; don't translate word-for-word.
- **Spanish is Puerto Rican & informal.** Use **"tú"** (e.g. *"Cuéntanos de tu espacio"*), not "usted". Use PR vocabulary (see glossary). Avoid Spain-isms ("armario", "ordenador" n/a, etc.).
- **Numbers/format:** USD (`$4,500`), phone `(787) 555-0123`, `tel:+1787…`. Areas in local spelling (Bayamón, Guaynabo).

## 3. Terminology glossary (use ↔ avoid)

| English (use) | Español (usar) | Avoid |
|---|---|---|
| Custom closets | Clósets a la medida | "fitted wardrobes" (UK), "armarios" (ES) |
| Walk-in closet | Clóset walk-in / vestidor | — |
| Built-in media wall | Centro de entretenimiento (empotrado) | "media unit" |
| Home office | Oficina en casa | — |
| Kitchen (custom cabinetry) | Cocina (gabinetes a la medida) | "joinery" (UK) |
| Bathroom vanity | Vanidad de baño | "mueble de lavabo" |
| Custom storage & millwork | Almacenaje y ebanistería | — |
| Cabinetmaker / the maker | Ebanista | "carpenter" when we mean fine cabinetry |
| Custom / made-to-measure | A la medida | "a medida" (drop the "la"), "bespoke" (UK-ish) |
| Built-in | Empotrado | — |
| Free estimate / quote | Estimado / cotización gratis | — |
| Book a consultation | Agenda una cita / consulta | — |

## 4. Color

All colors are CSS variables in `:root`. **Use the token, never a raw hex** in components.

| Token | Hex | Role |
|---|---|---|
| `--bg` | `#FAF8F4` | Page background (warm off-white) |
| `--surface` | `#FFFFFF` | Cards, raised surfaces |
| `--surface-2` | `#F3EEE5` | Alt sections, trust strip, tags, pricing block |
| `--ink` | `#20302A` | Footer background (deep forest-ink) |
| `--text` | `#1F1D1A` | Primary text |
| `--muted` | `#6F6860` | Secondary text |
| `--line` | `#E6DFD3` | Borders, dividers |
| `--accent` | `#2C4A3E` | **Primary** — buttons, links, eyebrows, numerals, CTA band bg |
| `--accent-soft` | `#38604F` | Accent hover |
| `--gold` | `#C2982E` | **Decorative only** — review stars, footer brand dot |

**Rules**
- **One accent.** Deep forest is the only brand color. Don't introduce new accents per section.
- **Neutral chrome, colorful photos.** UI stays neutral so photography supplies the richness.
- **Inversion:** the final CTA band uses `--accent` background with white text; the footer uses `--ink`.
- **`--gold` is never used for body text** (fails contrast). Stars and tiny ornaments only.

**Contrast (WCAG AA):** text/bg ≈ 13:1 ✅ · accent/bg ≈ 10:1 ✅ · white/accent ≈ 11:1 ✅ · muted/bg ≈ 4.6:1 ✅ (use for secondary/large text). Re-check any new pairing at ≥ 4.5:1 (normal) / 3:1 (large/UI).

## 5. Typography

**Typeface:** **Hanken Grotesk** (one family, weights 400/500/600/700/800). Currently via Google Fonts — SPEC §perf recommends self-hosting.

| Element | Size (clamp) | Weight | Notes |
|---|---|---|---|
| `h1` | `2.3–4.4rem` | 800 | Tracking `-0.02em`; hero headline |
| `h2` | `1.8–2.8rem` | 700 | Section titles |
| `h3` | `1.15–1.4rem` | 700 | Card/step/why titles |
| Body | `1rem` | 400 | `line-height: 1.6` |
| `.lead` | `1–1.18rem` | 400 | `--muted`, `max-width: 48ch` |
| `.eyebrow` | `0.72rem` | 700 | UPPERCASE, tracking `0.18em`, `--accent` |
| `.label` | `0.68rem` | 600 | UPPERCASE, tracking `0.14em`, `--muted` |

**Rules:** one `h1` per page. Headings tight (`-0.02em`), body relaxed (1.6). Keep measure ≤ ~48ch for readable paragraphs. Eyebrow → h2 → lead is the standard section-header rhythm (`.head`).

## 6. Layout, spacing & grid

- **Container:** `.wrap` = `max-width: 1200px`, side padding `--pad` = `clamp(20px, 5vw, 64px)`.
- **Section rhythm:** `.section` = vertical padding `clamp(64px, 9vw, 128px)`. Use `style="padding-top:0"` to butt two related sections (existing pattern).
- **Grids:** services `repeat(3,1fr)`, work `repeat(3,1fr)`, why `repeat(4,1fr)`, process `repeat(5,1fr)`, quotes `repeat(2,1fr)`.
- **Breakpoints:** `900px` (nav collapses to burger; all multi-col grids → 1 col; hero stacks, image first) and `600px` (work cards go landscape). Mobile-first additions should follow these.

## 7. Shape, depth & texture

- **Radii:** `6px` small controls (lang toggle) · `8px` buttons & inputs · `14px` cards & photos · `18px` pricing block · `20px` tags (pill).
- **Borders:** `1px solid var(--line)` for cards/dividers; `1.5px` for buttons/inputs.
- **Shadow:** used sparingly — card hover only: `0 16px 36px -18px rgba(44,74,62,.4)`.
- **Grain:** subtle SVG noise (`--grain`) overlays photo placeholders at 6% — keeps flat color from looking dead. Real photos won't need it.

## 8. Components

Reuse these before inventing new ones. (Markup + classes in `site/src/components/`.)

| Component | Class(es) | Use for |
|---|---|---|
| Buttons | `.btn` + `--solid` / `--ghost` / `--light` | Solid = primary action; ghost = secondary; light = on dark/CTA bg |
| Section header | `.head` (eyebrow + h2 + optional lead) | Top of every section |
| Service card | `.svc` (number, h3, desc, link) | Service/feature grids |
| Project card | `.proj` (`.ph`, h3, `.label`, `.tags`) | Portfolio/work |
| Tag | `.tag` | Project metadata pills |
| Trust strip | `.trust` / `.trust__row` | Social proof band under hero |
| Why item | `.why__item` (forest top-border) | Value props |
| Process step | `.step` (auto-numbered via counter) | Numbered how-it-works |
| Quote | `.quote` | Testimonials |
| Pricing block | `.pricing` | Transparent-pricing callout |
| CTA band | `.cta` | Full-width accent conversion band |
| Photo placeholder | `.ph` + `--1…--6` + `.ph__tag` | Stand-in for real images |

**Buttons:** label is a verb + arrow ("Start your project →"). Primary action repeats down the page (hero, pricing, CTA). Phone is always reachable in the header.

## 9. Motion

- **Reveal-on-scroll:** elements with `.reveal` fade up (`opacity 0→1`, `translateY(22px)→0`, `0.7s`) via IntersectionObserver in `Base.astro`. Add `.reveal` to new section blocks.
- **Hover:** cards lift `-4px`; buttons shift background; links → accent. Keep transitions `0.2–0.3s`.
- **Restraint:** no autoplay, parallax, or attention-grabbing loops. Motion confirms, never distracts.
- **`prefers-reduced-motion`** is respected (reveal disabled). Any new animation must honor it.

## 10. Photography & imagery 🔴

The single biggest lever. Placeholders (`.ph`) mark every slot; replacing them with a real shoot is what makes either direction sing.

**Art direction**
- Lived-in, styled, **natural light**; real PR homes. Never sterile showroom.
- **Detail crops** (grain, joints, hardware, hinges) to prove craftsmanship.
- **Process & maker shots** (hands, bench, workshop) for the About/maker section.
- One photographer, one grade. Shoot landscape + portrait + tight-crop per project.

**Technical (see SPEC §perf)**
- Aspect ratios in use: hero (free/tall), work cards `4/5` (→ `4/3` on mobile), maker `1/1`.
- Export **AVIF + WebP**, responsive `srcset`, lazy-load below the fold, set width/height to avoid layout shift.
- **File naming:** `project-area-subject.jpg` → e.g. `condado-walnut-closet-01.jpg`.
- **Alt text is bilingual & descriptive** (pulled from `ui.ts`): *"Walk-in closet in walnut, Condado"* / *"Clóset walk-in en nogal, Condado"* — not "image1".

## 11. Iconography

Currently minimal Unicode (`☎`, `★`, `·`). If icons expand, adopt **one** library (e.g. Lucide), inline as SVG, `1.5px` stroke, `currentColor`, with `aria-hidden="true"` when decorative. Don't mix icon sets.

## 12. Logo / wordmark

Placeholder is text `JPJ·Fix` (the `·` is `--accent`, or `--gold` in the footer). A real wordmark is a launch to-do (SPEC §DoD). Keep it simple, legible at 24px, and works in one color on light **and** dark (`--ink`) backgrounds.
