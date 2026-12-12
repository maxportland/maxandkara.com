import type { Card } from './types.ts'

/**
 * All cards on the site, newest first.
 * PLACEHOLDER CONTENT — replace with the real text and photos.
 * Photos go in /public/cards/<slug>/ and are referenced as "/cards/<slug>/<file>".
 */
export const cards: Card[] = [
  {
    slug: 'christmas-2026',
    theme: 'christmas',
    year: 2026,
    title: 'Christmas 2026',
    teaser: 'Our year in a few words and pictures.',
    envelope: {
      to: 'Our favorite people',
      from: 'Max & Kara',
    },
    cover: {
      greeting: 'Merry Christmas',
      subtitle: '& a Happy New Year',
      photo: {
        src: '/cards/christmas-2026/cover.webp',
        alt: 'Max and Kara with two babies on a bench, all in matching red Santa pajamas, in front of Christmas lights and candy canes',
      },
    },
    letter: {
      salutation: 'Dear friends & family,',
      paragraphs: [
        'What a year it has been! This is placeholder text for our annual letter. Soon it will be replaced with a proper recap of everything we got up to over the last twelve months.',
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
        'We hope this season finds you warm, well, and surrounded by the people you love. Thank you for being part of our story this year.',
      ],
      signoff: 'With love,',
      signatures: ['Max', 'Kara'],
    },
    highlights: [
      { title: 'Adventures', text: 'A placeholder for a trip or two we took this year.' },
      { title: 'Milestones', text: 'Something big that happened — a new job, a new home, a new pet.' },
      { title: 'Little joys', text: 'The small, everyday things that made the year special.' },
    ],
    gallery: [
      { alt: 'Photo 1', caption: 'Placeholder caption' },
      { alt: 'Photo 2', caption: 'Placeholder caption' },
      { alt: 'Photo 3', caption: 'Placeholder caption' },
    ],
  },
]

export function getCard(slug: string): Card | undefined {
  return cards.find((card) => card.slug === slug)
}
