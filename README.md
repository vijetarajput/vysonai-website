# VYSON AI website

React + Vite site for [www.vysonai.com](https://www.vysonai.com), hosted on Vercel.

- `npm install`, then `npm run dev` to work locally (the contact form needs `vercel dev`).
- `npm run build` writes the site to `out/`, with one ready-made HTML file per page. A new page needs an entry in `src/lib/pageSeo.ts`, `src/entry-server.tsx` and `public/sitemap.xml`; any other address shows the 404 page.
- `api/lead.ts` delivers contact form enquiries. It reads the variables in `.env.example`, set in Vercel under Settings > Environment Variables.
- `api/chat.ts` is the chatbot. It answers from `api/_knowledge.ts`, the text of the site's own pages, which `npm run build` rewrites: commit it when page text changes. It uses the free plan of the Google Gemini API and needs `GEMINI_API_KEY` in Vercel. Without the key, or when the free limit is used up, the chat offers a call instead.
- The Speed to Lead agent runs when `SPEED_TO_LEAD` is `on` in Vercel. After a contact form or chatbot enquiry it emails the visitor a personal reply within seconds, with a link to `/book-call`, where they pick a time (`api/book.ts`). The team gets a note of what was sent, and each booking comes with a calendar invite and a score out of 10. What it may say, the call times and the scoring are in `api/_agent.ts`; `npm test` checks them. Bookings are not stored, so two people can pick the same time.
- With `WHATSAPP_AGENT` also `on`, the agent writes to new leads on WhatsApp first (`api/_whatsappAgent.ts`), and the email goes out only when WhatsApp cannot reach them. Meta sends the answers to `/api/whatsapp`. It needs the variables in `.env.example` and three approved templates, each with the `invite` text of `api/_chatAgent.ts`, `{{1}}` for the name, and the `yes` and `no` texts as quick reply buttons: `enquiry_questions` in English (`en`) and Hindi (`hi`), and `enquiry_questions_hinglish` filed under Hindi. Someone who writes to the number first is answered without a template.
- Website project cards are in `src/mocks/vyson.ts`. A card with an empty `url` shows a blank preview and no link.

## Demo websites

The sites opened from the project cards are served from `public/demos/`. Their source is in `demos/`. To change one, edit it there, run `npm install && npm run build` in its folder, and commit the new files in `public/demos/`. The main build does not do this.

The enquiry form of the interior demo sends to `/api/lead`, like the contact form.
