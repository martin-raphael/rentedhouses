'use clients'
import { useState } from 'react';
import { Menu, X } from 'lucide-react'; // Using Lucide for icons since Heroicons are not available in this environment

// A simplified Header component based on your code
const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: 'Home', href: '#' },
    { name: 'Properties', href: '#' },
    { name: 'Services', href: '#' },
    { name: 'About', href: '#' },
    { name: 'Contact', href: '#' },
  ];

  return (
    <header className="bg-background text-foreground shadow-sm">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="#" className="text-2xl font-bold">
              <span className="text-primary">Luxury</span> <span className="text-foreground">Estates</span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-6 lg:space-x-8">
              {navigation.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-foreground hover:text-primary transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#"
                className="inline-flex items-center justify-center rounded-md border border-transparent bg-secondary px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-secondary/80 transition-colors duration-200"
              >
                Contact Us
              </a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-foreground hover:text-primary transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span className="sr-only">Open main menu</span>
              {mobileMenuOpen ? (
                <X className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-background text-foreground border-t border-muted">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block px-3 py-2 rounded-md text-base font-medium text-foreground hover:bg-muted"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <a
              href="#"
              className="mt-4 block w-full px-3 py-2 text-center rounded-md bg-secondary text-white font-medium hover:bg-secondary/80 transition-colors duration-200"
            >
              Contact Us
            </a>
          </div>
        </div>
      )}
    </header>
  );
};


// A simple Footer component
const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-6">
      <div className="container mx-auto text-center text-sm">
        <p className="mb-2">&copy; {new Date().getFullYear()} Luxury Estates. All rights reserved.</p>
        <div className="flex justify-center space-x-4">
          <a href="#" className="hover:text-secondary transition-colors duration-200">Privacy Policy</a>
          <a href="#" className="hover:text-secondary transition-colors duration-200">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};


// Main content area
const MainContent = () => {
  return (
    <main className="flex-1 p-8 md:p-12">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground">
          Discover Your Dream Property
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-muted-foreground">
          We offer an exclusive collection of luxury estates and premier properties, curated for the discerning client.
        </p>
        <div className="mt-10 flex justify-center space-x-4">
          <a
            href="#"
            className="inline-flex items-center rounded-md border border-transparent bg-primary px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-primary/80 transition-colors duration-200"
          >
            View Properties
          </a>
          <a
            href="#"
            className="inline-flex items-center rounded-md border border-primary text-primary-foreground/80 px-6 py-3 text-base font-medium hover:bg-primary/10 transition-colors duration-200"
          >
            Learn More
          </a>
        </div>
      </div>
    </main>
  );
};

