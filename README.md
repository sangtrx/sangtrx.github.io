# Engineering & Research Portfolio

Source for [sangtruong.me](https://sangtruong.me), the public portfolio of **Sang Truong**, Senior AI Engineer.

Built with **Astro, TypeScript, and static HTML/CSS**. The site presents selected engineering case studies, research, experience, and technical ownership without requiring an account or client-side application runtime.

## Selected work

| Case study | Focus |
| --- | --- |
| [Clinical AI](https://sangtruong.me/work/yhct/) | Retrieval-backed decision support and physician-controlled workflows |
| [Credit Risk ML](https://sangtruong.me/work/credit-risk/) | Point-in-time features, leakage controls, and production inference |
| [Video Intelligence](https://sangtruong.me/work/epic-video/) | Real-time media ingestion, detection, temporal events, and recovery |
| [Enterprise AI Agents](https://sangtruong.me/work/enterprise-agents/) | LangGraph orchestration, retrieval, tools, and safeguards |
| [AI Sales Tool](https://sangtruong.me/work/internal-ai-meeting/) | Document-grounded assistance for sales conversations |
| [Curren](https://sangtruong.me/work/curren/) | Quantitative research infrastructure and a public read-only API |

See the [portfolio](https://sangtruong.me/) for experience, publications, and additional projects.

These are **public-safe case studies**, not copies of customer production systems. Illustrative material is distinguished from observed work; proprietary datasets, credentials, and infrastructure remain outside this repository.

## Run locally

Requirements: Node.js 24 (see `.node-version`).

```bash
npm install
npm run dev
```

To validate the static production build:

```bash
npm run build
npm run preview
```

The project uses Astro's static output. Development and production configuration are in `astro.config.mjs`; the canonical site URL is `https://sangtruong.me`.

## Repository guide

- `src/pages/` – route templates and content pages
- `src/` – styles, components and supporting site code
- `public/` – public static assets
- `DESIGN.md` – visual and content conventions
- `AGENTS.md` – contributor guidance
- `.github/workflows/` – build and GitHub Pages deployment configuration

For material changes, verify the build and review the generated pages, links, accessibility and public disclosure boundaries. A successful build does not establish that the live site has been deployed.

## Content and reuse

Case-study claims should remain attributable, technically precise, and proportionate to the evidence available for public disclosure. Employer or client-specific implementation assets are not provided here.

Source availability does not imply a blanket license for third-party text, images, trademarks or proprietary materials.
