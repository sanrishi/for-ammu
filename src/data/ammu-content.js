/**
 * ─────────────────────────────────────────────────────────────
 *  A LITTLE WORLD FOR AMMU — personalisation file
 * ─────────────────────────────────────────────────────────────
 *  Everything you may want to edit lives in this single file:
 *  names, headings, captions, the letter, the appreciation cards,
 *  the final hidden message — and the paths to the gallery photos.
 *
 *  To swap the gallery photos, drop your own images into
 *  `public/assets/personal/` (memory-01.jpg … memory-06.jpg)
 *  or change the `src` values in `memories` below.
 * ─────────────────────────────────────────────────────────────
 */

import { asset } from '../lib/asset.js'

export const siteMeta = {
  name: 'Ammu',
  title: 'A Little World for Ammu',
  description:
    'A little world of birthday surprises, memories and love — made just for Ammu.',
}

/* ── SCENE 01 · The secret envelope ─────────────────────────── */
export const intro = {
  eyebrow: 'A little world for Ammu',
  headingTop: 'A little something',
  headingEm: 'for Ammu...',
  subtext: 'Made with lots of love, just for you.',
  cta: 'Open your surprise',
  envelopeAria: 'Open your surprise envelope',
  sealLetter: 'A',
  letterTo: 'For Ammu',
  letterNote: 'a little surprise, sealed with love',
  footnote: 'a tiny world of surprises awaits inside',
}

/* ── SCENE 02 · The birthday hero ───────────────────────────── */
export const hero = {
  eyebrow: 'Today is your day',
  titleLine1: 'Happy',
  titleEm: 'Birthday,',
  titleLine3: 'Ammu!',
  subtitle:
    "Today, the world gets a little brighter because it's your day.",
  cta: "Let's celebrate",
  scrollHint: 'More surprises below',
  image: asset('/assets/flowers/peony-hero.jpg'),
  imageAlt: 'Soft pink garden roses gathered together in gentle morning light',
  polaroidImage: asset('/assets/flowers/pink-roses.jpg'),
  polaroidAlt: 'Close-up of blush pink roses',
  polaroidCaption: 'roses for you',
  stampText: 'HAPPY BIRTHDAY • AMMU • WITH LOVE • ',
  littleNote: 'seven little surprises, one for every minute of your day',
}

/* ── SCENE 03 · Make a wish ─────────────────────────────────── */
export const wish = {
  eyebrow: 'Close your eyes & believe',
  headingTop: 'Make a wish,',
  headingEm: 'Ammu',
  instructions: 'Tap each candle to blow it out',
  hint: 'Take a little breath, make it a big one ✦',
  litLabel: 'little flames still glowing',
  blownLabel: 'every wish is on its way',
  wishMessage: 'May this year bring you countless reasons to smile.',
  wishSubmessage: 'Your wishes deserve a little magic.',
  nextCta: "There's more to see",
  photo: asset('/assets/backgrounds/warm-lights.jpg'),
  photoAlt: 'A hand holding a delicate string of warm fairy lights',
}

/* ── SCENE 04 · Our little memories ─────────────────────────── */
export const memoriesSection = {
  eyebrow: 'Our little scrapbook',
  headingTop: 'Our little',
  headingEm: 'memories',
  intro:
    'A few snapshots to hold on to. Tap any photo to see it up close and read the note underneath.',
  swipeHint: 'Swipe to wander through',
  decorations: {
    collage: asset('/assets/textures/vintage-collage.jpg'),
    collageAlt: 'Vintage letters, a key, pearls and cream roses arranged together',
    wreath: asset('/assets/flowers/peony-wreath.jpg'),
    note: 'little pieces of happiness',
  },
}

/**
 * Gallery entries — the heart of the scrapbook.
 *  src      : image in /public, resolved through asset() for the deploy sub-path
 *  alt      : describe the image for screen readers
 *  title    : handwritten caption shown on the polaroid
 *  note     : longer line shown in the fullscreen viewer
 *  tag      : tiny label under the caption (date, place, or anything)
 */
export const memories = [
  {
    id: 'memory-01',
    src: asset('/assets/personal/memory-01.jpg'),
    alt: 'Scrapbook card with a vintage pink rose illustration on a blush background',
    title: 'a little moment',
    note: 'Some moments are tiny, yet they stay with you like sunshine. This is one of those.',
    tag: 'memory no. 01',
    tape: 'floral',
  },
  {
    id: 'memory-02',
    src: asset('/assets/personal/memory-02.jpg'),
    alt: 'Scrapbook card with soft pink peonies in an arched frame on warm cream',
    title: 'a happy memory',
    note: 'A happy little memory I keep coming back to, the kind that makes me smile without even trying.',
    tag: 'memory no. 02',
    tape: 'blush',
  },
  {
    id: 'memory-03',
    src: asset('/assets/personal/memory-03.jpg'),
    alt: 'Scrapbook card with a line-drawn rose on a lavender background',
    title: 'worth keeping',
    note: 'Worth keeping, every single one. Here’s to a hundred more little moments together.',
    tag: 'memory no. 03',
    tape: 'floral',
  },
  {
    id: 'memory-04',
    src: asset('/assets/personal/memory-04.jpg'),
    alt: 'Scrapbook card with white roses and a butterfly on soft sage green',
    title: 'a sweet day',
    note: 'A sweet little day, the kind I would happily live all over again if I could.',
    tag: 'memory no. 04',
    tape: 'blush',
  },
  {
    id: 'memory-05',
    src: asset('/assets/personal/memory-05.jpg'),
    alt: 'Scrapbook card with a pink peony bouquet in a round frame on soft peach',
    title: 'golden & lovely',
    note: 'Golden light, soft laughter, and you — my favourite combination in the whole wide world.',
    tag: 'memory no. 05',
    tape: 'floral',
  },
  {
    id: 'memory-06',
    src: asset('/assets/personal/memory-06.jpg'),
    alt: 'Scrapbook card with a pink rose illustration on a deep berry background',
    title: 'one to treasure',
    note: 'One to treasure, tucked away safe in my heart. Always.',
    tag: 'memory no. 06',
    tape: 'blush',
  },
]

/* ── SCENE 05 · Little things about you ─────────────────────── */
export const adore = {
  eyebrow: 'Little things, big love',
  headingTop: 'A few little things',
  headingEm: 'I adore about you',
  hint: 'Tap a card to turn it over',
  cards: [
    {
      id: 'smile',
      icon: 'smile',
      tint: 'blush',
      title: 'Your beautiful smile',
      message:
        'The kind of smile that makes an ordinary day feel a little brighter. Never lose it.',
    },
    {
      id: 'ordinary',
      icon: 'sparkle',
      tint: 'lavender',
      title: 'The way you make ordinary moments special',
      message:
        'A simple evening, a small plan, a random conversation — somehow you turn them into something worth remembering.',
    },
    {
      id: 'habits',
      icon: 'leaf',
      tint: 'sage',
      title: 'Your little habits',
      message:
        'The tiny things you do without even noticing. They are part of what makes you, so wonderfully you.',
    },
    {
      id: 'kindness',
      icon: 'heart',
      tint: 'cream',
      title: 'Your kindness',
      message:
        'The gentle way you care for the people around you. It means more than you probably realize.',
    },
    {
      id: 'happiness',
      icon: 'sun',
      tint: 'rose',
      title: 'The happiness you bring',
      message:
        'You have a way of making a room feel warmer just by being in it.',
    },
    {
      id: 'memories',
      icon: 'star',
      tint: 'peach',
      title: 'The way you make memories unforgettable',
      message:
        "Some moments are lovely. With you around, they become stories we'll want to tell again and again.",
    },
    {
      id: 'laugh',
      icon: 'cup',
      tint: 'mist',
      title: 'Your laugh',
      message:
        "It's the sort of sound that makes everyone around you want to laugh right along with you.",
    },
    {
      id: 'you',
      icon: 'flower',
      tint: 'butter',
      title: 'Simply being you',
      message:
        "You don't have to be anything other than yourself. That's already more than enough.",
    },
  ],
}

/* ── SCENE 06 · A letter for Ammu ───────────────────────────── */
export const letter = {
  eyebrow: 'Sealed with love',
  headingTop: 'A little letter',
  headingEm: 'for you...',
  intro:
    'Some things are easier to write than to say. Take your time with this one.',
  cta: 'Read my letter',
  ctaAgain: 'Read it again',
  typingSkip: 'Show the whole letter',
  envelopeTo: 'For Ammu',
  envelopeFrom: 'with love',
  envelopeNote: 'a little letter, sealed with a kiss',
  stationeryKicker: 'A little note, from my heart to yours',
  greeting: 'Dear Ammu,',
  paragraphs: [
    'Today is all about celebrating you and the happiness you bring into the world.',
    'I hope your day is filled with beautiful moments, little surprises, endless smiles, and everything that makes you happy.',
    'You already have me and my heart, but you deserve many more wonderful things in your life, and I hope the year ahead gives you countless reasons to smile.',
  ],
  closing: 'Happy Birthday, Ammu!',
  signOff: 'With lots of love ♡',
  photo: asset('/assets/textures/envelope-wax-seal.jpg'),
  photoAlt: 'A folded cream envelope sealed with a deep red wax seal',
}

/* ── SCENE 07 · The final surprise ──────────────────────────── */
export const finale = {
  eyebrow: 'Under the same sky',
  headingTop: 'And that’s',
  headingEm: 'not all...',
  message:
    "There's always something beautiful waiting around the corner. I hope this new year of your life is filled with happiness, love, and wonderful surprises.",
  starHint: 'One little star is still glowing — tap it',
  starAria: 'Tap the glowing star for one last surprise',
  secretKicker: 'a little secret',
  hiddenMessage: 'Never forget how special you are.',
  hiddenLead: 'One last thing...',
  celebrationTitle: 'Happy Birthday, Ammu!',
  celebrationSub: 'Here’s to a year as wonderful as you are.',
  footer: 'Made with lots of love, just for you.',
  replay: 'Replay the little world',
}

/* ── Credits & licences (shown in a folded panel in the finale) ── */
export const credits = {
  summary: 'Credits & licences',
  paragraphs: [
    [
      { t: 'Flowers, papers, textures, ornaments & the wax-seal photograph: ' },
      { t: 'Rawpixel', href: 'https://www.rawpixel.com/' },
      { t: ' (CC0 1.0).' },
    ],
    [
      { t: 'Antique botanical prints: ' },
      { t: 'rawpixel.com on Flickr (pink print)', href: 'https://www.flickr.com/photos/153584064@N07/38260263734' },
      { t: ' and ' },
      { t: 'rawpixel.com on Flickr (white print)', href: 'https://www.flickr.com/photos/153584064@N07/38260284254' },
      { t: ' (CC BY 2.0).' },
    ],
    [
      { t: 'Starry skies: ' },
      { t: 'Juskteez Vu', href: 'https://unsplash.com/photos/TIrXot28Znc' },
      { t: ' and ' },
      { t: 'Greg Rakozy', href: 'https://unsplash.com/photos/oMpAz-DN-9I' },
      { t: ' via Unsplash / Picsum Photos.' },
    ],
    [
      { t: 'Typefaces: Fraunces, DM Sans & Caveat, under the ' },
      { t: 'SIL Open Font License 1.1', href: 'https://openfontlicense.org/' },
      { t: '.' },
    ],
    [
      { t: 'Music: ' },
      { t: '“Birthday” by AtlasAudio', href: 'https://pixabay.com/music/orchestral-birthday-606219/' },
      { t: ' via Pixabay; the opening ambient lullaby is original and generated in the browser.' },
    ],
    [
      { t: 'Every image, font and music source link is listed in ' },
      { t: 'ASSET_SOURCES.md', href: 'https://github.com/sanrishi/for-ammu/blob/main/ASSET_SOURCES.md' },
      { t: '.' },
    ],
  ],
}
