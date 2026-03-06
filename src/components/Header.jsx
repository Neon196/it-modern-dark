'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

const NAV_LINKS = [
  { name: 'Home', href: '#' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Why Us', href: '#why-us' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'FAQ', href: '#faq' },
  { name: 'Contact', href: '#contact' },
]

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full bg-bg-dark/95 backdrop-blur-md border-b border-white/10">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/logo.svg" alt="{{COMPANY_NAME}}" width={40} height={40} className="rounded-lg" />
          <span className="font-display text-xl font-bold tracking-tight text-white">
            {'{{COMPANY_NAME}}'}
          </span>
        </Link>

        <nav className="hidden md:flex flex-1 justify-center gap-8">
          {NAV_LINKS.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-gray-300 transition-colors hover:text-white"
            >
              {item.name}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="#contact"
            className="hidden lg:inline-flex h-10 items-center justify-center rounded-lg bg-primary px-6 text-sm font-bold text-bg-dark shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 hover:brightness-110"
          >
            {'{{CTA_PRIMARY}}'}
          </a>

          <button
            className="flex md:hidden items-center justify-center text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined text-[28px]">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-bg-dark">
          <nav className="flex flex-col px-6 py-4 space-y-4">
            {NAV_LINKS.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-base font-medium text-gray-300 transition-colors hover:text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <a
              href="#contact"
              className="flex h-10 items-center justify-center rounded-lg bg-primary text-sm font-bold text-bg-dark mt-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              {'{{CTA_PRIMARY}}'}
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
