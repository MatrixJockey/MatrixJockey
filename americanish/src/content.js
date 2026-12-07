// All site copy and marketing content lives here so it can be swapped for
// real American-ish material without touching the components.
//
// Every polaroid takes either:
//   photo: '/path/or/url.jpg'   -> a real image inside the polaroid frame
//   scene: 'shake' | 'coffee' | 'pie' | 'cookie' | 'sunset' | 'diner' | 'cassette'
//          | 'skyline' | 'palms' | 'neon' | 'boombox' | 'roadtrip' | 'tv'
//          -> an illustrated placeholder
// Drop real photos into /public/photos and reference them as 'photos/x.jpg'.

export const brand = {
  name: 'American-ish',
  tagline: 'Culture, comfort, and a whole vibe.',
  descriptor: 'Café and cultural platform',
  city: 'Berlin',
  // Facts below come from the brand's Linktree. Still to confirm: a public
  // contact email (left empty on purpose) and the pop-up's exact address.
  email: '',
  address: ['Pop-up at Bikini Berlin', 'Berlin'],
  hours: [['While the pop-up is open', '10:00 – 20:00']],
  hoursNote: 'Check Instagram for the latest opening times.',
  instagram: 'https://www.instagram.com/american.ish.berlin',
  handle: '@american.ish.berlin',
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/american.ish.berlin' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@american.ish' },
    { label: 'YouTube', href: 'https://www.youtube.com/@American-ish' },
    { label: 'Facebook', href: 'https://www.facebook.com/american.ish.berlin' },
    { label: 'Spotify playlist', href: 'https://open.spotify.com/playlist/1KTVwbxIhkKo6Bc7isa1FK' },
  ],
}

export const nav = [
  { to: '/', label: 'Home' },
  { to: '/story', label: 'Story' },
  { to: '/goods', label: 'The Menu' },
  { to: '/wall', label: 'Polaroids' },
  { to: '/shop', label: 'Shop' },
  { to: '/happenings', label: 'Sets & events' },
  { to: '/contact', label: 'Contact' },
]

export const tickerItems = [
  'Pop-up now open at Bikini Berlin',
  'Open 10:00 – 20:00',
  'Follow @american.ish.berlin',
  'Merch in the online shop',
]

export const home = {
  heroPolaroids: [
    { scene: 'coffee', caption: 'Coffee', tilt: -3, to: '/goods' },
    { scene: 'shake', caption: 'Milkshake', tilt: 2, to: '/goods' },
    { scene: 'skyline', caption: 'Berlin', tilt: -1, to: '/story' },
  ],
  intro:
    'American-ish remixes the ’90s and early 2000s: decades blur, cultures mix, nostalgia meets modern identity. Familiar, but never expected. A café and cultural platform serving up culture, comfort and a whole vibe.',
  highlights: [
    { scene: 'pie', caption: 'Comfort', title: 'The menu', text: 'Food and drinks.', to: '/goods', tilt: -2 },
    { scene: 'cassette', caption: 'Culture', title: 'Sets & events', text: 'DJ sets and what’s coming up.', to: '/happenings', tilt: 1 },
    { scene: 'neon', caption: 'A whole vibe', title: 'Polaroids', text: 'Snapshots from the room.', to: '/wall', tilt: -1 },
  ],
}

export const story = {
  intro: 'Where decades remix, cultures blur and nostalgia meets modern identity.',
  chapters: [
    {
      year: 'Remix',
      scene: 'cassette',
      caption: 'Side A, side B',
      title: 'The ’90s, played back differently',
      text: 'We take the ’90s and early 2000s (the food, the music, the colours) and mix them with Berlin today. It should feel familiar, and then surprise you.',
    },
    {
      year: 'Duality',
      scene: 'skyline',
      caption: 'Berlin',
      title: 'American, but only -ish',
      text: 'Structure and spontaneity, comfort and culture, nostalgia and something new. We like keeping both in the room at the same time.',
    },
    {
      year: 'Connection',
      scene: 'shake',
      caption: 'One to share',
      title: 'The dash is the point',
      text: 'The dash in our name stands for connection: between people, between places, between what you remember and what you haven’t tried yet.',
    },
  ],
  values: [
    ['Comfort', 'Good food and drinks you’ll want to come back for.'],
    ['Culture', 'Music, sets and events that give the place its pulse.'],
    ['A whole vibe', 'Come hang while we’re here.'],
  ],
}

// Sample menu. Names come from the illustrations in the brand guide; items
// and prices are placeholders until the real menu is added.
export const goods = {
  categories: ['All', 'Eats', 'Drinks'],
  items: [
    { name: 'Milkshake', category: 'Drinks', price: '€6.50', scene: 'shake', caption: 'Milkshake' },
    { name: 'Iced coffee', category: 'Drinks', price: '€4.50', scene: 'coffee', caption: 'Iced coffee' },
    { name: 'Coffee', category: 'Drinks', price: '€3.20', scene: 'coffee', caption: 'Coffee' },
    { name: 'Slice of pie', category: 'Eats', price: '€5.50', scene: 'pie', caption: 'Slice of pie' },
    { name: 'Chocolate chip cookie', category: 'Eats', price: '€3.50', scene: 'cookie', caption: 'Cookie' },
    { name: 'Brownie', category: 'Eats', price: '€4.00', scene: 'cookie', caption: 'Brownie' },
  ],
}

// Placeholder pictures until real photos are added.
export const gallery = [
  { scene: 'shake', caption: 'Milkshake' },
  { scene: 'coffee', caption: 'Coffee' },
  { scene: 'neon', caption: 'Lights on' },
  { scene: 'pie', caption: 'Slice of pie' },
  { scene: 'skyline', caption: 'Berlin' },
  { scene: 'cassette', caption: 'Side A' },
  { scene: 'cookie', caption: 'Cookie' },
  { scene: 'sunset', caption: 'Golden hour' },
  { scene: 'boombox', caption: 'Sound' },
  { scene: 'palms', caption: 'Summer' },
  { scene: 'tv', caption: 'Rewind' },
  { scene: 'diner', caption: 'Comfort' },
]

// DJ sets recorded at American-ish Berlin (from the brand's YouTube).
// Add upcoming events here with a `date` like 'Fri 17 Oct' and an optional `time`.
export const happenings = [
  {
    date: 'Set 002 · Evening',
    title: 'Inner Pulse',
    text: 'Groovy and soulful house. Vol. 2, recorded at American-ish Berlin 002.',
    scene: 'neon',
    caption: 'Inner Pulse',
    href: 'https://youtu.be/GJ-j9hQy2vg',
  },
  {
    date: 'Set 001 · Late afternoon',
    title: 'AR!A',
    text: 'Groovy, funky, tech house. Vol. 1, recorded at American-ish Berlin 001.',
    scene: 'cassette',
    caption: 'AR!A',
    href: 'https://youtu.be/L5Anyc8BpjU',
  },
]
