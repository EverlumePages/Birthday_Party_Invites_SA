/**
 * ─────────────────────────────────────────────────────────────
 *  THE ONE FILE TO EDIT.
 *  Change everything about the party here — the whole site reads
 *  from this object. No need to touch any component.
 * ─────────────────────────────────────────────────────────────
 */

export const party = {
  // Who & what
  celebrant: 'Samadhi',
  turningAge: 25,
  tagline: 'is turning twenty-five — and the stars are throwing a party.',
  hostedBy: 'Hosted with love by the Rivera family',

  // The moment (ISO 8601, include timezone offset for accuracy)
  dateISO: '2026-06-28T19:00:00+05:30',
  // Pretty strings (auto-derived too, but you can override the vibe)
  dateLabel: 'Saturday, June 28th',
  timeLabel: '7:00 PM till late',

  // Where
  venue: {
    name: 'The Lumen Rooftop',
    address: '14 Skyline Avenue, Cloud District',
    city: 'Bengaluru',
    mapsUrl: 'https://maps.google.com/?q=The+Lumen+Rooftop+Bengaluru',
    note: 'Take the glass elevator to floor 12 — follow the fairy lights.',
  },

  // The vibe
  dressCode: {
    title: 'Starlit Cocktail',
    detail: 'Midnight blues, golds & anything that shimmers under the lights.',
  },

  // What to expect — the evening's flow
  schedule: [
    { time: '7:00 PM', title: 'Doors & Welcome Fizz', icon: 'Sparkles', desc: 'Arrive, grab a glass, find the photo wall.' },
    { time: '8:00 PM', title: 'Feast Under the Stars', icon: 'UtensilsCrossed', desc: 'A rooftop dinner spread you will dream about.' },
    { time: '9:30 PM', title: 'Cake & the Big Wish', icon: 'Cake', desc: 'Candles, confetti, and an off-key Happy Birthday.' },
    { time: '10:00 PM', title: 'Dance Floor Opens', icon: 'Disc3', desc: 'DJ Nova takes over until the stars fade.' },
  ],

  // RSVP
  rsvp: {
    deadlineLabel: 'Kindly reply by June 18th',
    // Where the form posts. Leave null for a local demo (logs + celebrates).
    // Drop in a Formspree / Google Apps Script / Netlify endpoint to go live.
    endpoint: null,
    contactName: 'Maya',
    contactPhone: '+91 98xxx xxxxx',
  },

  // Gifts
  gifts: {
    headline: 'Your presence is the present',
    detail:
      'Truly — just bring yourself. But if you insist, Samadhi is quietly saving for a trip to Iceland to chase the real aurora.',
    fundUrl: null, // optional link to a contribution fund
  },

  // Little details
  details: {
    plusOnes: true,
    kidsWelcome: false,
    parking: 'Valet available at the lobby entrance.',
    secret: false, // set true to show a "keep it a surprise!" banner
  },
}

export default party
