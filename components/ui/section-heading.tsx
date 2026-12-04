"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
}

export function SectionHeading({ eyebrow, title, highlight, description }: SectionHeadingProps) {
  return (
    <div className="text-center mb-12 md:mb-16">
      <motion.span
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.5 }}
        className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full font-mono text-xs font-semibold bg-white dark:bg-white/5 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200"
      >
        <span className="flex gap-1" aria-hidden>
          {["#4285f4", "#ea4335", "#fbbc04", "#34a853"].map((colour) => (
            <span key={colour} className="w-1.5 h-1.5 rounded-full" style={{ background: colour }} />
          ))}
        </span>
        {/* written like a component tag; screen readers hear just the words */}
        <span>
          <span className="text-blue-700 dark:text-blue-300" aria-hidden>&lt;</span>
          <span className="sr-only">{eyebrow}</span>
          <span aria-hidden>{eyebrow.replace(/[^A-Za-z]+(\w)/g, (_, next: string) => next.toUpperCase())}</span>
          <span className="text-green-700 dark:text-green-300" aria-hidden> /&gt;</span>
        </span>
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, delay: 0.08 }}
        className="font-display mt-4 text-4xl md:text-5xl font-bold tracking-tight text-gray-900 dark:text-white text-balance"
      >
        {title}{" "}
        {highlight && (
          <span className="text-brand">{highlight}</span>
        )}
      </motion.h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-4 max-w-2xl mx-auto text-base md:text-lg text-gray-600 dark:text-gray-400"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
