import type { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { tests } from '@/lib/data/tests'
import { packages } from '@/lib/data/packages'
import { formatPrice, getDiscount } from '@/lib/utils'
import { MapPin, Phone, Clock, FlaskConical, Package, Check, ChevronRight, Star } from 'lucide-react'
import WhatsAppButton from '@/components/shared/WhatsAppButton'

export const metadata: Metadata = {
  title: 'Diagnostic Lab in Bihar Sharif – Blood Tests & Health Packages | MedRelief',
  description: 'Looking for diagnostic lab in Bihar Sharif? MedRelief offers 200+ blood tests, full body checkup, home sample collection. Book online. Station Road, Bihar Sharif.',
  keywords: ['diagnostic lab bihar sharif', 'blood test bihar sharif', 'full body checkup bihar sharif', 'thyroid test bihar sharif', 'home sample collection bihar sharif'],
}

const biharSharifTests = tests.filter((t) => t.cities.includes('Bihar Sharif')).slice(0, 8)
const biharSharifPackages = packages.slice(0, 4)

export default function BiharSharifPage() {
  return (
    <>
      <div className="bg-gradient-to-br from-brand-blue via-blue-700 to-blue-800 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <Badge className="bg-white/20 text-white border-0 mb-3">Bihar Sharif</Badge>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            Diagnostic Lab in Bihar Sharif
          </h1>
          <p className="text-blue-200 max-w-xl mb-6">
            Accurate blood tests, health packages, and home sample collection in Bihar Sharif. Trusted by 30,000+ patients. Reports ready same day.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/booking">
              <Button className="bg-white text-brand-blue hover:bg-blue-50 gap-2 h-11">
                Book a Test
              </Button>
            </Link>
            <Link href="/home-collection">
              <Button variant="outline" className="border-white text-white hover:bg-white/10 gap-2 h-11">
                Home Collection
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10 space-y-12">
        {/* Location info */}
        <div className="bg-brand-blue-light border border-blue-200 rounded-2xl p-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-brand-blue mt-0.5 shrink-0" />
              <div>
                <div className="font-semibold text-gray-800 mb-0.5">Address</div>
                <div className="text-sm text-gray-600">Station Road, Near Nalanda Medical College, Bihar Sharif, Nalanda – 803101</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="h-5 w-5 text-brand-blue mt-0.5 shrink-0" />
              <div>
                <div className="font-semibold text-gray-800 mb-0.5">Hours</div>
                <div className="text-sm text-gray-600">Mon–Sat: 6:00 AM – 8:00 PM<br />Sun: 7 AM – 12 PM (Urgent)</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="h-5 w-5 text-brand-blue mt-0.5 shrink-0" />
              <div>
                <div className="font-semibold text-gray-800 mb-0.5">Contact</div>
                <a href="tel:+919876543210" className="text-sm text-brand-blue hover:underline font-medium block">+91 98765 43210</a>
                <a href="tel:+916112234567" className="text-sm text-brand-blue hover:underline block">06112 234567</a>
              </div>
            </div>
          </div>
        </div>

        {/* Popular tests */}
        <div>
          <div className="flex items-end justify-between mb-5">
            <div>
              <h2 className="text-xl font-bold text-brand-dark">Popular Tests in Bihar Sharif</h2>
              <p className="text-gray-500 text-sm mt-0.5">Most booked by patients near you</p>
            </div>
            <Link href="/tests">
              <Button variant="outline" size="sm" className="border-brand-blue text-brand-blue hover:bg-brand-blue-light gap-1">
                View All <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {biharSharifTests.map((test) => {
              const discount = getDiscount(test.price, test.discountedPrice)
              return (
                <Link key={test.id} href={`/tests/${test.slug}`}>
                  <div className="bg-white border border-gray-200 rounded-xl p-4 hover:border-brand-blue hover:shadow-md transition-all h-full">
                    <FlaskConical className="h-5 w-5 text-brand-blue mb-2" />
                    <div className="text-sm font-semibold text-gray-800 mb-1 leading-tight">{test.name}</div>
                    <div className="text-brand-blue font-bold">{formatPrice(test.discountedPrice)}</div>
                    <div className="text-xs text-gray-400 line-through">{formatPrice(test.price)}</div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>

        {/* Packages */}
        <div>
          <div className="flex items-end justify-between mb-5">
            <div>
              <h2 className="text-xl font-bold text-brand-dark">Health Packages</h2>
              <p className="text-gray-500 text-sm mt-0.5">Comprehensive bundles at the best prices</p>
            </div>
            <Link href="/packages">
              <Button variant="outline" size="sm" className="border-brand-green text-brand-green hover:bg-brand-green-light gap-1">
                View All <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {biharSharifPackages.map((pkg) => (
              <Link key={pkg.id} href={`/packages/${pkg.slug}`}>
                <div className="bg-white border border-gray-200 rounded-xl p-4 hover:border-brand-green hover:shadow-md transition-all h-full">
                  <Package className="h-5 w-5 text-brand-green mb-2" />
                  <div className="text-sm font-semibold text-gray-800 mb-1 leading-tight">{pkg.name}</div>
                  <div className="text-xs text-gray-500 mb-2">{pkg.testCount} tests</div>
                  <div className="text-brand-green font-bold">{formatPrice(pkg.discountedPrice)}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Why trust */}
        <div className="bg-gray-50 rounded-2xl p-6">
          <h2 className="text-xl font-bold text-brand-dark mb-4">Why Patients in Bihar Sharif Trust MedRelief</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              'Over 30,000 patients served in Nalanda district',
              'Reports reviewed by MD Pathologists',
              'Home collection from 6 AM across Bihar Sharif',
              'Results available same day on patient portal',
              'Prices up to 40% lower than MRP',
              'Walk-in available Mon–Sat, 6 AM–8 PM',
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm text-gray-600">
                <Check className="h-4 w-4 text-brand-green shrink-0" />
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Semantic SEO content */}
        <div className="prose prose-sm max-w-none text-gray-500">
          <h2 className="text-base font-semibold text-gray-700">Diagnostic Lab in Bihar Sharif – MedRelief</h2>
          <p>
            Looking for a reliable diagnostic lab in Bihar Sharif? MedRelief Diagnostic, located on Station Road near Nalanda Medical College, offers over 200 blood tests and health packages at transparent, affordable prices. Whether you need a thyroid test, full body checkup, HbA1c for diabetes monitoring, or a CBC — our experienced team delivers accurate results with a fast turnaround time.
          </p>
          <p>
            We offer home blood sample collection across Bihar Sharif city and surrounding areas including Rajgir, Asthawan, Nalanda, and Hilsa. Our trained phlebotomists visit between 6–10 AM with sterile, single-use equipment.
          </p>
          <p>
            Search terms: diagnostic centre Bihar Sharif, blood test Bihar Sharif, thyroid test price Bihar Sharif, full body checkup Bihar Sharif, pathology lab Bihar Sharif, best lab Bihar Sharif Nalanda.
          </p>
        </div>
      </div>
      <WhatsAppButton />
    </>
  )
}
