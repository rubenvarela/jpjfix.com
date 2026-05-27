# JPJ Fix — Documentation

Canonical guides for building **jpjfix.com**. **Read these before contributing.**

- **[STYLE-GUIDE.md](STYLE-GUIDE.md)** — design + brand: voice/tone, bilingual rules, terminology glossary, color, typography, spacing, components, motion, photography.
- **[SPEC.md](SPEC.md)** — engineering: stack, structure, i18n architecture, how to add content/pages/locales, CSS conventions, accessibility, SEO, performance, analytics, deployment, and Definition-of-Done checklists.

## Background / research (the "why")
- [../research/jpjfix-design-brief.md](../research/jpjfix-design-brief.md) — positioning, the two directions, phased roadmap.
- [../research/top5-teardowns.md](../research/top5-teardowns.md) — the 5 reference sites studied in depth.
- [../research/cabinet-maker-websites.md](../research/cabinet-maker-websites.md) — 66-site survey (+ `research/screenshots/`).

## Build & run
Root `Makefile` (`make dev` / `make build` / `make prod`) and [../site/README.md](../site/README.md).

## Source of truth
- Design tokens → [`../site/src/styles/global.css`](../site/src/styles/global.css)
- All copy (es + en) → [`../site/src/i18n/ui.ts`](../site/src/i18n/ui.ts)

If a doc and the code disagree, reconcile immediately — don't let them drift.
