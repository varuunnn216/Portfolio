# Varun Singh — Portfolio

Personal portfolio of **Varun Singh**, a software engineer building agentic AI systems (RAG, MCP and tool-using agents) with Python, TypeScript and React. Based in Hyderabad.

**Live:** https://varun-singh-portfolio.vercel.app/

A single-page, prerendered React site with case-study style project cards, real evaluation metrics, and a dark/light theme.

---

## What's on the site

- **Hero** — headline, focus areas and availability (open to Forward Deployed Engineer and AI Engineer roles: remote, Hyderabad, Bengaluru, Chennai).
- **About** — a software developer at Accenture since February 2024; on its AI in SDLC team since Feb 2026.
- **Featured projects** — each with live demo, repo, key metrics and planned improvements:
  - **[Data Chaos Lab](https://data-chaos-lab.vercel.app/)** ([repo](https://github.com/varuunnn216/data-chaos-lab)) — in-browser data-cleaning benchmark (Pyodide/WASM, pandas, React, TypeScript) scored on Cell Repair F1, collateral damage and idempotency.
  - **[RAG Workbench](https://rag-eval-service.vercel.app/)** ([repo](https://github.com/varuunnn216/rag-eval-service)) — FastAPI + pgvector hybrid RAG (dense + full-text with RRF), cross-encoder reranking, citations, abstention, and a 72-question eval harness.
  - **[SDLC Agent Orchestrator](https://sdlc-ai-flow.vercel.app/)** ([repo](https://github.com/varuunnn216/sdlc-agent-orchestrator)) — human-in-the-loop agent that turns a ticket into a verified code change via scoped MCP tools and Vitest, with multi-LLM fallback.
- **Other projects** — [Scientific Compound Data Explorer](https://scientific-dashboard-ui.vercel.app/) (React, D3, FastAPI, PostgreSQL), [URL Shortener](https://github.com/varuunnn216/url_shortener) (Rust, Warp), [Self-Driving RC Car](https://github.com/varuunnn216/Self-Driving-RC-Car) (Python, OpenCV, Raspberry Pi).
- **Experience, education and certifications**
- **Skills** — AI & agents, languages & backend, frontend, data & tools, delivery.
- **Contact** — email, LinkedIn, GitHub.

## Features

- Single-page layout with anchor navigation and skip-to-content link
- Dark / light theme toggle (remembers your choice, no flash on load)
- Slow contour-line background, scroll reveals and press feedback, all off under `prefers-reduced-motion`
- Inline architecture diagrams for the RAG and SDLC projects
- Prerendered HTML (SSR at build time) for fast first paint and SEO
- Auto-generated Open Graph image, favicons, `robots.txt` and `sitemap.xml`
- Optional resume download (shown only if `public/resume.pdf` exists)
- Security headers (CSP, X-Frame-Options, etc.) via `vercel.json`

## Tech stack

- **React 19** + **Vite 6**
- **Astryx** design system (`@astryxdesign/core`) with a custom Midnight + violet theme in `src/themes/midnight/`
- Interactive 3D point cloud in the hero (plain canvas): tilts with the pointer, morphs on click
- Space Grotesk, IBM Plex Sans and IBM Plex Mono via Fontsource
- **@resvg/resvg-js** for build-time OG image / favicon generation
- **Playwright** smoke test
- Deployed on **Vercel**

## Project structure

```text
src/
├── App.jsx                  # The whole single-page site
├── main.jsx                 # Client entry (hydrates prerendered HTML)
├── entry-server.jsx         # SSR entry used by the prerender step
├── data/
│   ├── portfolio.js         # All site content: profile, projects, experience, skills
│   └── experienceMetrics.js
├── components/              # Architecture diagrams
├── themes/midnight/         # Astryx theme source and generated CSS
└── app.css                  # Background animation and a few global styles
scripts/
├── generate-assets.mjs      # OG image, favicons, robots.txt, sitemap.xml
└── prerender.mjs            # Renders App to static HTML into dist/
tests/
└── smoke.mjs                # Playwright smoke test against dist/
```

To update site content, edit `src/data/portfolio.js`.

## Getting started

```bash
git clone https://github.com/varuunnn216/portfolio.git
cd portfolio
npm install
npm run dev          # local dev server
npm run build        # assets + client build + SSR prerender into dist/
npm run preview      # serve the production build on :4173
npm run test:smoke   # Playwright smoke test (run after build)
```

Set `SITE_URL` to override the canonical URL used in meta tags, the OG image and the sitemap (defaults to `https://varun-singh-portfolio.vercel.app`).

## Contact

- Email: the.varun216@gmail.com
- LinkedIn: [linkedin.com/in/varunn216](https://www.linkedin.com/in/varunn216)
- GitHub: [github.com/varuunnn216](https://github.com/varuunnn216)

## License

[MIT](LICENSE) © 2026 Varun Singh · See [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md), and [CHANGELOG.md](CHANGELOG.md).
