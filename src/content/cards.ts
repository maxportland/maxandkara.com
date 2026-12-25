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
      subtitle: '& Happy New Year',
      photo: {
        src: '/cards/christmas-2026/cover.jpg',
        alt: 'Max and Kara with two babies on a bench, all in matching red Santa pajamas, in front of Christmas lights and candy canes',
      },
    },
    letter: {
      salutation: 'Dear friends & family,',
      paragraphs: [
        'If someone had told us last Christmas how much our lives would change in a single year, we’re not sure we would have believed them. We spent the first half of 2026 counting down the days, dreaming about who our girls would be, and trying, mostly unsuccessfully, to imagine life as a family of four.',
        'This July, Riley and Parker arrived and turned our whole world upside down in the very best way. Holding them for the first time is a moment we will carry with us forever. In an instant, everything we thought we knew about love got so much bigger.',
        'Since then, the days have been long, the nights even longer, and the months have flown by faster than we ever thought possible. We’ve watched two tiny newborns grow into two little people with personalities all their own. Every smile, every giggle, every new sound feels like a small miracle, and we’ve been so lucky to share so many of those firsts with the people we love.',
        'To everyone who showered us with love before they arrived, traveled to meet them, sent gifts, messages and prayers, or simply checked in to ask how we were holding up: thank you. You turned these first months from a blur into a celebration. Our girls are already so deeply loved, and that is the greatest gift we could ever ask for.',
        'As we celebrate the girls’ very first Christmas, we are more grateful than ever: for each other, for these two little miracles, and for all of you. We hope this season wraps you in warmth and fills your home with the kind of joy that makes you stop and hold on a little tighter. Here’s to a new year full of love, laughter and many more firsts.',
      ],
      signoff: 'With love,',
      signatures: ['the Davis Family'],
    },
    highlights: [
      {
        title: 'Adventures',
        items: [
          {
            icon: '/cards/christmas-2026/icons/relay-medal.webp',
            text: 'In August, Max ran the Hood to Coast relay, and Kara brought the girls out to Seaside to meet him at the finish line.',
          },
          {
            icon: '/cards/christmas-2026/icons/union.webp',
            text: 'Kara and her mom took the girls up to Union, Washington, to visit their great-aunt (Grandma’s sister) and her husband, Chris.',
          },
          {
            icon: '/cards/christmas-2026/icons/bahamas.webp',
            text: 'At just over five months old, the girls have already been out of the country: our first family vacation was a three-night cruise to the Bahamas with Kara’s sister, Amy, and her fiancé, Brent, along with Kara’s parents, Judy and Tony.',
          },
          {
            icon: '/cards/christmas-2026/icons/florida.webp',
            text: 'We’re spending the holidays in Florida this year and will ring in the New Year here, too.',
          },
        ],
      },
      {
        title: 'Milestones',
        items: [
          {
            icon: '/cards/christmas-2026/icons/booties.webp',
            text: 'We spent the first half of the year eagerly awaiting the arrival of our twins.',
          },
          {
            icon: '/cards/christmas-2026/icons/twins.webp',
            text: 'When they finally arrived in July, our little family doubled in size, from two to four.',
          },
          {
            icon: '/cards/christmas-2026/icons/first-food.webp',
            text: 'The girls have started smiling, giggling and making all kinds of noises. They can roll over, grab their own feet and hold their own bottles, and they’ve eaten their first baby food.',
          },
          {
            icon: '/cards/christmas-2026/icons/first-teeth.webp',
            text: 'Parker’s first two teeth poked through just before Thanksgiving, and Riley’s velvety hair is starting to come in.',
          },
          {
            icon: '/cards/christmas-2026/icons/parental-leave.webp',
            text: 'In January, Kara heads back to work after six months of maternity leave, and Max begins his four-month paternity leave.',
          },
        ],
      },
      {
        title: 'Little joys',
        items: [
          {
            icon: '/cards/christmas-2026/icons/showers.webp',
            text: 'In the spring, the girls were celebrated with two baby showers: one in Michigan and one in Portland.',
          },
          {
            icon: '/cards/christmas-2026/icons/welcome.webp',
            text: 'Both grandmas and one grandpa were at the hospital to welcome the girls.',
          },
          {
            icon: '/cards/christmas-2026/icons/oregon.webp',
            text: 'They met their Uncle Nathan and Aunt Jennifer when they came to visit in Oregon.',
          },
          {
            icon: '/cards/christmas-2026/icons/birthday.webp',
            text: 'In August, they met their cousins Raff and Felix, who came out for Grandma’s birthday along with Uncle Eric, Aunt Whitney, Uncle Steve and Aunt Amy.',
          },
          {
            icon: '/cards/christmas-2026/icons/lights.webp',
            text: 'The whole Florida crew went to see the Christmas lights at Enchant at Tropicana Field in St. Pete, Florida.',
          },
        ],
      },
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
        src: '/cards/christmas-2026/gallery-40.jpg',
        alt: 'Max and Kara on a sidewalk with the twins in car seats on a stroller',
        taken: '2026-07-21T13:03',
        caption: 'Max and Kara out on an adventure with the girls',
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
        src: '/cards/christmas-2026/gallery-39.jpg',
        alt: 'A Hood to Coast 2026 relay medal shaped like a VW bus',
        taken: '2026-08-29T15:29',
        caption: 'Max\'s Hood 2 Coast medal',
      },
      {
        src: '/cards/christmas-2026/gallery-30.jpg',
        alt: 'Baby in a purple hoodie and sunglasses giving a wave',
        taken: '2026-09-07T11:48',
        caption: 'Parker in her My Little Pony hoodie',
      },
      {
        src: '/cards/christmas-2026/gallery-41.jpg',
        alt: 'Baby asleep on a parent’s chest',
        taken: '2026-09-11T16:44',
        caption: 'Parker laying on Kara\'s chest',
      },
      {
        src: '/cards/christmas-2026/gallery-38.jpg',
        alt: 'Baby in peach overalls lying on a patterned blanket',
        taken: '2026-09-12T13:40',
        caption: 'Parker in her overalls',
      },
      {
        src: '/cards/christmas-2026/gallery-11.jpg',
        alt: 'Baby in a fuzzy orange teddy-bear suit sitting on a couch',
        taken: '2026-09-18T18:18',
        caption: 'Riley in her teddy bear sleeper',
      },
      {
        src: '/cards/christmas-2026/gallery-37.jpg',
        alt: 'Baby in a floral shirt and pink shorts lying on a couch',
        taken: '2026-09-22T11:49',
        caption: 'Parker in a flower shirt',
      },
      {
        src: '/cards/christmas-2026/gallery-35.jpg',
        alt: 'Baby held up next to a pink paper craft covered in stamped paw prints',
        taken: '2026-09-25T14:16',
        caption: 'Parker checking out her gift from Raff',
      },
      {
        src: '/cards/christmas-2026/gallery-12.jpg',
        alt: 'Baby in denim overalls being held up on a couch',
        taken: '2026-09-29T11:32',
        caption: 'Parker in her farm outfit',
      },
      {
        src: '/cards/christmas-2026/gallery-42.jpg',
        alt: 'The twins sitting in hollowed-out pumpkins in denim overalls and orange bows',
        taken: '2026-10-11',  // approximate: original file has no camera date
        caption: 'The twins in pumpkins for Halloween',
      },
      {
        src: '/cards/christmas-2026/gallery-34.jpg',
        alt: 'Smiling baby in a pink Nike hoodie',
        taken: '2026-10-16T09:55',
        caption: 'Parker in her Nike hoodie',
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
        src: '/cards/christmas-2026/gallery-32.jpg',
        alt: 'Baby in a blue Detroit Lions jersey sitting in a bouncer',
        taken: '2026-11-26T12:25',
        caption: 'Parker wearing her Lions jersey',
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
        src: '/cards/christmas-2026/gallery-33.jpg',
        alt: 'Baby asleep in a beaded ivory gown with a pearl headpiece',
        taken: '2026-12-07',  // approximate: original file has no camera date
        caption: 'Parker as the Childlike Empress in The NeverEnding Story',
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
        src: '/cards/christmas-2026/gallery-36.jpg',
        alt: 'Parker asleep on the bed in the cruise cabin',
        taken: '2026-12-19T11:02',
        caption: 'Parker napping on the Bahamas cruise',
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
