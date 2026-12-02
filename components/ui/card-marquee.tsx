"use client"

import type { CSSProperties, ReactNode } from "react"

interface CardMarqueeProps<T> {
  items: T[]
  keyOf: (item: T) => string
  /**
   * Renders the card's contents. `duplicate` is true for the cloned half of the
   * loop (and padding): those cards stay clickable but must stay out of the
   * tab order, so interactive children should set `tabIndex={-1}`.
   */
  renderCard: (item: T, duplicate: boolean) => ReactNode
  /** Width classes for each tile, e.g. "w-[76vw] max-w-[400px] sm:w-[380px]". */
  tileClassName: string
  paused?: boolean
  /** Seconds each card takes to pass; keeps the speed steady as the list grows. */
  secondsPerItem?: number
  /** Pad the group up to this many cards so it always overflows wide screens. */
  minItems?: number
  /**
   * When a filter leaves this many cards or fewer, show them as a static centered
   * row instead of looping (a loop of one or two cards would repeat them).
   */
  staticBelow?: number
}

/**
 * Seamless card carousel shared by Certificates and Projects, built on the same
 * `.marquee-*` styles as the Skills section (globals.css): two identical groups,
 * the track slides -50% and loops, edges fade out, hover / keyboard focus
 * pauses it, and reduced-motion visitors get a static wrapped set instead.
 * The first group is the accessible one; the clone is hidden from screen readers.
 */
export function CardMarquee<T>({
  items,
  keyOf,
  renderCard,
  tileClassName,
  paused = false,
  secondsPerItem = 8,
  minItems = 8,
  staticBelow = 0,
}: CardMarqueeProps<T>) {
  if (items.length > 0 && items.length <= staticBelow) {
    return (
      <ul className="flex flex-wrap justify-center items-stretch gap-3 md:gap-4 py-4">
        {items.map((item) => (
          <li key={keyOf(item)} className={`shrink-0 ${tileClassName}`}>
            {renderCard(item, false)}
          </li>
        ))}
      </ul>
    )
  }

  const padCount = items.length ? Math.max(0, minItems - items.length) : 0
  const padded = [
    ...items.map((item) => ({ item, pad: false })),
    ...Array.from({ length: padCount }, (_, i) => ({ item: items[i % items.length], pad: true })),
  ]
  const duration = `${padded.length * secondsPerItem}s`

  const group = (clone: boolean) => (
    <ul
      className={`marquee-group flex shrink-0 items-stretch gap-3 md:gap-4 pr-3 md:pr-4 ${clone ? "marquee-clone" : ""}`}
      aria-hidden={clone || undefined}
    >
      {padded.map(({ item, pad }, i) => (
        <li
          key={`${keyOf(item)}-${i}`}
          className={`shrink-0 ${tileClassName} ${pad ? "marquee-pad" : ""}`}
          aria-hidden={pad || undefined}
        >
          {renderCard(item, clone || pad)}
        </li>
      ))}
    </ul>
  )

  return (
    <div className="marquee marquee-mask relative overflow-hidden py-4" data-paused={paused}>
      <div className="marquee-track flex w-max" style={{ "--marquee-duration": duration } as CSSProperties}>
        {group(false)}
        {group(true)}
      </div>
    </div>
  )
}
