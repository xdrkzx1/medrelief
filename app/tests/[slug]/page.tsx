import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { tests, getTestBySlug } from '@/lib/data/tests'
import { formatPrice, getDiscount } from '@/lib/utils'
import { FlaskConical, Clock, Droplets, Check, ChevronRight, AlertCircle } from 'lucide-react'
import WhatsAppButton from '@/components/shared/WhatsAppButton'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return tests.map((t) => ({ slug: t.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const test = getTestBySlug(slug)
  if (!test) return {}
  return {
    title: `${test.name} – Price ₹${test.discountedPrice} | MedRelief Diagnostic`,
    description: `Book ${test.name} at ₹${test.discountedPrice} in Bihar Sharif & Madhubani. ${test.parameters.length} parameters. ${test.tat}. ${test.description}`,
  }
}

export default async function TestDetailPage({ params }: Props) {
  const { slug } = await params
  const test = getTestBySlug(slug)
  if (!test) notFound()

  const discount = getDiscount(test.price, test.discountedPrice)

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b border-gray-200 py-3">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-brand-blue">Home</Link>
          <ChevronRight className="h-4 w-4" />
          <Link href="/tests" className="hover:text-brand-blue">Tests</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-gray-700 truncate">{test.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <div className="flex flex-wrap items-start gap-3 mb-3">
                <Badge className="bg-brand-blue-light text-brand-blue border-0">{test.category}</Badge>
                <Badge className="bg-green-100 text-green-700 border-0">{discount}% OFF</Badge>
                {test.popular && (
                  <Badge className="bg-yellow-100 text-yellow-700 border-0">Popular</Badge>
                )}
              </div>
              <h1 className="text-2xl font-bold text-brand-dark mb-2">{test.name}</h1>
              <p className="text-xs text-gray-500 mb-4">Test Code: {test.code}</p>
              <p className="text-gray-600 leading-relaxed">{test.description}</p>
            </div>

            {/* Quick info grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-brand-blue-light rounded-xl p-3 text-center">
                <div className="text-xs text-gray-500 mb-1">Sample Type</div>
                <div className="text-sm font-semibold text-brand-blue leading-tight">{test.sampleType}</div>
              </div>
              <div className="bg-gray-50 rounded-xl p-3 text-center">
                <div className="text-xs text-gray-500 mb-1">Report TAT</div>
                <div className="flex items-center justify-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-brand-blue" />
                  <span className="text-sm font-semibold text-gray-700">{test.tat}</span>
                </div>
              </div>
              <div className={`rounded-xl p-3 text-center ${test.fasting ? 'bg-orange-50' : 'bg-green-50'}`}>
                <div className="text-xs text-gray-500 mb-1">Fasting</div>
                <div className={`text-sm font-semibold ${test.fasting ? 'text-orange-600' : 'text-green-600'}`}>
                  {test.fasting ? `${test.fastingHours}h required` : 'Not required'}
                </div>
              </div>
              <div className="bg-gray-50 rounded-xl p-3 text-center">
                <div className="text-xs text-gray-500 mb-1">Parameters</div>
                <div className="text-sm font-semibold text-gray-700">{test.parameters.length}</div>
              </div>
            </div>

            {/* Why done */}
            <div className="bg-brand-green-light border border-green-200 rounded-xl p-4">
              <h3 className="font-semibold text-brand-green mb-2 flex items-center gap-2">
                <AlertCircle className="h-4 w-4" />
                Why is this test done?
              </h3>
              <p className="text-sm text-gray-600">{test.whyDone}</p>
            </div>

            {/* Parameters */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-3">Parameters Included ({test.parameters.length})</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {test.parameters.map((param) => (
                  <div key={param} className="flex items-center gap-2 text-sm text-gray-600">
                    <Check className="h-4 w-4 text-brand-green shrink-0" />
                    {param}
                  </div>
                ))}
              </div>
            </div>

            {/* Cities available */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Available at</h3>
              <div className="flex gap-2">
                {test.cities.map((city) => (
                  <Link key={city} href={`/locations/${city.toLowerCase().replace(' ', '-')}`}>
                    <Badge variant="outline" className="border-brand-blue text-brand-blue hover:bg-brand-blue-light">
                      {city}
                    </Badge>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Booking card (sticky) */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-white rounded-2xl border border-gray-200 shadow-lg p-6">
              <div className="text-center mb-4">
                <div className="text-3xl font-bold text-brand-blue mb-1">{formatPrice(test.discountedPrice)}</div>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-gray-400 line-through text-sm">{formatPrice(test.price)}</span>
                  <Badge className="bg-green-100 text-green-700 border-0 text-xs">{discount}% off</Badge>
                </div>
              </div>

              <div className="space-y-3 mb-5">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Droplets className="h-4 w-4 text-brand-blue" />
                  {test.sampleType}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock className="h-4 w-4 text-brand-blue" />
                  Report in {test.tat}
                </div>
                {test.fasting && (
                  <div className="flex items-center gap-2 text-sm text-orange-600 bg-orange-50 p-2 rounded-lg">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    Fast for {test.fastingHours} hours before sample collection
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <Link href={`/booking?test=${test.slug}`} className="block">
                  <Button className="w-full bg-brand-blue hover:bg-blue-800 text-white h-11">
                    Book Now
                  </Button>
                </Link>
                <Link href={`/home-collection`} className="block">
                  <Button variant="outline" className="w-full border-brand-green text-brand-green hover:bg-brand-green-light h-11">
                    Book Home Collection
                  </Button>
                </Link>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-100 text-center">
                <p className="text-xs text-gray-500">Need help? Call us</p>
                <a href="tel:+919876543210" className="text-sm font-semibold text-brand-blue hover:underline">
                  +91 98765 43210
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <WhatsAppButton />
    </>
  )
}
