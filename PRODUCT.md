# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary, now: developers and technical peers, for example someone arriving from GitHub, a conference contact, or another developer curious about Dominik's work. They scan to see what he builds, how carefully, and with what taste.

Secondary, later: owners of small and medium businesses (KMU) in Lower Austria, once Dominik moves toward freelancing. They are non-technical and read in German. The site should already be credible for them, but it is not optimized for them yet.

## Product Purpose

This is the personal site and software developer portfolio of Wagner Dominik, a software developer from Loosdorf bei Melk, Lower Austria. It shows his own projects (live demos plus source code) and his photography. Success means a developer leaves knowing what he builds and thinking it is made with care, and has an easy way to reach him by email or GitHub.

## Positioning

He is a working developer who builds small, finished, useful web apps in his own time (a recipe-card maker, a focus timer) and photographs everyday things with one-word German compound-noun titles. The authored voice (Austrian, dry, observant) is something a template portfolio cannot copy.

## Operating Context

- Static Hugo site hosted on GitHub Pages at wagnerdominik.at.
- Bilingual: English is the default at `/` and German is at `/de/`, using Hugo i18n with hreflang tags. English stays the default.
- Pages: home (projects plus a photo teaser), `/photos/` (the full gallery with a popup dialog), the Impressum (§ 25 MedienG, required), and 404.
- Project demos are hosted separately on subdomains or subpaths.

## Capabilities and Constraints

- **NDA (binding):** the site must never say he is available, open to work, for hire or offering services. That rules out hire-me CTAs, pricing, service lists, availability badges, and words like "Anfragen" or "Kontakt aufnehmen" used as a pitch. The contact is the plain email address.
- His current employer and role **may** be named. The exact wording is still open, and Dominik must supply it. Do not infer it.
- No client or employer project work may be shown. Only his own projects appear.
- Photos are resized through Hugo's image pipeline (`static/images` is mounted as `assets/photos`). Never ship the originals.
- Fonts are self-hosted. No third-party requests (Austrian/GDPR expectations).
- Light theme only; there is no dark mode. Reduced motion is respected.

## Brand Commitments

- Name: "Wagner Dominik" (surname first, the Austrian form). The greeting is "Servus".
- The photography is a personal thread. It keeps its own page and the German compound-noun titles.
- The palette is pinned by Dominik: earthy red, green and beige tones.
- Slow living is a **design mood**, not a claim. It shapes pace, space and feel, but the copy does not talk about slow living.

## Evidence on Hand

- Projects: `data/portfolio.json` has 8 entries: lurk (2026), DealGauge (2026), BiteCraft (2026), Betweiss (2026), Nocmar (2025), Maze generator (2018), Colorgame (2018) and Evolution (2017). Each has a source URL, a screenshot in `assets/images/` and EN/DE text; all but lurk, DealGauge and Betweiss also have a demo URL.
- Photos: `data/photos.json` lists 19 photos (2023–2026), with titles and dates.
- The hand-drawn "W" logo stroke (SVG path in `layouts/partials/site-hero.html`).
- Absent and must not be invented: testimonials, client logos, years of experience, a skills or tech-stack list, a CV or timeline, and any portrait.

## Product Principles

1. Show the finished thing. A working demo beats a description.
2. Care is visible in the details, not claimed in the copy.
3. Personal before promotional. Nothing on the site sells.
4. German and English are equal citizens, not a translation afterthought.
5. Light on the wire. Pages stay fast on rural mobile connections.

## Accessibility & Inclusion

- Keyboard-reachable everything (the photo dialog is already native `<dialog>`).
- Visible focus.
- Reduced-motion fallbacks.
- WCAG AA contrast.
