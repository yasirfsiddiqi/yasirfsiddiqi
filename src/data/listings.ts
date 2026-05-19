import type { Listing } from '@/types'
import { listingsA } from './listings-a'
import { listingsB } from './listings-b'
import { listingsC } from './listings-c'

export const allListings: Listing[] = [...listingsA, ...listingsB, ...listingsC]

export function getListingBySlug(slug: string): Listing | undefined {
  return allListings.find((l) => l.slug === slug)
}

export function getListingsByCategory(categorySlug: string): Listing[] {
  return allListings.filter((l) => l.categorySlug === categorySlug)
}

export function getListingsByNeighborhood(neighborhoodSlug: string): Listing[] {
  return allListings.filter((l) => l.neighborhoodSlug === neighborhoodSlug)
}

export function getFeaturedListings(count = 8): Listing[] {
  return [...allListings]
    .sort((a, b) => b.rating * Math.log(b.reviewCount + 1) - a.rating * Math.log(a.reviewCount + 1))
    .slice(0, count)
}

export function getNewlyAddedListings(count = 8): Listing[] {
  return [...allListings]
    .sort((a, b) => b.established - a.established)
    .slice(0, count)
}

export function getMostReviewedListings(count = 4): Listing[] {
  return [...allListings]
    .sort((a, b) => b.reviewCount - a.reviewCount)
    .slice(0, count)
}

export function getSimilarListings(listing: Listing, count = 4): Listing[] {
  const byCategory = allListings.filter(
    (l) => l.slug !== listing.slug && l.categorySlug === listing.categorySlug
  )
  const byNeighborhood = allListings.filter(
    (l) =>
      l.slug !== listing.slug &&
      l.neighborhoodSlug === listing.neighborhoodSlug &&
      l.categorySlug !== listing.categorySlug
  )
  return [...byCategory, ...byNeighborhood]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, count)
}
