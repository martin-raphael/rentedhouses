import './globals.css'
import { Inter } from 'next/font/google'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

// Configure the Inter font with additional options
const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap', // Ensure text remains visible during webfont load
  variable: '--font-inter', // CSS variable for flexibility
  weight: ['400', '500', '600', '700'] // Specify all needed weights
})

export const metadata = {
  title: {
    default: 'Luxury Estates | Premium Property Showcase',
    template: '%s | Luxury Estates' // Dynamic title for child pages
  },
  description: 'Discover exquisite properties tailored for the discerning client',
  metadataBase: new URL('https://luxury-estates.com'), // Set your production URL
  alternates: {
    canonical: '/', // Helps with SEO
  },
  openGraph: {
    title: 'Luxury Estates',
    description: 'Premium Property Showcase',
    url: 'https://luxury-estates.com',
    siteName: 'Luxury Estates',
    images: [
      {
        url: '/og-image.jpg', // Should be replaced with your actual OG image
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
    },
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body className={`font-sans bg-background text-foreground`}>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              {children}
            </div>
          </main>
          <Footer />
        </div>
      </body>
    </html>
  )
}