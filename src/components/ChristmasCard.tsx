import type { Card } from '../content/types.ts'
import Photo from './Photo.tsx'

function Ornament({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 12" className={className} aria-hidden fill="none" stroke="currentColor">
      <path d="M0 6h48M72 6h48" strokeWidth={1} />
      <path d="M60 0l4 6-4 6-4-6z" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default function ChristmasCard({ card }: { card: Card }) {
  const { cover, letter, highlights, gallery } = card

  return (
    <article className="mx-auto w-full max-w-3xl space-y-10 px-4 pb-24 sm:space-y-14">
      {/* Cover */}
      <section className="rise-in overflow-hidden rounded-lg bg-paper shadow-2xl ring-1 ring-black/5">
        <div className="aspect-[4/3] sm:aspect-[16/10]">
          <Photo photo={cover.photo} />
        </div>
        <div className="px-6 py-10 text-center sm:py-14">
          <p className="text-xs tracking-[0.35em] text-pine/70 uppercase">{card.year}</p>
          <h1 className="mt-3 font-serif text-5xl font-semibold text-berry sm:text-7xl">{cover.greeting}</h1>
          <p className="mt-2 font-script text-3xl text-pine sm:text-4xl">{cover.subtitle}</p>
          <Ornament className="mx-auto mt-8 w-32 text-gold" />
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
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {highlights.map((h) => (
              <div key={h.title} className="rounded-lg bg-cream/95 p-6 shadow-lg">
                <h3 className="font-serif text-xl font-semibold text-berry">{h.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/80">{h.text}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Gallery */}
      {gallery.length > 0 && (
        <section className="rise-in" style={{ animationDelay: '450ms' }}>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {gallery.map((photo, i) => (
              <figure
                key={i}
                className={`bg-paper p-3 pb-4 shadow-xl ${i % 2 === 0 ? 'sm:-rotate-2' : 'sm:rotate-2'}`}
              >
                <div className="aspect-square overflow-hidden">
                  <Photo photo={photo} />
                </div>
                {photo.caption && (
                  <figcaption className="mt-3 text-center font-script text-xl text-ink/80">
                    {photo.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </section>
      )}
    </article>
  )
}
