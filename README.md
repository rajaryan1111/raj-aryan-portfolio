# Raj Aryan — AI/ML Engineering Portfolio

**[Open the live portfolio](https://raj-aryan-portfolio-nine.vercel.app/)**.


A responsive portfolio built with React and Vite. It presents selected AI/ML, retrieval, agent, computer-vision, and full-stack projects, with implementation notes and links to source repositories.

## Run locally

Requirements: Node.js and npm.

```bash
git clone https://github.com/rajaryan1111/raj-aryan-portfolio.git
cd raj-aryan-portfolio
npm install
npm run dev
```

Create a production build with:

```bash
npm run build
npm run preview
```

Run `npm test` to execute the portfolio content and asset checks.

## Project structure

- `src/components/` — page sections and reusable UI components.
- `src/data/projects.js` and `src/data/vendorproof.js` — project descriptions, architecture notes, technologies, limitations, and repository/demo links.
- `src/data/content.js` — skills, about content, and engineering principles.
- `src/data/profile.js` — profile, contact, and social links.
- `src/styles/index.css` — design tokens, responsive layout, animations, and reduced-motion styles.
- `public/projects/` — committed project screenshots used in the portfolio.
- `public/resume.html` — printable resume page; use the browser's Print / Save PDF action to export it.

## Latest project demonstration

**[SeriesWeave Ultimate](https://seriesweave-ultimate.vercel.app/)** — an evidence-grounded statistical revision workbench. The hosted Python API computes 44 comparisons across 10 official series, with source inspection, review and export. AI investigation traces are recorded; live pretrained inference is local and supervised. See the [public deployment source and operating notes](https://github.com/rajaryan1111/seriesweave/tree/deployment/ultimate-public).

## Selected work

The public portfolio displays exactly six projects in a monochrome, responsive layout with persistent light/dark mode and expandable engineering details.

- **SeriesWeave Ultimate** — [public workbench](https://seriesweave-ultimate.vercel.app/); live deterministic statistical calculations and recorded AI investigations.
- **AEGIS AI Reliability** — incident investigation and evidence review; the hosted replay requires authorization.
- **VendorProof AI** — [public coverage demo](https://vendorproof-ai-frontend.vercel.app/coverage.html); hosted supplier intake remains disabled.
- **IS Copilot** — [demo](https://indian-standards-procurement-ai.vercel.app/) with a labelled demo dataset; recommendations require checking against official sources.
- **Jarvis** — local macOS voice and vision assistant.
- **H₂S Exposure Dosimeter** — [team frontend](https://sih-h2s-dosimeter.vercel.app/); synthetic evaluation only, not safety-certified.

`src/data/selected.js` is the single selected-project list used by the homepage. The printable résumé lists the same six projects. Existing unselected project records remain in source history/data but are not rendered.

## Accessibility and motion

The stylesheet includes keyboard focus styles, a skip-to-content link, responsive layouts, and a `prefers-reduced-motion` rule. Please report any accessibility or display issue by opening a GitHub issue.

## Links

- Portfolio: https://raj-aryan-portfolio-nine.vercel.app/
- GitHub: https://github.com/rajaryan1111
- LinkedIn: https://www.linkedin.com/in/raj-aryan-20aa32394/
