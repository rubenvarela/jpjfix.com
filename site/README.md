# JPJ Fix — website (Astro)

Bilingual (Spanish default + English) marketing site for JPJ Fix, custom cabinetry & carpentry in Puerto Rico (also serving the U.S. mainland). Design: **Direction B "Bright Studio"**.

## Run

```bash
cd site
npm install
npm run dev        # http://localhost:4321  (→ redirects to /es/)
npm run build      # static output to dist/
npm run preview    # serve the built dist/
```

## Structure

```
src/
  i18n/ui.ts        ← ALL copy (es + en). Edit text here.
  i18n/utils.ts     ← locale helpers
  styles/global.css ← Direction B design tokens + styles
  layouts/Base.astro← <head>, fonts, GTM, hreflang, SEO, reveal/nav JS
  components/
    Header.astro    ← nav + EN/ES toggle + phone + CTA
    Home.astro      ← homepage sections (driven by ui[lang])
    Footer.astro
  pages/
    es/index.astro  ← /es/  (default)
    en/index.astro  ← /en/
```

Routing: `astro.config.mjs` sets i18n (`es` default, `prefixDefaultLocale`) and redirects `/` → `/es/`.

## Notes / TODO before launch
- **Photography** is the #1 lever — replace the `.ph` placeholder blocks with the real photoshoot (see `../research/jpjfix-design-brief.md`).
- Wire real CTAs: Cal.com/Calendly for "Book a consult", WhatsApp link, and a working contact/quote form (Netlify Forms / Formspree).
- Replace placeholder phone `(787) 555-0123`, testimonials, and project names.
- Phase 2: individual service pages, Our Work case studies, Journal, areas-served landing pages (per language) for local SEO.
- Hosting: deploy `dist/` to Netlify / Vercel / Cloudflare Pages. Point jpjfix.com here when ready (currently the live page is `../web/index.html`).
