import Link from 'next/link'

const exploreLinks = [
  { label: 'Restaurants', href: '/category/restaurants' },
  { label: 'Coffee Shops', href: '/category/coffee-shops' },
  { label: 'Bars & Pubs', href: '/category/bars-pubs' },
  { label: 'Bakeries', href: '/category/bakeries' },
  { label: 'Bookstores', href: '/category/bookstores' },
  { label: 'Gyms & Fitness', href: '/category/gyms-fitness' },
  { label: 'Tattoo Studios', href: '/category/tattoo-studios' },
]

const neighborhoodLinks = [
  { label: 'East Austin', href: '/neighborhood/east-austin' },
  { label: 'South Congress', href: '/neighborhood/south-congress' },
  { label: 'Downtown', href: '/neighborhood/downtown' },
  { label: 'Hyde Park', href: '/neighborhood/hyde-park' },
  { label: 'Mueller', href: '/neighborhood/mueller' },
  { label: 'North Loop', href: '/neighborhood/north-loop' },
  { label: 'Zilker', href: '/neighborhood/zilker' },
]

const topListLinks = [
  { label: 'Best Coffee for Remote Work', href: '/blog/best-coffee-shops-remote-work-austin' },
  { label: "Newcomer's Guide to East Austin", href: '/blog/newcomers-guide-east-austin-2024' },
  { label: 'Best Breakfast Tacos', href: '/blog/best-breakfast-tacos-austin' },
  { label: 'Dog-Friendly Patios', href: '/blog/best-dog-friendly-patios-austin' },
  { label: 'Date Night Restaurants', href: '/blog/date-night-austin-restaurants-patios' },
  { label: 'Best Yoga Studios', href: '/blog/best-yoga-studios-beginners-austin' },
]

const companyLinks = [
  { label: 'About Us', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
  { label: 'Submit a Listing', href: '/submit' },
]

const legalLinks = [
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Privacy Policy', href: '/privacy' },
]

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-warmgray-400 uppercase tracking-widest mb-4">
        {title}
      </h3>
      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm text-warmgray-300 hover:text-rust transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rust rounded"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="bg-offblack text-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* Top: Logo + columns */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link href="/" className="inline-block mb-3">
              <span className="font-[family-name:var(--font-playfair-display)] text-2xl font-bold text-rust">
                The Austin Index
              </span>
            </Link>
            <p className="text-sm text-warmgray-400 leading-relaxed max-w-[200px]">
              Your guide to everything Austin — from beloved institutions to the spots locals actually talk about.
            </p>
          </div>

          <FooterColumn title="Explore" links={exploreLinks} />
          <FooterColumn title="Neighborhoods" links={neighborhoodLinks} />
          <FooterColumn title="Top Lists" links={topListLinks} />
          <FooterColumn title="Company" links={companyLinks} />
          <FooterColumn title="Legal" links={legalLinks} />
        </div>

        {/* Trust strip */}
        <div className="border-t border-warmgray-800 pt-8 mb-6">
          <p className="text-center text-sm text-warmgray-500 tracking-wide">
            <span className="text-rust font-semibold">4,847</span> verified businesses
            {' · '}
            <span className="text-rust font-semibold">92,000+</span> reader reviews
            {' · '}
            Serving Austin since 2019
          </p>
        </div>

        {/* Copyright */}
        <p className="text-center text-xs text-warmgray-600">
          © The Austin Index 2019–2026. Made with care in Austin, TX.
        </p>
      </div>
    </footer>
  )
}
