"use client"

import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import {
  Layers,
  PenTool,
  Smartphone,
  Gamepad2,
  ShieldCheck,
  MonitorSmartphone,
  ExternalLink,
  Expand,
  Images,
  Pause,
  Play,
  Rocket,
  Star,
  X,
  ChevronLeft,
  ChevronRight,
  type LucideIcon,
} from "lucide-react"
import { SectionHeading } from "@/components/ui/section-heading"
import { ProjectCover, ProjectSlides, MAX_DOTS } from "@/components/ui/project-cover"
import { CardMarquee } from "@/components/ui/card-marquee"
import { SearchField, ResultsBar, EmptyState } from "@/components/ui/browse-controls"

type Discipline = "Full Stack" | "Frontend" | "Mobile Dev" | "Game Dev" | "UI/UX Design" | "QA"

const DISCIPLINE_META: Record<Discipline, { icon: LucideIcon; pill: string }> = {
  "Full Stack": {
    icon: Layers,
    pill: "bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/25",
  },
  Frontend: {
    icon: MonitorSmartphone,
    pill: "bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/25",
  },
  "Mobile Dev": {
    icon: Smartphone,
    pill: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25",
  },
  "Game Dev": {
    icon: Gamepad2,
    pill: "bg-violet-500/10 text-violet-700 dark:text-violet-300 border-violet-500/25",
  },
  "UI/UX Design": {
    icon: PenTool,
    pill: "bg-fuchsia-500/10 text-fuchsia-700 dark:text-fuchsia-300 border-fuchsia-500/25",
  },
  QA: {
    icon: ShieldCheck,
    pill: "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25",
  },
}

const filters = ["All", "Full Stack", "Frontend", "Mobile Dev", "Game Dev", "UI/UX Design", "QA"] as const
type Filter = (typeof filters)[number]

// tag → filter matching so secondary skills (e.g. UI/UX) stay discoverable
const TAG_TO_FILTER: Record<string, Filter> = {
  "full stack": "Full Stack",
  frontend: "Frontend",
  mobile: "Mobile Dev",
  "game dev": "Game Dev",
  "ui/ux": "UI/UX Design",
  qa: "QA",
}

interface Project {
  title: string
  year: string
  discipline: Discipline
  role: string
  description: string
  tags: string[]
  // HOW TO ADD YOUR OWN PHOTOS:
  // 1. Drop .jpg/.png files into public/projects/ (e.g. public/projects/palitab/shot-1.jpg)
  // 2. List them here. 1 photo = static cover. 2+ photos = auto-playing
  //    carousel (crossfades every 3s, with dots + arrows + pause on hover).
  //    Leave empty [] to show a branded gradient cover instead.
  images: string[]
  // featured: adds the amber "Featured" badge. Every project below shows up in
  // the looping Featured carousel regardless of this flag.
  featured: boolean
  // LIVE SITE: replace the "#" placeholder with the deployed URL
  // (e.g. "https://primera-ai.vercel.app"). The tap-to-visit icon only
  // renders on cards that have a url — delete the line to hide it.
  url?: string
  // highlight marks a card with the featured badge AND an accent ring
  highlight?: boolean
  // titleSlide: prepends a gradient title card as slide 1 and shows the
  // screenshots in full (uncropped) over a blurred backdrop. Turn on for
  // cards whose `images` are real screenshots (mixed aspect ratios).
  // `accent` overrides the title-card gradient (Tailwind from/via/to stops).
  titleSlide?: boolean
  accent?: string
}

// TO ADD A PROJECT: add one entry to this array (newest first reads best).
// It joins the looping Featured carousel and the filterable grid automatically,
// and the project count updates by itself.
const projects: Project[] = [
  {
    title: "ScrollQ",
    year: "2026",
    discipline: "Game Dev",
    role: "UI/UX Designer and Game Developer",
    description:
      "A mobile-first progressive web app (PWA) game that trains students to spend their attention wisely. Players start with 100 attention coins and scroll a feed of 12 posts, a mix of genuinely useful study and money tips and traps such as clickbait, rage bait, fake news, and time-wasters. Opening a post costs coins after a confirm step, idling drains them, and skipping or flagging the wrong post costs more. Each round ends with a Scroll Quotient score, a breakdown of where the coins went, a reveal of which posts were worth it, and a private reflection. Players can pick a vertical, gallery, or timeline feed style.",
    tags: ["Web", "Mobile", "PWA", "Game Dev", "UI/UX", "Education", "Digital Literacy"],
    images: [
      "/projects/scrollq.svg",
      "/projects/scrollq/Start Page.webp",
      "/projects/scrollq/How to Play Page.webp",
      "/projects/scrollq/Spot the Traps Page.webp",
      "/projects/scrollq/Pick Feed Page.webp",
      "/projects/scrollq/Feed Page.webp",
      "/projects/scrollq/Feed Post Page.webp",
      "/projects/scrollq/Open Post Confirm Page.webp",
      "/projects/scrollq/Reader Page.webp",
      "/projects/scrollq/Results Page.webp",
      "/projects/scrollq/Reveal Page.webp",
      "/projects/scrollq/Reflection Page.webp",
    ],
    featured: true,
    url: "https://project-scrollq-learning-game-902.magicpatterns.app",
    titleSlide: true,
    accent: "from-indigo-950 via-violet-900 to-rose-600",
  },
  {
    title: "Socorra",
    year: "2026",
    discipline: "Full Stack",
    role: "UI/UX Designer and Full Stack Developer",
    description:
      "An AI-assisted checker for paper-based MCQ tests. Philippine public school teachers photograph answer sheets written on ordinary ruled paper, and a vision-language model reads the handwritten answers. Low-confidence readings go to the teacher for review before the system grades against the answer key. It also produces DepEd-aligned item and competency analytics, plus Excel exports for class records.",
    tags: ["Web", "Full Stack", "AI", "Education", "Supabase", "Ollama", "React", "TypeScript"],
    images: [
      "/projects/socorra.svg",
      "/projects/socorra/Onboarding Page.webp",
      "/projects/socorra/Login Page.webp",
    ],
    featured: true,
    url: "https://frontend-production-3738.up.railway.app/",
    highlight: true,
    titleSlide: true,
    accent: "from-teal-600 via-cyan-600 to-blue-600",
  },
  {
    title: "PrimeraAI",
    year: "2026",
    discipline: "Full Stack",
    role: "UI/UX Designer and Full Stack Developer",
    description:
      "An AI-powered learning platform with lesson-scoped retrieval-augmented generation (RAG). It manages classes, lessons, quizzes, and student mastery, and includes parent-student links and AI monitoring. I contributed to the design audit, the documentation, and the business model.",
    tags: ["Web", "Full Stack", "AI", "RAG", "Education", "Laravel", "Gemini", "Supabase"],
    images: [
      "/projects/primera-ai.svg",
      "/projects/primera-ai/Onboarding Page.webp",
      "/projects/primera-ai/Login Page.webp",
      "/projects/primera-ai/Student Dashboard Page.webp",
      "/projects/primera-ai/Teacher Dashboard Page.webp",
      "/projects/primera-ai/Parent Dashboard Page.webp",
      "/projects/primera-ai/Admin Dashboard Page.webp",
    ],
    featured: true,
    url: "https://primeraai-production.up.railway.app/",
    highlight: true,
    titleSlide: true,
    accent: "from-indigo-600 via-violet-600 to-fuchsia-600",
  },
  {
    title: "PawPedia",
    year: "2026",
    discipline: "Mobile Dev",
    role: "UI/UX Designer and Mobile & Full Stack Developer",
    description:
      "A mobile dog-breeds directory where users browse breeds by group, search and filter by name or country, and save favourites. It is backed by a custom PHP/MySQL REST API with full CRUD and bearer-token auth, and live dog photos come from the Dog CEO API. Accounts, profiles, and synced favourites run on Supabase with email sign-in and a guest mode that stores favourites on the device — and it works without any API keys by falling back to bundled sample breeds.",
    tags: ["Mobile", "Full Stack", "Flutter", "REST API", "Supabase", "PHP", "MySQL"],
    images: [
      "/projects/pawpedia.svg",
      "/projects/pawpedia/Onboarding Page.webp",
      "/projects/pawpedia/Login Page.webp",
      "/projects/pawpedia/Explore Page.webp",
      "/projects/pawpedia/Breed Details Page.webp",
      "/projects/pawpedia/Search Page.webp",
      "/projects/pawpedia/Favorites Page.webp",
      "/projects/pawpedia/Profile Page.webp",
    ],
    featured: true,
    // Published prototype (opens straight into the app, no sign-in needed).
    url: "https://c9bbb87b-4a82-4cde-b812-888ccfafbfce-render.magicpatterns.app/",
    highlight: true,
    titleSlide: true,
    accent: "from-amber-500 via-orange-500 to-amber-600",
  },
  {
    title: "Lamdag LMS",
    year: "2025",
    discipline: "Frontend",
    role: "Full UI/UX Designer and Frontend Developer",
    description:
      "A cloud-based e-learning platform where teachers create courses, upload materials, and assign work. Gemini 2.5 Flash generates quizzes from the uploaded materials, and teachers review, edit, and approve every question before it reaches students. Students enroll with a course code, take auto-scored quizzes, and track their progress, while teachers see class-level analytics.",
    tags: ["Web", "Frontend", "AI", "LMS", "Education", "Next.js", "Supabase"],
    images: [
      "/projects/lamdag-lms.svg",
      "/projects/lamdag-lms/Screenshot 2026-10-12 165405.webp",
      "/projects/lamdag-lms/Screenshot 2026-10-12 165434.webp",
    ],
    featured: false,
    url: "#",
    titleSlide: true,
    accent: "from-emerald-600 via-teal-600 to-cyan-600",
  },
  {
    title: "RecallLab",
    year: "2025",
    discipline: "UI/UX Design",
    role: "UI/UX Designer and Full Stack Developer",
    description:
      "A UI design for a study-habits app aimed at students. It covers a focus timer with distraction logging, subject tracking, flashcards with Review, Blurting, and Feynman modes, and a progress dashboard with AI insights. The dark, teal-accented interface spans login, dashboard, timer, subjects, flashcards, analytics, and settings.",
    tags: ["UI/UX", "Product Design", "Study", "AI", "Figma"],
    images: [
      "/projects/recall-lab.svg",
      "/projects/recall-lab/Login Page.webp",
      "/projects/recall-lab/Dashboard Page.webp",
    ],
    featured: false,
    url: "#",
    titleSlide: true,
    accent: "from-teal-700 via-teal-600 to-teal-500",
  },
  {
    title: "LuminaMind",
    year: "2025",
    discipline: "UI/UX Design",
    role: "Machine Learning Researcher / UI/UX Designer",
    description:
      "A machine learning proof-of-concept that predicts growing stress among Filipino college students using a Random Forest classifier trained on a filtered, culturally contextualized dataset. It includes a high-fidelity prototype of how students would see predictive feedback. The prototype reached 53% accuracy on a small dataset, and the paper documents its limitations and next steps.",
    tags: ["ML", "Python", "scikit-learn", "Research", "Figma", "UI/UX"],
    images: [
      "/projects/lumina-mind.svg",
      "/projects/lumina-mind/Question-1.webp",
      "/projects/lumina-mind/Mild Result.webp",
      "/projects/lumina-mind/Moderate Result.webp",
      "/projects/lumina-mind/Severe Result.webp",
    ],
    featured: false,
    url: "#",
    titleSlide: true,
    accent: "from-indigo-800 via-violet-700 to-pink-600",
  },
  {
    title: "Grind Set",
    year: "2024",
    discipline: "Full Stack",
    role: "UI/UX Designer and Full Stack Developer",
    description:
      "An employee task management system with separate admin and employee views. Admins create and assign tasks, manage users, and track deadlines on a dashboard, while employees view assigned tasks and update their status. It supports full CRUD and filtering by due today, overdue, and no deadline.",
    tags: ["Web", "Full Stack", "Productivity", "PHP", "MySQL"],
    images: [
      "/projects/grindset.svg",
      "/projects/grindset/Login Page.webp",
      "/projects/grindset/Admin Page.webp",
      "/projects/grindset/User Page.webp",
    ],
    featured: false,
    url: "#",
    titleSlide: true,
    accent: "from-orange-600 via-amber-500 to-rose-500",
  },
  {
    title: "Chronolist",
    year: "2023",
    discipline: "Frontend",
    role: "UI/UX Designer and Frontend Developer",
    description:
      "A student task manager for organizing schoolwork, hobbies, and daily routines. It uses a relational database with user accounts, tasks, and task types; I designed the entity-relationship diagram and built part of the interface. The app uses SQL joins to surface in-progress tasks and deadlines due within seven days.",
    tags: ["Desktop", "Frontend", "Productivity", "Java", "MySQL"],
    images: [
      "/projects/chrono-list.svg",
      "/projects/chrono-list/Landing Page.webp",
      "/projects/chrono-list/Home Page.webp",
      "/projects/chrono-list/Home Screen.webp",
      "/projects/chrono-list/Landing Page (1).webp",
    ],
    featured: false,
    url: "#",
    titleSlide: true,
    accent: "from-sky-600 via-blue-600 to-indigo-600",
  },
  {
    title: "Pallitab",
    year: "2025",
    discipline: "Game Dev",
    role: "UI/UX Designer and Mobile, Full Stack, and Game Developer",
    description:
      "A reading-comprehension app that presents classic Filipino stories in English. Learners unlock stories as they earn XP, giving reading a game-like sense of progression. After each story, WH-question exercises in multiple-choice, true/false, and sequencing formats test comprehension with instant feedback, and a parent and teacher dashboard tracks each learner's progress.",
    tags: ["Mobile", "Game Dev", "UI/UX", "Educational", "Flutter", "Firebase"],
    images: [
      "/projects/palitab.svg",
      "/projects/palitab/Onboarding Page.webp",
      "/projects/palitab/Onboarding 2 Page.webp",
      "/projects/palitab/Login Page.webp",
      "/projects/palitab/Student Dashboard.webp",
      "/projects/palitab/Parent&Teacher Dashboard.webp",
    ],
    featured: true,
    url: "#",
    titleSlide: true,
    accent: "from-violet-600 via-fuchsia-600 to-rose-500",
  },
  {
    title: "EfficiAdmin / OSAD Hub",
    year: "2025",
    discipline: "QA",
    role: "UI/UX Designer and Quality Assurance Analyst/Tester",
    description:
      "An administrative workflow system for the College of Computer Studies Dean's Office at UIC, connecting to the OSAD Digital Hub. It replaces paper forms, Google Forms, and spreadsheets for student requests and equipment borrowing: student officers book equipment and write event activity plans in a built-in document editor with templates, e-signature, and PDF export; assistants and the Dean review and approve, reject, or return requests; staff track inventory, mark items returned or overdue, and process walk-in checkouts. Role-based access covers the Dean, admin assistants, and student officers, with status dashboards and notifications.",
    tags: ["Web", "QA", "Collaboration", "Education", "Laravel", "MySQL"],
    images: [
      "/projects/effici-admin.svg",
      "/projects/effici-admin/Login Page.webp",
      "/projects/effici-admin/Reviewer Dashboard Page.webp",
      "/projects/effici-admin/Student Officer Dashboard Page.webp",
    ],
    featured: false,
    url: "#",
    titleSlide: true,
    accent: "from-red-700 via-red-600 to-rose-500",
  },
  {
    title: "CLINI-GUIDE",
    year: "2025",
    discipline: "UI/UX Design",
    role: "Lead Researcher and UI/UX Designer",
    description:
      "A quantitative research project designing a mobile healthcare app for senior citizens and persons with disabilities who often struggle with long waits and travel to clinics. The app lets patients receive lab results, find nearby clinics, and manage checkup and follow-up appointments through an interface built for elderly and PWD users. The study benchmarks it against KonsultaMD, HealthNow PH, and Medifi, and evaluates the design with a heuristic assessment and the 18-item mHealth App Usability Questionnaire (mAUQ).",
    tags: ["Mobile", "UI/UX", "Research", "Healthcare", "Accessibility", "Figma"],
    images: [
      "/projects/clini-guide.svg",
      "/projects/clini-guide/Welcome Page.webp",
      "/projects/clini-guide/Login Page.webp",
      "/projects/clini-guide/Patient Dashboard Page.webp",
      "/projects/clini-guide/Doctor Dashboard Page.webp",
    ],
    featured: false,
    url: "#",
    titleSlide: true,
    accent: "from-blue-600 via-cyan-600 to-emerald-600",
  },
  {
    title: "ByteBack",
    year: "2025",
    discipline: "Mobile Dev",
    role: "UI/UX Designer and Mobile & Full Stack Developer",
    description:
      "A second-hand tech marketplace concept (formerly ReBooted) that gives old gadgets a second life instead of sending them to landfills as e-waste. Users list and sell used tech and complete transactions through in-app chat, a map-based feature guides users to nearby e-waste collection points, and local meetups for green tech let buyers and sellers trade in person. The rollout plan is a niche launch, then trust building, then expansion into more product categories.",
    tags: ["Mobile", "Concept", "Sustainability", "UI/UX", "Product"],
    images: [
      "/projects/reboot.svg",
      "/projects/reboot/Splash Page.webp",
      "/projects/reboot/Onboarding Page.webp",
      "/projects/reboot/Login Page.webp",
      "/projects/reboot/Home Page.webp",
      "/projects/reboot/Phones Page.webp",
      "/projects/reboot/Search and Filter Page.webp",
      "/projects/reboot/Sell Item Page.webp",
      "/projects/reboot/Chats Page.webp",
      "/projects/reboot/Chat Page.webp",
      "/projects/reboot/Safety Notice Page.webp",
      "/projects/reboot/Settings Page.webp",
      "/projects/reboot/Account Page.webp",
      "/projects/reboot/About Reboot Page.webp",
      "/projects/reboot/Help and Support Page.webp",
      "/projects/reboot/E-Waste Map List Page.webp",
      "/projects/reboot/E-Waste Map Page.webp",
    ],
    featured: false,
    url: "#",
    titleSlide: true,
    accent: "from-emerald-600 via-green-600 to-teal-500",
  },
  {
    title: "Hotel Management",
    year: "2023",
    discipline: "Full Stack",
    role: "Full Stack Developer",
    description: "A centralized platform designed to automate hotel operations, including front desk tasks, reservations, and billing.",
    tags: ["Web", "Full Stack", "Management", "Automation"],
    images: ["/projects/hotel.svg"],
    featured: false,
    url: "#",
  },
]

/** Stable DOM id per project. */
const projectId = (p: Project) => `project-${p.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`

function matchesFilter(project: Project, active: Filter): boolean {
  if (active === "All") return true
  if (project.discipline === active) return true
  return project.tags.some((t) => TAG_TO_FILTER[t.toLowerCase()] === active)
}

function matchesQuery(project: Project, query: string): boolean {
  const needle = query.trim().toLowerCase()
  if (!needle) return true
  return [project.title, project.role, project.discipline, project.year, project.description, ...project.tags]
    .join(" ")
    .toLowerCase()
    .includes(needle)
}

export function ProjectsSection() {
  const [active, setActive] = useState<Filter>("All")
  const [query, setQuery] = useState("")
  // The viewer browses the list that was on screen when the card was opened.
  const [viewer, setViewer] = useState<{ items: Project[]; index: number } | null>(null)

  const visible = projects.filter((p) => matchesFilter(p, active) && matchesQuery(p, query))
  const filtering = active !== "All" || query.trim() !== ""
  const reset = () => {
    setActive("All")
    setQuery("")
  }

  return (
    <section id="projects" className="relative py-20 md:py-28 px-4 bg-gray-50 dark:bg-gray-900 overflow-hidden">
      <div className="absolute inset-0 bg-dot-grid opacity-40 [mask-image:radial-gradient(60%_50%_at_50%_0%,black,transparent)]" aria-hidden />
      <div className="relative max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Portfolio"
          title="Featured"
          highlight="projects"
          description="Everything I've built, on a loop — search or filter, then tap any card for the full project."
        />

        {/* Search + discipline filters narrow the Featured row below */}
        <div className="mb-4">
          <SearchField
            value={query}
            onChange={setQuery}
            label="Search projects"
            placeholder="Search by name, tech, or role…"
            className="max-w-xl mx-auto"
          />
        </div>

        <div className="mb-5 -mx-4 px-4 md:mx-0 md:px-0 overflow-x-auto md:overflow-visible scrollbar-none" role="group" aria-label="Filter projects by discipline">
          <div className="flex md:flex-wrap md:justify-center gap-2 w-max md:w-auto snap-x snap-mandatory md:snap-none pb-1">
            {filters.map((f) => (
              <motion.button
                key={f}
                aria-pressed={active === f}
                onClick={() => setActive(f)}
                whileTap={{ scale: 0.92 }}
                transition={{ type: "spring", stiffness: 500, damping: 22 }}
                className={`snap-start shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all border min-h-[44px] touch-manipulation active:scale-95 ${
                  active === f
                    ? "text-white bg-gradient-to-r from-blue-600 via-violet-600 to-fuchsia-600 border-transparent shadow-lg shadow-violet-600/30"
                    : "bg-white dark:bg-white/5 text-gray-600 dark:text-gray-300 border-black/10 dark:border-white/10 hover:border-violet-500/40 active:border-violet-500/60"
                }`}
              >
                {f}
                <span
                  className={`text-[11px] font-bold tabular-nums px-1.5 rounded-full ${
                    active === f ? "bg-white/25 text-white" : "bg-black/5 dark:bg-white/10 text-gray-500 dark:text-gray-400"
                  }`}
                >
                  {projects.filter((p) => matchesFilter(p, f)).length}
                </span>
              </motion.button>
            ))}
          </div>
        </div>

        <ResultsBar shown={visible.length} total={projects.length} noun="projects" filtering={filtering} onReset={reset} />

        {/* Featured: the matching projects, looping. Same marquee system as Skills & Certificates. */}
        {visible.length === 0 ? (
          <EmptyState noun="projects" onReset={reset} />
        ) : (
          <FeaturedProjects
            items={visible}
            onOpen={(p) => setViewer({ items: visible, index: visible.indexOf(p) })}
            paused={viewer !== null}
          />
        )}

        <p className="text-center mt-10 text-sm text-gray-500 dark:text-gray-400">
          Want the full story behind a build?{" "}
          <a href="#contact" className="font-semibold text-blue-600 dark:text-blue-400 hover:underline">
            Let&apos;s talk →
          </a>
        </p>
      </div>

      <AnimatePresence>
        {viewer && (
          <ProjectViewer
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

/**
 * Full project viewer, the same pattern as the certificate viewer: opens from a
 * Featured card, ← → (or the buttons) move through the projects, Esc or the
 * backdrop closes, and focus returns to the card that opened it.
 */
function ProjectViewer({
  items,
  index,
  onIndex,
  onClose,
}: {
  items: Project[]
  index: number
  onIndex: (i: number) => void
  onClose: () => void
}) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const project = items[index]
  const many = items.length > 1
  const go = (dir: 1 | -1) => onIndex((index + dir + items.length) % items.length)

  // scroll lock + focus return
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const { overflow } = document.body.style
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = overflow
      previous?.focus?.()
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      else if (e.key === "ArrowRight" && many) onIndex((index + 1) % items.length)
      else if (e.key === "ArrowLeft" && many) onIndex((index - 1 + items.length) % items.length)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [index, items.length, many, onClose, onIndex])

  return createPortal(
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-viewer-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-[100] flex justify-center p-3 sm:p-6 bg-gray-950/85 backdrop-blur-md overflow-y-auto"
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close project viewer"
        className="fixed top-3 right-3 sm:top-5 sm:right-5 z-10 w-11 h-11 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-colors"
      >
        <X size={20} />
      </button>

      <div className="relative w-full max-w-2xl my-auto">
        {/* keyed so each project fades in; no exit animation to wait for, so ← → feels instant */}
        <motion.div
          key={project.title}
          initial={{ opacity: 0, y: 10, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.2 }}
        >
          <ProjectFullCard project={project} />
        </motion.div>

        {many && (
          <div className="mt-4 flex items-center justify-center gap-4 text-white">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous project"
              className="w-11 h-11 rounded-full flex items-center justify-center bg-gray-950/70 hover:bg-gray-900 border border-white/15 shadow-lg transition-colors"
            >
              <ChevronLeft size={22} />
            </button>
            <span className="min-w-[4.5rem] text-center text-xs font-semibold tabular-nums text-white/60">
              {index + 1} / {items.length}
            </span>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next project"
              className="w-11 h-11 rounded-full flex items-center justify-center bg-gray-950/70 hover:bg-gray-900 border border-white/15 shadow-lg transition-colors"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        )}
        {many && <p className="mt-3 text-center text-[11px] text-white/40 hidden lg:block">Tip: use ← → to browse, Esc to close.</p>}
      </div>
    </motion.div>,
    document.body,
  )
}

/** The full project card: cover carousel, discipline, role, description, tags and live link. */
function ProjectFullCard({ project }: { project: Project }) {
  const meta = DISCIPLINE_META[project.discipline]
  return (
    <article
      className={`flex flex-col overflow-hidden rounded-2xl bg-white dark:bg-gray-950 border shadow-2xl shadow-black/50 ${
        project.highlight
          ? "border-violet-400/70 dark:border-violet-400/40 ring-2 ring-violet-500/40 dark:ring-violet-400/30"
          : "border-black/10 dark:border-white/10"
      }`}
    >
      {/* Cover: title slide + screenshots = 3s auto carousel */}
      <ProjectCover
        images={project.images}
        title={project.title}
        year={project.year}
        featured={project.featured}
        accent={project.accent}
        titleSlide={project.titleSlide}
      />

      <div className="flex flex-col p-5 md:p-6">
        <span className={`inline-flex w-fit items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${meta.pill}`}>
          <meta.icon size={13} />
          {project.discipline}
        </span>
        <div className="mt-2.5 flex items-start justify-between gap-3">
          <h3 id="project-viewer-title" className="font-display text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
            {project.title}
          </h3>
          {hasRealLink(project) && <LiveLink project={project} className="-mt-1" />}
        </div>
        <p className="mt-1 text-xs font-bold uppercase tracking-wider text-gradient-brand">{project.role}</p>
        <p className="mt-3 text-sm md:text-[15px] text-gray-600 dark:text-gray-400 leading-relaxed">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 rounded-md text-[11px] font-medium bg-black/5 dark:bg-white/10 text-gray-600 dark:text-gray-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}

const SLIDE_MS = 3000 // same cadence as the grid covers

/**
 * The looping Featured row. One shared clock (`tick`) picks every card's slide,
 * so the original and cloned halves of the loop always show the same image at the
 * seam, and only this row re-renders. Cards are offset from each other so they
 * don't all flip at once. Pauses with the carousel (hover, button) and for
 * reduced-motion visitors.
 */
function FeaturedProjects({
  items,
  onOpen,
  paused: viewerOpen = false,
}: {
  items: Project[]
  onOpen: (p: Project) => void
  paused?: boolean
}) {
  const reduced = useReducedMotion()
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [tick, setTick] = useState(0)
  // the row also freezes while the project viewer is open (same as the certificate carousel)
  const frozen = paused || viewerOpen

  useEffect(() => {
    if (frozen || hovered || reduced) return
    const t = setInterval(() => setTick((n) => n + 1), SLIDE_MS)
    return () => clearInterval(t)
  }, [frozen, hovered, reduced])

  return (
    <>
      <div
        className="-mx-4 sm:mx-0 -mt-2"
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      >
        <CardMarquee
          items={items}
          keyOf={projectId}
          tileClassName="w-[82vw] max-w-[420px] sm:w-[400px] lg:w-[420px]"
          paused={frozen}
          secondsPerItem={9}
          staticBelow={3}
          renderCard={(project, duplicate) => (
            <ProjectTile
              project={project}
              duplicate={duplicate}
              slide={(tick + projects.indexOf(project)) % Math.max(1, project.images.length)}
              onOpen={() => onOpen(project)}
            />
          )}
        />
      </div>

      <div className={`mt-6 flex flex-col-reverse sm:flex-row items-center gap-4 ${items.length <= 3 ? "justify-center" : "justify-between"}`}>
        {/* a short filtered result is a static row, so there is nothing to pause */}
        {items.length > 3 && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            className="marquee-toggle inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-full text-xs font-semibold text-gray-600 dark:text-gray-300 bg-white/80 dark:bg-white/[0.04] border border-black/10 dark:border-white/10 hover:text-gray-900 dark:hover:text-white hover:border-violet-500/40 active:scale-95 touch-manipulation transition-all"
          >
            {paused ? <Play size={14} /> : <Pause size={14} />}
            {paused ? "Resume carousel" : "Pause carousel"}
          </button>
        )}

        <div className="flex items-center gap-3 text-sm">
          <span className="w-8 h-8 shrink-0 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
            <Rocket size={15} className="text-white" />
          </span>
          <p className="text-gray-500 dark:text-gray-400">
            <span className="font-semibold text-gray-900 dark:text-white">{items.length} {items.length === 1 ? "project" : "projects"}</span> · tap a card for the full story
          </p>
        </div>
      </div>
    </>
  )
}

/** Compact card for the looping Featured row. The whole card opens the full project viewer. */
function ProjectTile({
  project,
  duplicate,
  slide,
  onOpen,
}: {
  project: Project
  duplicate: boolean
  /** Index of the cover slide to show (driven by the row's shared clock). */
  slide: number
  onOpen: () => void
}) {
  const meta = DISCIPLINE_META[project.discipline]
  const total = project.images.length
  const screens = project.titleSlide ? total - 1 : 0
  const shownTags = project.tags.slice(0, 4)
  const extraTags = project.tags.length - shownTags.length
  const tabIndex = duplicate ? -1 : undefined

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white dark:bg-gray-950 border border-black/10 dark:border-white/10 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-violet-500/30 select-none transition-[transform,box-shadow,border-color] duration-300">
      <div className="relative aspect-video overflow-hidden bg-gray-100 dark:bg-gray-800">
        {total > 0 ? (
          <ProjectSlides
            images={project.images}
            title={project.title}
            active={slide}
            titleSlide={project.titleSlide}
            sizes="(min-width: 1024px) 420px, (min-width: 640px) 400px, 82vw"
            eagerFirst
          />
        ) : (
          <div className={`absolute inset-0 flex items-center justify-center p-6 bg-gradient-to-br ${project.accent ?? "from-blue-600 via-violet-600 to-fuchsia-600"}`}>
            <span className="font-display text-xl font-bold text-center text-white/95 drop-shadow">{project.title}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" aria-hidden />

        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold bg-black/45 text-white glass border border-white/20">
          {project.year}
        </span>
        {project.featured && (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-md">
            <Star size={11} className="fill-current" />
            Featured
          </span>
        )}
        {total > 1 &&
          (total > MAX_DOTS ? (
            <span className="absolute bottom-3 left-3 px-2 py-1 rounded-full text-[11px] font-semibold tabular-nums bg-black/50 text-white glass border border-white/20" aria-hidden>
              {slide + 1} / {total}
            </span>
          ) : (
            <span className="absolute bottom-3.5 left-3 flex items-center gap-1.5" aria-hidden>
              {project.images.map((src, i) => (
                <span key={src} className={`h-1.5 rounded-full transition-all duration-500 ${i === slide ? "w-5 bg-white" : "w-1.5 bg-white/55"}`} />
              ))}
            </span>
          ))}
        {screens > 0 && (
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2 py-1 rounded-full text-[11px] font-semibold bg-black/50 text-white glass border border-white/20">
            <Images size={12} aria-hidden />
            {screens} screens
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <span className={`inline-flex w-fit items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${meta.pill}`}>
          <meta.icon size={13} />
          {project.discipline}
        </span>
        <h4 className="mt-2.5 font-display text-lg font-bold leading-snug text-gray-900 dark:text-white truncate">{project.title}</h4>
        <p className="mt-0.5 text-[11px] font-bold uppercase tracking-wider text-gradient-brand line-clamp-1">{project.role}</p>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-gray-600 dark:text-gray-400 line-clamp-3">{project.description}</p>

        <div className="mt-3 flex flex-wrap gap-1.5 max-h-[26px] overflow-hidden">
          {shownTags.map((tag) => (
            <span key={tag} className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-black/5 dark:bg-white/10 text-gray-600 dark:text-gray-300">
              {tag}
            </span>
          ))}
          {extraTags > 0 && (
            <span className="px-2 py-0.5 rounded-md text-[11px] font-medium text-gray-400 dark:text-gray-500">+{extraTags}</span>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          {/* stretched button: the whole card is the click target */}
          <button
            type="button"
            tabIndex={tabIndex}
            onClick={onOpen}
            aria-label={`See the full ${project.title} project`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-600 dark:text-violet-400 after:absolute after:inset-0 after:content-[''] touch-manipulation"
          >
            View project
            <Expand size={14} className="transition-transform group-hover:scale-110" />
          </button>
          {hasRealLink(project) && (
            <LiveLink project={project} tabIndex={tabIndex} className="relative z-10" size="w-9 h-9" iconSize={15} />
          )}
        </div>
      </div>
    </article>
  )
}

/** A project has a real external link once `url` is something other than the "#" placeholder. */
const hasRealLink = (p: Project) => Boolean(p.url) && p.url !== "#"

/**
 * The "open live site in a new tab" icon. When the project has a real external
 * link it gently breathes (scale + a soft expanding ring, see `.link-breathe`
 * in globals.css) so visitors notice it is clickable; placeholder "#" links
 * stay still. Hovering or focusing the icon calms the animation.
 */
function LiveLink({
  project,
  className = "",
  tabIndex,
  size = "w-10 h-10",
  iconSize = 16,
}: {
  project: Project
  className?: string
  tabIndex?: number
  size?: string
  iconSize?: number
}) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={tabIndex}
      aria-label={`Open the live ${project.title} site in a new tab`}
      title="View live site"
      className={`${hasRealLink(project) ? "link-breathe " : ""}shrink-0 inline-flex items-center justify-center ${size} rounded-full border border-black/10 dark:border-white/15 bg-black/5 dark:bg-white/10 text-gray-700 dark:text-gray-200 hover:text-white hover:bg-gradient-to-r hover:from-blue-600 hover:via-violet-600 hover:to-fuchsia-600 hover:border-transparent active:scale-90 transition-all touch-manipulation ${className}`}
    >
      <ExternalLink size={iconSize} />
    </a>
  )
}
