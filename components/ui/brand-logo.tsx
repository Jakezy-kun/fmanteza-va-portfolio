import Image from "next/image"

/** Round site logo. Decorative: the text or button label beside it names it.
    The favicon files in /app are cut from the same picture. */
export function BrandLogo({ className = "", eager = false }: { className?: string; eager?: boolean }) {
  return (
    <Image
      src="/logo.webp"
      alt=""
      width={36}
      height={36}
      // already a small WebP at 4x the display size: serve it as is
      unoptimized
      loading={eager ? "eager" : "lazy"}
      draggable={false}
      className={`h-9 w-9 shrink-0 rounded-full ring-1 ring-black/10 dark:ring-white/20 ${className}`}
    />
  )
}
