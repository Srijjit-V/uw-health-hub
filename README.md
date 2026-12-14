# UW Health Hub

Plain-English help with medical records, MyChart and UW health resources. No login. Nothing stored.

> **Student prototype for INFO 200 (University of Washington, Autumn 2026, Section BF). Not an official UW website.** It uses UW's public colors and fonts and links to real UW pages, but it is not made or endorsed by UW. It has no backend, accounts or database.

Project: "Improving Understanding and Accessibility of Medical Records for UW Students"

## Team

Srijjit Vijayaraj, Abby Johnson, Gabriela (Gabby) Vongsvarnrungruang, Nesrudin (Nesy) Kadir, Edward Lucero.

- Onboarding screens (Welcome, Features, Privacy): Abby
- Style guide (fonts and colors): Edward
- Prototype build: Srijjit

## What is in it

- Step by Step Guides: how to request records through MyChart, how to find test results, how to prove vaccines to UW
- Medical Terms A to Z: search, A to Z strip, plain definitions with how to say each word
- Document Checklist: Transfer or International student
- UW Resources: cards with a "Visit link" button
- No-login banner on every screen

## Run it

```bash
npm install
npm run dev      # http://127.0.0.1:5173
npm run build    # production build in dist/
```

Needs Node 22 or newer.

## Live links

- GitHub Pages: https://srijjit-v.github.io/uw-health-hub/
- Vercel: https://uw-health-hub.vercel.app/

## Prototype mode

Add `#/?demo=1` (Usage Scenario 1) or `#/?demo=2` (Usage Scenario 2) to the address to show numbered callouts. See `docs/TEAM-HANDOFF.md`.

## Docs

- `DESIGN.md`: colors, contrast ratios, type, components
- `docs/DESIGN-DECISIONS.md`: every major decision and the research behind it
- `docs/FEATURE-COVERAGE.md`: each feature and the route that shows it
- `docs/TEAM-HANDOFF.md`: how to edit text and tokens
- `docs/DOC-SNIPPETS.md`: paste-ready text for the Final Prototype doc
- `docs/screenshots/`: screens at 1440px and 390px, and the usage scenario sets

## Deploy

GitHub Pages builds with `VITE_BASE=/uw-health-hub/` (see `.github/workflows/pages.yml`). Every other build uses `/`. Routing uses hashes (`#/glossary`) so deep links work without server rules.
