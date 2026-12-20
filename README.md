# ASTRAL DEV — Portfolio

Personal portfolio website for **ASTRAL DEV** — Software Developer, Web & App Developer, UI/UX Designer, and Cybersecurity Enthusiast from Tegal, Indonesia.

**Live:** https://portfolio.astralwaydev.workers.dev

## Highlights

- Editorial, print-inspired layout: warm paper background, ink typography, a single vermilion accent, hairline rules, and no gradient or glass effects
- Type pairing: Instrument Serif for display, IBM Plex Sans for body text, IBM Plex Mono for labels and metadata
- Sections: hero, selected work, about, services, stack, and contact
- **Projects auto-sync** from the public GitHub API (`astralwaydev`) — new public repositories appear automatically, with a calm empty/error state
- Live local time in Tegal (WIB, UTC+7) in the hero
- Fully responsive: desktop, laptop, tablet, and mobile with a text-toggle menu panel
- Accessible: semantic landmarks, skip link, focus-visible styles, ARIA labels, `prefers-reduced-motion` support
- Subtle reveal animations are gated behind JavaScript, so all content stays visible without JS
- Fast and lightweight: static HTML, CSS, and vanilla JavaScript — no build step, no dependencies
- Open Graph / Twitter card metadata with a matching 1200x630 `og-image.png`

## Tech Stack

- HTML5
- CSS3 (custom properties, grid, flexbox)
- Vanilla JavaScript (IntersectionObserver, Fetch API, Intl.DateTimeFormat)
- Google Fonts: Instrument Serif, IBM Plex Sans, IBM Plex Mono
- Inline SVG sprite for the star mark and arrow icons
- Cloudflare Workers static assets via Wrangler

## Project Structure

```text
portfolio-site/
├── index.html      # Page markup, meta tags, inline SVG sprite
├── styles.css      # Typography, editorial layout, responsive rules
├── script.js       # Mobile nav, local time, scroll spy, reveals, GitHub projects
├── favicon.svg     # Star mark on ink
├── og-image.png    # 1200x630 social preview image
├── wrangler.jsonc  # Cloudflare Worker static assets config
└── README.md
```

## Run Locally

No build step is required — just serve the folder with any static server:

```bash
npx serve .
# or
python -m http.server 4173
```

Then open `http://localhost:4173`.

## Deploy

Hosted on **Cloudflare** as a static-assets Worker via Wrangler:

```bash
npx wrangler@latest deploy
```

`wrangler.jsonc` in this repo points `assets.directory` at the repo root, and `.assetsignore` keeps repo/config files out of the upload.

## Links

- GitHub: [@astralwaydev](https://github.com/astralwaydev)
- Profile README: [astralwaydev/astralwaydev](https://github.com/astralwaydev/astralwaydev)

---

© 2026 ASTRAL DEV.
