// All site copy and marketing content lives here so it can be swapped for
// real Americanish material without touching the components.
//
// Every polaroid takes either:
//   photo: '/path/or/url.jpg'   -> a real image inside the polaroid frame
//   scene: 'sunset' | 'diner' | 'cassette' | 'skyline' | 'palms' | 'neon'
//          | 'boombox' | 'roadtrip' | 'tv'   -> an illustrated placeholder
// Drop real photos into /public/photos and reference them as 'photos/x.jpg'.

export const brand = {
  name: 'Americanish',
  tagline: 'A little bit American. A lot Berlin.',
  city: 'Berlin',
  instagram: 'https://www.instagram.com/american.ish.berlin',
  handle: '@american.ish.berlin',
  email: 'hello@americanish.berlin',
  address: ['Somewhere in Kreuzberg', '10999 Berlin'],
  hours: [
    ['Mon', 'closed'],
    ['Tue – Thu', '12:00 – 22:00'],
    ['Fri – Sat', '12:00 – late'],
    ['Sun', '12:00 – 20:00'],
  ],
}

export const nav = [
  { to: '/', label: 'Home' },
  { to: '/story', label: 'Our Story' },
  { to: '/goods', label: 'The Goods' },
  { to: '/wall', label: 'Polaroid Wall' },
  { to: '/happenings', label: 'Happenings' },
  { to: '/contact', label: 'Holla' },
]

export const tickerItems = [
  'NOW OPEN IN BERLIN',
  'FOLLOW @american.ish.berlin',
  'BEST VIEWED IN NETSCAPE NAVIGATOR',
  'BE KIND, REWIND',
  'TOTALLY AMERICAN-ISH',
]

export const home = {
  heroPolaroids: [
    { scene: 'sunset', caption: 'Summer ’96 forever', tilt: -6 },
    { scene: 'diner', caption: 'Booth #4, always', tilt: 4 },
    { scene: 'skyline', caption: 'Berlin, baby!', tilt: -2 },
  ],
  intro:
    'Americanish is our love letter to the America we grew up watching on VHS: road trips, neon diners, mixtapes and Saturday morning cartoons. We filtered it through a Berlin lens and turned it into something new.',
  highlights: [
    { scene: 'cassette', caption: 'Fresh drop', title: 'The Goods', text: 'See what’s new this week.', to: '/goods', tilt: -3 },
    { scene: 'neon', caption: 'Fri night!', title: 'Happenings', text: 'Parties, pop-ups and more.', to: '/happenings', tilt: 2 },
    { scene: 'palms', caption: 'Wish u were here', title: 'Polaroid Wall', text: 'Snaps from the crew.', to: '/wall', tilt: -1 },
  ],
}

export const story = {
  chapters: [
    {
      year: '1994',
      scene: 'tv',
      caption: 'Saturday mornings',
      title: 'It started with a TV',
      text: 'Cartoons, sitcoms and MTV. We grew up in Germany watching an America that was louder, brighter and a little bit made up.',
    },
    {
      year: '2009',
      scene: 'roadtrip',
      caption: 'Route 66, finally',
      title: 'Then came the road trip',
      text: 'One rental car, three friends and way too many diners. The real thing was different from TV, and somehow even better.',
    },
    {
      year: 'Today',
      scene: 'skyline',
      caption: 'Home sweet Berlin',
      title: 'Now it’s Americanish',
      text: 'Back home, we kept missing that feeling. So we built it ourselves, with Berlin rules: not quite American, just American-ish.',
    },
  ],
  values: [
    ['Big portions of fun', 'Nothing here is too serious.'],
    ['Made in Berlin', 'We work with local partners whenever we can.'],
    ['Everyone’s welcome', 'Come for the vibe, stay as long as you like.'],
  ],
}

// Placeholder line-up. Swap names, prices and scenes for the real items.
export const goods = {
  categories: ['All', 'Eats', 'Drinks', 'Merch'],
  items: [
    { name: 'The Classic', category: 'Eats', price: '€11.50', scene: 'diner', caption: 'The Classic', tag: 'Bestseller' },
    { name: 'Loaded Fries', category: 'Eats', price: '€6.00', scene: 'sunset', caption: 'Loaded!!' },
    { name: 'Sunday Pancakes', category: 'Eats', price: '€9.00', scene: 'palms', caption: 'Sunday stack' },
    { name: 'Root Beer Float', category: 'Drinks', price: '€5.50', scene: 'neon', caption: 'Float on', tag: 'New' },
    { name: 'Thick Shake', category: 'Drinks', price: '€6.50', scene: 'cassette', caption: 'Shake it' },
    { name: 'Bottomless Filter', category: 'Drinks', price: '€3.50', scene: 'tv', caption: 'Refill pls' },
    { name: 'Logo Tee', category: 'Merch', price: '€30.00', scene: 'boombox', caption: 'Wear it' },
    { name: 'Trucker Cap', category: 'Merch', price: '€24.00', scene: 'roadtrip', caption: 'Cap’n' },
    { name: 'Mixtape Vol. 1', category: 'Merch', price: '€12.00', scene: 'skyline', caption: 'Side A rules', tag: 'Limited' },
  ],
}

export const gallery = [
  { scene: 'sunset', caption: 'Golden hour on the terrace' },
  { scene: 'diner', caption: 'Opening night!!' },
  { scene: 'neon', caption: 'The sign is ON' },
  { scene: 'cassette', caption: 'Our first mixtape' },
  { scene: 'skyline', caption: 'View from the roof' },
  { scene: 'boombox', caption: 'Block party ’25' },
  { scene: 'palms', caption: 'Fake palms, real vibes' },
  { scene: 'roadtrip', caption: 'Where it all began' },
  { scene: 'tv', caption: 'Cartoon brunch' },
  { scene: 'sunset', caption: 'Last call' },
  { scene: 'neon', caption: 'Pinball champs' },
  { scene: 'diner', caption: 'Booth #4 regulars' },
]

export const happenings = [
  { date: 'FRI 17 OCT', title: 'Prom Night ’99', text: 'Dress code: rented tux or thrifted gown. Slow dances guaranteed.', scene: 'neon', caption: 'Prom king?' },
  { date: 'SUN 26 OCT', title: 'Cartoon Brunch', text: 'Pancakes, cereal bar and Saturday morning cartoons (on a Sunday).', scene: 'tv', caption: 'Bowl #2' },
  { date: 'FRI 31 OCT', title: 'Halloween Drive-In', text: 'B-movie double feature in the courtyard. Bring a blanket.', scene: 'roadtrip', caption: 'Spooky!' },
  { date: 'SAT 15 NOV', title: 'Mixtape Swap', text: 'Bring a tape, take a tape. DJs spinning 90s hits all night.', scene: 'cassette', caption: 'Swap meet' },
]
