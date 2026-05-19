export interface Category {
  id: string
  slug: string
  name: string
  emoji: string
  description: string
  image: string
  color: string
}

export interface Neighborhood {
  id: string
  slug: string
  name: string
  description: string
  zipCodes: string[]
  image: string
  highlights: string[]
}

export interface Author {
  id: string
  slug: string
  name: string
  bio: string
  avatar: string
  title: string
}

export interface BusinessHours {
  [day: string]: string
}

export interface Review {
  id: string
  author: string
  rating: number
  date: string
  content: string
  ownerResponse?: string
}

export interface Listing {
  id: string
  slug: string
  name: string
  categorySlug: string
  neighborhoodSlug: string
  address: string
  zip: string
  phone: string
  website?: string
  email?: string
  priceRange: 1 | 2 | 3
  hours: BusinessHours
  description: string
  amenities: string[]
  rating: number
  reviewCount: number
  established: number
  verified: boolean
  claimed: boolean
  images: string[]
  reviews: Review[]
  tags?: string[]
}

export interface BlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  authorId: string
  publishDate: string
  category: string
  tags: string[]
  coverImage: string
  readingTime: number
  relatedListings?: string[]
  relatedCategories?: string[]
}
