import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { locations, getLocationBySlug } from '@/lib/data/locations'
import { MapPin, Phone, Clock, Check, Home, Mail, ChevronRight } from 'lucide-react'
import WhatsAppButton from '@/components/shared/WhatsAppButton'

type Props = { params: Promise<{ city: string }> }

export async function generateStaticParams() {
  return locations.map((l) => ({ city: l.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city } = await params
  const loc = getLocationBySlug(city)
  if (!loc) return {}
  return {
    title: `Diagnostic Lab in ${loc.city} | MedRelief Diagnostic`,
    description: `MedRelief Diagnostic in ${loc.city}. ${loc.address}. Hours: ${loc.hours.weekdays}. Call ${loc.phone[0]}. Book tests online.`,
  }
}

export default async function LocationDetailPage({ params }: Props) {
  const { city } = await params
  const loc = getLocationBySlug(city)
  if (!loc) notFound()

  return (
    <>
      <div className="bg-gray-50 border-b border-gray-200 py-3">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-brand-blue">Home</Link>
          <ChevronRight className="h-4 w-4" />
          <Link href="/locations" className="hover:text-brand-blue">Locations</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-gray-700">{loc.city}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-brand-dark mb-1">{loc.name}</h1>
              <p className="text-gray-500 flex items-start gap-2">
                <MapPin className="h-4 w-4 text-brand-blue mt-1 shrink-0" />
                {loc.address}
              </p>
              <p className="text-sm text-gray-400 mt-1 ml-6">Landmark: {loc.landmark}</p>
            </div>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm h-64 bg-gray-100 flex items-center justify-center">
              <div className="text-center text-gray-500 p-6">
                <MapPin className="h-10 w-10 mx-auto mb-2 text-brand-blue" />
                <p className="font-medium text-gray-700">{loc.city} Lab</p>
                <p className="text-sm">{loc.address}</p>
                <a href={loc.googleMapsUrl} target="_blank" rel="noopener noreferrer">
                  <Button className="mt-3 bg-brand-blue hover:bg-blue-800 text-white text-sm gap-2">
                    Open in Google Maps
                  </Button>
                </a>
              </div>
            </div>

            {/* Timings */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5">
              <h2 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Clock className="h-5 w-5 text-brand-blue" />
                Lab Hours
              </h2>
              <div className="space-y-2">
                {[
                  { day: 'Monday – Friday', time: loc.hours.weekdays },
                  { day: 'Saturday', time: loc.hours.saturday },
                  { day: 'Sunday', time: loc.hours.sunday },
                  { day: 'Home Collection', time: loc.homeCollectionHours },
                ].map((h) => (
                  <div key={h.day} className="flex justify-between text-sm py-2 border-b border-gray-50 last:border-0">
                    <span className="text-gray-600">{h.day}</span>
                    <span className="font-medium text-gray-800">{h.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Facilities */}
            <div>
              <h2 className="font-semibold text-gray-800 mb-3">Facilities Available</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {loc.facilities.map((f) => (
                  <div key={f} className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 rounded-lg p-2.5">
                    <Check className="h-4 w-4 text-brand-green shrink-0" />
                    {f}
                  </div>
                ))}
              </div>
            </div>

            {/* Home collection areas */}
            <div className="bg-brand-green-light border border-green-200 rounded-2xl p-5">
              <h2 className="font-semibold text-brand-green mb-3 flex items-center gap-2">
                <Home className="h-5 w-5" />
                Home Collection Areas ({loc.city})
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {loc.homeCollectionAreas.map((area) => (
                  <div key={area} className="flex items-center gap-1.5 text-sm text-gray-700">
                    <Check className="h-3.5 w-3.5 text-brand-green shrink-0" />
                    {area}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
              <h3 className="font-semibold text-gray-800 mb-4">Contact Us</h3>
              <div className="space-y-3">
                {loc.phone.map((p) => (
                  <a key={p} href={`tel:${p.replace(/\s/g, '')}`} className="flex items-center gap-3 text-sm hover:text-brand-blue transition-colors">
                    <Phone className="h-4 w-4 text-brand-blue" />
                    {p}
                  </a>
                ))}
                <a href={`mailto:${loc.email}`} className="flex items-center gap-3 text-sm hover:text-brand-blue transition-colors">
                  <Mail className="h-4 w-4 text-brand-blue" />
                  {loc.email}
                </a>
              </div>
            </div>

            <Link href="/booking">
              <Button className="w-full bg-brand-blue hover:bg-blue-800 text-white h-11">
                Book a Test Here
              </Button>
            </Link>
            <Link href="/home-collection">
              <Button variant="outline" className="w-full border-brand-green text-brand-green hover:bg-brand-green-light h-11">
                Book Home Collection
              </Button>
            </Link>
            <Link href="/tests">
              <Button variant="outline" className="w-full border-gray-300 text-gray-600 h-11">
                Browse All Tests
              </Button>
            </Link>
          </div>
        </div>
      </div>
      <WhatsAppButton />
    </>
  )
}
