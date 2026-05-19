'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const navLinks = [
  { label: 'Browse', href: '/browse' },
  { label: 'Neighborhoods', href: '/neighborhoods' },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/about' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (menuOpen) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-200 ${
          scrolled
            ? 'bg-cream/90 backdrop-blur-md border-b border-warmgray-200 shadow-sm'
            : 'bg-cream'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-tight group">
            <span className="font-[family-name:var(--font-playfair-display)] text-xl font-bold text-rust group-hover:text-rust-dark transition-colors">
              The Austin Index
            </span>
            <span className="text-[10px] text-warmgray-500 tracking-wide hidden sm:block">
              Every neighborhood. Every hidden gem.
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-offblack hover:text-rust transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rust rounded"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/add-business"
              className="ml-2 px-4 py-2 bg-rust text-white text-sm font-semibold rounded-full hover:bg-rust-dark transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rust focus-visible:ring-offset-2"
            >
              Add Your Business
            </Link>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-md text-offblack hover:bg-warmgray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rust transition-colors"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="3" y1="6" x2="19" y2="6" />
              <line x1="3" y1="11" x2="19" y2="11" />
              <line x1="3" y1="16" x2="19" y2="16" />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-offblack/40 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          {/* Drawer */}
          <div className="absolute top-0 right-0 h-full w-72 bg-cream shadow-2xl flex flex-col p-6">
            <div className="flex items-center justify-between mb-8">
              <Link href="/" onClick={() => setMenuOpen(false)} className="flex flex-col leading-tight">
                <span className="font-[family-name:var(--font-playfair-display)] text-xl font-bold text-rust">
                  The Austin Index
                </span>
                <span className="text-[10px] text-warmgray-500 tracking-wide">
                  Every neighborhood. Every hidden gem.
                </span>
              </Link>
              <button
                onClick={() => setMenuOpen(false)}
                className="p-2 rounded-md text-warmgray-500 hover:bg-warmgray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rust transition-colors"
                aria-label="Close menu"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <line x1="4" y1="4" x2="16" y2="16" />
                  <line x1="16" y1="4" x2="4" y2="16" />
                </svg>
              </button>
            </div>

            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="px-3 py-3 text-base font-medium text-offblack hover:text-rust hover:bg-warmgray-100 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rust"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="mt-auto pt-6 border-t border-warmgray-200">
              <Link
                href="/add-business"
                onClick={() => setMenuOpen(false)}
                className="block w-full text-center px-4 py-3 bg-rust text-white font-semibold rounded-full hover:bg-rust-dark transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rust focus-visible:ring-offset-2"
              >
                Add Your Business
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
