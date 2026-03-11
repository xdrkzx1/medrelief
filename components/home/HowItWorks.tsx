import { Search, CalendarCheck, FlaskConical, FileDown } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const steps = [
  {
    step: 1,
    icon: Search,
    title: 'Choose Your Tests',
    description: 'Browse 200+ tests and health packages. Search by name or browse by category.',
    color: 'text-brand-blue',
    bg: 'bg-brand-blue-light',
    borderColor: 'border-blue-200',
  },
  {
    step: 2,
    icon: CalendarCheck,
    title: 'Book a Slot',
    description: 'Select home collection or lab visit. Pick a convenient date and time slot.',
    color: 'text-brand-green',
    bg: 'bg-brand-green-light',
    borderColor: 'border-green-200',
  },
  {
    step: 3,
    icon: FlaskConical,
    title: 'Sample Collected',
    description: 'Our trained phlebotomist collects your sample at home or you visit our lab.',
    color: 'text-orange-600',
    bg: 'bg-orange-50',
    borderColor: 'border-orange-200',
  },
  {
    step: 4,
    icon: FileDown,
    title: 'Get Reports Online',
    description: 'Reports ready same day. Download from our patient portal or get them via SMS.',
    color: 'text-purple-600',
    bg: 'bg-purple-50',
    borderColor: 'border-purple-200',
  },
]

export default function HowItWorks() {
  return (
    <section className="py-14 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-brand-dark mb-2">How It Works</h2>
          <p className="text-gray-500">Book a test in minutes, get results the same day</p>
        </div>

        <div className="relative">
          {/* Connecting line (desktop only) */}
          <div className="hidden lg:block absolute top-14 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-blue-200 via-green-200 to-purple-200" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step) => {
              const Icon = step.icon
              return (
                <div key={step.step} className="flex flex-col items-center text-center relative">
                  <div className={`relative z-10 w-14 h-14 rounded-2xl ${step.bg} border-2 ${step.borderColor} flex items-center justify-center mb-4 shadow-sm`}>
                    <Icon className={`h-7 w-7 ${step.color}`} />
                    <div className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-brand-dark text-white text-xs flex items-center justify-center font-bold">
                      {step.step}
                    </div>
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed max-w-48 mx-auto">{step.description}</p>
                </div>
              )
            })}
          </div>
        </div>

        <div className="text-center mt-10">
          <Link href="/booking">
            <Button size="lg" className="bg-brand-blue hover:bg-blue-800 text-white gap-2">
              Start Your Booking
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
