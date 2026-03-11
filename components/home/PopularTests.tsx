'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { FlaskConical, Clock, ChevronRight } from 'lucide-react'
import { getPopularTests } from '@/lib/data/tests'
import { formatPrice, getDiscount } from '@/lib/utils'

const cities = ['Bihar Sharif', 'Madhubani']

export default function PopularTests() {
  const [selectedCity, setSelectedCity] = useState('Bihar Sharif')
  const popularTests = getPopularTests().filter((t) => t.cities.includes(selectedCity))

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-brand-dark">Popular Tests</h2>
            <p className="text-gray-500 mt-1">Most booked tests by patients near you</p>
          </div>
          <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg">
            {cities.map((city) => (
              <button
                key={city}
                onClick={() => setSelectedCity(city)}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  selectedCity === city
                    ? 'bg-white text-brand-blue shadow-sm'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                {city}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {popularTests.map((test) => {
            const discount = getDiscount(test.price, test.discountedPrice)
            return (
              <div key={test.id} className="border border-gray-200 rounded-xl p-4 hover:border-brand-blue hover:shadow-md transition-all group">
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 rounded-lg bg-brand-blue-light flex items-center justify-center">
                    <FlaskConical className="h-5 w-5 text-brand-blue" />
                  </div>
                  <Badge className="bg-green-100 text-green-700 border-0 text-xs">
                    {discount}% off
                  </Badge>
                </div>
                <h3 className="font-semibold text-gray-800 text-sm mb-1 leading-tight">{test.name}</h3>
                <p className="text-xs text-gray-500 mb-2">{test.parameters.length} Parameters</p>
                <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-3">
                  <Clock className="h-3.5 w-3.5" />
                  {test.tat}
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-lg font-bold text-brand-blue">{formatPrice(test.discountedPrice)}</span>
                    <span className="text-xs text-gray-400 line-through ml-1.5">{formatPrice(test.price)}</span>
                  </div>
                  <Link href={`/booking?test=${test.slug}`}>
                    <Button size="sm" className="bg-brand-blue hover:bg-blue-800 text-white text-xs h-8 px-3">
                      Book
                    </Button>
                  </Link>
                </div>
              </div>
            )
          })}
        </div>

        <div className="text-center mt-8">
          <Link href="/tests">
            <Button variant="outline" className="border-brand-blue text-brand-blue hover:bg-brand-blue-light gap-2">
              View All Tests
              <ChevronRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
