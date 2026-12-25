# VYSON AI website

React + Vite site for [www.vysonai.com](https://www.vysonai.com), hosted on Vercel.

- `npm install`, then `npm run dev` to work locally (the contact form needs `vercel dev`).
- `npm run build` writes the site to `out/`.
- `api/lead.ts` delivers contact form enquiries. It reads the variables in `.env.example`, set in Vercel under Settings > Environment Variables.
- Website project cards are in `src/mocks/vyson.ts`. A card with an empty `url` shows a blank preview and no link.
