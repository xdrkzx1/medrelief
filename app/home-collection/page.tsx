import type { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import FaqAccordion from '@/components/shared/FaqAccordion'
import {
  Home,
  Clock,
  Shield,
  CheckCircle,
  Phone,
  MapPin,
  ArrowRight,
  ThumbsUp,
  Syringe,
  Thermometer,
  IndianRupee,
} from 'lucide-react'
import WhatsAppButton from '@/components/shared/WhatsAppButton'

export const metadata: Metadata = {
  title: 'Home Sample Collection in Bihar Sharif & Madhubani | MedRelief Diagnostic',
  description: 'Book home blood sample collection in Bihar Sharif and Madhubani. Trained phlebotomists visit between 6–10 AM. Same-day reports. ₹50 extra charge.',
}

const steps = [
  { icon: Phone, title: 'Book Online or Call', desc: 'Book via our website or call +91 98765 43210. Choose your tests and select your preferred date.' },
  { icon: CheckCircle, title: 'Confirmation Sent', desc: 'You receive an SMS confirmation with a booking ID and phlebotomist details.' },
  { icon: Syringe, title: 'Sample Collected', desc: 'Our trained phlebotomist arrives between 6–10 AM with sterile equipment and proper PPE.' },
  { icon: Thermometer, title: 'Cold Chain Maintained', desc: 'Samples are transported in temperature-controlled containers to ensure accuracy.' },
  { icon: CheckCircle, title: 'Reports Ready', desc: 'Most reports are available same day by evening. Download from our patient portal.' },
]

const faqs = [
  {
    q: 'What areas do you cover for home collection?',
    a: 'We cover Bihar Sharif city and nearby areas including Asthawan, Rajgir, Nalanda, Ben, Sarmera, and Hilsa. In Madhubani, we cover Madhubani city, Jainagar, Jhanjharpur, Benipatti, Phulparas, and Bisfi. Call us to confirm your area.',
  },
  {
    q: 'What is the extra charge for home collection?',
    a: 'We charge a nominal ₹50 home collection fee. This covers the phlebotomist visit, transport of samples, and cold-chain maintenance.',
  },
  {
    q: 'What time do phlebotomists visit?',
    a: 'Home collection slots are available between 6:00 AM and 10:00 AM every day (Monday to Saturday). You can choose your preferred hour when booking.',
  },
  {
    q: 'Is the equipment sterile and safe?',
    a: 'Yes. Our phlebotomists use single-use sterile needles and vacutainers for every patient. All equipment is disposed of safely after use. Our staff wear gloves and follow COVID-safe hygiene protocols.',
  },
  {
    q: 'Do I need to prepare for my test before home collection?',
    a: 'Some tests require fasting (e.g., Fasting Blood Glucose, Lipid Profile). You will be notified of fasting requirements at the time of booking and reminded via SMS. Drink water normally unless specifically told otherwise.',
  },
  {
    q: 'Can I book home collection for multiple family members in one visit?',
    a: "Yes! You can book for multiple patients in a single booking session. Each patient's details will be collected separately.",
  },
  {
    q: 'How do I receive my report?',
    a: 'Reports are available on our patient portal. You can log in using your mobile OTP and download PDFs. You will receive an SMS when reports are ready.',
  },
]

export default function HomeCollectionPage() {
  return (
    <>
      <div className="bg-gradient-to-r from-brand-blue to-blue-700 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-3">
            <Home className="h-7 w-7 text-white" />
            <h1 className="text-3xl font-bold text-white">Home Sample Collection</h1>
          </div>
          <p className="text-blue-200 max-w-xl">
            Get your blood and other samples collected at your doorstep by our trained, certified phlebotomists.
            No waiting. No travel.
          </p>
          <div className="flex flex-wrap gap-3 mt-5">
            <Link href="/booking">
              <Button className="bg-white text-brand-blue hover:bg-blue-50 gap-2 h-11">
                Book Home Collection <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <a href="tel:+919876543210">
              <Button variant="outline" className="border-white text-white hover:bg-white/10 gap-2 h-11">
                <Phone className="h-4 w-4" /> Call to Book
              </Button>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Key highlights */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
          {[
            { icon: Clock, text: '6 AM – 10 AM', sub: 'Collection Hours' },
            { icon: IndianRupee, text: '₹50 Extra', sub: 'Home Collection Fee' },
            { icon: Shield, text: 'Sterile Equipment', sub: 'Single-use needles' },
            { icon: ThumbsUp, text: 'Same Day', sub: 'Reports Available' },
          ].map((h) => {
            const Icon = h.icon
            return (
              <div key={h.text} className="bg-brand-blue-light rounded-2xl p-4 text-center border border-blue-100">
                <Icon className="h-6 w-6 text-brand-blue mx-auto mb-2" />
                <div className="font-bold text-brand-blue">{h.text}</div>
                <div className="text-xs text-gray-500 mt-0.5">{h.sub}</div>
              </div>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* How it works */}
          <div>
            <h2 className="text-xl font-bold text-brand-dark mb-5">How Home Collection Works</h2>
            <div className="space-y-4">
              {steps.map((step, i) => {
                const Icon = step.icon
                return (
                  <div key={i} className="flex items-start gap-4">
                    <div className="flex flex-col items-center shrink-0">
                      <div className="w-10 h-10 rounded-full bg-brand-blue-light border-2 border-brand-blue flex items-center justify-center">
                        <Icon className="h-5 w-5 text-brand-blue" />
                      </div>
                      {i < steps.length - 1 && <div className="w-0.5 h-6 bg-blue-200 mt-1" />}
                    </div>
                    <div className="pb-2">
                      <div className="font-semibold text-gray-800 mb-0.5">{step.title}</div>
                      <div className="text-sm text-gray-500">{step.desc}</div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Coverage area + FAQ */}
          <div className="space-y-6">
            <div className="bg-gray-50 rounded-2xl p-5">
              <h2 className="text-xl font-bold text-brand-dark mb-4 flex items-center gap-2">
                <MapPin className="h-5 w-5 text-brand-blue" />
                Coverage Areas
              </h2>
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <h3 className="font-semibold text-brand-blue mb-2 text-sm">Bihar Sharif</h3>
                  <ul className="space-y-1 text-sm text-gray-600">
                    {['Bihar Sharif City', 'Asthawan', 'Rajgir', 'Nalanda', 'Ben', 'Sarmera', 'Hilsa'].map((a) => (
                      <li key={a} className="flex items-center gap-1.5">
                        <CheckCircle className="h-3.5 w-3.5 text-brand-green shrink-0" />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-brand-blue mb-2 text-sm">Madhubani</h3>
                  <ul className="space-y-1 text-sm text-gray-600">
                    {['Madhubani City', 'Jainagar', 'Jhanjharpur', 'Benipatti', 'Phulparas', 'Bisfi'].map((a) => (
                      <li key={a} className="flex items-center gap-1.5">
                        <CheckCircle className="h-3.5 w-3.5 text-brand-green shrink-0" />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold text-brand-dark mb-4">Frequently Asked Questions</h2>
              <FaqAccordion faqs={faqs} />
            </div>
          </div>
        </div>
      </div>
      <WhatsAppButton />
    </>
  )
}
