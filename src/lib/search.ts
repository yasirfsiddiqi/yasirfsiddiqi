'use client'

import Fuse from 'fuse.js'
import type { Listing } from '@/types'

let fuseInstance: Fuse<Listing> | null = null

export function getSearchIndex(listings: Listing[]): Fuse<Listing> {
  if (!fuseInstance) {
    fuseInstance = new Fuse(listings, {
      keys: [
        { name: 'name', weight: 3 },
        { name: 'categorySlug', weight: 2 },
        { name: 'neighborhoodSlug', weight: 1.5 },
        { name: 'description', weight: 1 },
        { name: 'amenities', weight: 0.8 },
        { name: 'tags', weight: 0.8 },
        { name: 'address', weight: 0.5 },
      ],
      threshold: 0.35,
      includeScore: true,
      minMatchCharLength: 2,
    })
  }
  return fuseInstance
}

export function searchListings(listings: Listing[], query: string): Listing[] {
  if (!query.trim()) return listings
  const fuse = new Fuse(listings, {
    keys: [
      { name: 'name', weight: 3 },
      { name: 'categorySlug', weight: 2 },
      { name: 'neighborhoodSlug', weight: 1.5 },
      { name: 'description', weight: 1 },
      { name: 'amenities', weight: 0.8 },
      { name: 'tags', weight: 0.8 },
      { name: 'address', weight: 0.5 },
    ],
    threshold: 0.35,
    includeScore: true,
    minMatchCharLength: 2,
  })
  return fuse.search(query).map((r) => r.item)
}
