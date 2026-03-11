'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { tests, categories, type Test } from '@/lib/data/tests'
import { formatPrice, getDiscount } from '@/lib/utils'
import { Search, FlaskConical, Clock, Filter, SlidersHorizontal } from 'lucide-react'
import WhatsAppButton from '@/components/shared/WhatsAppButton'

type SortKey = 'popular' | 'price-asc' | 'price-desc' | 'name'

function TestsContent() {
  const searchParams = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('search') || '')
  const [category, setCategory] = useState('All')
  const [sortBy, setSortBy] = useState<SortKey>('popular')
  const [fastingFilter, setFastingFilter] = useState<'all' | 'fasting' | 'no-fasting'>('all')

  const filtered = tests
    .filter((t) => {
      const matchQuery =
        !query ||
        t.name.toLowerCase().includes(query.toLowerCase()) ||
        t.category.toLowerCase().includes(query.toLowerCase()) ||
        t.code.toLowerCase().includes(query.toLowerCase())
      const matchCategory = category === 'All' || t.category === category
      const matchFasting =
        fastingFilter === 'all' ||
        (fastingFilter === 'fasting' && t.fasting) ||
        (fastingFilter === 'no-fasting' && !t.fasting)
      return matchQuery && matchCategory && matchFasting
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.discountedPrice - b.discountedPrice
      if (sortBy === 'price-desc') return b.discountedPrice - a.discountedPrice
      if (sortBy === 'name') return a.name.localeCompare(b.name)
      return (b.popular ? 1 : 0) - (a.popular ? 1 : 0)
    })

  return (
    <>
      <div className="bg-brand-blue py-10">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl font-bold text-white mb-2">Tests &amp; Profiles</h1>
          <p className="text-blue-200">Browse 200+ diagnostic tests. Transparent prices, fast reports.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Search + Filters */}
        <div className="bg-white rounded-2xl border border-gray-200 p-4 mb-6 space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search tests by name, category, or code..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-9"
            />
          </div>

          {/* Category filters */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  category === cat
                    ? 'bg-brand-blue text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-brand-blue-light hover:text-brand-blue'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort + Fasting filter */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-gray-500" />
              <span className="text-sm text-gray-500">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortKey)}
                className="text-sm border border-gray-200 rounded-lg px-2 py-1.5 bg-white focus:outline-none focus:border-brand-blue"
              >
                <option value="popular">Most Popular</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name">A to Z</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-gray-500" />
              <span className="text-sm text-gray-500">Fasting:</span>
              <select
                value={fastingFilter}
                onChange={(e) => setFastingFilter(e.target.value as 'all' | 'fasting' | 'no-fasting')}
                className="text-sm border border-gray-200 rounded-lg px-2 py-1.5 bg-white focus:outline-none focus:border-brand-blue"
              >
                <option value="all">All</option>
                <option value="fasting">Fasting Required</option>
                <option value="no-fasting">No Fasting</option>
              </select>
            </div>
            <span className="text-sm text-gray-400 ml-auto">{filtered.length} tests found</span>
          </div>
        </div>

        {/* Test Cards Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-gray-500">
            <FlaskConical className="h-12 w-12 mx-auto mb-3 text-gray-300" />
            <p>No tests found. Try a different search term or category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((test) => (
              <TestCard key={test.id} test={test} />
            ))}
          </div>
        )}
      </div>
      <WhatsAppButton />
    </>
  )
}

export default function TestsPage() {
  return (
    <Suspense fallback={<div className="text-center py-20 text-gray-400">Loading...</div>}>
      <TestsContent />
    </Suspense>
  )
}

function TestCard({ test }: { test: Test }) {
  const discount = getDiscount(test.price, test.discountedPrice)
  return (
    <div className="border border-gray-200 rounded-xl p-4 hover:border-brand-blue hover:shadow-md transition-all bg-white">
      <div className="flex items-start justify-between mb-3">
        <div className="w-10 h-10 rounded-lg bg-brand-blue-light flex items-center justify-center">
          <FlaskConical className="h-5 w-5 text-brand-blue" />
        </div>
        <Badge className="bg-green-100 text-green-700 border-0 text-xs">
          {discount}% off
        </Badge>
      </div>
      <Link href={`/tests/${test.slug}`} className="block">
        <h3 className="font-semibold text-gray-800 text-sm mb-1 leading-tight hover:text-brand-blue transition-colors">
          {test.name}
        </h3>
      </Link>
      <p className="text-xs text-gray-500 mb-1.5">{test.parameters.length} Parameters · {test.sampleType}</p>
      <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-1">
        <Clock className="h-3.5 w-3.5" />
        {test.tat}
      </div>
      {test.fasting && (
        <div className="text-xs text-orange-600 bg-orange-50 px-2 py-0.5 rounded-full inline-block mb-2">
          Fasting {test.fastingHours}h required
        </div>
      )}
      <div className="flex items-center justify-between mt-3">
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
}
