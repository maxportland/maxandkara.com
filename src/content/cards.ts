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
      {
        src: '/cards/christmas-2026/gallery-6.jpg',
        alt: 'The twins as tiny babies lying side by side on lounge chairs',
        caption: 'Placeholder caption',
      },
      {
        src: '/cards/christmas-2026/gallery-7.jpg',
        alt: 'Baby in a white sun hat in a swing, with Kara pushing',
        caption: 'Placeholder caption',
      },
      {
        src: '/cards/christmas-2026/gallery-8.jpg',
        alt: 'Smiling baby in a park swing',
        caption: 'Placeholder caption',
      },
      {
        src: '/cards/christmas-2026/gallery-9.jpg',
        alt: 'Kara at a desk in front of a city-skyline backdrop, with a baby in a stroller',
        caption: 'Placeholder caption',
      },
      {
        src: '/cards/christmas-2026/gallery-10.jpg',
        alt: 'Baby riding a toy unicorn ride-on',
        caption: 'Placeholder caption',
      },
      {
        src: '/cards/christmas-2026/gallery-11.jpg',
        alt: 'Baby in a fuzzy orange teddy-bear suit sitting on a couch',
        caption: 'Placeholder caption',
      },
      {
        src: '/cards/christmas-2026/gallery-12.jpg',
        alt: 'Baby in denim overalls being held up on a couch',
        caption: 'Placeholder caption',
      },
      {
        src: '/cards/christmas-2026/gallery-13.jpg',
        alt: 'Close-up of a baby with a big open-mouthed smile',
        caption: 'Placeholder caption',
      },
      {
        src: '/cards/christmas-2026/gallery-14.jpg',
        alt: 'The twins lying side by side in matching “Copy” and “Paste” onesies',
        caption: 'Placeholder caption',
      },
      {
        src: '/cards/christmas-2026/gallery-15.jpg',
        alt: 'The twins in matching John Deere shirts, one cheering with a raised fist',
        caption: 'Placeholder caption',
      },
      {
        src: '/cards/christmas-2026/gallery-16.jpg',
        alt: 'Kara smiling with both twins on her lap',
        caption: 'Placeholder caption',
      },
      {
        src: '/cards/christmas-2026/gallery-17.jpg',
        alt: 'The twins sitting on a couch in matching blue outfits',
        caption: 'Placeholder caption',
      },
      {
        src: '/cards/christmas-2026/gallery-18.jpg',
        alt: 'The twins on a rug at tummy time, one playing with a toy',
        caption: 'Placeholder caption',
      },
      {
        src: '/cards/christmas-2026/gallery-19.jpg',
        alt: 'Smiling baby in a floral romper',
        caption: 'Placeholder caption',
      },
      {
        src: '/cards/christmas-2026/gallery-20.jpg',
        alt: 'Baby in a car seat wearing yellow sunglasses and a yellow top',
        caption: 'Placeholder caption',
      },
      {
        src: '/cards/christmas-2026/gallery-21.jpg',
        alt: 'Baby grinning while propped up on a pillow',
        caption: 'Placeholder caption',
      },
      {
        src: '/cards/christmas-2026/gallery-22.jpg',
        alt: 'Baby in a white sun hat in a park swing',
        caption: 'Placeholder caption',
      },
      {
        src: '/cards/christmas-2026/gallery-23.jpg',
        alt: 'Baby in a stroller in front of the Space Shuttle Atlantis',
        caption: 'Placeholder caption',
      },
      {
        src: '/cards/christmas-2026/gallery-24.jpg',
        alt: 'Baby in a white sun hat chewing on the bar of a swing',
        caption: 'Placeholder caption',
      },
      {
        src: '/cards/christmas-2026/gallery-25.jpg',
        alt: 'Baby wearing fake bushy eyebrows and a big mustache',
        caption: 'Placeholder caption',
      },
      {
        src: '/cards/christmas-2026/gallery-26.jpg',
        alt: 'The twins in white onesies holding hands on a couch',
        caption: 'Placeholder caption',
      },
      {
        src: '/cards/christmas-2026/gallery-27.jpg',
        alt: 'Baby in a high chair with a messy face after eating',
        caption: 'Placeholder caption',
      },
      {
        src: '/cards/christmas-2026/gallery-28.jpg',
        alt: 'Max in sunglasses taking a selfie with a baby, palm trees behind',
        caption: 'Placeholder caption',
      },
      {
        src: '/cards/christmas-2026/gallery-29.jpg',
        alt: 'The twins in matching red “Merry Christmas” outfits and striped leggings',
        caption: 'Placeholder caption',
      },
      {
        src: '/cards/christmas-2026/gallery-30.jpg',
        alt: 'Baby in a purple hoodie and sunglasses giving a wave',
        caption: 'Placeholder caption',
      },
      {
        src: '/cards/christmas-2026/gallery-31.jpg',
        alt: 'Baby in a black Nike outfit lounging on a couch pillow',
        caption: 'Placeholder caption',
      },
    ],
  },
]

export function getCard(slug: string): Card | undefined {
  return cards.find((card) => card.slug === slug)
}
