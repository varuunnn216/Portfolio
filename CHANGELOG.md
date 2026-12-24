# Changelog

All notable documentation and repository updates to `Portfolio` are documented in this file.

## Unreleased
- Fixed the share image and PNG icons, which were rendered without any text because resvg cannot read WOFF fonts.
- Switched the type to Unbounded headings, Onest text and Geist Mono code, set the hero name large on two lines, and gave every project the same Live demo and Code buttons.
- Replaced the hero's agent-pipeline figure with an interactive 3D point cloud (sphere, galaxy, torus, double helix, wave) that tilts with the pointer, scatters around the cursor, morphs on click and every six seconds, and stays still under reduced motion.
- Changed the accent from teal to electric violet across the site and share image, and replaced the Hairline hub in the hero with an animated agent pipeline (ticket, planner, coder, tester, reviewer, PR, with an MCP server and a retry loop); removed the Hairline dependency.
- Rebuilt the Experience section (role header, three figure tiles, two grouped columns), switched to Space Grotesk, IBM Plex Sans and IBM Plex Mono, replaced the SDLC Agent Orchestrator image with its MCP server and recorded diff, and added scroll reveals, count-up figures, a scroll progress bar and button press ripples (all off under reduced motion).
- Aligned the site with the Dec 2026 resume: headline, About, Accenture title and achievements (orchestrator impact, .NET to React migration), skills, education dates, and the working LinkedIn link.
- Redesigned the site on the Astryx design system with a Midnight + teal theme, a Hairline hero figure and a contour-line background animation; removed Tailwind, OGL and lucide-react, and refreshed the SDLC Agent Orchestrator entry and screenshot.
- Added **Data Chaos Lab** (`https://data-chaos-lab.vercel.app`) to `FEATURED_PROJECTS` with preview artwork, frozen v1 benchmark metrics, and updated `README.md`.
- Added `.github/PULL_REQUEST_TEMPLATE.md`, `.github/ISSUE_TEMPLATE/bug_report.md`, and `.github/CODEOWNERS`.

## 2026-11-23
- Added MIT `LICENSE`, `SECURITY.md`, `.editorconfig`, and `CONTRIBUTING.md`.
