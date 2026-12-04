"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { Pause, Play } from "@/components/ui/icons"

// Every role from the projects, experience, achievements and certificates.
// Add one here and it joins the rotation. The first is shown on page load.
const roles = [
  "Full Stack Developer",
  "UI/UX Designer",
  "UX/Product Designer",
  "Frontend Developer",
  "Mobile Developer",
  "Game Developer",
  "QA Analyst & Tester",
  "Market Lead (CMO)",
  "Machine Learning Researcher",
  "Lead Researcher",
  "Esports Technical Director",
]
const tones = ["tone-blue", "tone-red", "tone-yellow", "tone-green"]
const ROLE_MS = 2600

/** Terminal line whose answer cycles through the roles: `$ whoami → <role>`. */
export function RoleRotator({ paused, onTogglePause }: { paused: boolean; onTogglePause: () => void }) {
  const [index, setIndex] = useState(0)
  const [hovered, setHovered] = useState(false)
  // reduced motion: roles still change, but only by fading
  const reduced = useReducedMotion()
  const role = roles[index]

  useEffect(() => {
    if (paused || hovered) return
    const timer = setInterval(() => setIndex((i) => (i + 1) % roles.length), ROLE_MS)
    return () => clearInterval(timer)
  }, [paused, hovered])

  return (
    <div className="mb-4 flex flex-col items-center gap-2 font-mono text-[13px] sm:flex-row sm:justify-center sm:text-sm md:flex-col md:items-start lg:flex-row lg:items-center lg:justify-start">
      <p className="sr-only">Roles: {roles.join(", ")}.</p>

      <p className="flex items-center gap-x-2" aria-hidden>
        <span className="text-green-700 dark:text-green-300">$</span>
        <span className="text-gray-600 dark:text-gray-300">whoami</span>
        <span className="text-gray-600 dark:text-gray-300">→</span>
      </p>

      <div className="flex items-center gap-1.5">
        <div
          onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
          onPointerLeave={() => setHovered(false)}
          className={`${tones[index % tones.length]} tone-chip flex h-9 items-center gap-1.5 rounded-full border px-3 transition-colors duration-500`}
          aria-hidden
        >
          {/* monospace font, so the width in `ch` follows the word exactly */}
          <span
            className="relative block h-5 overflow-hidden whitespace-pre font-semibold leading-5 transition-[width] duration-500 ease-out"
            style={{ width: `${role.length}ch` }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={role}
                className="absolute left-0 top-0 flex"
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -14, filter: "blur(4px)" }}
                transition={{ duration: 0.22 }}
              >
                {Array.from(role).map((char, i) => (
                  <motion.span
                    key={i}
                    className="inline-block whitespace-pre"
                    initial={reduced ? { opacity: 0 } : { opacity: 0, y: 14, filter: "blur(5px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.3, delay: reduced ? 0 : i * 0.018, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {char}
                  </motion.span>
                ))}
              </motion.span>
            </AnimatePresence>
          </span>
          <span className="type-cursor shrink-0" style={{ background: "var(--tone)" }} />
        </div>

        <button
          type="button"
          onClick={onTogglePause}
          aria-label={paused ? "Play role and glare animations" : "Pause role and glare animations"}
          title={paused ? "Play" : "Pause"}
          className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-gray-600 transition-colors after:absolute after:-inset-1.5 after:content-[''] hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-white/10 dark:hover:text-white touch-manipulation"
        >
          {paused ? <Play size={13} /> : <Pause size={13} />}
        </button>
      </div>
    </div>
  )
}
