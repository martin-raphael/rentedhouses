import './globals.css'
import { Inter } from 'next/font/google'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { ReactNode } from 'react' // Import ReactNode type

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Luxury Estates | Premium Property Showcase',
  description: 'Discover exquisite properties tailored for the discerning client',
}

// Define props type for RootLayout
interface RootLayoutProps {
  children: ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-background text-foreground`}>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  )
}