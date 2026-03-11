import { ShieldCheck, IndianRupee, Home, Clock, Award, Users } from 'lucide-react'

const highlights = [
  {
    icon: ShieldCheck,
    title: 'NABL-Aligned Quality',
    description: 'Stringent quality protocols aligned with national accreditation standards. Barcoded sample tracking from collection to report.',
    color: 'text-brand-blue',
    bg: 'bg-brand-blue-light',
  },
  {
    icon: IndianRupee,
    title: 'Affordable Prices',
    description: 'Up to 40% lower than MRP. Transparent pricing — what you see is what you pay. No hidden charges.',
    color: 'text-brand-green',
    bg: 'bg-brand-green-light',
  },
  {
    icon: Home,
    title: 'Doorstep Collection',
    description: 'Trained phlebotomists visit your home between 6–10 AM. Sterile equipment, proper cold chain maintained.',
    color: 'text-orange-600',
    bg: 'bg-orange-50',
  },
  {
    icon: Clock,
    title: 'Fast Online Reports',
    description: 'Most reports ready same day. Get notified via SMS. Download your reports anytime from the patient portal.',
    color: 'text-purple-600',
    bg: 'bg-purple-50',
  },
  {
    icon: Award,
    title: 'Expert Pathologists',
    description: 'Reports reviewed and signed by qualified MD pathologists. Trusted by hundreds of local doctors and hospitals.',
    color: 'text-rose-600',
    bg: 'bg-rose-50',
  },
  {
    icon: Users,
    title: 'Locally Trusted',
    description: 'Serving Bihar Sharif and Madhubani for years. A diagnostic partner you can reach by phone or WhatsApp anytime.',
    color: 'text-teal-600',
    bg: 'bg-teal-50',
  },
]

export default function WhyMedRelief() {
  return (
    <section className="py-14 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-brand-dark mb-2">Why Choose MedRelief?</h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            We combine the technology of national chains with the care and affordability of a local lab.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {highlights.map((item) => {
            const Icon = item.icon
            return (
              <div key={item.title} className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-shadow">
                <div className={`w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center mb-4`}>
                  <Icon className={`h-6 w-6 ${item.color}`} />
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
