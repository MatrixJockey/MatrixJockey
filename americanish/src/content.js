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
    ['Mon', 'Closed'],
    ['Tue – Thu', '12:00 – 22:00'],
    ['Fri – Sat', '12:00 – late'],
    ['Sun', '12:00 – 20:00'],
  ],
}

export const nav = [
  { to: '/', label: 'Home' },
  { to: '/story', label: 'Story' },
  { to: '/goods', label: 'The Goods' },
  { to: '/wall', label: 'Polaroids' },
  { to: '/happenings', label: 'Events' },
  { to: '/contact', label: 'Contact' },
]

export const tickerItems = [
  'Now open in Berlin',
  'Follow @american.ish.berlin',
  'New merch in store',
  'Kitchen open until late Fri & Sat',
]

export const home = {
  heroPolaroids: [
    { scene: 'sunset', caption: 'Summer, ’96', tilt: -3, to: '/wall' },
    { scene: 'diner', caption: 'Booth no. 4', tilt: 2, to: '/goods' },
    { scene: 'skyline', caption: 'Berlin', tilt: -1, to: '/story' },
  ],
  intro:
    'Americanish takes the America we grew up with on VHS (road trips, diners, mixtapes) and brings it home to Berlin. Familiar, but not quite. American, but only -ish.',
  highlights: [
    { scene: 'cassette', caption: 'This week', title: 'The Goods', text: 'Food, drinks and merch.', to: '/goods', tilt: -2 },
    { scene: 'neon', caption: 'Friday night', title: 'Events', text: 'What’s coming up.', to: '/happenings', tilt: 1 },
    { scene: 'palms', caption: 'From the crew', title: 'Polaroids', text: 'Snapshots from the room.', to: '/wall', tilt: -1 },
  ],
}

export const story = {
  chapters: [
    {
      year: '1994',
      scene: 'tv',
      caption: 'Saturday mornings',
      title: 'It started with a TV',
      text: 'Cartoons, sitcoms and music videos. We grew up in Germany watching an America that was louder and brighter than anything around us, and partly made up.',
    },
    {
      year: '2009',
      scene: 'roadtrip',
      caption: 'Route 66',
      title: 'Then the road trip',
      text: 'One rental car, three friends and a lot of diners. The real thing was different from the TV version, and in many ways better.',
    },
    {
      year: 'Today',
      scene: 'skyline',
      caption: 'Home',
      title: 'Now, Americanish',
      text: 'Back in Berlin we kept missing that feeling, so we built a place for it. Not quite American. American-ish.',
    },
  ],
  values: [
    ['Generous', 'Big plates, long tables, no rush.'],
    ['Local', 'We work with Berlin suppliers and makers wherever we can.'],
    ['Open door', 'Everyone is welcome, regulars and first-timers alike.'],
  ],
}

// Placeholder line-up. Swap names, prices and scenes for the real items.
export const goods = {
  categories: ['All', 'Eats', 'Drinks', 'Merch'],
  items: [
    { name: 'The Classic', category: 'Eats', price: '€11.50', scene: 'diner', caption: 'The Classic', tag: 'Bestseller' },
    { name: 'Loaded Fries', category: 'Eats', price: '€6.00', scene: 'sunset', caption: 'Loaded fries' },
    { name: 'Sunday Pancakes', category: 'Eats', price: '€9.00', scene: 'palms', caption: 'Sunday stack' },
    { name: 'Root Beer Float', category: 'Drinks', price: '€5.50', scene: 'neon', caption: 'Root beer float', tag: 'New' },
    { name: 'Thick Shake', category: 'Drinks', price: '€6.50', scene: 'cassette', caption: 'Vanilla shake' },
    { name: 'Bottomless Filter', category: 'Drinks', price: '€3.50', scene: 'tv', caption: 'Filter coffee' },
    { name: 'Logo Tee', category: 'Merch', price: '€30.00', scene: 'boombox', caption: 'Logo tee' },
    { name: 'Trucker Cap', category: 'Merch', price: '€24.00', scene: 'roadtrip', caption: 'Trucker cap' },
    { name: 'Mixtape Vol. 1', category: 'Merch', price: '€12.00', scene: 'skyline', caption: 'Mixtape vol. 1', tag: 'Limited' },
  ],
}

export const gallery = [
  { scene: 'sunset', caption: 'Golden hour, terrace' },
  { scene: 'diner', caption: 'Opening night' },
  { scene: 'neon', caption: 'Lights on' },
  { scene: 'cassette', caption: 'First mixtape' },
  { scene: 'skyline', caption: 'From the roof' },
  { scene: 'boombox', caption: 'Block party, ’25' },
  { scene: 'palms', caption: 'Summer menu' },
  { scene: 'roadtrip', caption: 'Where it began' },
  { scene: 'tv', caption: 'Cartoon brunch' },
  { scene: 'sunset', caption: 'Last call' },
  { scene: 'neon', caption: 'Pinball night' },
  { scene: 'diner', caption: 'The regulars' },
]

export const happenings = [
  { date: 'Fri 17 Oct', time: '20:00', title: 'Prom Night ’99', text: 'Our take on the American prom. Dress up if you like, slow dances optional.', scene: 'neon', caption: 'Prom night' },
  { date: 'Sun 26 Oct', time: '11:00', title: 'Cartoon Brunch', text: 'Pancakes, a cereal bar and Saturday morning cartoons on the big screen.', scene: 'tv', caption: 'Brunch' },
  { date: 'Fri 31 Oct', time: '19:30', title: 'Halloween Drive-In', text: 'A B-movie double feature in the courtyard. Blankets provided.', scene: 'roadtrip', caption: 'Drive-in' },
  { date: 'Sat 15 Nov', time: '21:00', title: 'Mixtape Swap', text: 'Bring a tape, take a tape. DJs playing 90s records all night.', scene: 'cassette', caption: 'Tape swap' },
]
