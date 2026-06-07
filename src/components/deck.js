/* ============================================================
   deck.js — the centre-mode card carousel.

   Previously this hand-rolled a fanned deck by computing a transform
   for every card from its distance to the centre. We now hand that job
   to Swiper (swiperjs.com) using its "coverflow" effect, flattened to
   match the reference: no tilt, no arc — just a level row of cards where
   the centre one is largest and its neighbours shrink and tuck behind.

   Swiper also gives us real swipe / drag navigation, which the old
   static deck never had.
   ============================================================ */

import Swiper from 'swiper'
import { EffectCoverflow } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-coverflow'

import { heroDeck } from '../data/palettes.js'

/* Paint the 4 palette dots above the deck from a library item. */
function paintPalette(item) {
  const dots = document.querySelectorAll('#palette span')
  const palette = item?.palette || []
  dots.forEach((dot, i) => {
    dot.style.background = palette[i] || 'transparent'
  })
}

/* Build the carousel.
   onActiveChange(item) fires whenever a new card becomes the centre one,
   so the page (e.g. the hue knob) can react. */
export function buildDeck({ onActiveChange } = {}) {
  const wrapper = document.getElementById('deck-wrapper')
  if (!wrapper) return

  const centreIndex = Math.floor(heroDeck.length / 2)

  // One .swiper-slide per library item. Swiper reads each slide's width
  // from CSS (we set it to --card-w) because slidesPerView is 'auto'.
  heroDeck.forEach((item, i) => {
    const slide = document.createElement('figure')
    slide.className = 'swiper-slide deck__card'

    const img = document.createElement('img')
    img.src = item.image
    img.alt = item.title
    img.loading = i === centreIndex ? 'eager' : 'lazy'
    slide.appendChild(img)

    wrapper.appendChild(slide)
  })

  // Report whichever card is centred (and repaint its palette dots).
  const handleActive = (swiper) => {
    const item = heroDeck[swiper.realIndex]
    paintPalette(item)
    if (typeof onActiveChange === 'function') onActiveChange(item)
  }

  const swiper = new Swiper('#deck-swiper', {
    modules: [EffectCoverflow],
    effect: 'coverflow',
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: 'auto',
    loop: false,
    initialSlide: centreIndex,
    speed: 480,
    // Flattened coverflow, tuned against the Figma reference:
    //   rotate 0  → no tilt (cards stay upright)
    //   stretch   → POSITIVE pulls neighbours toward centre so they overlap
    //   depth     → small 3D recede behind the centre card
    //   scale     → gentle per-step shrink (kept high so neighbours stay legible)
    coverflowEffect: {
      rotate: 0,
      stretch: 80,
      depth: 50,
      scale: 0.88,
      modifier: 1,
      slideShadows: false,
    },
    on: {
      init: handleActive,
      slideChange: handleActive,
    },
  })

  return swiper
}
