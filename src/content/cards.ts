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
    // Sorted by date taken (from the original photos' metadata).
    gallery: [
      {
        src: '/cards/christmas-2026/gallery-3.jpg',
        alt: 'Max smiling while holding the newborn twins, swaddled in hospital blankets',
        taken: '2026-07-11T19:07',
        caption: 'Max\'s first time holding both of the twins',
      },
      {
        src: '/cards/christmas-2026/gallery-5.jpg',
        alt: 'Max in a “Girl Dad” hat and “In my girl dad era” shirt, holding a newborn twin in each arm',
        taken: '2026-07-14',  // approximate: original file has no camera date
        caption: 'Max holding the girls with his Dad gear on',
      },
      {
        src: '/cards/christmas-2026/gallery-4.jpg',
        alt: 'Baby in a white sun hat, blue sunglasses and a purple gingham romper',
        taken: '2026-07-25',  // approximate: original file has no camera date
        caption: 'Riley looking stylish',
      },
      {
        src: '/cards/christmas-2026/gallery-31.jpg',
        alt: 'Baby in a black Nike outfit lounging on a couch pillow',
        taken: '2026-08-24T18:02',
        caption: 'Riley in her Nike gear',
      },
      {
        src: '/cards/christmas-2026/gallery-30.jpg',
        alt: 'Baby in a purple hoodie and sunglasses giving a wave',
        taken: '2026-09-07T11:48',
        caption: 'Parker in her My Little Pony hoodie',
      },
      {
        src: '/cards/christmas-2026/gallery-11.jpg',
        alt: 'Baby in a fuzzy orange teddy-bear suit sitting on a couch',
        taken: '2026-09-18T18:18',
        caption: 'Riley in her teddy bear sleeper',
      },
      {
        src: '/cards/christmas-2026/gallery-12.jpg',
        alt: 'Baby in denim overalls being held up on a couch',
        taken: '2026-09-29T11:32',
        caption: 'Parker in her farm outfit',
      },
      {
        src: '/cards/christmas-2026/gallery-13.jpg',
        alt: 'Close-up of a baby with a big open-mouthed smile',
        taken: '2026-10-17T16:31',
        caption: 'Riley with a big smile',
      },
      {
        src: '/cards/christmas-2026/gallery-26.jpg',
        alt: 'The twins in white onesies holding hands on a couch',
        taken: '2026-10-23T11:15',
        caption: 'The twins laughing',
      },
      {
        src: '/cards/christmas-2026/gallery-1.jpg',
        alt: 'Smiling baby in a car seat wearing a yellow mustard-bottle outfit and a yellow bow headband',
        taken: '2026-10-29',  // approximate: original file has no camera date
        caption: 'Parker in her Mustard Halloween Costume',
      },
      {
        src: '/cards/christmas-2026/gallery-14.jpg',
        alt: 'The twins lying side by side in matching “Copy” and “Paste” onesies',
        taken: '2026-10-31T16:36',
        caption: 'The girls in their other Halloween costume',
      },
      {
        src: '/cards/christmas-2026/gallery-15.jpg',
        alt: 'The twins in matching John Deere shirts, one cheering with a raised fist',
        taken: '2026-11-01T09:21',
        caption: 'The twins in their tractor outfits',
      },
      {
        src: '/cards/christmas-2026/gallery-16.jpg',
        alt: 'Kara smiling with both twins on her lap',
        taken: '2026-11-10T11:46',
        caption: 'Kara and the twins',
      },
      {
        src: '/cards/christmas-2026/gallery-17.jpg',
        alt: 'The twins sitting on a couch in matching blue outfits',
        taken: '2026-11-13T10:27',
        caption: 'The twins on their 4 month birthday',
      },
      {
        src: '/cards/christmas-2026/gallery-18.jpg',
        alt: 'The twins on a rug at tummy time, one playing with a toy',
        taken: '2026-11-20T17:30',
        caption: 'The twins sharing the crinkle book',
      },
      {
        src: '/cards/christmas-2026/gallery-19.jpg',
        alt: 'Smiling baby in a floral romper',
        taken: '2026-11-26T18:00',
        caption: 'A Riley smile',
      },
      {
        src: '/cards/christmas-2026/gallery-20.jpg',
        alt: 'Baby in a car seat wearing yellow sunglasses and a yellow top',
        taken: '2026-11-29T10:00',
        caption: 'Riley ready for an outing in Portland',
      },
      {
        src: '/cards/christmas-2026/gallery-8.jpg',
        alt: 'Smiling baby in a park swing',
        taken: '2026-12-03T16:38',
        caption: 'Riley hanging in the swing',
      },
      {
        src: '/cards/christmas-2026/gallery-21.jpg',
        alt: 'Baby grinning while propped up on a pillow',
        taken: '2026-12-05T14:58',
        caption: 'Riley with the crinkle book in Florida',
      },
      {
        src: '/cards/christmas-2026/gallery-7.jpg',
        alt: 'Baby in a white sun hat in a swing, with Kara pushing',
        taken: '2026-12-06T14:33',
        caption: 'Riley and Parker in the same swing',
      },
      {
        src: '/cards/christmas-2026/gallery-22.jpg',
        alt: 'Baby in a white sun hat in a park swing',
        taken: '2026-12-06T14:34',
        caption: 'The twins in the shared swing',
      },
      {
        src: '/cards/christmas-2026/gallery-24.jpg',
        alt: 'Baby in a white sun hat chewing on the bar of a swing',
        taken: '2026-12-06T14:37',
        caption: 'Riley in the swing',
      },
      {
        src: '/cards/christmas-2026/gallery-25.jpg',
        alt: 'Baby wearing fake bushy eyebrows and a big mustache',
        taken: '2026-12-09T11:17',
        caption: 'Parker in disguise',
      },
      {
        src: '/cards/christmas-2026/gallery-27.jpg',
        alt: 'Baby in a high chair with a messy face after eating',
        taken: '2026-12-13T18:18',
        caption: 'Riley trying food for the first time',
      },
      {
        src: '/cards/christmas-2026/gallery-28.jpg',
        alt: 'Max in sunglasses taking a selfie with a baby, palm trees behind',
        taken: '2026-12-18T11:34',
        caption: 'Riley and Max in the Bahamas',
      },
      {
        src: '/cards/christmas-2026/gallery-6.jpg',
        alt: 'The twins as tiny babies lying side by side on lounge chairs',
        taken: '2026-12-18T15:57',
        caption: 'The girls on their first cruise to the Bahamas',
      },
      {
        src: '/cards/christmas-2026/gallery-9.jpg',
        alt: 'Kara at a desk in front of a city-skyline backdrop, with a baby in a stroller',
        taken: '2026-12-18T19:26',
        caption: 'The girls on the Bahama cruise doing a balloon ride',
      },
      {
        src: '/cards/christmas-2026/gallery-10.jpg',
        alt: 'Baby riding a toy unicorn ride-on',
        taken: '2026-12-19T09:09',
        caption: 'Riley on the cruise riding a pony',
      },
      {
        src: '/cards/christmas-2026/gallery-29.jpg',
        alt: 'The twins in matching red “Merry Christmas” outfits and striped leggings',
        taken: '2026-12-19T16:31',
        caption: 'The twins in one of their Christmas outfits',
      },
      {
        src: '/cards/christmas-2026/gallery-23.jpg',
        alt: 'Baby in a stroller in front of the Space Shuttle Atlantis',
        taken: '2026-12-20T10:44',
        caption: 'Riley at the Kennedy Space Center',
      },
      {
        src: '/cards/christmas-2026/gallery-2.jpg',
        alt: 'The twins sitting on Santa’s lap, one in a red velvet outfit and one in a green dress',
        taken: '2026-12-22',  // approximate: original file has no camera date
        caption: 'The girls meeting Santa for the first time',
      },
    ],
  },
]

export function getCard(slug: string): Card | undefined {
  return cards.find((card) => card.slug === slug)
}
