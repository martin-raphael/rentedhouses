import Link from 'next/link'
import { FacebookIcon, TwitterIcon, InstagramIcon, LinkedinIcon } from '@/components/SocialIcons'

function FooterLink({ href, text }) {
  return (
    <li>
      <Link
        href={href}
        className="text-sm text-primary-foreground/80 hover:text-secondary transition-colors"
      >
        {text}
      </Link>
    </li>
  )
}

function SocialLink({ href, icon: Icon }) {
  return (
    <Link
      href={href}
      className="text-primary-foreground/60 hover:text-secondary transition-colors"
    >
      <span className="sr-only">Social link</span>
      <Icon className="h-6 w-6" />
    </Link>
  )
}

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div>
            <h3 className="text-2xl font-bold">
              <span className="text-secondary">Luxury</span> Estates
            </h3>
            <p className="mt-4 text-sm text-primary-foreground/80">
              Premium property services for discerning clients worldwide.
            </p>
            <div className="mt-6 flex gap-x-4">
              <SocialLink href="#" icon={FacebookIcon} />
              <SocialLink href="#" icon={TwitterIcon} />
              <SocialLink href="#" icon={InstagramIcon} />
              <SocialLink href="#" icon={LinkedinIcon} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 lg:col-span-2 lg:grid-cols-3">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider">
                Quick Links
              </h3>
              <ul className="mt-4 space-y-2">
                <FooterLink href="/properties" text="Browse Properties" />
                <FooterLink href="/services" text="Our Services" />
                <FooterLink href="/about" text="About Us" />
                <FooterLink href="/contact" text="Contact" />
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider">
                Locations
              </h3>
              <ul className="mt-4 space-y-2">
                <FooterLink href="#" text="New York" />
                <FooterLink href="#" text="Los Angeles" />
                <FooterLink href="#" text="Miami" />
                <FooterLink href="#" text="International" />
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider">
                Legal
              </h3>
              <ul className="mt-4 space-y-2">
                <FooterLink href="#" text="Privacy Policy" />
                <FooterLink href="#" text="Terms of Service" />
                <FooterLink href="#" text="Cookie Policy" />
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-primary-foreground/10 pt-8">
          <p className="text-sm text-primary-foreground/60">
            &copy; {new Date().getFullYear()} Luxury Estates. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

