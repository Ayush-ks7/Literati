# Literati — NIT Raipur

Frontend-only website for **Literati**, the official Literary Committee of NIT Raipur, built with React, TypeScript, and Vite in a **Teal × Ivory × Charcoal** editorial theme.

## Sections
- **Home** — Club overview, key facts, pillar links, mission, and featured highlights.
- **Events** — Online Presence, Readers’ Rendezvous, Mini Events, and LITFEST (including *Shilpi*).
- **Our Team** — Faculty In-Charges, named student coordinators, NITRRMUN ’26 Executive Board, dignitaries, and guests.
- **Hall of Fame** — Confirmed winners and transparent status for events without published winner lists.

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

## Deploying to GitHub Pages
This repository is configured for automatic deployment via GitHub Actions (`.github/workflows/deploy.yml`):

1. Push to the `main` branch.
2. On GitHub, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Once the workflow finishes, the site will be live at `https://ayush-ks7.github.io/Literati/`.

