"use client"

import { motion } from "framer-motion"
import { Mail, MapPin, Download, ArrowUpRight, Copy, Check, Pause, Play } from "@/components/ui/icons"
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons"
import { useState } from "react"
import { SectionHeading } from "@/components/ui/section-heading"
import { Magnetic } from "@/components/ui/magnetic"
import { PlasmaCanvas, PLASMA_PALETTES, type PlasmaPreset } from "@/components/ui/plasma-canvas"

const EMAIL = "fmanteza_230000001892@uic.edu.ph"
const RESUME_HREF = "/manteza-resume.pdf"

const channels = [
  {
    icon: Mail,
    label: "Email",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    gradient: "tone-red",
  },
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    value: "ferdinand-m-manteza",
    href: "https://www.linkedin.com/in/ferdinand-m-manteza-015564327/",
    gradient: "tone-blue",
  },
  {
    icon: GithubIcon,
    label: "GitHub",
    value: "github.com/Jakezy-kun",
    href: "https://github.com/Jakezy-kun",
    gradient: "tone-grey",
  },
]

export function ContactSection() {
  const [copied, setCopied] = useState(false)
  const [running, setRunning] = useState(true)
  const [preset, setPreset] = useState<PlasmaPreset>("aurora")

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="contact" className="relative py-20 md:py-28 px-4 overflow-hidden">
      <div className="relative max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build"
          highlight="together"
          description="Have a project, role, or collaboration in mind? My inbox is always open."
        />

        <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-5 md:gap-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="min-w-0 space-y-4"
          >
            <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white">
              Contact Information
            </h3>

            {channels.map((c) => {
              const isEmail = c.href.startsWith("mailto:")
              return (
                // the copy button sits over the card, not inside its link
                <div key={c.label} className="group/row relative">
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="group card-glass card-spotlight relative flex items-center gap-4 p-4 rounded-2xl group-hover/row:shadow-xl active:shadow-lg group-hover/row:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] touch-manipulation transition-all"
                  >
                    <Magnetic strength={6}>
                      <span className={`w-12 h-12 shrink-0 rounded-2xl tone-chip ${c.gradient} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <c.icon size={22} />
                      </span>
                    </Magnetic>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">
                        {c.label}
                      </span>
                      <span className="block font-semibold text-gray-900 dark:text-white truncate text-sm sm:text-base">
                        {c.value}
                      </span>
                    </span>
                    {/* room for the copy button */}
                    {isEmail && <span aria-hidden className="shrink-0 w-11 sm:w-[6.5rem]" />}
                    <ArrowUpRight
                      size={18}
                      className={`shrink-0 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all ${isEmail ? "hidden sm:block" : ""}`}
                    />
                  </a>
                  {isEmail && (
                    <button
                      type="button"
                      onClick={copyEmail}
                      aria-label={copied ? "Email copied" : "Copy email address"}
                      className="absolute right-4 sm:right-[3.125rem] top-1/2 -translate-y-1/2 group-hover/row:-mt-0.5 w-11 h-11 sm:w-[6.5rem] sm:h-9 inline-flex items-center justify-center gap-1.5 rounded-full text-xs font-semibold bg-black/5 dark:bg-white/10 text-gray-700 dark:text-gray-200 hover:bg-black/10 dark:hover:bg-white/20 touch-manipulation transition-all"
                    >
                      {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
                      <span className="hidden sm:inline">{copied ? "Copied!" : "Copy"}</span>
                    </button>
                  )}
                </div>
              )
            })}

            <div className="card-glass flex items-center gap-4 p-4 rounded-2xl">
              <span className="w-12 h-12 shrink-0 rounded-2xl tone-chip tone-green flex items-center justify-center">
                <MapPin size={22} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">Location</p>
                <p className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base">
                  Davao City, Philippines
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            whileTap={{ scale: 0.99 }}
            style={{ touchAction: "pan-y" }}
            className="relative min-w-0 flex flex-col justify-center items-center text-center rounded-3xl px-8 pt-10 pb-20 md:px-10 md:pt-12 overflow-hidden bg-blue-800 dark:bg-blue-900 text-white shadow-lg touch-manipulation"
          >
            {/* live plasma, follows the pointer; the blue fill shows until it paints */}
            <PlasmaCanvas preset={preset} running={running} />

            {/* plasma controls */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-2xl bg-black/35 glass border border-white/15 p-1.5">
              <button
                type="button"
                onClick={() => setRunning((r) => !r)}
                aria-pressed={!running}
                aria-label={running ? "Pause background animation" : "Play background animation"}
                className="w-9 h-9 rounded-xl flex items-center justify-center bg-white/10 hover:bg-white/20 border border-white/15 transition-colors"
              >
                {running ? <Pause size={14} /> : <Play size={14} />}
              </button>
              <div className="flex items-center gap-1.5" role="group" aria-label="Background colors">
                {(Object.keys(PLASMA_PALETTES) as PlasmaPreset[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setPreset(key)}
                    aria-pressed={preset === key}
                    title={PLASMA_PALETTES[key].label}
                    className={`w-9 h-9 rounded-xl ${PLASMA_PALETTES[key].swatch} border-2 transition-all active:scale-95 ${
                      preset === key ? "border-white shadow-lg" : "border-white/20 hover:border-white/50"
                    }`}
                  >
                    <span className="sr-only">{PLASMA_PALETTES[key].label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="relative">
              <h3 className="font-display text-2xl md:text-3xl font-bold mb-3 text-balance [text-shadow:0_2px_24px_rgba(0,0,0,0.45)]">
                Interested in working together?
              </h3>
              <p className="text-white/95 mb-7 max-w-sm">
                Download my resume to see experience, projects, and skills in detail.
              </p>

              <a
                href={RESUME_HREF}
                download="Manteza_resume.pdf"
                className="inline-flex items-center gap-2.5 px-8 py-4 bg-white text-blue-800 rounded-full font-bold shadow-xl hover:shadow-2xl hover:scale-[1.03] active:scale-[0.98] transition-all"
              >
                <Download size={20} />
                Download Resume
              </a>

              <p className="mt-5 text-xs text-white/90">
                Prefer email? <span className="font-semibold text-white break-all">{EMAIL}</span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
