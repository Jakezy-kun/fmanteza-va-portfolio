"use client"

import { useRef } from "react"
import Image from "next/image"
import styles from "./profile-card.module.css"

// Background-free version of /profile-illustration.webp (1000 x 1000).
const PORTRAIT = "/profile-illustration-cutout.webp"

/** How far the card leans toward the cursor, in degrees. Kept small so the button stays easy to hit. */
const MAX_TILT = 8

/** Developer card: holographic tilt card with a cut-out portrait and a frosted contact bar. */
export function ProfileCard() {
  const ref = useRef<HTMLDivElement>(null)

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
      onPointerDown={onPointerMove}
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      onPointerUp={(e) => e.pointerType !== "mouse" && reset()}
      onPointerCancel={reset}
    >
      <div className={styles.glow} aria-hidden />

      <article aria-label="Profile card" className={`${styles.card} text-left text-white`}>
        <div className={`${styles.layer} ${styles.base}`} aria-hidden />
        <div className={`${styles.layer} ${styles.holo}`} aria-hidden />
        <div className={`${styles.layer} ${styles.scrim}`} aria-hidden />

        <div className={styles.heading}>
          <p className={`${styles.name} font-display font-bold tracking-tight`}>Ferdinand Manteza</p>
          <p className={styles.role}>UX Designer &amp; Full Stack Developer</p>
        </div>

        <Image
          src={PORTRAIT}
          alt="Illustrated portrait of Ferdinand M. Manteza Jr."
          width={1000}
          height={1000}
          // already a small, sized WebP: serve it as is, shared with the avatar below
          unoptimized
          loading="eager"
          fetchPriority="high"
          draggable={false}
          className={styles.portrait}
        />

        <div className={`${styles.layer} ${styles.fade}`} aria-hidden />
        <div className={`${styles.layer} ${styles.glare}`} aria-hidden />

        <div className="absolute inset-x-4 bottom-4 z-[3] flex items-center gap-2.5 rounded-2xl border border-white/15 bg-[#202124]/92 p-3 backdrop-blur-xl backdrop-saturate-150">
          <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-white/30 bg-[#8ab4f8]" aria-hidden>
            {/* head-and-shoulders crop of the same portrait */}
            <Image src={PORTRAIT} alt="" width={1000} height={1000} unoptimized loading="eager" className="absolute -left-[12px] top-0 w-[68px] max-w-none" />
          </span>
          <div className="min-w-0 flex-1">
            <a
              href="https://github.com/Jakezy-kun"
              target="_blank"
              rel="noopener noreferrer"
              className="block truncate text-sm font-semibold leading-tight hover:underline"
            >
              @Jakezy-kun
            </a>
            <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-200">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-green-300" aria-hidden />
              <span className="truncate">Available for work</span>
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex min-h-[44px] shrink-0 items-center rounded-full bg-[#8ab4f8] px-3.5 text-xs font-bold text-[#202124] whitespace-nowrap hover:bg-[#aecbfa] active:scale-95 touch-manipulation transition-all"
          >
            Contact Me
          </a>
        </div>
      </article>
    </div>
  )
}
