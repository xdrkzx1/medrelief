import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, FlaskConical, FileDown, Package, Home } from 'lucide-react'

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-green-50 pt-10 pb-16">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-blue opacity-5 rounded-full -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-green opacity-5 rounded-full translate-y-1/2 -translate-x-1/4" />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative">
        <div className="text-center max-w-3xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-brand-blue-light border border-blue-200 rounded-full px-4 py-1.5 mb-6 text-sm font-medium text-brand-blue">
            <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
            Trusted by 50,000+ patients in Bihar Sharif & Madhubani
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold text-brand-dark mb-4 leading-tight">
            Accurate, Affordable{' '}
            <span className="text-brand-blue">Diagnostics</span>{' '}
            in Bihar Sharif &amp; Madhubani
          </h1>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            Book lab tests and health packages online. Get home sample collection at your doorstep.
            Download reports instantly — anytime, anywhere.
          </p>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
            <Link href="/booking">
              <Button size="lg" className="bg-brand-blue hover:bg-blue-800 text-white gap-2 h-12 px-6 text-base">
                <FlaskConical className="h-5 w-5" />
                Book a Test
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/reports">
              <Button size="lg" variant="outline" className="border-brand-blue text-brand-blue hover:bg-brand-blue-light gap-2 h-12 px-6 text-base">
                <FileDown className="h-5 w-5" />
                Download Reports
              </Button>
            </Link>
          </div>

          {/* Secondary CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/packages">
              <Button variant="ghost" className="text-brand-green hover:bg-brand-green-light gap-1.5">
                <Package className="h-4 w-4" />
                View Health Packages
              </Button>
            </Link>
            <Link href="/home-collection">
              <Button variant="ghost" className="text-brand-blue hover:bg-brand-blue-light gap-1.5">
                <Home className="h-4 w-4" />
                Book Home Collection
              </Button>
            </Link>
          </div>
        </div>

        {/* Trust stats bar */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
          {[
            { value: '50,000+', label: 'Tests Processed' },
            { value: '200+', label: 'Tests Available' },
            { value: '2', label: 'Lab Locations' },
            { value: '24 hrs', label: 'Report TAT' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
              <div className="text-2xl font-bold text-brand-blue">{stat.value}</div>
              <div className="text-sm text-gray-500 mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
