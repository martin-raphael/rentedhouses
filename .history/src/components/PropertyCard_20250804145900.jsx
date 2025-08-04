'use client'

import Link from 'next/link'
import { HeartIcon, ArrowsPointingOutIcon } from '@heroicons/react/24/outline'
import { motion } from 'framer-motion'

export function PropertyCard({ property }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="group relative text-gray-800 overflow-hidden rounded-xl bg-white shadow-lg ring-1 ring-gray-900/5 transition-all duration-300 hover:shadow-xl"
    >
      <div className="relative h-60 overflow-hidden">
        <img
          src={property.imageUrl}
          alt={property.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
        <div className="absolute top-4 right-4 flex space-x-2">
          <button className="rounded-full bg-white/20 p-2 backdrop-blur-sm hover:bg-white/30 transition-colors">
            <HeartIcon className="h-5 w-5 text-white" />
          </button>
          <button className="rounded-full bg-white/20 p-2 backdrop-blur-sm hover:bg-white/30 transition-colors">
            <ArrowsPointingOutIcon className="h-5 w-5 text-white" />
          </button>
        </div>
        <span className="absolute bottom-4 left-4 rounded-full bg-secondary px-3 py-1 text-sm font-medium text-primary">
          {property.type}
        </span>
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-primary">{property.title}</h3>
          <p className="text-lg font-bold text-secondary">{property.price}</p>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">{property.address}</p>
        <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">
          <div className="flex space-x-4">
            <span className="flex items-center text-sm text-muted-foreground">
              <BedIcon className="mr-1 h-4 w-4" />
              {property.bedrooms}
            </span>
            <span className="flex items-center text-sm text-muted-foreground">
              <BathIcon className="mr-1 h-4 w-4" />
              {property.bathrooms}
            </span>
            <span className="flex items-center text-sm text-muted-foreground">
              <RulerIcon className="mr-1 h-4 w-4" />
              {property.area}
            </span>
          </div>
          <Link
            href={`/properties/${property.id}`}
            className="text-sm font-medium text-secondary hover:text-secondary-foreground transition-colors"
          >
            View details
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

function BedIcon(props) {
  return (
    <svg {...props} viewBox="0 0 20 20" fill="currentColor">
      <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
    </svg>
  )
}

function BathIcon(props) {
  return (
    <svg {...props} viewBox="0 0 20 20" fill="currentColor">
      <path
        fillRule="evenodd"
        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z"
        clipRule="evenodd"
      />
    </svg>
  )
}

function RulerIcon(props) {
  return (
    <svg {...props} viewBox="0 0 20 20" fill="currentColor">
      <path
        fillRule="evenodd"
        d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
        clipRule="evenodd"
      />
    </svg>
  )
}