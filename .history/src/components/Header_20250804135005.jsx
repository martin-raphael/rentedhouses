'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Properties', href: '/properties' },
  { name: 'Services', href: '/services' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
]

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="bg-primary text-primary-foreground">
      <nav className="mx-auto max-w-7xl px-6 py-4 lg:px-8" aria-label="Top">
        <div className="flex w-full items-center justify-between border-b border-primary-foreground/10 pb-4 lg:border-none">
          <div className="flex items-center">
            <Link href="/">
              <span className="text-2xl font-bold">
                <span className="text-secondary">Luxury</span> Estates
              </span>
            </Link>
          </div>
          <div className="flex lg:hidden">
            <button
              type="button"
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5"
              onClick={() => setMobileMenuOpen(true)}
            >
              <span className="sr-only">Open main menu</span>
              <Bars3Icon className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <div className="hidden lg:flex lg:gap-x-12">
            {navigation.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium hover:text-secondary transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="hidden lg:flex">
            <Link
              href="/contact"
              className="rounded-md bg-secondary px-4 py-2 text-sm font-medium text-primary hover:bg-secondary-foreground transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </nav>
    </header>
  )
}