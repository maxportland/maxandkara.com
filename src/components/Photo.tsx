import type { CardPhoto } from '../content/types.ts'

/** Renders a photo, or a tasteful placeholder frame when no src is set yet. */
export default function Photo({ photo, className = '' }: { photo: CardPhoto; className?: string }) {
  if (photo.src) {
    return <img src={photo.src} alt={photo.alt} className={`h-full w-full object-cover ${className}`} />
  }
  return (
    <div
      role="img"
      aria-label={`${photo.alt} (placeholder)`}
      className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-pine to-pine-dark text-cream/70 ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth={1.5}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <circle cx="9" cy="10" r="2" />
        <path d="m21 16-5-5-8 8" />
      </svg>
      <span className="text-xs tracking-widest uppercase">Photo</span>
    </div>
  )
}
