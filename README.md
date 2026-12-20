# ASTRAL DEV — Portfolio

Personal portfolio website for **ASTRAL DEV** — Software Developer, Web & App Developer, UI/UX Designer, and Cybersecurity Enthusiast from Tegal, Indonesia.

**Live:** https://astral-portfolio.keyfreshgmail.workers.dev

## Highlights

- Modern dark UI with brand palette (deep navy, cyan, indigo) and glassy cards
- Fully responsive: desktop, laptop, tablet, and mobile navigation with hamburger menu
- Hero with animated role rotator and a syntax-styled `profile.ts` code card
- Sections: About, Services, Skills, Projects, Contact
- **Projects auto-sync** from the public GitHub API (`astralwaydev`) — new public repositories appear automatically, with a friendly empty state until then
- Accessible: semantic landmarks, skip link, focus-visible styles, ARIA labels, `prefers-reduced-motion` support
- Fast and lightweight: static HTML, CSS, and vanilla JavaScript — no build step, no dependencies
- Open Graph / Twitter card metadata with a custom `og-image.png`
- Content stays visible without JavaScript (reveal animations only activate when JS is available)

## Tech Stack

- HTML5
- CSS3 (custom properties, grid, flexbox, animations)
- Vanilla JavaScript (IntersectionObserver, Fetch API)
- Google Fonts: Space Grotesk & Inter
- Inline SVG sprite for icons
- [shields.io](https://shields.io) badges in the GitHub profile README

## Project Structure

```text
portfolio-site/
├── index.html      # Page markup, meta tags, inline SVG icon sprite
├── styles.css      # Theme, layout, responsive rules, animations
├── script.js       # Mobile nav, role rotator, scroll reveal, GitHub projects
├── favicon.svg     # Gradient `</>` brand mark
├── og-image.png    # 1200x630 social preview image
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

Hosted on **Cloudflare** (Pages, now part of Cloudflare Workers) as a static-assets Worker via Wrangler:

```bash
npx wrangler@latest deploy
```

`wrangler.jsonc` in this repo points `assets.directory` at the repo root, and `.assetsignore` keeps repo/config files out of the upload.

## Links

- GitHub: [@astralwaydev](https://github.com/astralwaydev)
- Profile README: [astralwaydev/astralwaydev](https://github.com/astralwaydev/astralwaydev)

---

© 2026 ASTRAL DEV. Built with care in Tegal, Indonesia.
