"use client"

import { useEffect } from "react"

/** One shared listener that tells whichever `.card-spotlight` is under the cursor where the cursor is. */
export function SpotlightTracker() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !(e.target instanceof Element)) return
      const card = e.target.closest<HTMLElement>(".card-spotlight")
      if (!card) return
      const rect = card.getBoundingClientRect()
      card.style.setProperty("--spot-x", `${e.clientX - rect.left}px`)
      card.style.setProperty("--spot-y", `${e.clientY - rect.top}px`)
    }
    document.addEventListener("pointermove", onMove, { passive: true })
    return () => document.removeEventListener("pointermove", onMove)
  }, [])

  return null
}
