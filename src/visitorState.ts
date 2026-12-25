import { track, type BeforeSend } from '@vercel/analytics/react'

async function trackVisitorState() {
  try {
    const response = await fetch('/api/visitor-state', { credentials: 'omit', referrerPolicy: 'no-referrer' })
    if (!response.ok) return
    const { state } = await response.json()
    if (state) track('VisitorState', { state })
  } catch {
    // Location is optional. A failed lookup should never interrupt the card or normal analytics.
  }
}

// Only look up the region once per document, when Vercel actually sends a page view.
let requested = false
export const withVisitorState: BeforeSend = (event) => {
  if (import.meta.env.PROD && event.type === 'pageview' && !requested) {
    requested = true
    void trackVisitorState()
  }
  return event
}
