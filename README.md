# ✦ Midnight Magic — an animated birthday invitation

A fully-animated, deliberately *non-generic* birthday party invite site.
Aurora-lit night sky, drifting balloons, a hand-built CSS layer cake with
candles you can **blow out**, a live countdown, scroll-reveals, 3D tilt cards,
and an RSVP that ends in a confetti celebration.

Built with **React + Vite + Tailwind CSS v4**, animated with **Framer Motion**
and **canvas-confetti**.

## Quick start

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the build
```

## Make it *your* party — edit one file

Everything on the page is driven by [`src/data/party.js`](src/data/party.js).
Change the celebrant, date, venue, schedule, dress code, gift note and RSVP
contact there — no components to touch.

```js
celebrant: 'Luna',
turningAge: 25,
dateISO: '2026-06-28T19:00:00+05:30',
venue: { name: 'The Lumen Rooftop', /* … */ },
```

### Wiring up real RSVPs

By default the RSVP form runs in **demo mode** (it logs to the console and
celebrates). To collect real responses, set `rsvp.endpoint` in
`src/data/party.js` to a POST endpoint — e.g. a free
[Formspree](https://formspree.io) form, a Google Apps Script web app, or a
Netlify function. The form POSTs JSON: `{ name, contact, attending, guests,
dietary, message }`.

## Project structure

```
src/
  data/party.js        ← the single source of truth (edit this)
  hooks/useCountdown.js
  lib/celebrate.js     ← confetti helpers
  components/
    Background.jsx      aurora + stars + floating balloons
    Hero.jsx            headline + cake + "add to calendar"
    Cake.jsx            tap-to-blow-out candle cake (CSS)
    Countdown.jsx       live flip countdown
    Details.jsx         when / where / dress code / fine print (tilt cards)
    Schedule.jsx        timeline of the evening
    Gifts.jsx           gift note
    RSVP.jsx            interactive RSVP + celebration
    Navbar.jsx Marquee.jsx Footer.jsx Reveal.jsx TiltCard.jsx
```

## Notes

- Respects `prefers-reduced-motion` — animations calm down for those who ask.
- Fully responsive, mobile-first.
- Palette + fonts live as design tokens in [`src/index.css`](src/index.css).
