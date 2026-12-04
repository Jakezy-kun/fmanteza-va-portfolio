"use client"

import { useEffect, useRef } from "react"
import styles from "./ambient-background.module.css"

/**
 * Site-wide "breathing" wash of the four Google colours, fixed behind all
 * content. One extra glow follows the mouse or finger.
 *
 * Only transform and opacity animate (no blur filters), so it stays cheap on
 * phones. Reduced-motion visitors get the same colours, held still.
 */
export function AmbientBackground() {
  const follow = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = follow.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let frame = 0
    const move = (x: number, y: number) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        el.style.transform = `translate3d(${x}px, ${y}px, 0)`
        el.dataset.on = "true"
      })
    }
    const onPointer = (e: PointerEvent) => move(e.clientX, e.clientY)
    // touchmove keeps firing while the page scrolls; pointermove stops there
    const onTouch = (e: TouchEvent) => e.touches[0] && move(e.touches[0].clientX, e.touches[0].clientY)

    window.addEventListener("pointermove", onPointer, { passive: true })
    window.addEventListener("pointerdown", onPointer, { passive: true })
    window.addEventListener("touchmove", onTouch, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("pointermove", onPointer)
      window.removeEventListener("pointerdown", onPointer)
      window.removeEventListener("touchmove", onTouch)
    }
  }, [])

  return (
    <div className={styles.layer} aria-hidden>
      <div className={`${styles.orb} ${styles.blue}`} />
      <div className={`${styles.orb} ${styles.red}`} />
      <div className={`${styles.orb} ${styles.yellow}`} />
      <div className={`${styles.orb} ${styles.green}`} />
      <div ref={follow} className={styles.follow} />
    </div>
  )
}
