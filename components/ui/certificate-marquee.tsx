"use client"

import Image from "next/image"
import { CalendarDays, Star, ZoomIn } from "@/components/ui/icons"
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

function CertTile({ cert, duplicate, onOpen }: { cert: Certificate; duplicate: boolean; onOpen: () => void }) {
  const info = CERTIFICATE_CATEGORIES.find((c) => c.id === cert.category)!

  return (
    <button
      type="button"
      tabIndex={duplicate ? -1 : undefined}
      onClick={onOpen}
      aria-label={`View certificate: ${cert.title}`}
      className="group card-glass relative flex h-full w-full flex-col text-left rounded-3xl overflow-hidden p-2 hover:shadow-xl hover:-translate-y-1 hover:border-blue-500/40 touch-manipulation select-none transition-[transform,box-shadow,border-color] duration-300"
    >
      {/* ambient colour taken from the certificate itself */}
      <span
        className="absolute inset-x-0 bottom-0 h-1/2 bg-cover bg-center blur-2xl opacity-25 dark:opacity-30"
        style={{ backgroundImage: `url(${cert.image.blur})` }}
        aria-hidden
      />
      <div className="relative aspect-[1.414] overflow-hidden rounded-2xl bg-gray-100 dark:bg-gray-800">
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
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 [@media(hover:none)]:opacity-100 transition-opacity" />
        <span className="absolute bottom-3 left-1/2 -translate-x-1/2 translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 [@media(hover:none)]:opacity-100 [@media(hover:none)]:translate-y-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-white text-gray-900 shadow-lg transition-all">
          <ZoomIn size={14} />
          View certificate
        </span>

        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/90 dark:bg-gray-950/80 text-gray-800 dark:text-gray-100 backdrop-blur shadow-sm">
          <span className={`w-1.5 h-1.5 rounded-full tone-bar ${info.gradient}`} />
          {info.short}
        </span>
        <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-300 text-gray-950 shadow-sm">
          <Star size={11} className="fill-current" />
          Featured
        </span>
      </div>

      <div className="relative flex flex-1 flex-col p-3 pt-3.5">
        <p className="text-xs font-semibold text-gray-600 dark:text-gray-300 truncate">{cert.issuer}</p>
        <h4 className="mt-1 font-display font-bold text-[15px] leading-snug text-gray-900 dark:text-white line-clamp-2 min-h-[2.5rem]">
          {cert.title}
        </h4>
        <div className="mt-auto pt-3 flex items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-gray-600 dark:text-gray-400">
            <CalendarDays size={13} aria-hidden />
            {formatCertDate(cert.date)}
          </span>
          <span className={`px-2 py-0.5 rounded-full border font-semibold truncate ${info.chip}`}>{cert.role}</span>
        </div>
      </div>
    </button>
  )
}
