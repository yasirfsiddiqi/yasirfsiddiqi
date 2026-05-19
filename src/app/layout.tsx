import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair-display',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter-var',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://theaustinindex.com'),
  title: {
    default: 'The Austin Index — Every Neighborhood. Every Hidden Gem.',
    template: '%s | The Austin Index',
  },
  description:
    'Austin\'s most complete local business directory. Discover restaurants, coffee shops, bars, boutiques, and services across Hyde Park, East Austin, South Congress, and every neighborhood in between.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://theaustinindex.com',
    siteName: 'The Austin Index',
    images: [
      {
        url: 'https://picsum.photos/seed/austin-index-og/1200/630',
        width: 1200,
        height: 630,
        alt: 'The Austin Index',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Austin Index',
    description: 'Every neighborhood. Every hidden gem. Since 2019.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${inter.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-cream text-offblack antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
