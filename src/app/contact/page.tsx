import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with The Austin Index team. Questions, corrections, press inquiries, or just want to say hello — we\'d love to hear from you.',
}

export default function ContactPage() {
  return (
    <div className="bg-cream min-h-screen">

      {/* PAGE HEADER */}
      <section className="border-b border-warmgray-200 bg-cream-dark">
        <div className="max-w-4xl mx-auto px-4 py-12 md:py-16">
          <Breadcrumbs items={[{ label: 'Contact' }]} />
          <h1 className="font-[family-name:var(--font-playfair-display)] text-4xl md:text-5xl font-bold text-offblack mt-6 mb-4">
            Get in touch
          </h1>
          <p className="text-warmgray-500 text-lg max-w-xl">
            Questions, corrections, or just want to say hi — we read every message and respond to everything.
          </p>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="max-w-5xl mx-auto px-4 py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">

          {/* LEFT — Contact info */}
          <aside className="lg:col-span-2 space-y-8">

            <div>
              <h2 className="font-[family-name:var(--font-playfair-display)] text-xl font-bold text-offblack mb-4">
                Contact information
              </h2>

              {/* Email */}
              <div className="flex items-start gap-3 mb-5">
                <div className="w-10 h-10 rounded-lg bg-rust/10 flex items-center justify-center shrink-0 mt-0.5">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                    <rect x="2" y="4" width="14" height="10" rx="2" stroke="#C4622D" strokeWidth="1.5"/>
                    <path d="M2 7l7 4 7-4" stroke="#C4622D" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-warmgray-400 mb-1">Email</p>
                  <a
                    href="mailto:hello@theaustinindex.com"
                    className="text-offblack hover:text-rust transition-colors font-medium"
                  >
                    hello@theaustinindex.com
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3 mb-5">
                <div className="w-10 h-10 rounded-lg bg-rust/10 flex items-center justify-center shrink-0 mt-0.5">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                    <path d="M9 2C6.24 2 4 4.24 4 7c0 3.94 5 10 5 10s5-6.06 5-10c0-2.76-2.24-5-5-5z" stroke="#C4622D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <circle cx="9" cy="7" r="2" stroke="#C4622D" strokeWidth="1.5"/>
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-warmgray-400 mb-1">Mailing address</p>
                  <address className="not-italic text-offblack text-sm leading-relaxed">
                    The Austin Index<br/>
                    1204 South Congress Avenue, Suite 310<br/>
                    Austin, TX 78704
                  </address>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-3 mb-5">
                <div className="w-10 h-10 rounded-lg bg-rust/10 flex items-center justify-center shrink-0 mt-0.5">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                    <circle cx="9" cy="9" r="7" stroke="#C4622D" strokeWidth="1.5"/>
                    <path d="M9 5v4l3 2" stroke="#C4622D" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-warmgray-400 mb-1">Hours</p>
                  <p className="text-offblack text-sm">Monday – Friday<br/>9:00 am – 6:00 pm CT</p>
                </div>
              </div>

              {/* Response time */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-rust/10 flex items-center justify-center shrink-0 mt-0.5">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                    <path d="M2 9h14M9 2l7 7-7 7" stroke="#C4622D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-warmgray-400 mb-1">Response time</p>
                  <p className="text-offblack text-sm">We usually respond within<br/>1 business day.</p>
                </div>
              </div>
            </div>

            {/* Claim notice */}
            <div className="bg-forest/8 border border-forest/20 rounded-xl p-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-forest mb-2">Business owners</p>
              <p className="text-warmgray-700 text-sm leading-relaxed">
                Want to claim or update a listing? Use the{' '}
                <Link href="/submit" className="text-rust font-medium hover:underline">
                  Submit a Listing
                </Link>{' '}
                form instead — it's built specifically for business owners and gets faster attention from our team.
              </p>
            </div>
          </aside>

          {/* RIGHT — Form */}
          <div className="lg:col-span-3">
            <h2 className="font-[family-name:var(--font-playfair-display)] text-xl font-bold text-offblack mb-6">
              Send us a message
            </h2>

            <form action="#" method="post" className="space-y-5" noValidate>
              {/* Name */}
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-warmgray-700 mb-1.5">
                  Your name <span className="text-rust" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  required
                  className="w-full border border-warmgray-300 rounded-lg px-4 py-2.5 text-offblack text-sm bg-white placeholder-warmgray-400 focus:outline-none focus:ring-2 focus:ring-rust focus:border-rust transition"
                  placeholder="Jane Doe"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-warmgray-700 mb-1.5">
                  Email address <span className="text-rust" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  className="w-full border border-warmgray-300 rounded-lg px-4 py-2.5 text-offblack text-sm bg-white placeholder-warmgray-400 focus:outline-none focus:ring-2 focus:ring-rust focus:border-rust transition"
                  placeholder="jane@example.com"
                />
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="contact-subject" className="block text-sm font-medium text-warmgray-700 mb-1.5">
                  Subject <span className="text-rust" aria-hidden="true">*</span>
                </label>
                <select
                  id="contact-subject"
                  name="subject"
                  required
                  className="w-full border border-warmgray-300 rounded-lg px-4 py-2.5 text-offblack text-sm bg-white focus:outline-none focus:ring-2 focus:ring-rust focus:border-rust transition appearance-none"
                >
                  <option value="" disabled selected>Select a subject…</option>
                  <option value="general">General inquiry</option>
                  <option value="incorrect-info">Report incorrect information</option>
                  <option value="claim">Claim a listing</option>
                  <option value="press">Press inquiry</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-warmgray-700 mb-1.5">
                  Message <span className="text-rust" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  required
                  className="w-full border border-warmgray-300 rounded-lg px-4 py-2.5 text-offblack text-sm bg-white placeholder-warmgray-400 focus:outline-none focus:ring-2 focus:ring-rust focus:border-rust transition resize-y"
                  placeholder="Tell us what's on your mind. For listing corrections, please include the business name and the specific information that needs updating."
                />
              </div>

              {/* Submit */}
              <div className="pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-rust text-cream font-semibold px-8 py-3 rounded-lg hover:bg-rust-dark transition-colors text-sm cursor-pointer"
                >
                  Send message
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>

              <p className="text-warmgray-400 text-xs leading-relaxed pt-1">
                For business owners wanting to claim or update a listing, please use the{' '}
                <Link href="/submit" className="text-rust hover:underline">Submit a Listing</Link>{' '}
                form instead — it routes to the right team and gets a faster response.
              </p>
            </form>
          </div>

        </div>
      </section>
    </div>
  )
}
