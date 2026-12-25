import { useState } from 'react'
import type { Card } from '../content/types.ts'
import FitText from './FitText.tsx'
import Lightbox from './Lightbox.tsx'
import Photo from './Photo.tsx'

function Ornament({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 12" className={className} aria-hidden fill="none" stroke="currentColor">
      <path d="M0 6h48M72 6h48" strokeWidth={1} />
      <path d="M60 0l4 6-4 6-4-6z" fill="currentColor" stroke="none" />
    </svg>
  )
}

function Holly({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <g fill="#1f5a3d" stroke="#143d29" strokeWidth={1}>
        <path d="M32 34c-4-6-8-9-14-10l2 4-5-1 2 4-6 1 4 4-4 2c7 2 14 1 21-4z" />
        <path d="M32 34c-1-7 1-13 6-18l-4 1 1-5-4 2-1-6-3 5-3-3c-1 8 2 17 8 24z" />
        <path d="M32 34c7-1 12 1 17 6l-1-4 5 0-3-3 5-3-5-1 2-4c-7-2-14 1-20 9z" />
      </g>
      <g fill="#b3202f">
        <circle cx="30" cy="36" r="4.5" />
        <circle cx="37" cy="34" r="4.5" />
        <circle cx="34" cy="41" r="4.5" />
      </g>
      <g fill="#fff" opacity={0.55}>
        <circle cx="28.5" cy="34.5" r="1.2" />
        <circle cx="35.5" cy="32.5" r="1.2" />
        <circle cx="32.5" cy="39.5" r="1.2" />
      </g>
    </svg>
  )
}

/** Year + greeting in a holly-trimmed, double-gold-ruled frame, laid over the cover photo. */
function CoverTitle({ year, greeting, subtitle }: { year: number; greeting: string; subtitle: string }) {
  return (
    <div className="relative w-[86%] rounded-[2cqw] bg-paper/92 p-[1.4cqw] shadow-[0_1.2cqw_3.5cqw_rgba(0,0,0,0.35)] ring-1 ring-gold backdrop-blur-sm">
      <div className="rounded-[1.2cqw] border border-gold/80 px-[3cqw] pt-[4.5cqw] pb-[4cqw] text-center">
        <p className="text-[3cqw] font-medium tracking-[0.45em] text-pine/80">{year}</p>
        <h1 className="mt-[2cqw] font-serif text-[9.2cqw] leading-none font-semibold whitespace-nowrap text-berry">
          {greeting}
        </h1>
        <p className="mt-[1.5cqw] font-script text-[7cqw] leading-tight text-pine">{subtitle}</p>
        <Ornament className="mx-auto mt-[2.5cqw] w-[26cqw] text-gold" />
      </div>
      <Holly className="absolute -top-[4.5cqw] -left-[5cqw] w-[17cqw] -rotate-12" />
      <Holly className="absolute -right-[5cqw] -bottom-[4.5cqw] w-[17cqw] rotate-[168deg]" />
    </div>
  )
}

export default function ChristmasCard({ card }: { card: Card }) {
  const { cover, letter, highlights, gallery } = card
  /** Index of the gallery photo open in the lightbox, or null. */
  const [viewing, setViewing] = useState<number | null>(null)

  return (
    <article className="mx-auto w-full max-w-3xl space-y-10 px-4 pb-24 sm:space-y-14">
      {/* Cover: photo centered at 3/4 width, Santa-sheep patterned panels either side. */}
      <section className="rise-in xmas-pattern relative overflow-hidden rounded-lg bg-berry shadow-2xl ring-1 ring-black/5">
        <div aria-hidden className="pointer-events-none absolute inset-0 shadow-[inset_0_0_60px_rgba(0,0,0,0.45)]" />
        {/* The photo is the container: cqw sizes in the title frame are % of the photo's width. */}
        <div className="@container relative mx-auto aspect-[3/4] w-3/4 shadow-[0_0_0_2px_var(--color-gold),0_0_0_6px_var(--color-berry-dark),0_0_0_7px_var(--color-gold),0_0_30px_8px_rgba(0,0,0,0.5)]">
          <Photo photo={cover.photo} />
          <div className="absolute inset-x-0 top-[4.5cqw] flex justify-center">
            <CoverTitle year={card.year} greeting={cover.greeting} subtitle={cover.subtitle} />
          </div>
        </div>
      </section>

      {/* Letter */}
      <section
        className="rise-in rounded-lg bg-paper px-6 py-10 shadow-xl ring-1 ring-black/5 sm:px-14 sm:py-14"
        style={{ animationDelay: '150ms' }}
      >
        <p className="font-serif text-xl text-ink italic">{letter.salutation}</p>
        <div className="mt-6 space-y-5 font-serif text-lg leading-relaxed text-ink/90">
          {letter.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <p className="mt-10 font-serif text-lg text-ink/80 italic">{letter.signoff}</p>
        <p className="mt-1 font-script text-4xl text-berry">{letter.signatures.join(' & ')}</p>
      </section>

      {/* Highlights */}
      {highlights.length > 0 && (
        <section className="rise-in" style={{ animationDelay: '300ms' }}>
          <h2 className="text-center font-serif text-3xl text-cream">This year</h2>
          <Ornament className="mx-auto mt-3 w-28 text-gold" />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {highlights.map((h) => (
              <div key={h.title} className="rounded-lg bg-cream/95 px-5 py-6 shadow-lg">
                <h3 className="font-serif text-xl font-semibold text-berry">{h.title}</h3>
                <ul className="mt-4 space-y-4 text-sm leading-relaxed text-ink/80">
                  {h.items.map((item, j) =>
                    typeof item === 'string' ? (
                      <li key={j} className="flex gap-2.5">
                        <span aria-hidden className="mt-[0.55em] size-1.5 shrink-0 rotate-45 bg-gold" />
                        <span>{item}</span>
                      </li>
                    ) : (
                      <li key={j} className="flex gap-3 md:flow-root">
                        <img src={item.icon} alt="" className="mt-0.5 size-10 shrink-0 md:float-left md:mr-2.5" />
                        {item.text}
                      </li>
                    ),
                  )}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Gallery */}
      {gallery.length > 0 && (
        <section className="rise-in" style={{ animationDelay: '450ms' }}>
          {/* Centered wrapping rows: 2 per row on phones, 3 per row from sm up; a short last row stays centered. */}
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {gallery.map((photo, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setViewing(i)}
                disabled={!photo.src}
                aria-label={`View larger: ${photo.alt}`}
                className={`w-[calc(50%-0.5rem)] cursor-zoom-in bg-paper p-2 pb-3 text-left shadow-xl transition duration-200 hover:z-10 hover:scale-[1.04] hover:rotate-0 hover:shadow-2xl focus-visible:z-10 focus-visible:rotate-0 focus-visible:ring-4 focus-visible:ring-gold focus-visible:outline-none disabled:cursor-default disabled:hover:scale-100 sm:w-[calc((100%-3rem)/3)] sm:p-3 sm:pb-4 ${i % 2 === 0 ? '-rotate-2' : 'rotate-2'}`}
              >
                <span className="block aspect-square overflow-hidden">
                  <Photo photo={photo} lazy />
                </span>
                {photo.caption && (
                  <FitText text={photo.caption} max={20} min={14} className="mt-3 text-center font-script text-ink/80" />
                )}
              </button>
            ))}
          </div>
          <Lightbox
            photos={gallery}
            index={viewing}
            onClose={() => setViewing(null)}
            onNavigate={setViewing}
          />
        </section>
      )}
    </article>
  )
}
