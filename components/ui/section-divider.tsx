"use client";

import { motion } from "framer-motion";
import { useId } from "react";

/** Animated four-colour SVG divider — draws itself on scroll into view. */
export function SectionDivider({ flip = false }: { flip?: boolean }) {
  const gradId = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <div aria-hidden="true" className="relative h-16 md:h-20 overflow-hidden bg-transparent pointer-events-none">
      <svg
        viewBox="0 0 1200 80"
        preserveAspectRatio="none"
        className={`absolute inset-0 h-full w-full ${flip ? "rotate-180" : ""}`}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#4285F4" stopOpacity="0" />
            <stop offset="20%" stopColor="#4285F4" stopOpacity="0.8" />
            <stop offset="42%" stopColor="#EA4335" stopOpacity="0.8" />
            <stop offset="62%" stopColor="#FBBC04" stopOpacity="0.8" />
            <stop offset="82%" stopColor="#34A853" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#34A853" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d="M0,40 C200,10 400,70 600,40 C800,10 1000,70 1200,40"
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.6, ease: "easeInOut" }}
        />
        <motion.circle
          cx="600"
          cy="40"
          r="4"
          fill="#4285F4"
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.4 }}
        />
      </svg>
    </div>
  );
}
