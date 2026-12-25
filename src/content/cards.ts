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
    headerTitle: 'The Davis Family',
    envelope: {
      to: 'Our favorite people',
      from: 'Max & Kara',
    },
    cover: {
      greeting: 'Merry Christmas',
      subtitle: '& a Happy New Year',
      photo: {
        src: '/cards/christmas-2026/cover.jpg',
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
      signatures: ['the Davis Family'],
    },
    highlights: [
      { title: 'Adventures', text: 'A placeholder for a trip or two we took this year.' },
      { title: 'Milestones', text: 'Something big that happened — a new job, a new home, a new pet.' },
      { title: 'Little joys', text: 'The small, everyday things that made the year special.' },
    ],
    gallery: [
      {
        src: '/cards/christmas-2026/gallery-1.jpg',
        alt: 'Smiling baby in a car seat wearing a yellow mustard-bottle outfit and a yellow bow headband',
        caption: 'Placeholder caption',
      },
      {
        src: '/cards/christmas-2026/gallery-2.jpg',
        alt: 'The twins sitting on Santa’s lap, one in a red velvet outfit and one in a green dress',
        caption: 'Placeholder caption',
      },
      {
        src: '/cards/christmas-2026/gallery-3.jpg',
        alt: 'Max smiling while holding the newborn twins, swaddled in hospital blankets',
        caption: 'Placeholder caption',
      },
      {
        src: '/cards/christmas-2026/gallery-4.jpg',
        alt: 'Baby in a white sun hat, blue sunglasses and a purple gingham romper',
        caption: 'Placeholder caption',
      },
      {
        src: '/cards/christmas-2026/gallery-5.jpg',
        alt: 'Max in a “Girl Dad” hat and “In my girl dad era” shirt, holding a newborn twin in each arm',
        caption: 'Placeholder caption',
      },
    ],
  },
]

export function getCard(slug: string): Card | undefined {
  return cards.find((card) => card.slug === slug)
}
