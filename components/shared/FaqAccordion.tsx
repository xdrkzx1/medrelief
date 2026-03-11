'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

type FaqItem = { q: string; a: string }

export default function FaqAccordion({ faqs }: { faqs: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="space-y-2">
      {faqs.map((faq, i) => (
        <div
          key={i}
          className={`bg-white border rounded-xl overflow-hidden transition-colors ${openIndex === i ? 'border-brand-blue' : 'border-gray-200'}`}
        >
          <button
            className="w-full flex items-center justify-between px-4 py-3 text-left text-sm font-medium text-gray-800 hover:bg-gray-50 transition-colors"
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
          >
            <span>{faq.q}</span>
            {openIndex === i ? (
              <ChevronUp className="h-4 w-4 text-brand-blue shrink-0 ml-3" />
            ) : (
              <ChevronDown className="h-4 w-4 text-gray-400 shrink-0 ml-3" />
            )}
          </button>
          {openIndex === i && (
            <div className="px-4 pb-4 text-sm text-gray-500 leading-relaxed">
              {faq.a}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
