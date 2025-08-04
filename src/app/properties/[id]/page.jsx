import { notFound } from 'next/navigation'
import { properties } from '@/constants'
import { Button } from '@/components/ui/Button'
import { ShareIcon, HeartIcon, ArrowLeftIcon } from '@heroicons/react/24/outline'
import { MapPinIcon, BuildingOfficeIcon, HomeModernIcon } from '@heroicons/react/24/solid'

export default function PropertyDetail({ params }) {
 // Ensure params is properly awaited/destructured
  const { id } = params;
  const property = properties.find(p => p.id === Number(id))

  if (!property) {
    notFound()
  }

  return (
    <div className="bg-background">
      <div className="max-w-7xl mx-auto px-6 py-12 lg:px-8">
        <div className="mb-8">
          <Button 
          variant="ghost" 
            className="flex items-center gap-x-1"
            asLink
            href="/properties">
            <ArrowLeftIcon className="h-4 w-4" />
            Back to properties
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-w-16 aspect-h-9 overflow-hidden rounded-xl">
              <img
                src={property.imageUrl}
                alt={property.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              {[1, 2, 3].map((item) => (
                <div key={item} className="aspect-square overflow-hidden rounded-lg">
                  <img
                    src={property.imageUrl}
                    alt={`${property.title} ${item}`}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Property Details */}
          <div>
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-3xl font-bold text-primary">{property.title}</h1>
                <div className="mt-2 flex items-center text-muted-foreground">
                  <MapPinIcon className="mr-1 h-4 w-4" />
                  <span>{property.address}</span>
                </div>
              </div>
              <div className="flex gap-x-2">
                <Button variant="ghost" size="icon">
                  <HeartIcon className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon">
                  <ShareIcon className="h-5 w-5" />
                </Button>
              </div>
            </div>

            <div className="mt-6">
              <span className="text-3xl font-bold text-secondary">{property.price}</span>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 rounded-xl bg-primary/5 p-6">
              <div className="flex flex-col items-center">
                <BuildingOfficeIcon className="h-6 w-6 text-secondary" />
                <span className="mt-2 text-sm text-muted-foreground">Bedrooms</span>
                <span className="font-medium">{property.bedrooms}</span>
              </div>
              <div className="flex flex-col items-center">
                <HomeModernIcon className="h-6 w-6 text-secondary" />
                <span className="mt-2 text-sm text-muted-foreground">Bathrooms</span>
                <span className="font-medium">{property.bathrooms}</span>
              </div>
              <div className="flex flex-col items-center">
                <svg
                  className="h-6 w-6 text-secondary"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span className="mt-2 text-sm text-muted-foreground">Area</span>
                <span className="font-medium">{property.area}</span>
              </div>
            </div>

            <div className="mt-8">
              <h2 className="text-xl font-semibold text-primary">Description</h2>
              <p className="mt-4 text-muted-foreground">{property.description}</p>
            </div>

            <div className="mt-8">
              <h2 className="text-xl font-semibold text-primary">Amenities</h2>
              <div className="mt-4 grid grid-cols-2 gap-4">
                {['Swimming Pool', 'Gym', 'Parking', 'Security', 'Garden', 'Smart Home'].map((amenity) => (
                  <div key={amenity} className="flex items-center">
                    <svg
                      className="mr-2 h-5 w-5 text-secondary"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <Button variant="secondary" className="w-full py-3 text-lg">
                Schedule a Viewing
              </Button>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-16">
          <h2 className="text-xl font-semibold text-primary">Location</h2>
          <div className="mt-6 aspect-w-16 aspect-h-9 overflow-hidden rounded-xl bg-gray-200">
            {/* Map integration would go here */}
            <div className="flex h-full items-center justify-center">
              <span className="text-muted-foreground">Map would be displayed here</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}