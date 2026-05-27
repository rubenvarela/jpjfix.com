# JPJ Fix — Website Design Brief

> A concrete design + build direction for jpjfix.com, distilled from the [66-site research](cabinet-maker-websites.md) and the [top-5 teardowns](top5-teardowns.md).
>
> **Date:** 2026-05-26 · **Status:** updated for **Puerto Rico / bilingual**. Two homepage prototypes are now built in [`../prototypes/`](../prototypes/) — open `index.html` for a side-by-side comparison.

---

## 0. Context (confirmed 2026-05-26)

The live site is a "Coming Soon" placeholder (`info@jpjfix.com`, GTM installed). Confirmed with the owner:

| # | Fact | Implication for the site |
|---|---|---|
| C1 | Custom **cabinetry / carpentry (ebanistería)** — closets, kitchens, media walls, built-ins | Content & service structure |
| C2 | **Based in Puerto Rico**; also services the **U.S. mainland** for larger projects | USD pricing, (787) phone, PR areas + mainland; US/PR terms ("custom closets", not "fitted wardrobes") |
| C3 | **Bilingual Spanish/English required** (PR is Spanish-first; mainland US is English) | EN/ES toggle on every page; likely **default to Spanish** for PR visitors, English for the mainland |
| C4 | Owner-led, **early-stage** (new brand, limited portfolio yet) | Trust-building + phased build matter |

Still worth confirming: the exact service list, whether you want a **trade/architect** funnel, and your real "from $" price bands.

---

## 1. Positioning & voice

The research is unanimous: **a small maker wins on photography, a clear path to enquiry, and confident restraint** — not on scale or flashy tech. JPJ Fix should punch above its size by looking *crafted and certain*, not loud.

- **Promise:** custom cabinetry & carpentry, designed with you and built by hand.
- **Voice:** warm, plain-spoken, confident. Borrow deVOL's `Step Inside` over a generic "View project". Avoid jargon and hard-sell.
- **Bilingual:** ship Spanish + English with an EN/ES toggle. Consider defaulting to Spanish for PR visitors (geo / `Accept-Language`) and English for the mainland. Use professional transcreation, not literal translation.
- **Differentiator to lean on (pick what's true):** in-house design + build, local + personal, transparent pricing, guarantee, materials/craft story.

## 2. Two design directions — both now prototyped ✅

Both are built and viewable in `../prototypes/`. They imply slightly different audiences.

### ▸ Direction A — "Workshop Dark"  → [`direction-a-workshop-dark.html`](../prototypes/direction-a-workshop-dark.html)
Moody, premium, craft-led. Dark warm canvas that makes timber **glow**; serif headlines; brass accent; immersive full-bleed hero. Reads high-end and differentiates instantly from typical contractor sites. *Refs: C-Made × Thomas May.*

```
Background  #16140F  (warm near-black)      Surface  #211D16
Text        #F2ECE0  (warm off-white)       Muted    #A89B86
Accent      #B0894F  (brass/ochre)          Accent-2 #6E7355 (sage)
Display     Fraunces (serif) · Body  Inter · UPPERCASE letter-spaced labels
```

### ▸ Direction B — "Bright Studio"  → [`direction-b-bright-studio.html`](../prototypes/direction-b-bright-studio.html)
Light, modern, approachable. Warm off-white, clean grotesk, deep-forest accent, split hero (text | image). Friendlier and more "local studio"; trust-forward. *Refs: Forma × Wren Valley.*

```
Background  #FAF8F4  (warm off-white)        Surface  #FFFFFF
Text        #1F1D1A   Muted #6F6860          Ink/footer #20302A
Accent      #2C4A3E  (deep forest)           Stars #C2982E (gold)
Display + Body  Hanken Grotesk (grotesk throughout)
```

**Read on the choice:** **A** maximises differentiation and looks most premium (best for design-led / higher-budget clients). **B** is more universally approachable and trust-forward, which may suit a broad PR residential + mainland audience better. Both are credible — the prototypes exist so you can *feel* it rather than decide on paper.

**Constant in both:** generous whitespace, large type, neutral UI chrome so **photography supplies the colour**, one accent, EN/ES toggle, tasteful scroll-reveal motion.

## 3. Photography direction — the #1 investment 🔴

Every weak site in the 66 failed here; every strong one nailed it. Before polishing code, **commission one proper shoot:**

- **Lived-in, styled, natural light.** Real rooms with props — never a sterile showroom.
- **Detail crops:** handles, hinges, dovetails, grain, brass — these *prove* craftsmanship (C-Made / Thomas May lean on this).
- **Process & maker shots:** hands at the bench, tools, the workshop — a moody tools shot makes a brilliant Direction-A hero.
- **Consistent treatment:** one photographer, one grade; shoot landscape + portrait + tight-crop per project.
- Interim: curate the best existing photos and reshoot priority projects first. (The prototypes use placeholder blocks exactly where these go.)

## 4. Recommended sitemap

_Every page exists in **Spanish & English** (EN/ES toggle)._

```
Home
Services  (overview)
  ├─ Custom Closets (walk-in & reach-in)
  ├─ Built-in Media Walls
  ├─ Home Offices & Studies
  ├─ Kitchens (custom cabinetry)
  ├─ Bathroom Vanities
  └─ Custom Storage & Millwork
Our Work        → individual project case studies
How It Works    (the 5-step process)
About           (story · the maker · workshop · credentials)
Trade           (architects · designers · builders)      ← if you want trade work
Journal         (blog)                                    ← Phase 2
Contact         (form · book a consult · phone · WhatsApp · map · areas served)
[Get a Quote / Start your project]  → form, later an estimator
```

## 5. Homepage wireframe (built in both prototypes)

Skeleton from Forma (proven for cabinet makers), with C-Made's services depth, Wren's trust mechanics, deVOL's photography/voice.

```
┌──────────────────────────────────────────────────────────────┐
│ HEADER (sticky)  logo │ nav │ EN/ES · ☎ (787) btn · Book consult │
├──────────────────────────────────────────────────────────────┤
│ 1. HERO   full-bleed (A) / split text+image (B)                 │
│    H1: "Custom Cabinetry & Carpentry in Puerto Rico"            │
│    sub + [Start your project]  [☎ call]                         │
├──────────────────────────────────────────────────────────────┤
│ 2. TRUST STRIP  ★ Google · licensed & insured · NKBA · 10-yr    │
├──────────────────────────────────────────────────────────────┤
│ 3. WHAT WE MAKE  6 service cards                                │
│ 4. FEATURED WORK  3 projects, image-led, tags                   │
│ 5. WHY JPJ FIX  4 value props                                   │
│ 6. HOW IT WORKS  5-step process                                 │
│ 7. TESTIMONIALS                                                 │
│ 8. THE MAKER  story + portrait/workshop                         │
│ 9. PRICING GUIDANCE  "from $X" / estimator teaser               │
│ 10. FINAL CTA BAND  "Book a free design consultation"           │
├──────────────────────────────────────────────────────────────┤
│ FOOTER  contact · AREAS SERVED (PR + mainland) · services ·     │
│         social · newsletter · legal · GTM                       │
└──────────────────────────────────────────────────────────────┘
```

## 6. Conversion strategy

- **Primary CTA everywhere:** *Book a free design consultation* → scheduler (Cal.com / Calendly embed).
- **Always-visible phone button** + **WhatsApp** — WhatsApp is heavily used in PR, so make it prominent.
- **Quote form:** project type · rooms · budget band · timeline · photo upload · language preference.
- **Pricing transparency:** "from $X" bands or a simple **estimator** (Wren) — removes the biggest custom-work anxiety and qualifies leads. *(Phase 2.)*
- **Trust signals to overcome being new:** Google/Houzz reviews, license #, general liability insurance, trade membership (e.g. NKBA), written guarantee, areas served, real photos of real work.
- **Lead magnet:** downloadable brochure / "planning your custom closet or kitchen" guide → newsletter capture.

## 7. Content & asset checklist

- [ ] **Photoshoot** (styled rooms + detail crops + workshop/maker) — 🔴 top priority
- [ ] **Spanish + English copy** for every page (transcreation, not literal)
- [ ] Logo / wordmark (currently plain text "JPJ Fix")
- [ ] 3–6 **project case studies** (brief → materials → result, + before/after)
- [ ] Service descriptions (per page)
- [ ] **5-step process** copy
- [ ] Testimonials (start collecting **Google reviews** now)
- [ ] About / founder bio + workshop story
- [ ] Credentials: license #, general liability insurance, NKBA/trade membership, guarantee terms
- [ ] **Areas served** (San Juan, Dorado, Guaynabo, Bayamón, Ponce… + mainland markets) for local SEO
- [ ] Pricing bands / estimator inputs (USD)

## 8. Build & tech recommendation

Current state: static `index.html` + Google Tag Manager. Keep it lean and fast (image-heavy site → performance = SEO).

- **Recommended: [Astro](https://astro.build/)** — static, excellent for image-heavy marketing sites; project case studies as Markdown/MDX; cheap hosting (Netlify / Vercel / Cloudflare Pages). Best balance of control, performance and cost for a dev-comfortable owner. Built-in **i18n routing** (`/es`, `/en`) suits the bilingual need. Keep GTM; add GA4. *(The prototypes are plain HTML/CSS — easy to port into Astro components.)*
- **Alternative: Framer or Webflow** — if the owner wants to edit without code; built-in CMS + localization; faster launch, higher monthly cost.
- **Avoid for now:** heavy WordPress or generic Squarespace templates — harder to hit the "crafted, differentiated" bar.
- **Measurement (GTM already in):** GA4 + events on `book_consult`, `call_click`, `whatsapp_click`, `quote_submit`, `lang_switch`.

## 9. Phased roadmap

**Phase 0 — Holding page that converts (this week).** Replace bare "Coming Soon" with a one-screen **bilingual** page: logo, one-line promise, 3–4 services, phone + WhatsApp + a simple "book a consult / register interest" form. Capture leads *now*, pre-build.

**Phase 1 — MVP launch.** Home · Services overview · Our Work (3–6 projects) · How It Works · About · Contact. Chosen direction (A/B), **bilingual EN/ES**, USD. One photoshoot live. Cal.com + form + WhatsApp + reviews. GA4 events. → *Credible, premium-feeling launch.*

**Phase 2 — Depth & SEO.** Individual **service pages** + **areas-served** landing pages (PR + mainland local SEO, in both languages) · **Journal** · **Trade** page · more case studies · **estimator** · scroll-reveal motion · brochure lead magnet.

**Phase 3 — Polish toward the ceiling.** Richer art direction & video, refined motion, reviews integrations, performance / Core-Web-Vitals tuning — closing the gap to Thomas May / deVOL.

## 10. Immediate next steps

1. **Review the two prototypes** in [`../prototypes/`](../prototypes/) — open `index.html` for side-by-side, try the **ES/EN** toggle — and **pick a direction** (A or B).
2. **Confirm** the exact service list, whether you want a **trade/architect** funnel, and real "from $" price bands.
3. **Line up photography** (or send me the best existing photos) — the single biggest lever.
4. Then I can: refine the winning direction, **port it into an Astro build** with bilingual routing, and/or ship the **Phase 0 holding page** to start capturing leads immediately.
