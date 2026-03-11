import type { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { locations } from '@/lib/data/locations'
import { MapPin, Phone, Clock, ChevronRight, Home, Check } from 'lucide-react'
import WhatsAppButton from '@/components/shared/WhatsAppButton'

export const metadata: Metadata = {
  title: 'Lab Locations – Bihar Sharif & Madhubani | MedRelief Diagnostic',
  description: 'Find MedRelief Diagnostic labs in Bihar Sharif and Madhubani. View addresses, timings, and facilities.',
}

export default function LocationsPage() {
  return (
    <>
      <div className="bg-brand-dark py-10">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl font-bold text-white mb-2">Our Locations</h1>
          <p className="text-gray-400">MedRelief Diagnostic centers in Bihar Sharif and Madhubani</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {locations.map((loc) => (
            <div key={loc.id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow">
              <div className="bg-brand-blue-light p-5 border-b border-gray-200">
                <h2 className="text-xl font-bold text-brand-blue mb-1">{loc.city}</h2>
                <p className="text-sm text-gray-600 flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-brand-blue mt-0.5 shrink-0" />
                  {loc.address}
                </p>
                <p className="text-xs text-gray-500 mt-1 ml-6">Near: {loc.landmark}</p>
              </div>

              <div className="p-5 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="text-xs text-gray-500 mb-1 font-medium uppercase tracking-wide">Hours</div>
                    <div className="text-sm text-gray-700">
                      <div>Mon–Fri: {loc.hours.weekdays}</div>
                      <div>Sat: {loc.hours.saturday}</div>
                      <div>Sun: {loc.hours.sunday}</div>
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1 font-medium uppercase tracking-wide">Contact</div>
                    {loc.phone.map((p) => (
                      <a key={p} href={`tel:${p.replace(/\s/g, '')}`} className="block text-sm text-brand-blue hover:underline font-medium">
                        {p}
                      </a>
                    ))}
                    <a href={`mailto:${loc.email}`} className="text-xs text-gray-500 hover:text-gray-700 mt-0.5 block">{loc.email}</a>
                  </div>
                </div>

                <div>
                  <div className="text-xs text-gray-500 mb-2 font-medium uppercase tracking-wide">Facilities</div>
                  <div className="grid grid-cols-1 gap-1">
                    {loc.facilities.slice(0, 4).map((f) => (
                      <div key={f} className="flex items-center gap-2 text-xs text-gray-600">
                        <Check className="h-3.5 w-3.5 text-brand-green shrink-0" />
                        {f}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <a href={loc.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
                    <Button variant="outline" className="w-full border-brand-blue text-brand-blue hover:bg-brand-blue-light gap-2 text-sm">
                      <MapPin className="h-4 w-4" /> Get Directions
                    </Button>
                  </a>
                  <Link href={`/locations/${loc.slug}`} className="flex-1">
                    <Button className="w-full bg-brand-blue hover:bg-blue-800 text-white gap-2 text-sm">
                      View Details <ChevronRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <WhatsAppButton />
    </>
  )
}
