import { Author } from '@/types'

export const authors: Author[] = [
  {
    id: 'author-001',
    slug: 'mara-delgado',
    name: 'Mara Delgado',
    bio: "Mara Delgado has covered Austin's restaurant and bar scene for more than a decade, first at the Austin Chronicle and now independently, with a particular obsession with taco trucks, natural wine lists, and the economics of keeping a small restaurant alive in a rapidly gentrifying city. She was born in San Antonio, moved to East Austin in 2009, and has watched the neighborhood transform from a front-row seat on Cesar Chavez.",
    avatar: 'https://i.pravatar.cc/150?img=47',
    title: 'Food & Drink Editor',
  },
  {
    id: 'author-002',
    slug: 'james-okafor',
    name: 'James Okafor',
    bio: "James Okafor grew up in Pflugerville and has spent his career writing about the neighborhoods and communities that make Austin more than just a skyline — the block associations, the corner barbershops, the parks where people actually know each other. He contributes to several Texas publications and teaches narrative journalism at UT Austin every spring semester.",
    avatar: 'https://i.pravatar.cc/150?img=12',
    title: 'Neighborhoods Reporter',
  },
  {
    id: 'author-003',
    slug: 'claire-whitfield',
    name: 'Claire Whitfield',
    bio: "Claire Whitfield moved to Austin from Portland in 2017 chasing the music scene and ended up staying for the food, the people, and a stubborn belief that Austin is still one of the most interesting cities in the country despite everything. She writes about live music venues, creative businesses, and the cultural infrastructure that makes cities worth living in.",
    avatar: 'https://i.pravatar.cc/150?img=32',
    title: 'Arts & Culture Writer',
  },
  {
    id: 'author-004',
    slug: 'rafael-montoya',
    name: 'Rafael Montoya',
    bio: "Rafael Montoya is a licensed contractor turned writer who spent fifteen years building and renovating homes across central Austin before switching to covering the local services industry — the mechanics, electricians, cleaners, and tradespeople who keep the city running beneath the surface of its tech-and-taco reputation. He lives in Travis Heights with his wife, two dogs, and a 1962 bungalow that is always one project away from being finished.",
    avatar: 'https://i.pravatar.cc/150?img=59',
    title: 'Home & Services Editor',
  },
  {
    id: 'author-005',
    slug: 'priya-nair',
    name: 'Priya Nair',
    bio: "Priya Nair covers Austin's wellness, fitness, and personal care industry with the same rigor she applies to her early-morning runs around Lady Bird Lake — thorough, unsentimental, and always skeptical of hype. She joined The Austin Index after stints at Eater Austin and Austin Monthly, where she built a reputation for reviews that cut through marketing language to tell readers what a business is actually like to use.",
    avatar: 'https://i.pravatar.cc/150?img=25',
    title: 'Wellness & Lifestyle Reporter',
  },
]

export function getAuthorById(id: string): Author | undefined {
  return authors.find((author) => author.id === id)
}
