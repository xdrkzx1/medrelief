'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import {
  Menu,
  X,
  Phone,
  ChevronDown,
  FlaskConical,
  MapPin,
  FileText,
  Home,
  Stethoscope,
  Info,
  MessageCircle,
} from 'lucide-react'

const navItems = [
  {
    label: 'Tests & Profiles',
    href: '/tests',
    icon: FlaskConical,
  },
  {
    label: 'Health Packages',
    href: '/packages',
    icon: FileText,
  },
  {
    label: 'Home Collection',
    href: '/home-collection',
    icon: Home,
  },
  {
    label: 'Locations',
    href: '/locations',
    icon: MapPin,
  },
  {
    label: 'For Doctors',
    href: '/for-doctors',
    icon: Stethoscope,
  },
  {
    label: 'About',
    href: '/about',
    icon: Info,
  },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      {/* Top bar */}
      <div className="bg-brand-blue text-white text-sm py-1.5">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <span className="hidden sm:block">Accurate Diagnostics in Bihar Sharif &amp; Madhubani</span>
          <div className="flex items-center gap-4">
            <a href="tel:+91-9876543210" className="flex items-center gap-1.5 hover:text-blue-200 transition-colors">
              <Phone className="h-3.5 w-3.5" />
              <span>+91 98765 43210</span>
            </a>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-green-300 transition-colors"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-brand-blue">
              <FlaskConical className="h-5 w-5 text-white" />
            </div>
            <div className="leading-tight">
              <div className="font-bold text-lg text-brand-blue">MedRelief</div>
              <div className="text-[10px] text-gray-500 -mt-0.5 tracking-wide">DIAGNOSTIC</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-brand-blue hover:bg-brand-blue-light rounded-md transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-2">
            <Link href="/reports">
              <Button variant="outline" size="sm" className="border-brand-blue text-brand-blue hover:bg-brand-blue-light">
                Download Reports
              </Button>
            </Link>
            <Link href="/booking">
              <Button size="sm" className="bg-brand-blue hover:bg-blue-800 text-white">
                Book a Test
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white">
          <div className="px-4 py-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-gray-700 hover:text-brand-blue hover:bg-brand-blue-light rounded-md transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  <Icon className="h-4 w-4 text-brand-blue" />
                  {item.label}
                </Link>
              )
            })}
          </div>
          <div className="px-4 pb-4 flex flex-col gap-2">
            <Link href="/reports" onClick={() => setMobileOpen(false)}>
              <Button variant="outline" className="w-full border-brand-blue text-brand-blue">
                Download Reports
              </Button>
            </Link>
            <Link href="/booking" onClick={() => setMobileOpen(false)}>
              <Button className="w-full bg-brand-blue hover:bg-blue-800 text-white">
                Book a Test
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
