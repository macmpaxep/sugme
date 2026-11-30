# sugme.com website

Next.js 15 (App Router), exported as a static site. The design and its checks come from Taste Skill
(design-taste-frontend); its CSS and scripts live in `public/assets`.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/, ready for Vercel, Netlify or any host
```

## Where things are

- `app/page.tsx`: all the page's text, prices and sections.
- `app/layout.tsx`: page title, description, fonts, colours.
- `public/site.css`: the palette (stone and olive) and small layout rules.
- `public/assets`: the design kit. Do not edit it by hand.

## Before going live

- The form sends to `hello@sugme.example` as a stand-in. Put a real form service address
  (Formspree, Basin, your CRM's form URL) in `data-endpoint` on the form in `app/page.tsx`.
- Add `share.jpg` (1200x630) in `public/` for link previews.
- Real photographs of the team and finished client work would replace the UI mock-ups over time.
