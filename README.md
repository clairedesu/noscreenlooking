# noscreenlooking.com

A minimal React landing page with a dark, animated aurora-style background.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

Vite will print a local URL (usually `http://localhost:5173`). Open it in your browser.

## Build for hosting

```bash
npm run build
```

The production website is generated in the `dist/` folder. Upload the contents of that folder to your hosting provider, or connect the repository to a static hosting service that supports Vite.

## Quick edits

- Main page content: `src/App.jsx`
- Colours, typography, layout and animation: `src/index.css`
- Browser title and description: `index.html`
- Browser tab icon: `public/favicon.svg`

The animated background is CSS-only. It also respects the visitor's reduced-motion accessibility setting.
