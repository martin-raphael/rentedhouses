'use client'

import { useState } from 'react'
import { PropertyCard } from '@/components/PropertyCard'
import { properties } from '@/constants'
import { Slider } from '@/components/ui/Slider'
import { Button } from '@/components/ui/Button'
import { MagnifyingGlassIcon, FunnelIcon, XMarkIcon } from '@heroicons/react/24/outline'


export default function PropertiesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [priceRange, setPriceRange] = useState([0, 10000000])
  const [bedrooms, setBedrooms] = useState(0)
  const [propertyType, setPropertyType] = useState('all')
  const [showFilters, setShowFilters] = useState(false)

  const filteredProperties = properties.filter((property) => {
    // Search by title or address
    const matchesSearch = property.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         property.address.toLowerCase().includes(searchQuery.toLowerCase())
    
    // Filter by price (convert price string to number)
    const price = Number(property.price.replace(/[^0-9.-]+/g, ''))
    const matchesPrice = price >= priceRange[0] && price <= priceRange[1]
    
    // Filter by bedrooms
    const matchesBedrooms = bedrooms === 0 || property.bedrooms >= bedrooms
    
    // Filter by property type
    const matchesType = propertyType === 'all' || property.type.toLowerCase() === propertyType
    
    return matchesSearch && matchesPrice && matchesBedrooms && matchesType
  })

  const propertyTypes = ['all', ...new Set(properties.map(p => p.type.toLowerCase()))]

  const resetFilters = () => {
    setSearchQuery('')
    setPriceRange([0, 10000000])
    setBedrooms(0)
    setPropertyType('all')
  }

  return (
    <div className="bg-background">
      <div className="max-w-7xl mx-auto px-6 py-12 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            Our <span className="text-secondary">Properties</span>
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Browse our exclusive collection of premium properties
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <MagnifyingGlassIcon className="h-5 w-5 text-muted-foreground" />
              </div>
              <input
                type="text"
                className="block w-full rounded-md border border-input bg-transparent py-2 pl-10 pr-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2"
                placeholder="Search by location or property name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button
              variant="outline"
              className="flex items-center gap-x-1"
              onClick={() => setShowFilters(!showFilters)}
            >
              <FunnelIcon className="h-4 w-4" />
              Filters
            </Button>
          </div>

          {/* Expanded Filters */}
          {showFilters && (
            <div className="mt-6 p-6 border border-input rounded-lg bg-primary/5">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-medium">Filters</h3>
                <button
                  onClick={resetFilters}
                  className="text-sm text-secondary hover:text-secondary-foreground flex items-center gap-x-1"
                >
                  <XMarkIcon className="h-4 w-4" />
                  Reset all
                </button>
              </div>

              <div className="space-y-6">
                {/* Price Range Filter */}
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">
                    Price Range: ${priceRange[0].toLocaleString()} - ${priceRange[1].toLocaleString()}
                  </label>
                  <Slider
                    min={0}
                    max={10000000}
                    step={100000}
                    value={priceRange}
                    onValueChange={setPriceRange}
                    className="w-full"
                  />
                </div>

                {/* Bedrooms Filter */}
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">
                    Bedrooms: {bedrooms === 0 ? 'Any' : `${bedrooms}+`}
                  </label>
                  <div className="flex gap-2">
                    {[0, 1, 2, 3, 4, 5].map((num) => (
                      <button
                        key={num}
                        onClick={() => setBedrooms(num)}
                        className={`px-3 py-1 rounded-full text-sm ${
                          bedrooms === num
                            ? 'bg-secondary text-primary'
                            : 'bg-primary/10 text-primary hover:bg-primary/20'
                        }`}
                      >
                        {num === 0 ? 'Any' : `${num}+`}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Property Type Filter */}
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-2">
                    Property Type
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {propertyTypes.map((type) => (
                      <button
                        key={type}
                        onClick={() => setPropertyType(type)}
                        className={`px-3 py-1 rounded-full text-sm capitalize ${
                          propertyType === type
                            ? 'bg-secondary text-primary'
                            : 'bg-primary/10 text-primary hover:bg-primary/20'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Property Grid */}
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <h3 className="text-lg font-medium text-primary">No properties found</h3>
            <p className="mt-2 text-muted-foreground">
              Try adjusting your search or filter criteria
            </p>
            <Button
              variant="ghost"
              className="mt-4"
              onClick={resetFilters}
            >
              Reset all filters
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}