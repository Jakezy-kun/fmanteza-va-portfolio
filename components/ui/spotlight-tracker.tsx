"use client"

import { useEffect } from "react"

/**
 * One shared listener that tells whichever `.card-spotlight` is under the
 * mouse or finger where it is. A finger also marks the card `data-pressed`,
 * the touch counterpart of hovering it.
 */
export function SpotlightTracker() {
  useEffect(() => {
    let pressed: HTMLElement | null = null
    const cardAt = (e: PointerEvent) =>
      e.target instanceof Element ? e.target.closest<HTMLElement>(".card-spotlight") : null

    const place = (card: HTMLElement, e: PointerEvent) => {
      const rect = card.getBoundingClientRect()
      card.style.setProperty("--spot-x", `${e.clientX - rect.left}px`)
      card.style.setProperty("--spot-y", `${e.clientY - rect.top}px`)
    }
    const onMove = (e: PointerEvent) => {
      const card = cardAt(e)
      if (card) place(card, e)
    }
    const onDown = (e: PointerEvent) => {
      const card = cardAt(e)
      if (!card || e.pointerType === "mouse") return
      place(card, e)
      card.dataset.pressed = "true"
      pressed = card
    }
    const release = () => {
      if (pressed) delete pressed.dataset.pressed
      pressed = null
    }
    // iOS only applies :active styles when a touch listener exists
    const noop = () => {}

    const events: [string, EventListener][] = [
      ["pointermove", onMove as EventListener],
      ["pointerdown", onDown as EventListener],
      ["pointerup", release],
      ["pointercancel", release],
      ["touchstart", noop],
    ]
    for (const [name, fn] of events) document.addEventListener(name, fn, { passive: true })
    return () => {
      for (const [name, fn] of events) document.removeEventListener(name, fn)
    }
  }, [])

  return null
}
