import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata: Metadata = {
  title: 'About The Austin Index',
  description:
    'Learn how The Austin Index was built — a free, community-driven directory of local Austin businesses. No paid placements, no algorithms, just the best of Austin.',
}

const values = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="M14 3C8 3 3 8 3 14s5 11 11 11 11-5 11-11S20 3 14 3z" stroke="#C4622D" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14 8v6l4 2" stroke="#C4622D" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'Local First',
    body:
      "Every decision we make starts with one question: is this good for Austin's local business community? We don't take national chain money, accept sponsored placements, or let advertising distort what you see.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="M14 4l2.5 7.5H24l-6.25 4.5 2.5 7.5L14 19l-6.25 4.5 2.5-7.5L4 11.5h7.5L14 4z" stroke="#C4622D" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: 'No Paid Placements',
    body:
      'A business cannot pay to rank higher, appear in a "sponsored" spot, or receive a badge. The order you see listings is based entirely on review count, recency, and completeness — never a check.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <rect x="4" y="6" width="20" height="16" rx="2" stroke="#C4622D" strokeWidth="1.75"/>
        <path d="M4 11h20" stroke="#C4622D" strokeWidth="1.75"/>
        <path d="M9 17h4M9 14h6" stroke="#C4622D" strokeWidth="1.75" strokeLinecap="round"/>
      </svg>
    ),
    title: 'Always Free to List',
    body:
      "Listing your business on The Austin Index is free — and always will be. We believe Austin's local economy is healthiest when every business, from a one-chair barbershop to a neighborhood bookstore, has equal access to discovery.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="M21 8.5c0 4.5-7 12-7 12S7 13 7 8.5a7 7 0 0 1 14 0z" stroke="#C4622D" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="14" cy="8.5" r="2.5" stroke="#C4622D" strokeWidth="1.75"/>
      </svg>
    ),
    title: 'Community-Verified Reviews',
    body:
      'Reviews on The Austin Index come from real Austinites. We moderate for spam, check for patterns consistent with review manipulation, and make it easy to flag anything that looks off. Your trust in these reviews matters more to us than our review count.',
  },
]

const stats = [
  { num: '4,847', label: 'Verified businesses' },
  { num: '92K+', label: 'Reader reviews' },
  { num: '12', label: 'Neighborhoods covered' },
  { num: '2019', label: 'Serving Austin since' },
]

export default function AboutPage() {
  return (
    <div className="bg-cream min-h-screen">

      {/* PAGE HEADER */}
      <section className="border-b border-warmgray-200 bg-cream-dark">
        <div className="max-w-4xl mx-auto px-4 py-12 md:py-16">
          <Breadcrumbs items={[{ label: 'About' }]} />
          <h1 className="font-[family-name:var(--font-playfair-display)] text-4xl md:text-5xl font-bold text-offblack mt-6 mb-4">
            About The Austin Index
          </h1>
          <p className="text-warmgray-500 text-lg max-w-2xl">
            A free, community-driven directory of local Austin businesses — built by Austinites, for Austinites.
          </p>
        </div>
      </section>

      {/* MISSION */}
      <section className="max-w-4xl mx-auto px-4 py-14 md:py-20">
        <p className="text-rust text-xs font-semibold uppercase tracking-widest mb-3">Our story</p>
        <h2 className="font-[family-name:var(--font-playfair-display)] text-3xl md:text-4xl font-bold text-offblack mb-8">
          Why we built this
        </h2>
        <div className="space-y-5 text-warmgray-700 text-[1.0625rem] leading-relaxed max-w-3xl">
          <p>
            We started The Austin Index in 2019 with a simple idea: Austin deserved a business directory that was honest. Not one padded with sponsored results, not one where the top listing went to whoever paid the most, and not one built by a company that had never eaten a breakfast taco on South Congress. We were tired of opening apps and finding chain restaurant after chain restaurant pushed to the top — while the places that make Austin <em>Austin</em> were buried three pages deep.
          </p>
          <p>
            Austin has always been a city of makers, independents, and originals. The barbershop that's been cutting hair in the same East 6th spot for twenty years. The used bookstore with the opinionated owner who will hand you exactly the right novel. The neighborhood mechanic who has been keeping Hyde Park's aging sedans on the road since before the Domain existed. These businesses are the connective tissue of Austin's neighborhoods, and they don't have marketing budgets to compete with national brands on algorithm-driven platforms. We wanted to level that playing field.
          </p>
          <p>
            The directory has grown every year since we launched — from a few hundred manually-curated listings to nearly five thousand verified businesses across all twelve major neighborhoods. Every listing has been reviewed for accuracy. Every category has been built from the ground up based on what Austinites actually search for. And the reviews you read here come from real people who live, work, and eat here. We're proud of what this index has become, and we're committed to keeping it free, honest, and local — for as long as Austin keeps being the kind of city that deserves it.
          </p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-warmgray-50 border-y border-warmgray-200">
        <div className="max-w-4xl mx-auto px-4 py-14 md:py-20">
          <p className="text-rust text-xs font-semibold uppercase tracking-widest mb-3">Simple by design</p>
          <h2 className="font-[family-name:var(--font-playfair-display)] text-3xl md:text-4xl font-bold text-offblack mb-12">
            How it works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Step 1 */}
            <div className="flex flex-col items-start gap-4">
              <div className="flex items-center justify-center w-14 h-14 rounded-full bg-rust/10 border border-rust/20 shrink-0">
                <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
                  <circle cx="11.5" cy="11.5" r="7.5" stroke="#C4622D" strokeWidth="1.75"/>
                  <path d="M17 17l4.5 4.5" stroke="#C4622D" strokeWidth="1.75" strokeLinecap="round"/>
                </svg>
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest text-warmgray-400 mb-1">Step 1</div>
                <h3 className="font-[family-name:var(--font-playfair-display)] text-xl font-bold text-offblack mb-2">Search</h3>
                <p className="text-warmgray-600 text-sm leading-relaxed">
                  Type what you're looking for — a category like "coffee shops," a specific business name, a neighborhood like "Hyde Park," or even a description like "dog-friendly patio brunch." Our search covers business names, categories, neighborhoods, and keywords from the listings themselves.
                </p>
              </div>
            </div>
            {/* Step 2 */}
            <div className="flex flex-col items-start gap-4">
              <div className="flex items-center justify-center w-14 h-14 rounded-full bg-rust/10 border border-rust/20 shrink-0">
                <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
                  <rect x="4" y="4" width="18" height="18" rx="3" stroke="#C4622D" strokeWidth="1.75"/>
                  <path d="M9 13h8M9 9h8M9 17h5" stroke="#C4622D" strokeWidth="1.75" strokeLinecap="round"/>
                </svg>
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest text-warmgray-400 mb-1">Step 2</div>
                <h3 className="font-[family-name:var(--font-playfair-display)] text-xl font-bold text-offblack mb-2">Find</h3>
                <p className="text-warmgray-600 text-sm leading-relaxed">
                  Browse the listing to get the full picture: address, hours, phone, website, photos, community reviews, and whether the place is currently open. You'll find details that actually help you decide — like whether they take walk-ins, if parking is available nearby, and what other readers recommend ordering.
                </p>
              </div>
            </div>
            {/* Step 3 */}
            <div className="flex flex-col items-start gap-4">
              <div className="flex items-center justify-center w-14 h-14 rounded-full bg-rust/10 border border-rust/20 shrink-0">
                <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
                  <path d="M13 3C8.03 3 4 7.03 4 12c0 5.25 9 14 9 14s9-8.75 9-14c0-4.97-4.03-9-9-9z" stroke="#C4622D" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="13" cy="12" r="3" stroke="#C4622D" strokeWidth="1.75"/>
                </svg>
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest text-warmgray-400 mb-1">Step 3</div>
                <h3 className="font-[family-name:var(--font-playfair-display)] text-xl font-bold text-offblack mb-2">Visit</h3>
                <p className="text-warmgray-600 text-sm leading-relaxed">
                  Go support a local business — and then come back and leave an honest review. The index gets better with every visit and every review. If a business has moved, changed hours, or closed, you can flag the listing so we can update it. You're part of what keeps this thing accurate.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="max-w-4xl mx-auto px-4 py-14 md:py-20">
        <p className="text-rust text-xs font-semibold uppercase tracking-widest mb-3">What we stand for</p>
        <h2 className="font-[family-name:var(--font-playfair-display)] text-3xl md:text-4xl font-bold text-offblack mb-10">
          Our values
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {values.map((v) => (
            <div
              key={v.title}
              className="bg-warmgray-50 border border-warmgray-200 rounded-xl p-6 flex flex-col gap-4"
            >
              <div className="w-12 h-12 rounded-lg bg-rust/10 flex items-center justify-center">
                {v.icon}
              </div>
              <div>
                <h3 className="font-[family-name:var(--font-playfair-display)] text-lg font-bold text-offblack mb-2">
                  {v.title}
                </h3>
                <p className="text-warmgray-600 text-sm leading-relaxed">{v.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* STATS */}
      <section className="bg-cream-dark border-y border-warmgray-200">
        <div className="max-w-4xl mx-auto px-4 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map(({ num, label }) => (
              <div key={label}>
                <div className="font-[family-name:var(--font-playfair-display)] text-3xl font-bold text-offblack mb-1">
                  {num}
                </div>
                <div className="text-warmgray-500 text-sm">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 py-14 md:py-20 text-center">
        <h2 className="font-[family-name:var(--font-playfair-display)] text-3xl font-bold text-offblack mb-4">
          Know a great Austin business?
        </h2>
        <p className="text-warmgray-500 text-lg mb-8 max-w-xl mx-auto">
          If you've found a place that deserves more love — a barbershop, a taqueria, a hidden-gem coffee spot — add it to the index. It's free and takes less than five minutes.
        </p>
        <Link
          href="/submit"
          className="inline-flex items-center gap-2 bg-rust text-cream font-semibold px-8 py-3 rounded-lg hover:bg-rust-dark transition-colors text-base"
        >
          Add it to the index
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </Link>
      </section>

    </div>
  )
}
