import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { packages, getPackageBySlug } from '@/lib/data/packages'
import { formatPrice, getDiscount } from '@/lib/utils'
import { Package, Clock, Check, ChevronRight, Users, AlertCircle } from 'lucide-react'
import WhatsAppButton from '@/components/shared/WhatsAppButton'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return packages.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const pkg = getPackageBySlug(slug)
  if (!pkg) return {}
  return {
    title: `${pkg.name} – ₹${pkg.discountedPrice} | MedRelief Diagnostic`,
    description: `${pkg.name} includes ${pkg.testCount} tests. ${pkg.description} Available in Bihar Sharif & Madhubani.`,
  }
}

export default async function PackageDetailPage({ params }: Props) {
  const { slug } = await params
  const pkg = getPackageBySlug(slug)
  if (!pkg) notFound()

  const discount = getDiscount(pkg.price, pkg.discountedPrice)

  return (
    <>
      <div className="bg-gray-50 border-b border-gray-200 py-3">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-brand-blue">Home</Link>
          <ChevronRight className="h-4 w-4" />
          <Link href="/packages" className="hover:text-brand-blue">Packages</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-gray-700 truncate">{pkg.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div>
              <div className="flex flex-wrap gap-2 mb-3">
                <Badge className="bg-brand-green-light text-brand-green border-0">{pkg.category}</Badge>
                <Badge className="bg-green-100 text-green-700 border-0">{discount}% OFF</Badge>
                {pkg.badge && <Badge className="bg-yellow-100 text-yellow-700 border-0">{pkg.badge}</Badge>}
              </div>
              <h1 className="text-2xl font-bold text-brand-dark mb-2">{pkg.name}</h1>
              <p className="text-gray-600 leading-relaxed">{pkg.description}</p>
            </div>

            {/* Quick info */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-brand-green-light rounded-xl p-3 text-center">
                <div className="text-xs text-gray-500 mb-1">Tests</div>
                <div className="text-lg font-bold text-brand-green">{pkg.testCount}</div>
              </div>
              <div className="bg-gray-50 rounded-xl p-3 text-center">
                <div className="text-xs text-gray-500 mb-1">Reports</div>
                <div className="flex items-center justify-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-brand-blue" />
                  <span className="text-sm font-semibold text-gray-700">{pkg.tat}</span>
                </div>
              </div>
              <div className={`rounded-xl p-3 text-center ${pkg.fasting ? 'bg-orange-50' : 'bg-green-50'}`}>
                <div className="text-xs text-gray-500 mb-1">Fasting</div>
                <div className={`text-sm font-semibold ${pkg.fasting ? 'text-orange-600' : 'text-green-600'}`}>
                  {pkg.fasting ? `${pkg.fastingHours}h required` : 'Not required'}
                </div>
              </div>
              <div className="bg-blue-50 rounded-xl p-3 text-center">
                <div className="text-xs text-gray-500 mb-1">Category</div>
                <div className="text-sm font-semibold text-brand-blue">{pkg.category}</div>
              </div>
            </div>

            {/* Recommended for */}
            <div className="bg-brand-blue-light border border-blue-200 rounded-xl p-4">
              <h3 className="font-semibold text-brand-blue mb-1 flex items-center gap-2">
                <Users className="h-4 w-4" />
                Recommended For
              </h3>
              <p className="text-sm text-gray-600">{pkg.recommended}</p>
            </div>

            {/* All tests */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-3">All Tests Included</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {pkg.allTests.map((t) => (
                  <div key={t} className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 rounded-lg p-2.5">
                    <Check className="h-4 w-4 text-brand-green shrink-0" />
                    {t}
                  </div>
                ))}
              </div>
            </div>

            {/* Preparation */}
            {pkg.fasting && (
              <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
                <h3 className="font-semibold text-orange-700 mb-2 flex items-center gap-2">
                  <AlertCircle className="h-4 w-4" />
                  Preparation Instructions
                </h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Fast for {pkg.fastingHours} hours before sample collection (only water allowed)</li>
                  <li>• Avoid alcohol 48 hours before the test</li>
                  <li>• Inform the phlebotomist about any medications you are taking</li>
                  <li>• Bring a valid ID proof at the time of sample collection</li>
                </ul>
              </div>
            )}
          </div>

          {/* Booking card */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-white rounded-2xl border border-gray-200 shadow-lg p-6">
              <div className="text-center mb-4">
                <div className="text-3xl font-bold text-brand-green mb-1">{formatPrice(pkg.discountedPrice)}</div>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-gray-400 line-through text-sm">{formatPrice(pkg.price)}</span>
                  <Badge className="bg-green-100 text-green-700 border-0 text-xs">{discount}% off</Badge>
                </div>
                <div className="text-xs text-gray-500 mt-1">{pkg.testCount} tests included</div>
              </div>

              <div className="space-y-2">
                <Link href={`/booking?package=${pkg.slug}`} className="block">
                  <Button className="w-full bg-brand-green hover:bg-green-700 text-white h-11">
                    Book This Package
                  </Button>
                </Link>
                <Link href="/home-collection" className="block">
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
