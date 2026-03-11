'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { packages, packageCategories } from '@/lib/data/packages'
import { formatPrice, getDiscount } from '@/lib/utils'
import { Package, Check, Clock, ChevronRight } from 'lucide-react'
import WhatsAppButton from '@/components/shared/WhatsAppButton'

export default function PackagesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filtered = packages.filter(
    (p) => selectedCategory === 'All' || p.category === selectedCategory
  )

  return (
    <>
      <div className="bg-brand-green py-10">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl font-bold text-white mb-2">Health Packages</h1>
          <p className="text-green-100">Comprehensive test bundles at up to 40% off. Designed for every health need.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Category filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {packageCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === cat
                  ? 'bg-brand-green text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-brand-green-light hover:text-brand-green'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((pkg) => {
            const discount = getDiscount(pkg.price, pkg.discountedPrice)
            return (
              <div key={pkg.id} className={`border-2 rounded-2xl p-5 bg-white hover:shadow-lg transition-all relative ${pkg.popular ? 'border-brand-green' : 'border-gray-200'}`}>
                {pkg.badge && (
                  <div className="absolute -top-3 left-4 bg-brand-green text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {pkg.badge}
                  </div>
                )}
                <div className="flex items-start justify-between mb-3">
                  <div className="w-11 h-11 rounded-xl bg-brand-green-light flex items-center justify-center">
                    <Package className="h-6 w-6 text-brand-green" />
                  </div>
                  <Badge className="bg-green-100 text-green-700 border-0">{discount}% off</Badge>
                </div>

                <h3 className="font-bold text-gray-800 mb-1">{pkg.name}</h3>
                <p className="text-xs text-gray-500 mb-3">{pkg.testCount} Tests Included</p>

                {/* Key inclusions */}
                <div className="space-y-1.5 mb-4">
                  {pkg.keyInclusions.slice(0, 4).map((inc) => (
                    <div key={inc} className="flex items-center gap-2 text-xs text-gray-600">
                      <Check className="h-3.5 w-3.5 text-brand-green shrink-0" />
                      {inc}
                    </div>
                  ))}
                  {pkg.keyInclusions.length > 4 && (
                    <div className="text-xs text-brand-green font-medium">
                      +{pkg.keyInclusions.length - 4} more
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-4">
                  <Clock className="h-3.5 w-3.5" />
                  {pkg.tat} · {pkg.fasting ? `Fasting ${pkg.fastingHours}h required` : 'No fasting'}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <div>
                    <span className="text-2xl font-bold text-brand-green">{formatPrice(pkg.discountedPrice)}</span>
                    <span className="text-sm text-gray-400 line-through ml-2">{formatPrice(pkg.price)}</span>
                  </div>
                  <div className="flex gap-2">
                    <Link href={`/packages/${pkg.slug}`}>
                      <Button variant="outline" size="sm" className="border-brand-green text-brand-green hover:bg-brand-green-light text-xs">
                        Details
                      </Button>
                    </Link>
                    <Link href={`/booking?package=${pkg.slug}`}>
                      <Button size="sm" className="bg-brand-green hover:bg-green-700 text-white text-xs">
                        Book
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
      <WhatsAppButton />
    </>
  )
}
