'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { Search, X, FlaskConical } from 'lucide-react'
import { tests } from '@/lib/data/tests'

export default function GlobalSearchBar() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<typeof tests>([])
  const [open, setOpen] = useState(false)
  const router = useRouter()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (query.length < 2) {
      setResults([])
      setOpen(false)
      return
    }
    const q = query.toLowerCase()
    const filtered = tests.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.code.toLowerCase().includes(q)
    ).slice(0, 6)
    setResults(filtered)
    setOpen(filtered.length > 0)
  }, [query])

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  function handleSelect(slug: string) {
    setQuery('')
    setOpen(false)
    router.push(`/tests/${slug}`)
  }

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    if (query.trim()) {
      router.push(`/tests?search=${encodeURIComponent(query)}`)
      setOpen(false)
    }
  }

  return (
    <section className="bg-white py-8 border-b border-gray-100">
      <div className="max-w-3xl mx-auto px-4">
        <p className="text-center text-sm text-gray-500 mb-3 font-medium uppercase tracking-wide">Search 200+ Tests & Packages</p>
        <div ref={ref} className="relative">
          <form onSubmit={handleSearch}>
            <div className="flex items-center gap-3 bg-white border-2 border-brand-blue rounded-xl px-4 py-3 shadow-lg focus-within:border-blue-600 transition-colors">
              <Search className="h-5 w-5 text-brand-blue shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by test name, e.g. Thyroid, CBC, Vitamin D..."
                className="flex-1 outline-none text-gray-800 placeholder-gray-400 text-base bg-transparent"
                onFocus={() => query.length >= 2 && setOpen(true)}
              />
              {query && (
                <button
                  type="button"
                  onClick={() => { setQuery(''); setOpen(false) }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
              <button
                type="submit"
                className="bg-brand-blue text-white px-4 py-1.5 rounded-lg text-sm font-medium hover:bg-blue-800 transition-colors"
              >
                Search
              </button>
            </div>
          </form>

          {/* Dropdown results */}
          {open && results.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-50 overflow-hidden">
              {results.map((test) => (
                <button
                  key={test.id}
                  onClick={() => handleSelect(test.slug)}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-brand-blue-light transition-colors text-left border-b border-gray-50 last:border-0"
                >
                  <div className="w-8 h-8 rounded-lg bg-brand-blue-light flex items-center justify-center shrink-0">
                    <FlaskConical className="h-4 w-4 text-brand-blue" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-gray-800 truncate">{test.name}</div>
                    <div className="text-xs text-gray-500">{test.category} · ₹{test.discountedPrice}</div>
                  </div>
                </button>
              ))}
              <button
                onClick={() => router.push(`/tests?search=${encodeURIComponent(query)}`)}
                className="w-full px-4 py-3 text-sm text-brand-blue font-medium hover:bg-brand-blue-light flex items-center gap-2"
              >
                <Search className="h-4 w-4" />
                See all results for "{query}"
              </button>
            </div>
          )}
        </div>

        {/* Popular quick-links */}
        <div className="flex flex-wrap items-center gap-2 mt-3 justify-center">
          <span className="text-xs text-gray-400">Popular:</span>
          {['CBC', 'Thyroid', 'HbA1c', 'Vitamin D', 'Lipid Profile', 'Dengue'].map((term) => (
            <button
              key={term}
              onClick={() => {
                setQuery(term)
                router.push(`/tests?search=${encodeURIComponent(term)}`)
              }}
              className="text-xs bg-gray-100 hover:bg-brand-blue-light hover:text-brand-blue text-gray-600 px-3 py-1 rounded-full transition-colors"
            >
              {term}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
