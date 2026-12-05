"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Mail, FolderGit2, ChevronDown, MapPin } from "@/components/ui/icons"
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons"
import { Magnetic } from "@/components/ui/magnetic"
import { ProfileCard } from "@/components/ui/profile-card"
import { RoleRotator } from "@/components/ui/role-rotator"

const stats = [
  { value: "6+", label: "Projects shipped" },
  { value: "8", label: "Tech domains" },
  { value: "2+", label: "Years building" },
]

export function HeroSection() {
  // one switch for the hero's self-running motion: role rotator and card glare
  const [paused, setPaused] = useState(false)

  const scrollToAbout = () => {
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-4 pt-24 pb-20 overflow-hidden"
    >
      {/* Bold colorful backdrop */}

      <div className="relative max-w-6xl mx-auto grid md:grid-cols-[1.1fr_0.9fr] gap-12 items-center w-full">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center md:text-left"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-white/70 dark:bg-white/10 glass border border-blue-500/25 dark:border-white/15 text-gray-700 dark:text-gray-200 shadow-sm mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
            </span>
            Available for work
            <span className="hidden sm:inline-flex items-center gap-1 text-gray-600 dark:text-gray-300">
              <MapPin size={12} /> Davao City, PH
            </span>
          </motion.div>

          <RoleRotator paused={paused} onTogglePause={() => setPaused((p) => !p)} />
          <p className="mb-2 font-mono text-base md:text-lg font-medium text-gray-700 dark:text-gray-300">
            <span className="text-blue-700 dark:text-blue-300">Hello, World!</span> I&apos;m
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.05] tracking-tight text-gray-900 dark:text-white mb-4 text-balance">
            Ferdinand M.{" "}
            <span className="text-brand">Manteza Jr.</span>
          </h1>
          <h2 className="text-xl md:text-2xl font-medium text-gray-700 dark:text-gray-300 mb-4">
            <span className="font-semibold text-blue-700 dark:text-blue-300">Designer</span>,{" "}
            <span className="font-semibold text-red-700 dark:text-red-300">Developer</span>{" "}
            <span className="font-semibold text-amber-600 dark:text-amber-300">&amp;</span>{" "}
            <span className="font-semibold text-green-800 dark:text-green-300">Researcher</span>
          </h2>
          <p className="text-base md:text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-xl mx-auto md:mx-0">
            I design, build and test web, mobile and game products, from user research and
            market validation to full-stack delivery, with a focus on learning technology.
          </p>

          <div className="flex flex-wrap gap-3 justify-center md:justify-start mb-8">
            <motion.a
              href="#contact"
              whileTap={{ scale: 0.94 }}
              transition={{ type: "spring", stiffness: 500, damping: 22 }}
              className="group inline-flex items-center gap-2 px-7 py-3.5 btn-primary font-semibold rounded-full active:translate-y-0 active:scale-[0.97] touch-manipulation transition-all"
            >
              <Mail size={19} className="group-hover:rotate-6 group-active:rotate-6 transition-transform" />
              Hire Me
            </motion.a>
            <motion.button
              onClick={scrollToAbout}
              whileTap={{ scale: 0.94 }}
              transition={{ type: "spring", stiffness: 500, damping: 22 }}
              className="inline-flex items-center gap-2 px-7 py-3.5 font-semibold rounded-full bg-white/70 dark:bg-white/10 glass border border-black/10 dark:border-white/15 text-gray-900 dark:text-white hover:border-blue-500/60 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] touch-manipulation transition-all"
            >
              <FolderGit2 size={19} />
              View Projects
            </motion.button>
            <div className="flex items-center gap-2">
              <Magnetic strength={8}>
              <a
                href="https://github.com/Jakezy-kun"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="w-12 h-12 rounded-full flex items-center justify-center bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:scale-105 hover:shadow-xl transition-all"
              >
                <GithubIcon size={20} />
              </a>
              </Magnetic>
              <Magnetic strength={8}>
              <a
                href="https://www.linkedin.com/in/ferdinand-m-manteza-015564327/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="w-12 h-12 rounded-full flex items-center justify-center bg-[#0A66C2] text-white hover:scale-105 hover:shadow-lg transition-all"
              >
                <LinkedinIcon size={20} />
              </a>
              </Magnetic>
            </div>
          </div>

          <dl className="flex flex-wrap items-center justify-center md:justify-start gap-x-8 gap-y-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="text-center md:text-left"
              >
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                  {s.value}
                </dd>
                <dd className="font-mono text-[11px] uppercase text-gray-600 dark:text-gray-400">
                  {s.label}
                </dd>
              </motion.div>
            ))}
          </dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="flex justify-center relative"
        >
          <ProfileCard paused={paused} />
        </motion.div>
      </div>

      <motion.button
        onClick={() => document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        aria-label="Scroll to about section"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full flex items-center justify-center bg-white/70 dark:bg-white/10 glass border border-black/10 dark:border-white/15 text-gray-600 dark:text-gray-300 animate-bounce hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
      >
        <ChevronDown size={20} />
      </motion.button>
    </section>
  )
}
