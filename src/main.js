/* ============================================================
   main.js — app entry point.
   Loads styles, starts smooth scroll, builds the hero.
   ============================================================ */

import 'lenis/dist/lenis.css'
import './styles/tokens.css'
import './styles/base.css'
import './styles/hero.css'

import Lenis from 'lenis'
import { buildDeck } from './components/deck.js'
import { initSlider } from './components/slider.js'

/* Smooth scroll. There's nothing to scroll yet (single screen), but we
   set it up now so it's ready when sections are added below the hero.
   `autoRaf` lets Lenis run its own animation loop. When we add GSAP
   ScrollTrigger later, we'll drive Lenis from gsap.ticker instead. */
const lenis = new Lenis({
  autoRaf: true,
  lerp: 0.1,
})

// expose for quick console tinkering during development
window.lenis = lenis

/* ── The hue slider drives the page background ───────────────────────────
   One rainbow definition, used for BOTH the slider track and the background,
   so the background is always exactly the colour sitting under the knob.
   The 6th stop is the brand electric blue, so the page's "home" colour lives
   on the track. */
const SPECTRUM = [
  '#ff2d2d', // red
  '#ff8a00', // orange
  '#ffe000', // yellow
  '#38d430', // green
  '#00c2d6', // cyan
  '#3023e0', // electric blue (brand "home")
  '#8a2be2', // violet
  '#ff2dce', // magenta
  '#ff2d2d', // back to red
]
const HOME = 5 / (SPECTRUM.length - 1) // knob position of the electric-blue stop (0.625)

const hexToRgb = (h) => {
  const n = parseInt(h.slice(1), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}
const lerp = (a, b, t) => a + (b - a) * t

/* Colour of the rainbow at position t (0..1), interpolated between stops. */
function sampleSpectrum(t) {
  const segments = SPECTRUM.length - 1
  const x = gsapClamp01(t) * segments
  const i = Math.min(Math.floor(x), segments - 1)
  const f = x - i
  const [r1, g1, b1] = hexToRgb(SPECTRUM[i])
  const [r2, g2, b2] = hexToRgb(SPECTRUM[i + 1])
  return `rgb(${Math.round(lerp(r1, r2, f))} ${Math.round(lerp(g1, g2, f))} ${Math.round(lerp(b1, b2, f))})`
}
function gsapClamp01(t) {
  return Math.max(0, Math.min(1, t))
}

/* Paint the slider track from the same SPECTRUM so what you see under the
   knob matches the background it produces. */
const track = document.getElementById('hue-track')
if (track) {
  const stops = SPECTRUM.map(
    (c, i) => `${c} ${((i / (SPECTRUM.length - 1)) * 100).toFixed(1)}%`
  ).join(', ')
  track.style.background = `linear-gradient(90deg, ${stops})`
}

/* Set the page background to the colour under the knob. */
function setBackground(t) {
  document.documentElement.style.setProperty('--bg', sampleSpectrum(t))
}

// Wire the knob -> background, and start parked on the electric-blue "home".
initSlider((t) => setBackground(t), { initial: HOME })
setBackground(HOME)

// The carousel only moves cards — it has nothing to do with the site colour.
buildDeck()
