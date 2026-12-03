"use client"

import { Search, SearchX, X } from "@/components/ui/icons"

/**
 * Shared controls for the Featured carousels (Projects, Certificates): a search
 * box, a live results line with a "Clear filters" link, and an empty state.
 */

export function SearchField({
  value,
  onChange,
  placeholder,
  label,
  className = "",
}: {
  value: string
  onChange: (v: string) => void
  placeholder: string
  label: string
  className?: string
}) {
  return (
    <div className={`relative ${className}`}>
      <Search
        size={16}
        aria-hidden
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500"
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={label}
        className="w-full min-h-[44px] pl-10 pr-11 rounded-full text-sm bg-white dark:bg-white/5 border border-black/10 dark:border-white/10 text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 focus:outline-none focus:border-violet-500/60 transition-colors [&::-webkit-search-cancel-button]:appearance-none"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center text-gray-500 hover:bg-black/5 dark:hover:bg-white/10 touch-manipulation transition-colors"
        >
          <X size={15} />
        </button>
      )}
    </div>
  )
}

export function ResultsBar({
  shown,
  total,
  noun,
  filtering,
  onReset,
}: {
  shown: number
  total: number
  noun: string
  filtering: boolean
  onReset: () => void
}) {
  return (
    <div className="mb-2 flex items-center justify-between gap-3 text-sm text-gray-500 dark:text-gray-400">
      <p role="status" aria-live="polite">
        Showing <span className="font-semibold text-gray-900 dark:text-white tabular-nums">{shown}</span> of{" "}
        <span className="tabular-nums">{total}</span> {noun}
      </p>
      {filtering && (
        <button
          type="button"
          onClick={onReset}
          className="font-semibold text-violet-600 dark:text-violet-400 hover:underline min-h-[36px] px-1 touch-manipulation"
        >
          Clear filters
        </button>
      )}
    </div>
  )
}

export function EmptyState({ noun, onReset }: { noun: string; onReset: () => void }) {
  return (
    <div className="flex flex-col items-center text-center gap-3 rounded-2xl border border-dashed border-black/15 dark:border-white/15 px-6 py-12">
      <span className="w-12 h-12 rounded-2xl bg-black/5 dark:bg-white/10 flex items-center justify-center text-gray-500 dark:text-gray-400">
        <SearchX size={22} aria-hidden />
      </span>
      <p className="font-display font-bold text-gray-900 dark:text-white">No {noun} match your filters</p>
      <p className="text-sm text-gray-500 dark:text-gray-400">Try a different word, or clear the filters to see everything.</p>
      <button
        type="button"
        onClick={onReset}
        className="mt-1 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-blue-600 via-violet-600 to-fuchsia-600 shadow-lg shadow-violet-600/25 touch-manipulation"
      >
        Clear filters
      </button>
    </div>
  )
}
