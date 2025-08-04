'use client'

import { motion } from 'framer-motion'
import { Button } from './ui/Button'

export function HeroSection() {
  return (
    <section className="relative bg-primary text-primary-foreground">
      <div className="absolute inset-0 bg-black/50 z-10" />
      <div className="absolute inset-0 bg-[url('/hero-bg.jpg')] bg-cover bg-center" />
      
      <div className="relative z-20 mx-auto max-w-7xl px-6 py-32 sm:py-48 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Discover Your <span className="text-secondary">Dream</span> Property
          </h1>
          <p className="mt-6 text-lg leading-8">
            Curated selection of the world's most exquisite residences and commercial properties for the discerning client.
          </p>
          <div className="mt-10 flex items-center gap-x-6">
            <Button variant="secondary">Browse Properties</Button>
            <Button variant="ghost">Learn more <span aria-hidden="true">→</span></Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}