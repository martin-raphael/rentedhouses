import { HeroSection } from '@/components/HeroSection'
import { PropertyCard } from '@/components/PropertyCard'
import { Testimonials } from '@/components/Testimonials'
import { properties } from '@/constants'

export default function Home() {
  const featuredProperties = properties.filter(property => property.featured)

  return (
    <div className="bg-background">
      <HeroSection />
      
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              Featured <span className="text-secondary">Properties</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Handpicked selection of premium residences
            </p>
          </div>
          
          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </section>

      <Testimonials />
    </div>
  )
}