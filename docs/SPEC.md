# JPJ Fix — Engineering Spec

> How the site is built and how to extend it without breaking conventions. Companion to [`STYLE-GUIDE.md`](STYLE-GUIDE.md) (design/brand). Keep this in sync with the code.

---

## 1. Stack

- **Astro** (static output) — content-first, ships ~zero JS by default. Site code in [`../site/`](../site/).
- **Bilingual** via Astro's built-in i18n: `es` (default, Puerto Rico) + `en` (US mainland).
- **No UI framework** — plain `.astro` components + one global CSS file. Add a framework only if a feature truly needs client interactivity.
- **GTM** (`GTM-59LL4XNR`) carried over from the original page, in `Base.astro`.
- **Node** ≥ 20 (developed on 26). **npm**.

## 2. Repo layout

```
jpjfix.com/
├─ site/             ← the website (Astro). The real product.
├─ web/              ← legacy "Coming Soon" (current live page). Leave until cutover.
├─ prototypes/       ← static HTML prototypes (A & B) + previews. Reference only.
├─ research/         ← market research, top-5 teardowns, design brief.
├─ docs/             ← this spec + style guide (source of truth going forward).
└─ Makefile          ← make setup|dev|build|serve|prod|clean
```

## 3. `site/` structure

```
site/
├─ astro.config.mjs        # site URL, i18n, redirects
├─ tsconfig.json
├─ src/
│  ├─ i18n/
│  │  ├─ ui.ts             # ALL copy (es + en). Single source of text.
│  │  └─ utils.ts          # getLangFromUrl, tr(lang), switchLangPath
│  ├─ styles/global.css    # design tokens + every component style
│  ├─ layouts/Base.astro   # <head>, fonts, GTM, SEO/hreflang, reveal/nav JS
│  ├─ components/
│  │  ├─ Header.astro       # nav + EN/ES toggle + phone + CTA
│  │  ├─ Home.astro         # homepage sections, driven by ui[lang]
│  │  └─ Footer.astro
│  └─ pages/
│     ├─ es/index.astro     # /es/   (default locale)
│     └─ en/index.astro     # /en/
```

**Routing:** `astro.config.mjs` sets `i18n.defaultLocale: 'es'`, `locales: ['es','en']`, `routing.prefixDefaultLocale: true`, and `redirects: { '/': '/es/' }`. Both locales are prefixed (`/es/`, `/en/`); `/` redirects to `/es/`.

## 4. Commands

Use the root **Makefile** (wraps `site/`):

| Command | Does |
|---|---|
| `make setup` | `npm install` in `site/` |
| `make dev` | dev server + HMR → `localhost:4321` |
| `make build` | static build → `site/dist/` |
| `make serve` | preview an existing build |
| `make prod` | fresh build, then serve |
| `make clean` / `clean-all` | remove `dist/`+`.astro/` / also `node_modules/` |

`dev`/`build` auto-install deps if missing.

## 5. i18n architecture (the core convention)

**All visible text lives in `src/i18n/ui.ts`**, an object keyed by locale with an **identical shape** for `es` and `en`:

```ts
export const ui = {
  en: { nav: {...}, hero: {...}, services: { items: [...] }, ... },
  es: { nav: {...}, hero: {...}, services: { items: [...] }, ... },
};
```

Components receive a `lang` prop and read `ui[lang]`:

```astro
---
import { ui } from '../i18n/ui';
const { lang = 'es' } = Astro.props;
const t = ui[lang];
---
<h2>{t.services.h2}</h2>
{t.services.items.map((s) => <h3>{s.title}</h3>)}
```

**Rules**
1. **Never hardcode user-facing text in markup.** Add a key to `ui.ts` (both locales) and reference it.
2. **Keep `es` and `en` shapes identical.** A key in one must exist in the other. (Missing keys = silent gaps.)
3. **Default to `es`.** New content lands in Spanish first, English mirror required before merge.
4. The **language toggle** is a server-rendered `<a>` (`switchLangPath`) — swaps the locale segment, no client JS, no flash.

## 6. How to extend

**Add a service / project / testimonial / nav item** → edit the relevant array/object in `ui.ts` (both locales). No markup change needed; components map over the data. (Project card photo classes cycle `ph--3/2/5`; extend `workPh` in `Home.astro` if adding more.)

**Add a new section** → build a section block in `Home.astro` (or a new component), drive text from `t`, reuse existing classes/tokens, wrap blocks in `.reveal`. Add new styles to `global.css` using tokens.

**Add a new page (e.g. a service detail)** — Phase 2 pattern:
```
src/pages/es/servicios/closets.astro
src/pages/en/services/closets.astro
```
```astro
---
import Base from '../../../layouts/Base.astro';
import Header from '../../../components/Header.astro';
import Footer from '../../../components/Footer.astro';
const lang = 'es';
---
<Base lang={lang} title="..." description="...">
  <Header lang={lang} />
  <main id="main"> … </main>
  <Footer lang={lang} />
</Base>
```
Keep an `en` mirror, add nav/footer links in `ui.ts`. **Known limitation:** `Base.astro` currently hardcodes `hreflang` alternates to the home routes. Before shipping subpages, generalize it to accept a `path`/`alternates` prop (or derive from `Astro.url`) and add per-page `title`/`description` props. (Tracked in §11.)

**Add a locale (future)** → add to `locales` in config, add a top-level key in `ui.ts`, add `src/pages/<locale>/`, extend `switchLangPath`/toggle to cycle > 2 languages.

## 7. CSS conventions

- **Tokens only.** Use `var(--token)`; never raw hex/spacing in components (see STYLE-GUIDE §4–7).
- **One global stylesheet** (`global.css`) holds tokens + component classes. Co-locate truly one-off styles as scoped `<style>` in a component; promote to global when reused.
- **Class naming:** BEM-ish — `.block`, `.block__element`, `.block--modifier` (e.g. `.nav__links`, `.btn--solid`). Match the existing vocabulary.
- **No magic numbers.** Reuse the radius/spacing scale. New tokens go in `:root`.
- **Responsive:** mobile-first additions; respect the `900px`/`600px` breakpoints already in use.
- Inline `style=""` only for trivial layout nudges (e.g. `padding-top:0`), never for color/type.

## 8. Accessibility (target: WCAG 2.1 AA)

- **Landmarks:** one `<header>`, `<main id="main">`, `<footer>`; skip-link is in `Base.astro`.
- **One `<h1>` per page**; don't skip heading levels.
- **Focus:** visible `:focus-visible` outline defined globally (white on dark surfaces). Don't remove outlines.
- **Contrast:** ≥ 4.5:1 text / 3:1 large+UI. `--gold` is decorative only.
- **Motion:** `prefers-reduced-motion` disables reveals — honor it in any new animation.
- **Lang:** `<html lang>` is set per route; the toggle carries `hreflang`. Keep mixed-language fragments wrapped with their own `lang` if ever needed.
- **Images:** every real image needs descriptive **bilingual** `alt` (from `ui.ts`); decorative images get `alt=""`.
- **Forms:** every input has a `<label>` or `aria-label` (see Footer newsletter); the real contact form must label all fields and show errors in-language.
- **Targets:** interactive elements ≥ 44px tap target on mobile.

## 9. SEO

- **Titles/descriptions** per locale from `ui[lang].meta`. Pattern: `Brand — Service & benefit in Place`.
- **hreflang:** `es`, `en`, `x-default`(→es) emitted in `Base.astro`. (Generalize for subpages — §6/§11.)
- **`og:locale`** set per lang (`es_PR` / `en_US`).
- **Canonical:** add a self-referential canonical per page when subpages land.
- **Structured data (add):** `LocalBusiness` JSON-LD with PR address, geo, phone, hours, `areaServed` (PR + mainland), `sameAs` (social). Example to add in `Base.astro` or a `<SeoJsonLd>` component.
- **Sitemap & robots (add):** `@astrojs/sitemap` integration + `robots.txt` allowing all and pointing to the sitemap.
- **Local SEO (Phase 2):** per-language *areas-served* pages (San Juan, Dorado, Guaynabo, Bayamón, Ponce…), Google Business Profile, NAP consistency.

## 10. Performance (budget)

Targets: **LCP < 2.5s, CLS < 0.1, INP < 200ms** on 4G/mid mobile.
- **Images:** the heaviest payload — use Astro `<Image>`/`<Picture>` (AVIF+WebP, responsive `srcset`), `loading="lazy"` below the fold, explicit dimensions (no CLS), compress.
- **Fonts:** self-host **Hanken Grotesk** via `@fontsource-variable/hanken-grotesk`, `font-display: swap`, preload the weight used in the hero. (Currently Google Fonts `<link>` — upgrade before launch.)
- **JS:** keep near-zero. Current client JS is a tiny inline reveal/nav script. Don't add framework runtime for static content.
- **CSS:** one small global sheet — fine. Avoid unused heavy libraries.
- Verify with Lighthouse / PageSpeed before launch.

## 11. Conversion & analytics

- **GTM** is installed; configure **GA4** through it.
- **Event names (dataLayer):** `book_consult`, `call_click`, `whatsapp_click`, `quote_submit`, `lang_switch`. Fire on the corresponding CTAs (e.g. `dataLayer.push({event:'call_click'})` on the phone link).
- **CTAs:** primary = "Book a free consultation" (Cal.com/Calendly); always-visible phone; prominent WhatsApp (heavily used in PR).
- **Integrations to wire (Phase 1):**
  - **Scheduler:** Cal.com or Calendly embed for consultations.
  - **WhatsApp:** `https://wa.me/1787XXXXXXX?text=…` (pre-filled, per-language text).
  - **Contact/quote form:** Netlify Forms or Formspree; fields incl. project type, budget band, timeline, photo upload, language; spam protection (honeypot/Turnstile); in-language success + validation.

## 12. Deployment

- **Build:** `make build` → static `site/dist/`.
- **Host:** Netlify / Vercel / Cloudflare Pages (point at `site/`, output `dist/`). Keep the `/ → /es/` redirect (config-level; add host-level redirect if needed).
- **Domain cutover:** when ready, point jpjfix.com at the new deploy; retire `web/index.html`.
- **Env/secrets:** none yet; form/scheduler keys go in host env vars, never committed.

## 13. Git & workflow

- Don't commit to `main` directly for features — branch (`feat/…`, `fix/…`), open a PR.
- Don't commit `site/node_modules`, `site/dist`, `.astro` (in `.gitignore`).
- Keep `ui.ts` changes paired across `es`/`en` in the same commit.
- Conventional-ish commit messages (`feat:`, `fix:`, `docs:`, `chore:`).

## 14. Browser support

Modern evergreen (last 2 versions of Chrome, Safari, Firefox, Edge) + iOS/Android Safari/Chrome. CSS uses `clamp()`, `:focus-visible`, `backdrop-filter`, `aspect-ratio`, `100svh` — all broadly supported; provide graceful fallbacks if a target browser lacks one.

## 15. Definition of Done

**New component/section**
- [ ] Text from `ui.ts` (both `es` + `en`), identical shape
- [ ] Tokens/existing classes used (no raw hex, no magic numbers)
- [ ] Responsive at 900/600px; `.reveal` added; reduced-motion ok
- [ ] Keyboard-focusable, visible focus, AA contrast
- [ ] Builds clean (`make build`); rendered in both locales

**New page**
- [ ] `es` + `en` versions; nav/footer links added in `ui.ts`
- [ ] `Base` given per-page title/description + correct `hreflang`/canonical
- [ ] One `h1`; descriptive bilingual `alt` on images

**Pre-launch**
- [ ] Real photography in place (no `.ph` placeholders)
- [ ] Real phone, testimonials, project names; wordmark
- [ ] CTAs wired (scheduler, WhatsApp, form) + GA4 events firing
- [ ] Fonts self-hosted; images optimized; Lighthouse ≥ 90 (perf/SEO/a11y/best-practices)
- [ ] `LocalBusiness` JSON-LD, sitemap, robots.txt
- [ ] Tested on real iOS/Android; both languages proofread by a native PR Spanish speaker
