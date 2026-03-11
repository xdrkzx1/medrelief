import Link from 'next/link'
import { FlaskConical, Phone, MapPin, Mail, MessageCircle, Clock } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-gray-300">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-brand-blue">
                <FlaskConical className="h-5 w-5 text-white" />
              </div>
              <div className="leading-tight">
                <div className="font-bold text-lg text-white">MedRelief</div>
                <div className="text-[10px] text-gray-400 -mt-0.5 tracking-wide">DIAGNOSTIC</div>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              Accurate, affordable diagnostics for Bihar Sharif and Madhubani. Trusted by thousands of families.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 flex items-center justify-center rounded-full bg-green-600 hover:bg-green-500 transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-white" />
              </a>
              <a
                href="tel:+919876543210"
                className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-600 hover:bg-blue-500 transition-colors"
              >
                <Phone className="h-4 w-4 text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              {[
                { label: 'Tests & Profiles', href: '/tests' },
                { label: 'Health Packages', href: '/packages' },
                { label: 'Home Collection', href: '/home-collection' },
                { label: 'Download Reports', href: '/reports' },
                { label: 'For Doctors', href: '/for-doctors' },
                { label: 'About & Quality', href: '/about' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-white hover:underline transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h3 className="text-white font-semibold mb-4">Our Locations</h3>
            <div className="space-y-4 text-sm">
              <div>
                <div className="flex items-start gap-2 mb-1">
                  <MapPin className="h-4 w-4 text-brand-green mt-0.5 shrink-0" />
                  <div>
                    <div className="text-white font-medium">Bihar Sharif</div>
                    <div className="text-gray-400">Station Road, Bihar Sharif, Nalanda – 803101</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 ml-6">
                  <Clock className="h-3.5 w-3.5 text-gray-500" />
                  <span className="text-gray-400">6:00 AM – 8:00 PM (Mon–Sat)</span>
                </div>
              </div>
              <div>
                <div className="flex items-start gap-2 mb-1">
                  <MapPin className="h-4 w-4 text-brand-green mt-0.5 shrink-0" />
                  <div>
                    <div className="text-white font-medium">Madhubani</div>
                    <div className="text-gray-400">Nehru Chowk, Madhubani – 847211</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 ml-6">
                  <Clock className="h-3.5 w-3.5 text-gray-500" />
                  <span className="text-gray-400">6:00 AM – 7:00 PM (Mon–Sat)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Help */}
          <div>
            <h3 className="text-white font-semibold mb-4">Help & Info</h3>
            <ul className="space-y-2 text-sm">
              {[
                { label: 'FAQs', href: '/contact#faq' },
                { label: 'Contact Us', href: '/contact' },
                { label: 'Patient Education', href: '/blog' },
                { label: 'Privacy Policy', href: '/privacy' },
                { label: 'Terms & Conditions', href: '/terms' },
                { label: 'Careers', href: '/careers' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-white hover:underline transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 text-sm">
              <a href="mailto:info@medrelief.in" className="flex items-center gap-2 hover:text-white transition-colors">
                <Mail className="h-4 w-4 text-brand-green" />
                info@medrelief.in
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-500">
          <div>© {new Date().getFullYear()} MedRelief Diagnostic. All rights reserved.</div>
          <div className="flex items-center gap-4">
            <Link href="/bihar-sharif" className="hover:text-gray-300 transition-colors">Diagnostic Lab in Bihar Sharif</Link>
            <Link href="/madhubani" className="hover:text-gray-300 transition-colors">Diagnostic Lab in Madhubani</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
