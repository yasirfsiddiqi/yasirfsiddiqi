import type { Metadata } from 'next'
import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata: Metadata = {
  title: 'Submit a Listing — Add Your Business to The Austin Index',
  description:
    'List your Austin business on The Austin Index for free. Reach locals actively searching for businesses like yours — no fees, no paid placement, just honest discovery.',
}

const categories = [
  'Coffee Shops',
  'Restaurants',
  'Bars & Pubs',
  'Bakeries',
  'Bookstores',
  'Barbershops',
  'Hair Salons',
  'Nail Salons',
  'Gyms & Fitness',
  'Yoga Studios',
  'Auto Repair',
  'Dry Cleaners',
  'Florists',
  'Tattoo Studios',
  'Veterinarians',
  'Pet Services',
  'Home Services',
  'Co-working Spaces',
]

const benefits = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M10 2.5a7.5 7.5 0 1 0 0 15 7.5 7.5 0 0 0 0-15z" stroke="#2D5A27" strokeWidth="1.5"/>
        <path d="M7 10l2 2 4-4" stroke="#2D5A27" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: 'Free to list — always',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle cx="9" cy="9" r="6" stroke="#2D5A27" strokeWidth="1.5"/>
        <path d="M13.5 13.5l3 3" stroke="#2D5A27" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    label: 'Reach locals actively searching',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <rect x="3" y="4" width="14" height="12" rx="2" stroke="#2D5A27" strokeWidth="1.5"/>
        <path d="M3 8h14" stroke="#2D5A27" strokeWidth="1.5"/>
        <path d="M7 12h2M11 12h2" stroke="#2D5A27" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    label: 'Manage your listing anytime',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M17 8.5c0 5.25-7 10.5-7 10.5S3 13.75 3 8.5a7 7 0 0 1 14 0z" stroke="#2D5A27" strokeWidth="1.5"/>
        <circle cx="10" cy="8.5" r="2.5" stroke="#2D5A27" strokeWidth="1.5"/>
      </svg>
    ),
    label: 'Respond to reviews publicly',
  },
]

export default function SubmitPage() {
  return (
    <div className="bg-cream min-h-screen">

      {/* PAGE HEADER */}
      <section className="border-b border-warmgray-200 bg-cream-dark">
        <div className="max-w-4xl mx-auto px-4 py-12 md:py-16">
          <Breadcrumbs items={[{ label: 'Submit a Listing' }]} />
          <h1 className="font-[family-name:var(--font-playfair-display)] text-4xl md:text-5xl font-bold text-offblack mt-6 mb-4">
            List your Austin business
          </h1>
          <p className="text-warmgray-500 text-lg max-w-xl">
            Get discovered by the people who already live here. The Austin Index is free to join, independently run, and built around honest local discovery — no paid placements, no algorithms for sale.
          </p>

          {/* Benefits strip */}
          <div className="flex flex-wrap gap-5 mt-8">
            {benefits.map((b) => (
              <div key={b.label} className="flex items-center gap-2 text-sm font-medium text-forest">
                {b.icon}
                {b.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FORM */}
      <section className="max-w-3xl mx-auto px-4 py-14 md:py-20">

        <div className="bg-warmgray-50 border border-warmgray-200 rounded-xl p-1 mb-8">
          <div className="bg-forest/8 border border-forest/20 rounded-lg px-5 py-4 text-sm text-forest">
            <strong>Completely free.</strong> We do not accept payment for listings or placement. Listing your business here costs nothing and will never cost anything.
          </div>
        </div>

        <form action="#" method="post" noValidate className="space-y-8">

          {/* Section: Business Info */}
          <fieldset className="space-y-5">
            <legend className="font-[family-name:var(--font-playfair-display)] text-xl font-bold text-offblack mb-1">
              Business information
            </legend>
            <div className="w-12 h-0.5 bg-rust mb-5" aria-hidden="true" />

            {/* Business name */}
            <div>
              <label htmlFor="biz-name" className="block text-sm font-medium text-warmgray-700 mb-1.5">
                Business name <span className="text-rust" aria-hidden="true">*</span>
              </label>
              <input
                id="biz-name"
                type="text"
                name="businessName"
                required
                className="w-full border border-warmgray-300 rounded-lg px-4 py-2.5 text-offblack text-sm bg-white placeholder-warmgray-400 focus:outline-none focus:ring-2 focus:ring-rust focus:border-rust transition"
                placeholder="e.g. Thunderbird Coffee"
              />
            </div>

            {/* Category */}
            <div>
              <label htmlFor="biz-category" className="block text-sm font-medium text-warmgray-700 mb-1.5">
                Category <span className="text-rust" aria-hidden="true">*</span>
              </label>
              <select
                id="biz-category"
                name="category"
                required
                className="w-full border border-warmgray-300 rounded-lg px-4 py-2.5 text-offblack text-sm bg-white focus:outline-none focus:ring-2 focus:ring-rust focus:border-rust transition appearance-none"
              >
                <option value="" disabled selected>Select a category…</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Description */}
            <div>
              <label htmlFor="biz-description" className="block text-sm font-medium text-warmgray-700 mb-1.5">
                Description <span className="text-rust" aria-hidden="true">*</span>
                <span className="text-warmgray-400 font-normal ml-1">(minimum 200 characters)</span>
              </label>
              <textarea
                id="biz-description"
                name="description"
                rows={5}
                minLength={200}
                required
                className="w-full border border-warmgray-300 rounded-lg px-4 py-2.5 text-offblack text-sm bg-white placeholder-warmgray-400 focus:outline-none focus:ring-2 focus:ring-rust focus:border-rust transition resize-y"
                placeholder="Tell potential customers what makes your business special. What do you offer? What's the atmosphere like? What should first-timers try? (200 character minimum)"
              />
            </div>

            {/* Hours */}
            <div>
              <label htmlFor="biz-hours" className="block text-sm font-medium text-warmgray-700 mb-1.5">
                Hours
              </label>
              <input
                id="biz-hours"
                type="text"
                name="hours"
                className="w-full border border-warmgray-300 rounded-lg px-4 py-2.5 text-offblack text-sm bg-white placeholder-warmgray-400 focus:outline-none focus:ring-2 focus:ring-rust focus:border-rust transition"
                placeholder="e.g. Mon–Fri 7am–6pm, Sat–Sun 8am–4pm"
              />
            </div>
          </fieldset>

          {/* Section: Location */}
          <fieldset className="space-y-5">
            <legend className="font-[family-name:var(--font-playfair-display)] text-xl font-bold text-offblack mb-1">
              Location
            </legend>
            <div className="w-12 h-0.5 bg-rust mb-5" aria-hidden="true" />

            {/* Address */}
            <div>
              <label htmlFor="biz-address" className="block text-sm font-medium text-warmgray-700 mb-1.5">
                Street address <span className="text-rust" aria-hidden="true">*</span>
              </label>
              <input
                id="biz-address"
                type="text"
                name="address"
                autoComplete="street-address"
                required
                className="w-full border border-warmgray-300 rounded-lg px-4 py-2.5 text-offblack text-sm bg-white placeholder-warmgray-400 focus:outline-none focus:ring-2 focus:ring-rust focus:border-rust transition"
                placeholder="1234 South Congress Ave"
              />
            </div>

            {/* City / State / Zip */}
            <div className="grid grid-cols-6 gap-4">
              <div className="col-span-3">
                <label htmlFor="biz-city" className="block text-sm font-medium text-warmgray-700 mb-1.5">
                  City <span className="text-rust" aria-hidden="true">*</span>
                </label>
                <input
                  id="biz-city"
                  type="text"
                  name="city"
                  defaultValue="Austin"
                  required
                  className="w-full border border-warmgray-300 rounded-lg px-4 py-2.5 text-offblack text-sm bg-white focus:outline-none focus:ring-2 focus:ring-rust focus:border-rust transition"
                />
              </div>
              <div className="col-span-1">
                <label htmlFor="biz-state" className="block text-sm font-medium text-warmgray-700 mb-1.5">
                  State <span className="text-rust" aria-hidden="true">*</span>
                </label>
                <input
                  id="biz-state"
                  type="text"
                  name="state"
                  defaultValue="TX"
                  maxLength={2}
                  required
                  className="w-full border border-warmgray-300 rounded-lg px-4 py-2.5 text-offblack text-sm bg-white focus:outline-none focus:ring-2 focus:ring-rust focus:border-rust transition"
                />
              </div>
              <div className="col-span-2">
                <label htmlFor="biz-zip" className="block text-sm font-medium text-warmgray-700 mb-1.5">
                  ZIP code <span className="text-rust" aria-hidden="true">*</span>
                </label>
                <input
                  id="biz-zip"
                  type="text"
                  name="zip"
                  inputMode="numeric"
                  maxLength={10}
                  required
                  className="w-full border border-warmgray-300 rounded-lg px-4 py-2.5 text-offblack text-sm bg-white placeholder-warmgray-400 focus:outline-none focus:ring-2 focus:ring-rust focus:border-rust transition"
                  placeholder="78704"
                />
              </div>
            </div>
          </fieldset>

          {/* Section: Contact & Web */}
          <fieldset className="space-y-5">
            <legend className="font-[family-name:var(--font-playfair-display)] text-xl font-bold text-offblack mb-1">
              Contact &amp; web presence
            </legend>
            <div className="w-12 h-0.5 bg-rust mb-5" aria-hidden="true" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Phone */}
              <div>
                <label htmlFor="biz-phone" className="block text-sm font-medium text-warmgray-700 mb-1.5">
                  Phone number
                </label>
                <input
                  id="biz-phone"
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  className="w-full border border-warmgray-300 rounded-lg px-4 py-2.5 text-offblack text-sm bg-white placeholder-warmgray-400 focus:outline-none focus:ring-2 focus:ring-rust focus:border-rust transition"
                  placeholder="(512) 555-0100"
                />
              </div>

              {/* Website */}
              <div>
                <label htmlFor="biz-website" className="block text-sm font-medium text-warmgray-700 mb-1.5">
                  Website
                </label>
                <input
                  id="biz-website"
                  type="url"
                  name="website"
                  className="w-full border border-warmgray-300 rounded-lg px-4 py-2.5 text-offblack text-sm bg-white placeholder-warmgray-400 focus:outline-none focus:ring-2 focus:ring-rust focus:border-rust transition"
                  placeholder="https://yourbusiness.com"
                />
              </div>
            </div>
          </fieldset>

          {/* Section: Submitter info */}
          <fieldset className="space-y-5">
            <legend className="font-[family-name:var(--font-playfair-display)] text-xl font-bold text-offblack mb-1">
              About you
            </legend>
            <div className="w-12 h-0.5 bg-rust mb-5" aria-hidden="true" />

            {/* Owner radio */}
            <div>
              <p className="block text-sm font-medium text-warmgray-700 mb-3">
                Are you the business owner or an authorized representative?{' '}
                <span className="text-rust" aria-hidden="true">*</span>
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <label className="flex items-center gap-2.5 cursor-pointer group">
                  <input
                    type="radio"
                    name="isOwner"
                    value="yes"
                    required
                    className="w-4 h-4 accent-rust"
                  />
                  <span className="text-sm text-offblack group-hover:text-rust transition-colors">
                    Yes, I own or manage this business
                  </span>
                </label>
                <label className="flex items-center gap-2.5 cursor-pointer group">
                  <input
                    type="radio"
                    name="isOwner"
                    value="no"
                    className="w-4 h-4 accent-rust"
                  />
                  <span className="text-sm text-offblack group-hover:text-rust transition-colors">
                    No, I'm a customer recommending it
                  </span>
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Your name */}
              <div>
                <label htmlFor="sub-name" className="block text-sm font-medium text-warmgray-700 mb-1.5">
                  Your name <span className="text-rust" aria-hidden="true">*</span>
                </label>
                <input
                  id="sub-name"
                  type="text"
                  name="submitterName"
                  autoComplete="name"
                  required
                  className="w-full border border-warmgray-300 rounded-lg px-4 py-2.5 text-offblack text-sm bg-white placeholder-warmgray-400 focus:outline-none focus:ring-2 focus:ring-rust focus:border-rust transition"
                  placeholder="Jane Doe"
                />
              </div>

              {/* Your email */}
              <div>
                <label htmlFor="sub-email" className="block text-sm font-medium text-warmgray-700 mb-1.5">
                  Your email <span className="text-rust" aria-hidden="true">*</span>
                </label>
                <input
                  id="sub-email"
                  type="email"
                  name="submitterEmail"
                  autoComplete="email"
                  required
                  className="w-full border border-warmgray-300 rounded-lg px-4 py-2.5 text-offblack text-sm bg-white placeholder-warmgray-400 focus:outline-none focus:ring-2 focus:ring-rust focus:border-rust transition"
                  placeholder="jane@example.com"
                />
                <p className="text-warmgray-400 text-xs mt-1.5">
                  We use this to follow up if we need to verify details. We won't add you to a mailing list.
                </p>
              </div>
            </div>
          </fieldset>

          {/* Notices */}
          <div className="space-y-3 pt-2">
            <p className="text-warmgray-500 text-sm leading-relaxed flex items-start gap-2">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0 mt-0.5" aria-hidden="true">
                <circle cx="8" cy="8" r="6.5" stroke="#78716C" strokeWidth="1.25"/>
                <path d="M8 7v4M8 5.5v.5" stroke="#78716C" strokeWidth="1.25" strokeLinecap="round"/>
              </svg>
              Listings are reviewed by our team within 3–5 business days. We may contact you to verify information before the listing goes live.
            </p>
            <p className="text-warmgray-500 text-sm leading-relaxed flex items-start gap-2">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0 mt-0.5" aria-hidden="true">
                <circle cx="8" cy="8" r="6.5" stroke="#78716C" strokeWidth="1.25"/>
                <path d="M8 7v4M8 5.5v.5" stroke="#78716C" strokeWidth="1.25" strokeLinecap="round"/>
              </svg>
              This is free. We do not accept payment for listings, placement, or any kind of featured status. Submitting a listing does not guarantee inclusion.
            </p>
          </div>

          {/* Submit button */}
          <div className="pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 bg-rust text-cream font-semibold px-10 py-3.5 rounded-lg hover:bg-rust-dark transition-colors text-base cursor-pointer"
            >
              Submit listing for review
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>

        </form>
      </section>
    </div>
  )
}
