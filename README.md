<p align="center"><img src=".github/banner.svg" width="100%" alt="Arka: a turning sun"></p>

<h1 align="center">Arka</h1>

<p align="center"><b>The website of a small software studio — built to be played with, not just read.</b><br>
Tell it what you need, how far along you are and when you want it, and the planner assembles a crew and a draft brief live, as you click.</p>

<p align="center">
  <a href="https://arkatechlabs.com"><img alt="Live site" src="https://img.shields.io/badge/live-arkatechlabs.com-E8B04B"></a>
  <a href="LICENSE"><img alt="Licence" src="https://img.shields.io/badge/licence-permission--required-1f1f22"></a>
  <img alt="React 19" src="https://img.shields.io/badge/React-19-20232a?logo=react">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white">
  <img alt="Vite" src="https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white">
  <img alt="Tailwind CSS v4" src="https://img.shields.io/badge/Tailwind-v4-38bdf8?logo=tailwindcss&logoColor=white">
</p>

<p align="center"><a href="https://arkatechlabs.com"><b>→ Visit arkatechlabs.com</b></a></p>

> [!IMPORTANT]
> **You're welcome to read this code. To run, copy, change or share it, [ask me first](https://github.com/Shreyas3435/Site/issues/new?title=Permission%20request&body=Who%20I%20am%3A%0A%0AWhat%20I%20want%20to%20use%3A%0A%0AWhat%20for%3A%0A).** It is not open source — see [Licence](#licence).

---

## What a visitor does

```mermaid
flowchart LR
    A["Pick needs,<br/>stage, timeline"] --> B["Planner drafts<br/>crew and brief"]
    B --> C["Use this brief"]
    C --> D["Enquiry form,<br/>already filled in"]
    D --> E["Email to<br/>the studio"]
```

The planner is the heart of the site: it turns a few clicks into a concrete starting point instead of a blank contact box.

<details>
<summary><b>Things to try on the site</b></summary>

- Build a brief in the project planner, then press **Use this brief** — the enquiry form arrives pre-filled.
- Flip the **theme toggle** in the header: the whole site moves between black-and-gold and ivory-and-gold.
- Move your mouse over the crew grid to catch the pointer-follow spotlight.
- Turn on "reduce motion" on your device and reload — the site calms down (static hero, no smooth-scroll).
</details>

---

## Features

- **Live project planner** — needs + stage + timeline become a suggested crew, engagement shape and draft brief, with one-click hand-off to the enquiry form.
- **Premium gold theme, light and dark** — one warm gold accent on a near-black ground or a warm ivory ground; a no-flash script picks the theme before first paint and the choice is remembered.
- **Interactive touches** — pointer-follow spotlight on the crew grid, a floating CTA that knows when to hide, an animated logo mark and an FAQ accordion.
- **Honest content** — every string lives in `src/content/`; no client names, metrics or testimonials are invented anywhere.
- **Built to be found** — per-route titles/descriptions, baked-in meta and JSON-LD, a plain-HTML render for AI crawlers, `sitemap.xml` and `llms.txt`.
- **Respects the visitor** — reduced-motion fallbacks, a custom cursor only on fine pointers, a 2D (no-WebGL) hero canvas that pauses off-screen.

---

## For developers

React 19 + TypeScript + Vite + Tailwind v4. Animation with [`motion`](https://motion.dev), smooth scroll with [`lenis`](https://github.com/darkroomengineering/lenis), routing with `react-router`.

<details open>
<summary><b>Quickstart</b></summary>

```bash
npm install
npm run dev        # dev server at http://localhost:5173
npm run build      # typecheck (tsc -b) + production build → dist/
npm run preview    # serve the production build locally
npm run typecheck  # types only, no emit
npm run deploy     # build, then deploy the Cloudflare "site" Worker
```
</details>

<details>
<summary><b>Project structure</b></summary>

```
src/
  content/          all copy and data (CMS-ready shapes)
  components/
    layout/         Layout (routes + transitions), Header, MobileMenu, Footer, PageShell
    sections/       page sections: Hero, Capabilities, Diagnostics, Work, Stack, Process, …
    ui/             primitives: Button, SmartLink, Magnetic, RevealText, ThemeToggle, …
    visuals/        SystemOrb (hero canvas), Schematic (capability diagrams), ProjectVisual
    cursor/         custom cursor
  hooks/            media queries, local time, document title, useTheme
  lib/              smooth scroll (Lenis), enquiry API stub, easing tokens
  pages/            one file per route (secondary routes are lazy-loaded)
  styles/globals.css design tokens (@theme), base styles, utilities
```

**Adding a page:** create `src/pages/X.tsx`, register it in `components/layout/Layout.tsx` and add it to `nav` in `content/site.ts`. It gets the page transition automatically. A new route also needs an entry in `src/content/seo.ts` and a case in `src/content/crawlable.ts`.

**Links:** use `SmartLink` for every link. It handles router links, `/#section` smooth scrolling (same page or cross-page) and external/mailto links.
</details>

<details>
<summary><b>Theming — the gold light/dark system</b></summary>

- **One accent, two grounds.** A single warm gold reads against a near-black (dark) or warm ivory (light) ground; everything else is neutral so the gold always means "premium / live".
- **Single source of truth.** The active theme lives on `<html data-theme>`. The dark theme is the default set of custom properties in `src/styles/globals.css`; `html[data-theme="light"]` overrides them in `@layer base`. Every component reads the tokens, so both themes come for free.
- **No flash.** A tiny script in `index.html` sets `data-theme` before first paint from the stored choice (`localStorage` key `arka-theme`).
- **Reading / setting it in code.** `useTheme()` (`src/hooks/useTheme.ts`) returns the active theme and stays in sync via a `MutationObserver`; `setTheme()` applies it, persists it and updates the browser UI `theme-color`. `ThemeToggle` (`src/components/ui/ThemeToggle.tsx`) is the header control.
</details>

<details>
<summary><b>Replacing placeholders</b></summary>

All content is data in `src/content/`. Components only render it, so real details are a data change.

| What | Where |
| --- | --- |
| Studio name, tagline, email, status line, location/timezone | `src/content/site.ts` → `site` |
| Social links | `src/content/site.ts` → `socials` (profiles left as `"#"` are hidden automatically) |
| Navigation | `src/content/site.ts` → `nav` |
| **Logo** | `src/components/Logo.tsx` (`<Logo />` mark + wordmark, `<LogoMark />` mark only; `animated={false}` for static use). Animation styles live in `src/styles/globals.css` under `.ar-*`. Favicon: `public/favicon.svg` |
| Capabilities (5 domains × 4 items) | `src/content/capabilities.ts` |
| "Already have a product?" rows | `src/content/diagnostics.ts` |
| **Case studies** | `src/content/projects.ts`. Representative engagements (no invented clients or results). Add `images[].src` (e.g. `/work/search-01.webp` in `public/`) and the real screenshot replaces the abstract preview automatically |
| **Team** | `src/content/studio.ts` → `crew`. Presented as one small team (no headcount) with the disciplines and stack each covers — no names or portraits |
| **Team page** (`/team`) | `src/content/team.ts`: name, role, bio, specialities, "can help with", stack, projects and links for each engineer. Portraits go in `public/team/` with the path set as `photo`. All entries are placeholders for now |
| FAQ | `src/content/studio.ts` → `faqs` |
| Project planner options | `src/content/planner.ts` |
| Tech stack, process steps, principles | `src/content/studio.ts` |
| Page `<title>` / meta description | `src/content/seo.ts` (shared social tags in `index.html`) |

Remaining placeholders (socials, location) are marked `PLACEHOLDER` in `src/content/site.ts`. No client names, metrics, testimonials or results are invented anywhere.
</details>

---

## How it ships

```mermaid
flowchart LR
    DEV["push to main"] --> CF["Cloudflare Worker 'site'<br/>build → npx wrangler deploy"]
    DEV --> VC["Vercel project 'arka'"]
    CF --> PROD["arkatechlabs.com"]
    VC --> PREVIEW["vercel preview build"]
```

<details>
<summary><b>Hosting (Cloudflare) and the contact form</b></summary>

The site runs as a Cloudflare Worker named `site` (see `wrangler.jsonc`). Static files are served from `dist/`, unknown paths fall back to `index.html` for client-side routes, and only `/api/*` runs the Worker code. The Worker is connected to this repo in the Cloudflare dashboard (Settings → Build: build command `npm run build`, deploy command `npx wrangler deploy`), so every push to `main` redeploys https://arkatechlabs.com. To deploy by hand:

```bash
npx wrangler login   # once, opens the browser
npm run deploy       # builds and deploys the "site" Worker
```

Vercel (project `arka`) also builds every push to `main`; `vercel.json` holds its SPA rewrite.

**Contact form.** Enquiries post to `/api/enquiry`, handled by the Worker in `worker/index.ts`. It emails each one through Cloudflare Email Routing (the `send_email` binding in `wrangler.jsonc`), with reply-to set to the visitor. No third-party form service is involved; a hidden honeypot field filters out simple bots. If sending fails, the form offers a pre-filled email instead (`mailtoFor` in `src/lib/enquiry.ts`). One-time setup: enable **Email Routing** on the domain and add the destination address as verified. The Vercel copy has no `/api`, so there the form always falls back to email.
</details>

<details>
<summary><b>Search & AI crawlers (SEO)</b></summary>

Titles and descriptions for every route live in `src/content/seo.ts`. At build time `vite.config.ts` writes `dist/<route>.html` for each route with those tags baked in, plus `sitemap.xml`; in the browser `usePageMeta` keeps the head in step on navigation. `index.html` holds the shared social tags and the schema.org `ProfessionalService` data, `public/og.png` is the link-preview image and `public/robots.txt` points crawlers at the sitemap.

AI assistants (ChatGPT, Perplexity, Claude, Google's AI answers) mostly read raw HTML without running JavaScript, so `src/content/crawlable.ts` renders each page's content as plain HTML from the same content files. The build places it inside `<div id="root">` of that route's HTML (React replaces it on mount), adds per-page JSON-LD (FAQ on the home page, people on `/team`) and writes `llms.txt`. `robots.txt` explicitly allows the AI search crawlers.
</details>

<details>
<summary><b>Design system & behaviour notes</b></summary>

- **Colour:** neutral scales (`ink`, `fg`, `muted`/`dim`, hairline `line` borders) plus one gold `accent`. Tokens live in `styles/globals.css` under `@theme`, with the light theme overriding them under `html[data-theme="light"]`.
- **Type:** Geist + Geist Mono (self-hosted via Fontsource). Scale: `text-display`, `text-mega`, `text-title`, `text-heading`, `text-lede`, and the mono `eyebrow` utility for labels.
- **Motion:** shared easing in `lib/easing.ts`. `RevealText` (masked word reveal) and `Reveal` (fade-up) are the two entrance patterns.
- **Custom cursor** only turns on for fine pointers (`hover: hover` + `pointer: fine`). Touch devices keep native behaviour; text inputs always show the native caret. Add `data-cursor="Label"` to any element to show a label in the cursor ring.
- **Reduced motion:** Lenis is disabled, the hero canvas draws one static frame, the horizontal work scroller becomes a vertical list, and CSS animations are cut short.
- **Performance:** the hero canvas is 2D (no WebGL). It caps DPR at 1.75, scales point count to the viewport, and pauses when off-screen or when the tab is hidden. The cursor's rAF loop sleeps when the pointer is still. Secondary routes are code-split.
</details>

---

## Licence

This repository is **not open source**. You may read the code and link to it; to run, copy, change, host or build on any part of it you need written permission first. Full terms are in [LICENSE](LICENSE).

**Want to use it?** Tell me what you have in mind and wait for a yes:

- [Open a permission request](https://github.com/Shreyas3435/Site/issues/new?title=Permission%20request&body=Who%20I%20am%3A%0A%0AWhat%20I%20want%20to%20use%3A%0A%0AWhat%20for%3A%0A) (public, with the questions filled in)
- Or email [shreyass3435@gmail.com](mailto:shreyass3435@gmail.com) to keep it private
