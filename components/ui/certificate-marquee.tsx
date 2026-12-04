"use client"

import Image from "next/image"
import { ArrowUpRight, BadgeCheck, CalendarDays } from "@/components/ui/icons"
import { CERTIFICATE_CATEGORIES, certificateSrc, formatCertDate, type Certificate } from "@/data/certificates"
import { CardMarquee } from "@/components/ui/card-marquee"

interface CertificateMarqueeProps {
  /** Every certificate to showcase. Adding one to the data file adds a card. */
  items: Certificate[]
  onOpen: (cert: Certificate) => void
  paused?: boolean
}

/** Looping Featured row for certificates (see CardMarquee for the motion rules). */
export function CertificateMarquee({ items, onOpen, paused = false }: CertificateMarqueeProps) {
  return (
    <CardMarquee
      items={items}
      keyOf={(c) => c.slug}
      tileClassName="w-[76vw] max-w-[400px] sm:w-[380px] lg:w-[400px]"
      paused={paused}
      staticBelow={3}
      renderCard={(cert, duplicate) => <CertTile cert={cert} duplicate={duplicate} onOpen={() => onOpen(cert)} />}
    />
  )
}

/** Glass card: the certificate over a soft wash of its own colours, details on a frosted panel. */
function CertTile({ cert, duplicate, onOpen }: { cert: Certificate; duplicate: boolean; onOpen: () => void }) {
  const info = CERTIFICATE_CATEGORIES.find((c) => c.id === cert.category)!

  return (
    <button
      type="button"
      tabIndex={duplicate ? -1 : undefined}
      onClick={onOpen}
      aria-label={`View certificate: ${cert.title}`}
      className={`${info.gradient} glass-card group flex h-full w-full flex-col p-2 text-left select-none hover:-translate-y-1.5 touch-manipulation transition-[transform,box-shadow] duration-300`}
    >
      {/* the colour behind the glass comes from the certificate's tiny blur preview */}
      <span className="absolute inset-0 -z-10" aria-hidden>
        <span className="absolute inset-0 scale-125 bg-cover bg-center blur-2xl opacity-40 dark:opacity-10" style={{ backgroundImage: `url(${cert.image.blur})` }} />
        <span className="absolute inset-0 bg-gradient-to-b from-transparent to-(--tone-bg)" />
      </span>

      <span className="relative block aspect-[1.414] overflow-hidden rounded-2xl border border-gray-900/10 bg-white shadow-sm dark:border-white/10">
        <Image
          src={certificateSrc(cert, true)}
          alt=""
          fill
          loading="eager"
          draggable={false}
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 380px, 76vw"
          placeholder="blur"
          blurDataURL={cert.image.blur}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <span className="tone-chip absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold shadow-sm [background:white] dark:[background:#292a2d]">
          <span className="tone-bar h-1.5 w-1.5 rounded-full" />
          {info.short}
        </span>
      </span>

      <span className="glass-panel mt-2 flex flex-1 flex-col p-4">
        <span className="flex items-center gap-2">
          <span className="tone-chip flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-bold" aria-hidden>
            {cert.issuer.charAt(0)}
          </span>
          <span className="min-w-0 flex-1 truncate text-xs font-semibold text-gray-700 dark:text-gray-200">{cert.issuer}</span>
          {cert.credentialUrl && (
            <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-green-800 dark:text-green-300">
              <BadgeCheck size={14} />
              Verifiable
            </span>
          )}
        </span>
        <span className="mt-2.5 block min-h-[2.5rem] font-display text-[15px] font-bold leading-snug text-gray-900 line-clamp-2 dark:text-white">
          {cert.title}
        </span>
        <span className="mt-auto flex items-end justify-between gap-2 pt-3">
          <span className="flex min-w-0 flex-col items-start gap-1.5">
            <span className={`${info.chip} max-w-full truncate rounded-full border px-2 py-0.5 text-[11px] font-semibold`}>{cert.role}</span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-gray-700 dark:text-gray-300">
              <CalendarDays size={13} aria-hidden />
              {formatCertDate(cert.date)}
            </span>
          </span>
          {/* the same "open" affordance on every device, so nothing depends on hover */}
          <span className="btn-primary flex h-10 w-10 shrink-0 items-center justify-center rounded-full group-hover:scale-110" aria-hidden>
            <ArrowUpRight size={17} />
          </span>
        </span>
      </span>
    </button>
  )
}
