export type Story = {
  number: string
  slug: string
  title: string
  lines?: string[]
  deck: string
  section: string
  author: string
  minutes: number
  art?: string
  alt?: string
}

export const stories: Story[] = [
  {
    number: '01',
    slug: 'the-internet-is-becoming-a-place-without-people',
    title: 'The Internet Is Becoming a Place Without People',
    lines: ['The Internet Is', 'Becoming a Place', 'Without People'],
    deck: 'As machines write, read, and reply to each other, what happens to the human web?',
    section: 'Cover story',
    author: 'Elena Park',
    minutes: 8,
    art: 'absence',
    alt: 'A human profile dissolving into a cloud of cobalt pixels.',
  },
  {
    number: '02',
    slug: 'where-the-cloud-comes-ashore',
    title: 'Where the Cloud Comes Ashore',
    lines: ['Where the Cloud', 'Comes Ashore'],
    deck: 'On a beach at low tide, the internet is a black cable thick enough to trip over.',
    section: 'Field notes',
    author: 'Leon Okafor',
    minutes: 3,
    art: 'ashore',
    alt: 'A cable snakes across a shingle beach into the surf.',
  },
  {
    number: '03',
    slug: 'a-voice-of-ones-own',
    title: 'A Voice of One’s Own',
    lines: ['A Voice of', 'One’s Own'],
    deck: 'I let a machine borrow my voice for a week. My sister noticed the difference in two seconds.',
    section: 'Artificial intelligence',
    author: 'Inez Duarte',
    minutes: 3,
    art: 'echo',
    alt: 'A halftone mouth repeats like an echo against a solid blue field.',
  },
  {
    number: '04',
    slug: 'the-afterlife-of-a-login',
    title: 'The Afterlife of a Login',
    deck: 'The internet café on Calle Ocho closes for the last time.',
    section: 'Dispatch',
    author: 'Alma Reyes',
    minutes: 2,
    art: 'cafe',
    alt: 'An empty row of computer terminals glowing in a dark internet café.',
  },
  {
    number: '05',
    slug: 'in-praise-of-the-blinking-cursor',
    title: 'In Praise of the Blinking Cursor',
    deck: 'A brief defense of the only thing on my screen that still waits for me.',
    section: 'Objects',
    author: 'Kit Ellis',
    minutes: 1,
  },
  {
    number: '06',
    slug: 'a-smaller-search-engine',
    title: 'A Smaller Search Engine',
    deck: 'An experiment in indexing exactly twelve websites.',
    section: 'Experiment',
    author: 'Theo Lin',
    minutes: 2,
  },
]

export const storyHref = (story: Story) => '#/read/' + story.slug
