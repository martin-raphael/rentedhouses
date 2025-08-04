'use client'

import { motion } from 'framer-motion'
import { StarIcon } from '@heroicons/react/20/solid'

export function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'Robert Chen',
      title: 'Tech Entrepreneur',
      quote: 'Luxury Estates found me the perfect penthouse in record time. Their attention to detail is unmatched.',
      rating: 5,
    },
    {
      id: 2,
      name: 'Sophia Williams',
      title: 'Investment Banker',
      quote: 'Working with Luxury Estates was a pleasure. They understood exactly what I was looking for in a family home.',
      rating: 5,
    },
    {
      id: 3,
      name: 'Michael Johnson',
      title: 'Professional Athlete',
      quote: 'The team went above and beyond to secure my dream property. Truly exceptional service.',
      rating: 5,
    },
  ]

  return (
    <section className="bg-primary text-primary-foreground py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Client <span className="text-secondary">Testimonials</span>
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80">
            Hear from our satisfied clients
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-primary-foreground/10 p-8 rounded-xl backdrop-blur-sm border border-primary-foreground/10"
            >
              <div className="flex items-center gap-x-2">
                {[...Array(5)].map((_, i) => (
                  <StarIcon
                    key={i}
                    className={`h-5 w-5 ${i < testimonial.rating ? 'text-secondary' : 'text-primary-foreground/30'}`}
                  />
                ))}
              </div>
              <blockquote className="mt-6">
                <p className="text-lg leading-relaxed">"{testimonial.quote}"</p>
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-x-4">
                <div className="h-12 w-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary font-bold">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-primary-foreground/60">{testimonial.title}</div>
                </div>
              </figcaption>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}