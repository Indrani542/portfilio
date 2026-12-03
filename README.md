# G Venkata Indra Reddy — Developer Portfolio

React + Vite personal portfolio built for **Gangi Reddy Gari Venkata Indra Reddy**, designed to match the clean editorial teal-and-white visual system and deploy seamlessly on Vercel.

## Tech Stack
- React 19 + Vite
- Lucide React Icons
- Responsive CSS Design System (`clamp()` fluid scaling for mobile, tablet, and desktop)
- Vercel SPA configuration (`vercel.json`)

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

## Deploy to Vercel
1. Push this repository to GitHub (or deploy directly via Vercel CLI):
   ```bash
   npx vercel --prod
   ```
2. Vercel automatically detects Vite (`npm run build` -> `dist`) and applies `vercel.json` routing.
