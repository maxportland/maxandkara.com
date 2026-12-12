import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import SiteHeader from '../components/SiteHeader.tsx'
import { cards } from '../content/cards.ts'

export default function Home() {
  useEffect(() => {
    document.title = 'Max & Kara'
  }, [])

  return (
    <div className="min-h-svh bg-[radial-gradient(ellipse_at_top,_#2b5246_0%,_#142a23_60%)]">
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-4 pt-10 pb-24">
        <h1 className="font-serif text-4xl text-cream sm:text-6xl">
          Cards &amp; greetings
          <span className="block font-script text-3xl text-gold sm:text-4xl">from Max &amp; Kara</span>
        </h1>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => (
            <li key={card.slug}>
              <Link
                to={`/cards/${card.slug}`}
                className="group block overflow-hidden rounded-lg bg-paper shadow-xl ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-2xl focus-visible:ring-4 focus-visible:ring-gold focus-visible:outline-none"
              >
                <div className="flex aspect-[4/3] items-center justify-center bg-berry">
                  <span className="font-script text-4xl text-cream transition group-hover:scale-105">
                    {card.cover.greeting}
                  </span>
                </div>
                <div className="p-5">
                  <p className="text-xs tracking-[0.3em] text-pine/70 uppercase">{card.year}</p>
                  <h2 className="mt-1 font-serif text-2xl text-ink">{card.title}</h2>
                  <p className="mt-1 text-sm text-ink/70">{card.teaser}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </div>
  )
}
