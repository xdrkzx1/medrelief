import type { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { tests } from '@/lib/data/tests'
import { packages } from '@/lib/data/packages'
import { formatPrice, getDiscount } from '@/lib/utils'
import { MapPin, Phone, Clock, FlaskConical, Package, Check, ChevronRight } from 'lucide-react'
import WhatsAppButton from '@/components/shared/WhatsAppButton'

export const metadata: Metadata = {
  title: 'Diagnostic Lab in Madhubani – Blood Tests & Health Packages | MedRelief',
  description: 'Diagnostic lab in Madhubani. Blood tests, thyroid, diabetes, full body checkup packages at affordable prices. Home sample collection available. Nehru Chowk, Madhubani.',
  keywords: ['diagnostic lab madhubani', 'blood test madhubani', 'full body checkup madhubani', 'thyroid test madhubani', 'home collection madhubani'],
}

const madhubaniTests = tests.filter((t) => t.cities.includes('Madhubani')).slice(0, 8)
const madhubaniPackages = packages.slice(0, 4)

export default function MadhubaniPage() {
  return (
    <>
      <div className="bg-gradient-to-br from-brand-green via-green-600 to-green-700 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <Badge className="bg-white/20 text-white border-0 mb-3">Madhubani</Badge>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            Diagnostic Lab in Madhubani
          </h1>
          <p className="text-green-100 max-w-xl mb-6">
            Trusted diagnostic services for Madhubani and surrounding areas. Home collection, same-day reports, expert pathologists.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/booking">
              <Button className="bg-white text-brand-green hover:bg-green-50 gap-2 h-11">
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
        <div className="bg-brand-green-light border border-green-200 rounded-2xl p-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-brand-green mt-0.5 shrink-0" />
              <div>
                <div className="font-semibold text-gray-800 mb-0.5">Address</div>
                <div className="text-sm text-gray-600">Nehru Chowk, Near District Hospital, Madhubani – 847211</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="h-5 w-5 text-brand-green mt-0.5 shrink-0" />
              <div>
                <div className="font-semibold text-gray-800 mb-0.5">Hours</div>
                <div className="text-sm text-gray-600">Mon–Sat: 6:00 AM – 7:00 PM<br />Sunday: Closed</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="h-5 w-5 text-brand-green mt-0.5 shrink-0" />
              <div>
                <div className="font-semibold text-gray-800 mb-0.5">Contact</div>
                <a href="tel:+919876543211" className="text-sm text-brand-green hover:underline font-medium block">+91 98765 43211</a>
                <a href="tel:+916276234567" className="text-sm text-brand-green hover:underline block">06276 234567</a>
              </div>
            </div>
          </div>
        </div>

        {/* Popular tests */}
        <div>
          <div className="flex items-end justify-between mb-5">
            <div>
              <h2 className="text-xl font-bold text-brand-dark">Popular Tests in Madhubani</h2>
              <p className="text-gray-500 text-sm mt-0.5">Most booked by patients near you</p>
            </div>
            <Link href="/tests">
              <Button variant="outline" size="sm" className="border-brand-blue text-brand-blue gap-1">
                View All <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {madhubaniTests.map((test) => (
              <Link key={test.id} href={`/tests/${test.slug}`}>
                <div className="bg-white border border-gray-200 rounded-xl p-4 hover:border-brand-blue hover:shadow-md transition-all h-full">
                  <FlaskConical className="h-5 w-5 text-brand-blue mb-2" />
                  <div className="text-sm font-semibold text-gray-800 mb-1 leading-tight">{test.name}</div>
                  <div className="text-brand-blue font-bold">{formatPrice(test.discountedPrice)}</div>
                  <div className="text-xs text-gray-400 line-through">{formatPrice(test.price)}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Packages */}
        <div>
          <div className="flex items-end justify-between mb-5">
            <div>
              <h2 className="text-xl font-bold text-brand-dark">Health Packages</h2>
              <p className="text-gray-500 text-sm mt-0.5">Comprehensive bundles at best prices</p>
            </div>
            <Link href="/packages">
              <Button variant="outline" size="sm" className="border-brand-green text-brand-green gap-1">
                View All <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {madhubaniPackages.map((pkg) => (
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

        {/* Trust */}
        <div className="bg-gray-50 rounded-2xl p-6">
          <h2 className="text-xl font-bold text-brand-dark mb-4">Why Patients in Madhubani Trust MedRelief</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              'Serving Madhubani and surrounding areas for years',
              'Reports reviewed by qualified MD Pathologists',
              'Home collection from 6 AM across Madhubani',
              'Download your reports online same day',
              'Affordable pricing — up to 40% below MRP',
              'Walk-in available Mon–Sat, 6 AM–7 PM',
            ].map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm text-gray-600">
                <Check className="h-4 w-4 text-brand-green shrink-0" />
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="prose prose-sm max-w-none text-gray-500">
          <h2 className="text-base font-semibold text-gray-700">Diagnostic Lab in Madhubani – MedRelief</h2>
          <p>
            MedRelief Diagnostic in Madhubani is located at Nehru Chowk near District Hospital. We offer 200+ blood tests including CBC, thyroid profile, HbA1c, lipid panel, kidney and liver function tests, Dengue NS1, and more — at affordable prices with same-day reports.
          </p>
          <p>
            Home blood sample collection is available across Madhubani city, Jainagar, Jhanjharpur, Benipatti, Phulparas, and Bisfi. Book online or call us to confirm your area.
          </p>
        </div>
      </div>
      <WhatsAppButton />
    </>
  )
}
