# riseonlineads-v2

High-conversion B2B agency web application built with Vite, TypeScript, Tailwind CSS, and Framer Motion.

![CI](https://github.com/zbirali52-art/riseonlineads-v2/actions/workflows/ci.yml/badge.svg) ![License](https://img.shields.io/badge/License-MIT-yellow.svg) ![Stack](https://img.shields.io/badge/Stack-JavaScript-blue)

## Problem & Use Case

High-conversion B2B agency web application built with Vite, TypeScript, Tailwind CSS, and Framer Motion. Built and maintained by `zbirali52-art` as a focused, production-oriented tool — see the architecture and original notes below for the exact workflow it serves.

## Architecture & Features

- `.env.example`
- `.github`
- `.gitignore`
- `LICENSE`
- `README.md`
- `index.html`
- `package.json`

```mermaid
flowchart LR
    User[User / Operator]
    envexample[.env.example]
    github[.github]
    gitignore[.gitignore]
    LICENSE[LICENSE]
    READMEmd[README.md]
    indexhtml[index.html]
    packagejson[package.json]
    User --> envexample
    envexample --> github
    github --> gitignore
    gitignore --> LICENSE
    LICENSE --> READMEmd
    READMEmd --> indexhtml
    indexhtml --> packagejson
```

## Tech Stack & Project Structure

- **Primary stack:** JavaScript
- **License:** MIT

```
.github/
  workflows/
    ci.yml
public/
  logo-original.png
  logo.svg
src/
  components/
    CaseStudyGrid.ts
    Counter.ts
    FAQ.ts
    Footer.ts
    Navbar.ts
    PricingTable.ts
    ROICalculator.ts
    VideoPlayer.ts
  data/
    caseStudies.ts
    pricing.ts
    services.ts
  pages/
    About.ts
    ClearPath.ts
    Contact.ts
    Home.ts
    Pricing.ts
    Results.ts
    Services.ts
  utils/
    animations.ts
    router.ts
    theme.ts
    types.ts
  app.ts
  main.ts
  style.css
.env.example
.gitignore
index.html
LICENSE
package.json
postcss.config.js
README.md
tailwind.config.ts
tsconfig.json
vite.config.ts
```

## Quick Start

```bash
npm install
cp .env.example .env   # fill in your values; never commit .env
npm run dev
npm run build
node --test tests/   # run the test suite
```

## Configuration

All configuration is via environment variables. Copy `.env.example` to `.env` and fill in values — real secrets are never committed.

## Roadmap / Security Notes

- Keep dependencies pinned and environment-variable driven; rotate any credential that was ever committed.
- Run the test suite and CI on every change; keep entrypoints (`index.html`, `manifest.json`, deployment configs) intact.

