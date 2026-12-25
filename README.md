# VYSON AI website

React + Vite site for [www.vysonai.com](https://www.vysonai.com), hosted on Vercel.

- `npm install`, then `npm run dev` to work locally (the contact form needs `vercel dev`).
- `npm run build` writes the site to `out/`, with one ready-made HTML file per page. A new page needs an entry in `src/lib/pageSeo.ts`, `src/entry-server.tsx` and `public/sitemap.xml`; any other address shows the 404 page.
- `api/lead.ts` delivers contact form enquiries. It reads the variables in `.env.example`, set in Vercel under Settings > Environment Variables.
- Website project cards are in `src/mocks/vyson.ts`. A card with an empty `url` shows a blank preview and no link.

## Demo websites

The sites opened from the project cards are served from `public/demos/`.

- `gym` and `tableware` are single hand-written pages: edit them there.
- `interior` and `jewellery` are React projects in `demos/`. To change one, edit it there, run `npm install && npm run build` in its folder, and commit the new files in `public/demos/`. The main build does not do this.
- The enquiry form of the interior demo sends to `/api/lead`, like the contact form.
