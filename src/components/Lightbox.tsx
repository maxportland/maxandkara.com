import { useEffect, useRef } from 'react'
import type { CardPhoto } from '../content/types.ts'

interface Props {
  photos: CardPhoto[]
  /** Index of the photo being shown, or null when closed. */
  index: number | null
  onClose: () => void
  onNavigate: (index: number) => void
}

const SWIPE_PX = 50

/**
 * Full-screen photo viewer built on the native <dialog> (focus trap, Esc, inert page come free).
 * Arrow keys / buttons / horizontal swipe move between photos; clicking the backdrop closes.
 */
export default function Lightbox({ photos, index, onClose, onNavigate }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const touchX = useRef<number | null>(null)
  const open = index !== null
  const count = photos.length

  // Sync the dialog's open state with `index`, and lock page scroll while open.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
    if (!open) return
    const root = document.documentElement
    const prev = root.style.overflow
    root.style.overflow = 'hidden'
    return () => {
      root.style.overflow = prev
    }
  }, [open])

  // Preload neighbours so prev/next feel instant.
  useEffect(() => {
    if (index === null) return
    for (const i of [index - 1, index + 1]) {
      const src = photos[(i + count) % count]?.src
      if (src) new Image().src = src
    }
  }, [index, photos, count])

  const go = (delta: number) => {
    if (index !== null) onNavigate((index + delta + count) % count)
  }

  const photo = index !== null ? photos[index] : undefined

  return (
    <dialog
      ref={dialogRef}
      aria-label="Photo viewer"
      onClose={onClose}
      onClick={(e) => {
        // Clicks on the dialog itself (not its content) are backdrop clicks.
        if (e.target === e.currentTarget) onClose()
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1)
        if (e.key === 'ArrowLeft') go(-1)
      }}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        touchX.current = null
        if (Math.abs(dx) > SWIPE_PX) go(dx < 0 ? 1 : -1)
      }}
      className="m-0 h-svh max-h-none w-screen max-w-none bg-transparent p-0 backdrop:bg-black/85 backdrop:backdrop-blur-sm"
    >
      {photo && (
        <div
          className="flex h-full w-full items-center justify-center px-4 py-14"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose()
          }}
        >
          <figure key={index} className="lightbox-in flex max-h-full flex-col bg-paper p-3 pb-4 shadow-2xl sm:p-4 sm:pb-5">
            {photo.src && (
              <img
                src={photo.src}
                alt={photo.alt}
                className="max-h-[calc(100svh-12rem)] max-w-[calc(100vw-4rem)] object-contain sm:max-w-[min(calc(100vw-10rem),1000px)]"
              />
            )}
            <figcaption className="mt-3 flex items-baseline justify-between gap-4">
              <span className="font-script text-2xl text-ink/80">{photo.caption}</span>
              <span className="shrink-0 text-xs tracking-widest text-ink/50">
                {(index ?? 0) + 1} / {count}
              </span>
            </figcaption>
          </figure>
        </div>
      )}

      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute top-3 right-3 grid h-11 w-11 place-items-center rounded-full bg-black/40 text-2xl text-cream hover:bg-black/60 focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
      >
        ✕
      </button>
      {count > 1 && (
        <>
          <NavButton label="Previous photo" side="left" onClick={() => go(-1)} />
          <NavButton label="Next photo" side="right" onClick={() => go(1)} />
        </>
      )}
    </dialog>
  )
}

function NavButton({ label, side, onClick }: { label: string; side: 'left' | 'right'; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`absolute top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-black/40 text-cream hover:bg-black/60 focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none sm:grid ${side === 'left' ? 'left-4' : 'right-4'}`}
    >
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
        <path d={side === 'left' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
      </svg>
    </button>
  )
}
