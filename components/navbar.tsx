"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { Menu, X, Clock } from "@/components/ui/icons"
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { BrandLogo } from "@/components/ui/brand-logo"

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Certificates", href: "#certificates" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [time, setTime] = useState<string>("")
  const [active, setActive] = useState<string>("#home")
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 })

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24)
    }
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      const philippinesTime = new Intl.DateTimeFormat('en-PH', {
        timeZone: 'Asia/Manila',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      }).format(now)

      setTime(philippinesTime)
    }

    updateTime()
    const interval = setInterval(updateTime, 30000)

    return () => clearInterval(interval)
  }, [])

  // While a clicked jump is scrolling, the indicator stays on the target
  // instead of stepping through every section passed on the way.
  const jumping = useRef(false)
  const inView = useRef("#home")
  const settleTimer = useRef<number | undefined>(undefined)

  // the jump is over once no scroll event has arrived for `quietMs`
  const endJumpAfter = useCallback((quietMs: number) => {
    window.clearTimeout(settleTimer.current)
    settleTimer.current = window.setTimeout(() => {
      jumping.current = false
    }, quietMs)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          inView.current = `#${entry.target.id}`
          if (!jumping.current) setActive(inView.current)
        })
      },
      { rootMargin: "-40% 0px -55% 0px" }
    )
    navItems.forEach((item) => {
      const el = document.querySelector(item.href)
      if (el) observer.observe(el)
    })

    const handleScroll = () => {
      if (jumping.current) endJumpAfter(300)
    }
    // the visitor taking over mid-jump hands the indicator back to the observer
    const interrupt = () => {
      if (!jumping.current) return
      jumping.current = false
      window.clearTimeout(settleTimer.current)
      setActive(inView.current)
    }
    const inputs = ["wheel", "touchstart", "pointerdown", "keydown"]
    window.addEventListener("scroll", handleScroll, { passive: true })
    inputs.forEach((type) => window.addEventListener(type, interrupt, { passive: true }))

    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", handleScroll)
      inputs.forEach((type) => window.removeEventListener(type, interrupt))
      window.clearTimeout(settleTimer.current)
    }
  }, [endJumpAfter])

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      jumping.current = true
      // longer than between scroll events: smooth scrolling can be slow to start
      endJumpAfter(2000)
      element.scrollIntoView({ behavior: "smooth" })
      setActive(href)
      setIsOpen(false)
    }
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-white/75 dark:bg-gray-950/70 glass shadow-lg shadow-black/5 border-b border-black/5 dark:border-white/10"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      {/* Scroll progress */}
      <motion.div
        style={{ scaleX: progress }}
        className="absolute bottom-0 left-0 right-0 h-[3px] origin-left google-bar"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => scrollToSection("#home")}
            aria-label="Go to home"
            className="flex items-center gap-2.5 group"
          >
            <BrandLogo eager className="transition-transform group-hover:scale-105 group-active:scale-95" />
            <span className="hidden sm:block text-left leading-tight">
              <span className="block text-sm font-bold whitespace-nowrap text-gray-900 dark:text-white font-display">
                Ferdinand Manteza Jr.
              </span>
              <span className="block font-mono text-[11px] text-gray-500 dark:text-gray-400">
                Designer &amp; Developer
              </span>
            </span>
          </motion.button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className={`relative px-2.5 xl:px-3 py-2 text-sm whitespace-nowrap font-medium rounded-lg transition-colors ${
                  active === item.href
                    ? "text-blue-700 dark:text-white"
                    : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                }`}
              >
                {item.name}
                {active === item.href && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 -z-10 rounded-lg bg-blue-600/10 dark:bg-white/10 border border-blue-600/20 dark:border-white/10"
                  />
                )}
              </button>
            ))}

            {/* Subtle live clock */}
            <div
              className="hidden xl:flex items-center gap-1.5 ml-2 whitespace-nowrap px-2.5 py-1.5 text-xs text-gray-500 dark:text-gray-400"
              title="Philippines time"
            >
              <Clock className="h-3.5 w-3.5" />
              <span className="tabular-nums font-medium">{time || "--:--"}</span>
              <span className="text-[10px] uppercase tracking-wider">PH</span>
            </div>

            <div className="ml-2 flex items-center gap-2">
              <ThemeToggle />
              <button
                onClick={() => scrollToSection("#contact")}
                className="px-4 py-2 text-sm font-semibold whitespace-nowrap rounded-full btn-primary"
              >
                Hire Me
              </button>
            </div>
          </div>

          {/* Mobile controls */}
          <div className="lg:hidden flex items-center gap-2">
            <ThemeToggle />
            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              whileTap={{ scale: 0.85, rotate: 8 }}
              className="p-2.5 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 active:bg-black/10 dark:active:bg-white/15 transition-colors touch-manipulation min-w-[44px] min-h-[44px] flex items-center justify-center"
            >
              <motion.span
                key={isOpen ? "x" : "menu"}
                initial={{ rotate: -45, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 0.18 }}
              >
                {isOpen ? <X size={22} /> : <Menu size={22} />}
              </motion.span>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation — springy stagger + tap bounce so it feels alive */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.button
              aria-hidden
              tabIndex={-1}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="lg:hidden fixed inset-0 top-16 -z-10 bg-black/20 backdrop-blur-[1px] cursor-default"
            />
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 30 }}
              className="lg:hidden overflow-hidden bg-white/95 dark:bg-gray-950/95 glass border-t border-black/5 dark:border-white/10"
            >
              <div className="px-4 py-4 space-y-1">
                {navItems.map((item, i) => (
                  <motion.button
                    key={item.name}
                    initial={{ opacity: 0, x: -16, scale: 0.98 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    transition={{ delay: 0.03 + i * 0.045, type: "spring", stiffness: 400, damping: 26 }}
                    whileTap={{ scale: 0.96, x: 4 }}
                    onClick={() => scrollToSection(item.href)}
                    className={`block w-full text-left px-4 py-3 rounded-xl text-[15px] font-medium transition-colors touch-manipulation active:scale-[0.98] min-h-[48px] ${
                      active === item.href
                        ? "chip-selected border"
                        : "text-gray-700 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 active:bg-black/10 dark:active:bg-white/15"
                    }`}
                  >
                    {item.name}
                  </motion.button>
                ))}

                <div className="flex items-center gap-3 pt-3">
                  <motion.button
                    onClick={() => scrollToSection("#contact")}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 px-4 py-3.5 text-sm font-semibold rounded-full btn-primary active:scale-[0.97] touch-manipulation min-h-[48px]"
                  >
                    Hire Me
                  </motion.button>
                  <div className="flex items-center gap-1.5 px-3 py-2 text-xs text-gray-500 dark:text-gray-400 tabular-nums">
                    <Clock className="h-4 w-4" />
                    {time || "--:--"} PH
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  )
}
