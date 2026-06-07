/* ============================================================
   palettes.js — the single source of truth for the library.

   Each entry: an image, the 4-colour palette "pulled" from it, and a
   representative hue (0–360°) we'll use later to drive the hue slider's
   filtering. For now the palettes are hand-sampled by eye; later we'll
   extract them from the pixels.
   ============================================================ */

export const library = [
  {
    id: 'kandinsky',
    title: 'Composition VIII — Kandinsky (1923)',
    image: '/images/kandinsky.jpg',
    palette: ['#e9e2d0', '#2a2622', '#c44a63', '#3f6fa3'],
    hue: 45,
  },
  {
    id: 'saul-leiter',
    title: 'New York street — Saul Leiter (1950s)',
    image: '/images/saul-leiter.jpg',
    palette: ['#1c1410', '#a83a2a', '#b98a4d', '#3a5450'],
    hue: 15,
  },
  {
    id: 'hockney-pool',
    title: 'A Bigger Splash — David Hockney',
    image: '/images/hockney-pool.jpg',
    palette: ['#3f7cc0', '#7ec3dd', '#d98f8c', '#eef1ec'],
    hue: 205,
  },
  {
    id: 'in-the-mood-for-love',
    title: 'In the Mood for Love — Wong Kar-wai (2000)',
    image: '/images/in-the-mood-for-love.jpg',
    palette: ['#b9322f', '#6d2b2e', '#c79a55', '#7a7d52'],
    hue: 5,
  },
  {
    id: 'tim-walker',
    title: 'Editorial — Tim Walker',
    image: '/images/tim-walker.jpg',
    palette: ['#4a8fc0', '#c0392b', '#e8e6e2', '#caa07a'],
    hue: 350,
  },
  {
    id: 'hilma-af-klint',
    title: 'The Ten Largest, No. 3 — Hilma af Klint (1907)',
    image: '/images/hilma-af-klint.jpg',
    palette: ['#e07a3c', '#e6a6b0', '#7fb2cf', '#f0e2cd'],
    hue: 25,
  },
  {
    id: 'eggleston-red-ceiling',
    title: 'The Red Ceiling — William Eggleston (1973)',
    image: '/images/eggleston-red-ceiling.jpg',
    palette: ['#c2241f', '#7d130f', '#e8d6bc', '#3a0a08'],
    hue: 2,
  },
  /* --- extras, ready for the library grid below the hero later --- */
  {
    id: 'green-sofa',
    title: 'Green sofa interior',
    image: '/images/green-sofa.jpg',
    palette: ['#5f6e3a', '#c0392b', '#d4a23c', '#d98a9a'],
    hue: 80,
  },
  {
    id: 'orange-tv',
    title: 'Retro orange TV',
    image: '/images/orange-tv.jpg',
    palette: ['#c9622b', '#e8d8b6', '#4a7d72', '#8f8f86'],
    hue: 22,
  },
  {
    id: 'laundry-line',
    title: 'Laundry line, golden hour',
    image: '/images/laundry-line.jpg',
    palette: ['#6e7d3a', '#d9a24a', '#6f9aa0', '#c06a44'],
    hue: 70,
  },
  {
    id: 'flower-socks',
    title: 'Pastel socks & flowers',
    image: '/images/flower-socks.jpg',
    palette: ['#5aa0d4', '#e89aa0', '#e6d35c', '#b7a6cf'],
    hue: 205,
  },
]

/* Quick lookup by id. */
const byId = Object.fromEntries(library.map((item) => [item.id, item]))

/* The curated 7-card spread for the hero, left → right.
   The centre (index 3) is the largest, foremost card. The order sweeps
   cool → warm so the fan itself previews "browse by hue". */
export const heroDeck = [
  'kandinsky',
  'saul-leiter',
  'hockney-pool',
  'in-the-mood-for-love', // centre
  'tim-walker',
  'hilma-af-klint',
  'eggleston-red-ceiling',
].map((id) => byId[id])
