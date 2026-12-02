"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Award, Building2, Layers, Pause, Play, Star } from "lucide-react"
import { SectionHeading } from "@/components/ui/section-heading"
import { CertificateLightbox } from "@/components/ui/certificate-lightbox"
import { CertificateMarquee } from "@/components/ui/certificate-marquee"
import { SearchField, ResultsBar, EmptyState } from "@/components/ui/browse-controls"
import {
  CERTIFICATES,
  CERTIFICATE_CATEGORIES,
  formatCertDate,
  type Certificate,
  type CertificateCategory,
} from "@/data/certificates"

/* ---------- derived data (static) ---------- */

const sorted = [...CERTIFICATES].sort((a, b) => b.date.localeCompare(a.date))
const categories = CERTIFICATE_CATEGORIES.filter((c) => sorted.some((x) => x.category === c.id))
const issuerCount = new Set(sorted.map((c) => c.issuer)).size
const byCategory = (id: CertificateCategory) => sorted.filter((c) => c.category === id)
const catInfo = (id: CertificateCategory) => CERTIFICATE_CATEGORIES.find((c) => c.id === id)!

/* ---------- section ---------- */

export function CertificatesSection() {
  const [active, setActive] = useState<CertificateCategory | "all">("all")
  const [query, setQuery] = useState("")
  const [carouselPaused, setCarouselPaused] = useState(false)
  const [viewer, setViewer] = useState<{ items: Certificate[]; index: number } | null>(null)

  // Search + category tabs narrow the Featured row; the viewer browses what is on screen.
  const needle = query.trim().toLowerCase()
  const visible = sorted.filter(
    (c) =>
      (active === "all" || c.category === active) &&
      (!needle ||
        [c.title, c.issuer, c.role, c.kind, c.location ?? "", catInfo(c.category).label, formatCertDate(c.date)]
          .join(" ")
          .toLowerCase()
          .includes(needle)),
  )
  const filtering = active !== "all" || needle !== ""
  const reset = () => {
    setActive("all")
    setQuery("")
  }

  const open =(list: Certificate[], cert: Certificate) => setViewer({ items: list, index: list.indexOf(cert) })

  return (
    <section id="certificates" className="relative py-20 md:py-28 px-4 bg-white dark:bg-gray-950 overflow-hidden">
      <div className="absolute inset-0 bg-mesh-bold opacity-40" aria-hidden />
      <div className="relative max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Certificates"
          title="Always learning,"
          highlight="always showing up"
          description="Google UX design and AI prompting courses, plus talks, workshops and community work — from Davao tech meetups to research talks in Manila."
        />

        {/* at-a-glance numbers */}
        <motion.ul
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5 }}
          className="-mt-4 md:-mt-6 mb-10 flex flex-wrap justify-center gap-2 sm:gap-3"
        >
          <Stat icon={Award} value={sorted.length} label="certificates" />
          <Stat icon={Layers} value={categories.length} label="categories" />
          <Stat icon={Building2} value={issuerCount} label="organizations" />
        </motion.ul>

        {/* Search + category tabs narrow the Featured row below */}
        <div className="mb-4">
          <SearchField
            value={query}
            onChange={setQuery}
            label="Search certificates"
            placeholder="Search by title, issuer, or role…"
            className="max-w-xl mx-auto"
          />
        </div>

        <div className="-mx-4 px-4 overflow-x-auto scrollbar-none mb-5">
          <div
            role="group"
            aria-label="Filter certificates by category"
            className="flex w-max mx-auto gap-1.5 p-1.5 rounded-full bg-white/80 dark:bg-white/[0.04] border border-black/10 dark:border-white/10 shadow-sm"
          >
            <Tab label="All" count={sorted.length} selected={active === "all"} onClick={() => setActive("all")} />
            {categories.map((c) => (
              <Tab
                key={c.id}
                label={c.short}
                count={byCategory(c.id).length}
                selected={active === c.id}
                onClick={() => setActive(c.id)}
              />
            ))}
          </div>
        </div>

        <ResultsBar shown={visible.length} total={sorted.length} noun="certificates" filtering={filtering} onReset={reset} />

        {/* Featured: the matching certificates, looping */}
        {visible.length === 0 ? (
          <EmptyState noun="certificates" onReset={reset} />
        ) : (
          <div>
            <GroupHeader
              icon={Star}
              gradient="from-amber-400 to-orange-500"
              title="Featured"
              count={visible.length}
              blurb={filtering ? "Matching certificates, newest first." : "Every certificate, newest first."}
            />
            <div className="-mx-4 sm:mx-0">
              <CertificateMarquee items={visible} paused={carouselPaused || !!viewer} onOpen={(c) => open(visible, c)} />
            </div>

            {/* motion control + live count, same footer pattern as Skills */}
            <div className={`mt-6 flex flex-col-reverse sm:flex-row items-center gap-4 ${visible.length <= 3 ? "justify-center" : "justify-between"}`}>
              {/* a short filtered result is a static row, so there is nothing to pause */}
              {visible.length > 3 && (
                <button
                  type="button"
                  onClick={() => setCarouselPaused((p) => !p)}
                  aria-pressed={carouselPaused}
                  className="marquee-toggle inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-full text-xs font-semibold text-gray-600 dark:text-gray-300 bg-white/80 dark:bg-white/[0.04] border border-black/10 dark:border-white/10 hover:text-gray-900 dark:hover:text-white hover:border-violet-500/40 active:scale-95 touch-manipulation transition-all"
                >
                  {carouselPaused ? <Play size={14} /> : <Pause size={14} />}
                  {carouselPaused ? "Resume carousel" : "Pause carousel"}
                </button>
              )}

              <div className="flex items-center gap-3 text-sm">
                <span className="w-8 h-8 shrink-0 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                  <Award size={15} className="text-white" />
                </span>
                <p className="text-gray-500 dark:text-gray-400">
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {visible.length} {visible.length === 1 ? "certificate" : "certificates"}
                  </span>{" "}
                  · tap a card to view it full size
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      <AnimatePresence>
        {viewer && (
          <CertificateLightbox
            items={viewer.items}
            index={viewer.index}
            onIndex={(i) => setViewer((v) => (v ? { ...v, index: i } : v))}
            onClose={() => setViewer(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}

/* ---------- pieces ---------- */

function GroupHeader({
  icon: Icon,
  gradient,
  title,
  count,
  blurb,
}: {
  icon: typeof Star
  gradient: string
  title: string
  count: number
  blurb?: string
}) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <span className={`w-10 h-10 shrink-0 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-md`}>
        <Icon className="w-5 h-5 text-white" />
      </span>
      <div className="min-w-0">
        <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
          {title}
          <span className="px-2 py-0.5 rounded-full text-[11px] font-bold tabular-nums bg-black/5 dark:bg-white/10 text-gray-600 dark:text-gray-300">
            {count}
          </span>
        </h3>
        {blurb && <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{blurb}</p>}
      </div>
    </div>
  )
}

function Tab({ label, count, selected, onClick }: { label: string; count: number; selected: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`relative inline-flex items-center gap-1.5 min-h-[40px] px-3.5 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap touch-manipulation transition-colors ${
        selected ? "text-white" : "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
      }`}
    >
      {selected && (
        <motion.span
          layoutId="cert-tab"
          transition={{ type: "spring", stiffness: 420, damping: 34 }}
          className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 via-violet-600 to-fuchsia-600 shadow-md shadow-violet-600/25"
        />
      )}
      <span className="relative">{label}</span>
      <span
        className={`relative text-[10px] font-bold tabular-nums px-1.5 rounded-full ${
          selected ? "bg-white/25 text-white" : "bg-black/5 dark:bg-white/10 text-gray-500 dark:text-gray-400"
        }`}
      >
        {count}
      </span>
    </button>
  )
}

function Stat({ icon: Icon, value, label }: { icon: typeof Star; value: number; label: string }) {
  return (
    <li className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 dark:bg-white/[0.05] border border-black/10 dark:border-white/10 text-sm shadow-sm">
      <Icon size={15} className="text-violet-500" aria-hidden />
      <span className="font-display font-bold tabular-nums text-gray-900 dark:text-white">{value}</span>
      <span className="text-gray-500 dark:text-gray-400">{label}</span>
    </li>
  )
}
