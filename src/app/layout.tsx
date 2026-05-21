import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'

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
  metadataBase: new URL('https://deploydai.com'),
  title: {
    default: 'Deployd — AI Automation for Local Service Businesses',
    template: '%s | Deployd',
  },
  description:
    'Custom AI automation for local service businesses. 24/7 call answering, automated review management, and done-for-you social media. No contracts. Live in 48 hours.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://deploydai.com',
    siteName: 'Deployd',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Deployd — AI Automation for Local Service Businesses',
    description: 'Custom AI built for your industry. Running 24/7. One subscription.',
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
      <body className="min-h-full flex flex-col bg-white text-offblack antialiased">
        {children}
      </body>
    </html>
  )
}
