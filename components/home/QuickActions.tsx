import Link from 'next/link'
import { FlaskConical, Package, Home, FileDown, ChevronRight } from 'lucide-react'

const actions = [
  {
    icon: FlaskConical,
    title: 'Book a Test',
    description: 'Choose from 200+ diagnostic tests. Book online or call us.',
    href: '/booking',
    color: 'bg-blue-500',
    lightBg: 'bg-brand-blue-light',
    textColor: 'text-brand-blue',
    borderColor: 'border-blue-200',
  },
  {
    icon: Package,
    title: 'Health Packages',
    description: 'Comprehensive panels starting from ₹449. Save up to 40%.',
    href: '/packages',
    color: 'bg-green-500',
    lightBg: 'bg-brand-green-light',
    textColor: 'text-brand-green',
    borderColor: 'border-green-200',
  },
  {
    icon: Home,
    title: 'Home Collection',
    description: 'Phlebotomist at your door between 6–10 AM. Book online.',
    href: '/home-collection',
    color: 'bg-orange-500',
    lightBg: 'bg-orange-50',
    textColor: 'text-orange-600',
    borderColor: 'border-orange-200',
  },
  {
    icon: FileDown,
    title: 'Download Reports',
    description: 'Secure login. View and download your lab reports anytime.',
    href: '/reports',
    color: 'bg-purple-500',
    lightBg: 'bg-purple-50',
    textColor: 'text-purple-600',
    borderColor: 'border-purple-200',
  },
]

export default function QuickActions() {
  return (
    <section className="py-10 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {actions.map((action) => {
            const Icon = action.icon
            return (
              <Link key={action.title} href={action.href}>
                <div className={`bg-white rounded-2xl p-5 border ${action.borderColor} hover:shadow-md transition-all group cursor-pointer h-full`}>
                  <div className={`w-12 h-12 rounded-xl ${action.lightBg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className={`h-6 w-6 ${action.textColor}`} />
                  </div>
                  <h3 className={`font-semibold text-base mb-1.5 ${action.textColor}`}>{action.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed mb-3">{action.description}</p>
                  <div className={`flex items-center gap-1 text-xs font-medium ${action.textColor}`}>
                    Get Started <ChevronRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
