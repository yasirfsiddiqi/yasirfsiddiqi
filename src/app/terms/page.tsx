import type { Metadata } from 'next'
import Breadcrumbs from '@/components/Breadcrumbs'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'The Terms of Service for The Austin Index — a free local business directory for Austin, Texas. Please read these terms before using the site.',
}

const sections = [
  {
    id: 'acceptance',
    title: '1. Acceptance of Terms',
    body: [
      'By accessing or using The Austin Index (available at theaustinindex.com and any related subdomains or services, collectively "the Site"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, please do not use the Site.',
      'These Terms apply to all visitors, users, business owners who submit listings, and anyone who leaves a review or interacts with the Site in any way. We reserve the right to update these Terms at any time. We will note the date of the most recent update at the top of this page. Continued use of the Site after any changes constitutes your acceptance of the revised Terms.',
      'If you are submitting a listing or claiming a business on behalf of a company or organization, you represent that you have the authority to bind that entity to these Terms.',
    ],
  },
  {
    id: 'use',
    title: '2. Use of the Directory',
    body: [
      'The Austin Index is a free, publicly accessible local business directory. You may browse listings, read reviews, search by category or neighborhood, and use the Site\'s features for lawful, personal, non-commercial purposes.',
      'You may not scrape, crawl, index, or otherwise systematically extract data from the Site without our prior written permission. Automated access that places excessive load on our servers, circumvents rate limiting, or harvests business contact information for commercial use is prohibited.',
      'The Austin Index is intended for use by people who are genuinely trying to discover local Austin businesses. Any use of the Site for competitive intelligence gathering, spam, or to harm the businesses listed here is a violation of these Terms and may result in being blocked from the Site.',
      'We do not guarantee that any listing is accurate, up-to-date, or complete. Business hours, phone numbers, and addresses change frequently. Always verify critical information directly with the business before visiting.',
    ],
  },
  {
    id: 'reviews',
    title: '3. User-Generated Content (Reviews)',
    body: [
      'The Austin Index allows users to submit reviews of local businesses. By submitting a review, you grant The Austin Index a non-exclusive, royalty-free, perpetual, irrevocable license to display, excerpt, and reference your review on the Site and in related materials (such as social media posts or newsletters about featured businesses).',
      'You are responsible for the content of your reviews. Reviews must be based on genuine first-hand experience. You may not submit reviews for businesses you own, manage, or have a financial interest in. You may not submit reviews in exchange for payment, gifts, discounts, or any other compensation. Fake reviews — whether positive reviews of your own business or negative reviews of a competitor — are a serious violation of these Terms.',
      'We reserve the right to remove, edit, or decline to publish any review that we believe violates these Terms, contains false statements of fact, is defamatory, includes personal information about individuals, is clearly spam, or is otherwise harmful. We are not obligated to provide a reason for removal.',
      'If you believe a review on the Site is inaccurate, fraudulent, or violates these Terms, please contact us at hello@theaustinindex.com. Business owners may flag reviews on their listings for our team to evaluate. We investigate all flagged reviews but make final decisions at our sole discretion.',
    ],
  },
  {
    id: 'listings',
    title: '4. Business Listings',
    body: [
      'Submitting a business listing to The Austin Index is free. We do not accept payment for inclusion, for higher placement, or for any kind of "featured" or "sponsored" designation. Submitting a listing does not guarantee it will be published — we review all submissions for quality, completeness, and relevance to the Austin area before approval.',
      'By submitting a listing, you represent that the information you provide is accurate to the best of your knowledge. You agree not to submit false, misleading, or outdated information. If your business closes, relocates, or changes significantly, you are encouraged to update your listing or notify us so we can keep the directory accurate.',
      'We reserve the right to edit listings for formatting consistency, to correct obvious errors, or to remove information that we believe violates these Terms or applicable law. We may also remove listings that have closed, are no longer operating, or no longer serve Austin customers — with or without notice to the submitter.',
      'Claiming a listing means asserting that you are an authorized representative of the business. By claiming a listing, you agree to keep the listing accurate and to use any owner-facing features only for legitimate business management purposes.',
    ],
  },
  {
    id: 'conduct',
    title: '5. Prohibited Conduct',
    body: [
      'You agree not to use The Austin Index to: (a) post false, defamatory, or misleading content; (b) impersonate any person, business, or organization; (c) harass, threaten, or intimidate other users or business owners; (d) submit reviews you know to be fake or biased; (e) engage in any activity that interferes with or disrupts the Site\'s functionality; or (f) attempt to gain unauthorized access to any part of the Site, its servers, or its databases.',
      'You agree not to use the Site to collect contact information or other personal data for the purpose of sending unsolicited commercial messages. The businesses listed here are not consenting to be added to email lists by virtue of their presence in the directory.',
      'Violations of these conduct standards may result in the removal of your reviews or listings, a ban from submitting future content, or legal action where warranted. We take the integrity of this directory seriously, and we actively investigate reports of abuse.',
    ],
  },
  {
    id: 'warranties',
    title: '6. Disclaimer of Warranties',
    body: [
      'The Austin Index is provided on an "as is" and "as available" basis. We make no warranties, express or implied, regarding the accuracy, reliability, completeness, or timeliness of any content on the Site, including business listings, hours, phone numbers, addresses, or reviews.',
      'We do not warrant that the Site will be uninterrupted, error-free, or free of viruses or other harmful components. We are a small, independently operated directory and we do our best to keep the information accurate and the Site running reliably — but we cannot guarantee either.',
      'Your use of the Site and reliance on any information contained therein is entirely at your own risk. Always verify business information directly before making a trip or a purchase decision.',
    ],
  },
  {
    id: 'liability',
    title: '7. Limitation of Liability',
    body: [
      'To the fullest extent permitted by applicable law, The Austin Index, its operators, employees, and contributors shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of, or inability to use, the Site or its content.',
      'This includes, without limitation, damages for lost profits, lost data, incorrect business information that causes you to make a wasted trip, or any other commercial or personal loss. Our total liability to you for any claim arising out of or related to these Terms or your use of the Site shall not exceed one hundred dollars ($100).',
      'Some jurisdictions do not allow the exclusion of certain warranties or the limitation of liability for certain types of damages. In those jurisdictions, our liability is limited to the maximum extent permitted by law.',
    ],
  },
  {
    id: 'privacy',
    title: '8. Privacy',
    body: [
      'Your use of The Austin Index is also governed by our Privacy Policy, which is incorporated into these Terms by reference. The Privacy Policy explains what information we collect, how we use it, and the choices you have regarding your data.',
      'Please read the Privacy Policy carefully. By using the Site, you consent to the collection and use of information as described in that policy. If you have questions about our data practices, contact us at hello@theaustinindex.com.',
    ],
  },
  {
    id: 'changes',
    title: '9. Changes to Terms',
    body: [
      'We may update these Terms of Service from time to time to reflect changes in our practices, applicable law, or the features of the Site. When we make significant changes, we will update the "Last updated" date at the top of this page.',
      'We encourage you to review these Terms periodically. Your continued use of the Site after any changes constitutes your acceptance of the updated Terms. If you disagree with changes to the Terms, your recourse is to stop using the Site.',
    ],
  },
  {
    id: 'contact-legal',
    title: '10. Contact',
    body: [
      'If you have questions about these Terms of Service, wish to report content that violates these Terms, or need to reach us for any legal matter related to the Site, please contact us at:',
      'The Austin Index\n1204 South Congress Avenue, Suite 310\nAustin, TX 78704\nhello@theaustinindex.com',
      'We aim to respond to all inquiries within 1–3 business days. For urgent legal matters, please mark your message as such in the subject line.',
    ],
  },
]

export default function TermsPage() {
  return (
    <div className="bg-cream min-h-screen">

      {/* PAGE HEADER */}
      <section className="border-b border-warmgray-200 bg-cream-dark">
        <div className="max-w-3xl mx-auto px-4 py-12 md:py-16">
          <Breadcrumbs items={[{ label: 'Terms of Service' }]} />
          <h1 className="font-[family-name:var(--font-playfair-display)] text-4xl md:text-5xl font-bold text-offblack mt-6 mb-4">
            Terms of Service
          </h1>
          <p className="text-warmgray-500 text-sm">
            Effective January 1, 2019. Last updated March 15, 2024.
          </p>
        </div>
      </section>

      {/* TABLE OF CONTENTS */}
      <div className="max-w-3xl mx-auto px-4 pt-10 pb-4">
        <nav aria-label="Table of contents" className="bg-warmgray-50 border border-warmgray-200 rounded-xl p-6">
          <h2 className="font-[family-name:var(--font-playfair-display)] text-base font-bold text-offblack mb-4">
            Contents
          </h2>
          <ol className="space-y-2 list-none">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="text-sm text-warmgray-600 hover:text-rust transition-colors"
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>

      {/* CONTENT */}
      <article className="max-w-3xl mx-auto px-4 py-10">
        <div className="space-y-12">
          {sections.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-8">
              <h2 className="font-[family-name:var(--font-playfair-display)] text-2xl font-bold text-offblack mb-5">
                {s.title}
              </h2>
              <div className="space-y-4">
                {s.body.map((para, i) => (
                  <p
                    key={i}
                    className="text-warmgray-700 text-[0.9375rem] leading-relaxed whitespace-pre-line"
                  >
                    {para}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Back to top */}
        <div className="mt-16 pt-8 border-t border-warmgray-200 flex items-center justify-between text-sm text-warmgray-500">
          <p>Last updated March 15, 2024.</p>
          <a href="#" className="text-rust hover:underline">Back to top ↑</a>
        </div>
      </article>

    </div>
  )
}
