import { useEffect, useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import ChristmasCard from '../components/ChristmasCard.tsx'
import Envelope from '../components/Envelope.tsx'
import SiteHeader from '../components/SiteHeader.tsx'
import Snowfall from '../components/Snowfall.tsx'
import { getCard } from '../content/cards.ts'
import NotFound from './NotFound.tsx'

const REVEAL_DELAY_MS = 1400

export default function CardPage() {
  const { slug = '' } = useParams()
  const card = getCard(slug)
  // `?open` skips the envelope animation and shows the card straight away.
  const [searchParams] = useSearchParams()
  const skipEnvelope = searchParams.has('open')
  const [opened, setOpened] = useState(skipEnvelope)
  const [revealed, setRevealed] = useState(skipEnvelope)

  useEffect(() => {
    if (card) document.title = `${card.title} · Max & Kara`
  }, [card])

  useEffect(() => {
    if (!opened || revealed) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const t = window.setTimeout(() => {
      setRevealed(true)
      window.scrollTo({ top: 0 })
    }, reduce ? 0 : REVEAL_DELAY_MS)
    return () => window.clearTimeout(t)
  }, [opened, revealed])

  if (!card) return <NotFound />

  return (
    <div className="relative min-h-svh bg-[radial-gradient(ellipse_at_top,_#2b5246_0%,_#142a23_60%)]">
      <Snowfall />
      <SiteHeader title={card.headerTitle} />
      <main className="relative">
        {revealed ? (
          <ChristmasCard card={card} />
        ) : (
          <div className="flex min-h-[calc(100svh-96px)] items-center justify-center px-4 pb-16">
            <Envelope card={card} open={opened} onOpen={() => setOpened(true)} />
          </div>
        )}
      </main>
    </div>
  )
}
