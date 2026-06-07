/* ============================================================
   slider.js — the draggable hue knob.

   For now this is visual only: the knob slides along the rainbow track
   and reports a 0–1 position (which we'll later map to a hue and use to
   filter the library). GSAP's Draggable handles mouse + touch + bounds.
   ============================================================ */

import gsap from 'gsap'
import Draggable from 'gsap/Draggable'

gsap.registerPlugin(Draggable)

export function initSlider(onChange, { initial = 0.5 } = {}) {
  const track = document.getElementById('hue-track')
  const knob = document.getElementById('hue-knob')
  if (!track || !knob) return

  // How far the knob's centre can travel: from one inset edge to the other.
  const reach = () => track.clientWidth - knob.offsetWidth

  // Convert a 0..1 position into the knob's x translation (and back).
  const toX = (t) => gsap.utils.clamp(0, 1, t) * reach() - reach() / 2
  const toT = (x) => (reach() > 0 ? gsap.utils.clamp(0, 1, (x + reach() / 2) / reach()) : 0.5)

  // Translate the knob's current x into a 0..1 position and report it out.
  function report() {
    if (typeof onChange === 'function') onChange(toT(gsap.getProperty(knob, 'x')))
  }

  const draggable = Draggable.create(knob, {
    type: 'x',
    bounds: track,
    inertia: false,
    onDrag: report,
    onThrowUpdate: report,
  })[0]

  // Park the knob at its starting position (instant, no animation).
  gsap.set(knob, { x: toX(initial) })
  draggable.update()

  // Keep the knob inside its bounds when the viewport (and track) resize.
  window.addEventListener('resize', () => {
    const half = reach() / 2
    const x = gsap.utils.clamp(-half, half, gsap.getProperty(knob, 'x'))
    gsap.set(knob, { x })
  })

  // Drive the knob from outside (e.g. the carousel) to a 0..1 position.
  // t is measured the same way `report()` reads it: 0 = left edge, 1 = right.
  function setPosition(t) {
    const half = reach() / 2
    const x = gsap.utils.clamp(0, 1, t) * reach() - half
    gsap.to(knob, { x, duration: 0.45, ease: 'power2.out' })
  }

  return { setPosition }
}
