export type CardTheme = 'christmas'

export interface CardPhoto {
  /** Path under /public, e.g. "/cards/christmas-2026/cover.jpg". Leave undefined to show a placeholder. */
  src?: string
  alt: string
  caption?: string
  /** When the photo was taken (ISO date/time, local), kept here because published copies are metadata-free. */
  taken?: string
}

export interface CardHighlight {
  title: string
  /** Plain text uses the default bullet. An illustrated point pairs its text with an icon path under /public. */
  items: (string | { text: string; icon: string })[]
}

export interface Card {
  /** Used in the URL: /cards/<slug> */
  slug: string
  theme: CardTheme
  year: number
  /** Shown on the home page list. */
  title: string
  teaser: string
  /** Name shown top-left in the header on this card's page. Defaults to "Max & Kara". */
  headerTitle?: string
  /** Written on the envelope before it's opened. */
  envelope: {
    to: string
    from: string
  }
  cover: {
    greeting: string
    subtitle: string
    photo: CardPhoto
  }
  letter: {
    salutation: string
    paragraphs: string[]
    signoff: string
    signatures: string[]
  }
  highlights: CardHighlight[]
  gallery: CardPhoto[]
}
