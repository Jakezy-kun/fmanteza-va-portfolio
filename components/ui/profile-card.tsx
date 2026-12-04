"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import styles from "./profile-card.module.css"

// Background-free version of /profile-illustration.webp (1000 x 1000).
const PORTRAIT = "/profile-illustration-cutout.webp"

/** How far the card leans toward the cursor, in degrees. */
const MAX_TILT = 8

/** The glare replays on its own this often (start to start), in ms. */
const GLARE_EVERY = 3000
/** Length of one pass; matches the sweep animation in the CSS. */
const GLARE_PASS = 900

/** Portrait card: a holographic tilt card that shows only the picture.
    `paused` stops the automatic glare; hovering or tapping still plays it. */
export function ProfileCard({ paused = false }: { paused?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const nextSweep = useRef<number | undefined>(undefined)

  // Written straight to CSS variables so pointer movement never re-renders React.
  const onPointerMove = (e: React.PointerEvent) => {
    const el = ref.current
    // mouse hover, or a finger pressing and dragging across the card
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const rect = el.getBoundingClientRect()
    const x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width))
    const y = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height))
    el.style.setProperty("--px", `${x * 100}%`)
    el.style.setProperty("--py", `${y * 100}%`)
    el.style.setProperty("--rx", `${(0.5 - y) * MAX_TILT}deg`)
    el.style.setProperty("--ry", `${(x - 0.5) * MAX_TILT}deg`)
    el.dataset.active = "true"
  }

  // starts the glare sweep; a pass already running finishes before another can start
  const sweep = () => {
    if (ref.current) ref.current.dataset.sweep = "true"
  }

  // first automatic pass; each finished pass then books the next one
  useEffect(() => {
    if (paused) return
    nextSweep.current = window.setTimeout(sweep, GLARE_EVERY)
    return () => window.clearTimeout(nextSweep.current)
  }, [paused])

  // counting from the last pass means a hover is never followed by an instant repeat
  const onSweepEnd = () => {
    delete ref.current?.dataset.sweep
    window.clearTimeout(nextSweep.current)
    if (!paused) nextSweep.current = window.setTimeout(sweep, GLARE_EVERY - GLARE_PASS)
  }

  const reset = () => {
    const el = ref.current
    if (!el) return
    for (const name of ["--px", "--py", "--rx", "--ry"]) el.style.removeProperty(name)
    delete el.dataset.active
  }

  return (
    <div
      ref={ref}
      className={styles.wrap}
      onPointerEnter={sweep}
      onPointerDown={onPointerMove}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      onPointerUp={(e) => e.pointerType !== "mouse" && reset()}
      onPointerCancel={reset}
    >
      <div className={styles.glow} aria-hidden />

      <div className={styles.card}>
        <div className={`${styles.layer} ${styles.base}`} aria-hidden />
        <div className={`${styles.layer} ${styles.holo}`} aria-hidden />

        <Image
          src={PORTRAIT}
          alt="Illustrated portrait of Ferdinand M. Manteza Jr."
          width={1000}
          height={1000}
          // already a small, sized WebP: serve it as is
          unoptimized
          loading="eager"
          fetchPriority="high"
          draggable={false}
          className={styles.portrait}
        />

        <div className={`${styles.layer} ${styles.glare}`} aria-hidden />
        <div
          className={`${styles.layer} ${styles.sheen}`}
          onAnimationEnd={onSweepEnd}
          aria-hidden
        />
      </div>
    </div>
  )
}
