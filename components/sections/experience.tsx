"use client"

import { motion } from "framer-motion"
import { Briefcase, Calendar, CheckCircle2 } from "@/components/ui/icons"
import { SectionHeading } from "@/components/ui/section-heading"

const experiences = [
  {
    title: "Market Lead (CMO), UX/Product Designer & Full Stack Developer",
    company: "Primera AI (formerly LearnShift)",
    period: "2025 – 2026 · Current",
    current: true,
    accent: "tone-blue",
    tags: ["Full Stack", "Laravel", "Gemini", "Supabase", "RAG", "User Research", "Design Thinking", "Prototyping"],
    responsibilities: [
      "Full stack developer of an AI-powered learning platform built with Laravel, Gemini and Supabase",
      "Worked across classes, lessons, quizzes and student mastery, with lesson-scoped retrieval-augmented generation (RAG)",
      "Conducted user research, fieldwork and customer validation to identify real user needs",
      "Led the design thinking process, using UI/UX feedback to improve usability and product desirability",
      "Tested and iterated prototypes to address real-world problems"
    ]
  },
  {
    title: "UI/UX Designer and Full Stack Developer",
    company: "Socorra",
    period: "2025 – 2026",
    current: false,
    accent: "tone-green",
    tags: ["UI/UX Design", "Full Stack", "AI/ML", "EdTech", "React", "Supabase"],
    responsibilities: [
      "Designed and built an AI-assisted checker for paper-based multiple-choice tests",
      "Developed a vision-language pipeline that reads handwritten answers, routing low-confidence readings to teachers for review",
      "Produced DepEd-aligned item and competency analytics with Excel exports for class records",
      "Crafted a teacher-first UI/UX for scanning, reviewing, and grading answer sheets"
    ]
  },
  {
    title: "Quality Assurance (QA)",
    company: "Effici-admin / OSAD Digital Hub",
    period: "2024 – 2025",
    current: false,
    accent: "tone-yellow",
    tags: ["QA Testing", "Web Systems", "EdTech", "Collaboration"],
    responsibilities: [
      "Performed quality assurance testing for a web-based system",
      "Streamlined collaboration between CCS students, admins, and dean",
      "Tested campus activity plans and equipment logistics features",
      "Ensured system reliability and user experience quality"
    ]
  }
]

export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-20 md:py-28 px-4 overflow-hidden">
      <div className="relative max-w-4xl mx-auto">
        <SectionHeading
          eyebrow="Career"
          title="Work"
          highlight="experience"
          description="Product thinking meets shipping discipline: research, QA, and iteration."
        />

        <div className="relative">
          {/* Timeline spine */}
          <span className="absolute left-[19px] md:left-[23px] top-2 bottom-8 w-[3px] rounded-full bg-gray-300 dark:bg-gray-700" aria-hidden />

          <div className="space-y-6 md:space-y-8">
            {experiences.map((exp, index) => (
              <motion.article
                key={exp.company}
                initial={{ opacity: 0, x: -32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                className="relative pl-12 md:pl-16"
              >
                {/* Node */}
                <span className="absolute left-2 md:left-3 top-6 flex items-center justify-center">
                  <span className={`relative w-9 h-9 rounded-full tone-bar ${exp.accent} flex items-center justify-center text-white dark:text-gray-950 ring-4 ring-white dark:ring-gray-950`}>
                    <Briefcase size={16} />
                  </span>
                </span>

                <motion.div whileTap={{ scale: 0.98 }} className="group card-glass card-spotlight relative rounded-3xl p-6 md:p-7 hover:shadow-2xl active:shadow-xl hover:-translate-y-1 active:translate-y-0 touch-manipulation transition-all overflow-hidden">
                  <span className={`absolute top-0 left-0 right-0 h-1 tone-bar ${exp.accent}`} aria-hidden />
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-4">
                    <div>
                      <h3 className="font-display text-xl md:text-2xl font-bold text-gray-900 dark:text-white leading-tight">
                        {exp.title}
                      </h3>
                      <p className="mt-1 font-semibold text-blue-700 dark:text-blue-300">{exp.company}</p>
                    </div>
                    <span className="font-mono inline-flex shrink-0 items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-black/5 dark:bg-white/10 border border-black/10 dark:border-white/10 text-gray-700 dark:text-gray-200">
                      <Calendar size={13} />
                      {exp.period}
                    </span>
                  </div>

                  {exp.current && (
                    <span className="inline-flex items-center gap-1.5 mb-4 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider tone-chip tone-green border">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                      Current role
                    </span>
                  )}

                  <ul className="space-y-2.5 mb-5">
                    {exp.responsibilities.map((resp) => (
                      <li key={resp} className="flex items-start gap-2.5 text-sm md:text-[15px] text-gray-600 dark:text-gray-300 leading-relaxed">
                        <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-green-600 dark:text-green-300" />
                        {resp}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-black/5 dark:border-white/10">
                    {exp.tags.map((tag) => (
                      <span key={tag} className="font-mono px-2.5 py-1 rounded-md text-xs bg-gray-100 dark:bg-white/[0.07] border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300">
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
