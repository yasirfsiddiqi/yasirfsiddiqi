import type { Metadata } from 'next'
import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How The Austin Index collects, uses, and protects your data.',
}

const sections = [
  {
    id: 'what-we-collect',
    title: '1. What We Collect',
    body: [
      'The Austin Index collects a small amount of information to operate the site. When you visit, our servers automatically log your IP address, browser type, referring URL, pages visited, and time spent on the site. This is standard web server logging and cannot be disabled.',
      'If you submit a listing, claim a business, or use the contact form, we collect the name, email address, and any information you provide in those forms. We do not store payment information — there is no paid functionality on this site.',
      'If you leave a review, we associate it with your submitted name (or display name) and the date of submission. We do not require account creation to browse listings, and we do not collect social login data.',
      'We do not collect sensitive personal information such as Social Security numbers, financial account details, health data, or government-issued ID numbers.',
    ],
  },
  {
    id: 'how-we-use-it',
    title: '2. How We Use Your Information',
    body: [
      'Server log data is used to monitor site performance, diagnose technical issues, detect abuse, and understand aggregate usage patterns. We do not use log data to identify or track individual users across sessions.',
      'Contact form submissions are used solely to respond to your inquiry. We do not add you to any mailing list without your explicit consent. We do not share your contact information with third parties except as required by law.',
      'Listing submission data (business name, address, phone, description) is published on the site as part of the directory listing, in the form you submit it. If you request removal of a listing you submitted, contact us and we will remove it within 10 business days.',
      'We do not sell, rent, or trade personal information to any third party. We do not use your data to build advertising profiles.',
    ],
  },
  {
    id: 'cookies',
    title: '3. Cookies & Analytics',
    body: [
      'We use Google Analytics to understand how visitors use the site in aggregate — which pages are most popular, how long people spend reading, what search terms bring people to the site. Google Analytics uses cookies to track sessions. The data is anonymized and used only for improving the site.',
      'You can opt out of Google Analytics tracking using the Google Analytics Opt-out Browser Add-on (available at tools.google.com/dlpage/gaoptout), or by enabling the "Do Not Track" header in your browser.',
      'We use a small number of functional cookies to remember your preferences (such as filter settings on category pages). These cookies are not used for advertising and do not track you across other websites.',
      'We do not use advertising networks, behavioral targeting cookies, retargeting pixels, or any third-party ad technology.',
    ],
  },
  {
    id: 'third-party',
    title: '4. Third-Party Links',
    body: [
      "The Austin Index links to business websites, social profiles, and other external resources. We are not responsible for the privacy practices of those sites. When you click an external link and leave our site, you are subject to that site's privacy policy.",
      'We use Picsum Photos and Unsplash for placeholder and illustrative imagery. These services may log image requests. We use Pravatar for author avatar images. Please review their respective privacy policies if you have concerns.',
    ],
  },
  {
    id: 'retention',
    title: '5. Data Retention',
    body: [
      'Server logs are retained for up to 90 days before being deleted. Contact form submissions are retained for up to 12 months. Listing and review data is retained indefinitely as part of the directory, unless removal is requested.',
      'If you submitted a review or listing and wish to have it removed, contact us at hello@theaustinindex.com with the subject line "Data Removal Request" and we will process your request within 10 business days.',
    ],
  },
  {
    id: 'your-rights',
    title: '6. Your Rights',
    body: [
      'You have the right to access the personal information we hold about you, request correction of inaccurate information, request deletion of your data, and opt out of any optional data collection.',
      'To exercise these rights, contact us at hello@theaustinindex.com. We will respond within 30 days. Note that some data (such as published reviews attributed to a name you provided) may be visible to the public and cannot be fully deleted from all caches and archives once published.',
      'If you are located in the European Economic Area, you may have additional rights under GDPR. If you are a California resident, you may have additional rights under CCPA. Contact us to exercise these rights.',
    ],
  },
  {
    id: 'contact',
    title: '7. Contact',
    body: [
      'If you have questions about this Privacy Policy, contact us at hello@theaustinindex.com or by mail at The Austin Index, 1122 S Congress Ave Suite 400, Austin, TX 78704.',
      'This Privacy Policy is effective January 1, 2019. It was last updated March 15, 2024.',
    ],
  },
]

export default function PrivacyPage() {
  return (
    <>
      <div className="bg-cream-dark border-b border-warmgray-200">
        <div className="max-w-3xl mx-auto px-4 py-8">
          <Breadcrumbs items={[{ label: 'Privacy Policy' }]} />
          <h1 className="font-[family-name:var(--font-playfair-display)] text-4xl font-bold text-offblack mt-3">
            Privacy Policy
          </h1>
          <p className="text-warmgray-500 mt-2 text-sm">
            Effective January 1, 2019 · Last updated March 15, 2024
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-12">
        <p className="text-warmgray-700 leading-relaxed mb-10 text-base">
          The Austin Index is a free local business directory. This Privacy Policy explains what information we collect,
          how we use it, and what choices you have. We have tried to write this in plain English.
        </p>

        <nav className="mb-12 bg-warmgray-50 border border-warmgray-200 rounded-xl p-5">
          <p className="text-xs font-semibold text-warmgray-400 uppercase tracking-wider mb-3">On this page</p>
          <ol className="space-y-1.5">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="text-sm text-rust hover:underline">
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="space-y-12">
          {sections.map((s) => (
            <section key={s.id} id={s.id}>
              <h2 className="font-[family-name:var(--font-playfair-display)] text-2xl font-bold text-offblack mb-5">
                {s.title}
              </h2>
              <div className="space-y-4">
                {s.body.map((para, i) => (
                  <p key={i} className="text-warmgray-700 leading-relaxed">{para}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-warmgray-200">
          <p className="text-warmgray-500 text-sm">
            Questions?{' '}
            <a href="mailto:hello@theaustinindex.com" className="text-rust hover:underline">
              hello@theaustinindex.com
            </a>
          </p>
        </div>
      </div>
    </>
  )
}
