# Power Gym site

The public Power Gym site (Sohag): one self-contained page with Arabic/English, dark/light,
the store, the tools and the timetable.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000

For a production build:

```bash
npm run build
npm start
```

No database, no accounts, no environment variables. Cart checkout and class booking go to
WhatsApp with the gym's number, which is set in one place inside `public/site.html`
(the `CONFIG` block: `phoneDisplay`, `tel`, `whatsapp`).

## Where things live

- `public/site.html` — the whole site (HTML, CSS, JS and every photo embedded).
- `next.config.mjs` — serves that file at `/`.
- `app/layout.jsx` — the one Next layout.
