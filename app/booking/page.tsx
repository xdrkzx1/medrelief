'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { tests, getTestBySlug } from '@/lib/data/tests'
import { packages, getPackageBySlug } from '@/lib/data/packages'
import { locations } from '@/lib/data/locations'
import { formatPrice, getDiscount, generateBookingId } from '@/lib/utils'
import {
  FlaskConical,
  Package,
  Home,
  Building2,
  Check,
  ChevronRight,
  Plus,
  Trash2,
  Search,
  CalendarCheck,
  User,
  ClipboardCheck,
} from 'lucide-react'

type CartItem = {
  id: string
  type: 'test' | 'package'
  name: string
  price: number
}

type BookingStep = 1 | 2 | 3 | 4

const steps = [
  { label: 'Cart', icon: FlaskConical },
  { label: 'Collection', icon: Home },
  { label: 'Your Details', icon: User },
  { label: 'Confirmed', icon: ClipboardCheck },
]

function BookingContent() {
  const searchParams = useSearchParams()
  const [step, setStep] = useState<BookingStep>(1)
  const [cart, setCart] = useState<CartItem[]>([])
  const [collectionType, setCollectionType] = useState<'home' | 'lab'>('home')
  const [selectedLocation, setSelectedLocation] = useState(locations[0].id)
  const [address, setAddress] = useState('')
  const [date, setDate] = useState('')
  const [slot, setSlot] = useState('')
  const [form, setForm] = useState({ name: '', gender: '', dob: '', phone: '', email: '' })
  const [bookingId, setBookingId] = useState('')
  const [testSearch, setTestSearch] = useState('')

  useEffect(() => {
    const testSlug = searchParams.get('test')
    const pkgSlug = searchParams.get('package')
    if (testSlug) {
      const t = getTestBySlug(testSlug)
      if (t) setCart([{ id: t.id, type: 'test', name: t.name, price: t.discountedPrice }])
    } else if (pkgSlug) {
      const p = getPackageBySlug(pkgSlug)
      if (p) setCart([{ id: p.id, type: 'package', name: p.name, price: p.discountedPrice }])
    }
  }, [searchParams])

  const total = cart.reduce((s, i) => s + i.price, 0)
  const homeCollectionFee = collectionType === 'home' ? 50 : 0

  const searchResults = testSearch.length > 1
    ? tests.filter((t) => t.name.toLowerCase().includes(testSearch.toLowerCase())).slice(0, 5)
    : []

  function addToCart(type: 'test' | 'package', id: string, name: string, price: number) {
    if (!cart.find((c) => c.id === id)) {
      setCart((prev) => [...prev, { id, type, name, price }])
    }
    setTestSearch('')
  }

  function removeFromCart(id: string) {
    setCart((prev) => prev.filter((c) => c.id !== id))
  }

  function confirmBooking() {
    setBookingId(generateBookingId())
    setStep(4)
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-brand-dark mb-6">Book Your Test</h1>

      {/* Step indicator */}
      <div className="flex items-center mb-8">
        {steps.map((s, i) => {
          const stepNum = (i + 1) as BookingStep
          const Icon = s.icon
          const isActive = step === stepNum
          const isDone = step > stepNum
          return (
            <div key={s.label} className="flex-1 flex items-center">
              <div className="flex flex-col items-center">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center border-2 transition-colors ${
                  isDone ? 'bg-brand-green border-brand-green text-white' :
                  isActive ? 'bg-brand-blue border-brand-blue text-white' :
                  'bg-white border-gray-300 text-gray-400'
                }`}>
                  {isDone ? <Check className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
                </div>
                <div className={`text-xs mt-1 hidden sm:block font-medium ${isActive ? 'text-brand-blue' : isDone ? 'text-brand-green' : 'text-gray-400'}`}>
                  {s.label}
                </div>
              </div>
              {i < steps.length - 1 && (
                <div className={`flex-1 h-0.5 mx-2 ${isDone ? 'bg-brand-green' : 'bg-gray-200'}`} />
              )}
            </div>
          )
        })}
      </div>

      {/* Step 1: Cart */}
      {step === 1 && (
        <div className="space-y-5">
          <div className="bg-white border border-gray-200 rounded-2xl p-5">
            <h2 className="font-semibold text-gray-800 mb-4">Your Booking Cart</h2>

            {/* Add test search */}
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search and add more tests..."
                value={testSearch}
                onChange={(e) => setTestSearch(e.target.value)}
                className="pl-9"
              />
              {searchResults.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-10 overflow-hidden">
                  {searchResults.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => addToCart('test', t.id, t.name, t.discountedPrice)}
                      className="w-full flex items-center justify-between px-4 py-2.5 hover:bg-brand-blue-light text-left"
                    >
                      <div>
                        <div className="text-sm font-medium text-gray-800">{t.name}</div>
                        <div className="text-xs text-gray-500">{t.category}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-brand-blue">{formatPrice(t.discountedPrice)}</span>
                        <Plus className="h-4 w-4 text-brand-blue" />
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Cart items */}
            {cart.length === 0 ? (
              <div className="text-center py-8 text-gray-400">
                <FlaskConical className="h-10 w-10 mx-auto mb-2 opacity-40" />
                <p className="text-sm">No tests added. Search above to add tests.</p>
              </div>
            ) : (
              <div className="space-y-2">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    <div className="w-8 h-8 rounded-lg bg-brand-blue-light flex items-center justify-center shrink-0">
                      {item.type === 'test' ? (
                        <FlaskConical className="h-4 w-4 text-brand-blue" />
                      ) : (
                        <Package className="h-4 w-4 text-brand-green" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-800 truncate">{item.name}</div>
                      <div className="text-xs text-gray-500 capitalize">{item.type}</div>
                    </div>
                    <div className="text-sm font-bold text-brand-blue shrink-0">{formatPrice(item.price)}</div>
                    <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-500 shrink-0">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
              <span className="text-sm text-gray-500">Subtotal</span>
              <span className="font-bold text-brand-blue text-lg">{formatPrice(total)}</span>
            </div>
          </div>

          <Button
            onClick={() => setStep(2)}
            disabled={cart.length === 0}
            className="w-full bg-brand-blue hover:bg-blue-800 text-white h-11 gap-2"
          >
            Continue <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      )}

      {/* Step 2: Collection method */}
      {step === 2 && (
        <div className="space-y-5">
          <div className="bg-white border border-gray-200 rounded-2xl p-5">
            <h2 className="font-semibold text-gray-800 mb-4">Choose Collection Method</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
              {[
                { type: 'home' as const, icon: Home, title: 'Home Collection', desc: 'Phlebotomist visits you between 6–10 AM. ₹50 extra.', badge: '+₹50' },
                { type: 'lab' as const, icon: Building2, title: 'Visit Lab', desc: 'Walk in or schedule a time at our nearest lab.', badge: 'Free' },
              ].map((opt) => {
                const Icon = opt.icon
                return (
                  <button
                    key={opt.type}
                    onClick={() => setCollectionType(opt.type)}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      collectionType === opt.type
                        ? 'border-brand-blue bg-brand-blue-light'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <Icon className={`h-6 w-6 ${collectionType === opt.type ? 'text-brand-blue' : 'text-gray-400'}`} />
                      <Badge className={`text-xs border-0 ${opt.type === 'home' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'}`}>
                        {opt.badge}
                      </Badge>
                    </div>
                    <div className={`font-semibold mb-1 ${collectionType === opt.type ? 'text-brand-blue' : 'text-gray-700'}`}>
                      {opt.title}
                    </div>
                    <div className="text-xs text-gray-500">{opt.desc}</div>
                  </button>
                )
              })}
            </div>

            {collectionType === 'home' ? (
              <div className="space-y-3">
                <div>
                  <Label className="text-sm mb-1.5 block">Full Address *</Label>
                  <textarea
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House no., street, locality, city..."
                    className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:border-brand-blue resize-none"
                    rows={3}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label className="text-sm mb-1.5 block">Preferred Date *</Label>
                    <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} min={new Date().toISOString().split('T')[0]} />
                  </div>
                  <div>
                    <Label className="text-sm mb-1.5 block">Time Slot *</Label>
                    <select value={slot} onChange={(e) => setSlot(e.target.value)} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand-blue bg-white">
                      <option value="">Select slot</option>
                      <option value="6:00–7:00 AM">6:00–7:00 AM</option>
                      <option value="7:00–8:00 AM">7:00–8:00 AM</option>
                      <option value="8:00–9:00 AM">8:00–9:00 AM</option>
                      <option value="9:00–10:00 AM">9:00–10:00 AM</option>
                    </select>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div>
                  <Label className="text-sm mb-1.5 block">Select Branch *</Label>
                  <select value={selectedLocation} onChange={(e) => setSelectedLocation(e.target.value)} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand-blue bg-white">
                    {locations.map((loc) => (
                      <option key={loc.id} value={loc.id}>{loc.name}</option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label className="text-sm mb-1.5 block">Visit Date *</Label>
                    <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} min={new Date().toISOString().split('T')[0]} />
                  </div>
                  <div>
                    <Label className="text-sm mb-1.5 block">Preferred Time</Label>
                    <select value={slot} onChange={(e) => setSlot(e.target.value)} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand-blue bg-white">
                      <option value="">Select time</option>
                      <option value="6:00–8:00 AM">6:00–8:00 AM</option>
                      <option value="8:00–10:00 AM">8:00–10:00 AM</option>
                      <option value="10:00 AM–12:00 PM">10:00 AM–12:00 PM</option>
                      <option value="12:00–2:00 PM">12:00–2:00 PM</option>
                      <option value="2:00–4:00 PM">2:00–4:00 PM</option>
                    </select>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setStep(1)} className="flex-1">Back</Button>
            <Button
              onClick={() => setStep(3)}
              disabled={!date || (collectionType === 'home' && !address)}
              className="flex-1 bg-brand-blue hover:bg-blue-800 text-white gap-2"
            >
              Continue <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Step 3: Patient details */}
      {step === 3 && (
        <div className="space-y-5">
          <div className="bg-white border border-gray-200 rounded-2xl p-5">
            <h2 className="font-semibold text-gray-800 mb-4">Patient Details</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <Label className="text-sm mb-1.5 block">Full Name *</Label>
                  <Input placeholder="Patient's full name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
                </div>
                <div>
                  <Label className="text-sm mb-1.5 block">Gender *</Label>
                  <select value={form.gender} onChange={(e) => setForm((f) => ({ ...f, gender: e.target.value }))} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-brand-blue bg-white">
                    <option value="">Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <Label className="text-sm mb-1.5 block">Date of Birth *</Label>
                  <Input type="date" value={form.dob} onChange={(e) => setForm((f) => ({ ...f, dob: e.target.value }))} />
                </div>
                <div>
                  <Label className="text-sm mb-1.5 block">Mobile Number *</Label>
                  <Input placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
                </div>
              </div>
              <div>
                <Label className="text-sm mb-1.5 block">Email (optional)</Label>
                <Input type="email" placeholder="your@email.com" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
              </div>
            </div>

            {/* Summary */}
            <div className="mt-5 pt-4 border-t border-gray-100 space-y-2">
              <h3 className="text-sm font-semibold text-gray-700 mb-2">Order Summary</h3>
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between text-sm text-gray-600">
                  <span className="truncate mr-4">{item.name}</span>
                  <span className="font-medium shrink-0">{formatPrice(item.price)}</span>
                </div>
              ))}
              {homeCollectionFee > 0 && (
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Home Collection Fee</span>
                  <span>{formatPrice(homeCollectionFee)}</span>
                </div>
              )}
              <div className="flex justify-between font-bold text-brand-blue text-base pt-2 border-t border-gray-100">
                <span>Total</span>
                <span>{formatPrice(total + homeCollectionFee)}</span>
              </div>
              <p className="text-xs text-gray-500 bg-yellow-50 p-2 rounded-lg">
                Payment: <strong>Pay at Lab / At Sample Collection</strong>. No advance payment required.
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setStep(2)} className="flex-1">Back</Button>
            <Button
              onClick={confirmBooking}
              disabled={!form.name || !form.gender || !form.dob || !form.phone}
              className="flex-1 bg-brand-green hover:bg-green-700 text-white gap-2"
            >
              Confirm Booking <Check className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Step 4: Confirmation */}
      {step === 4 && (
        <div className="bg-white border border-gray-200 rounded-2xl p-6 text-center">
          <div className="w-16 h-16 rounded-full bg-brand-green-light flex items-center justify-center mx-auto mb-4">
            <Check className="h-8 w-8 text-brand-green" />
          </div>
          <h2 className="text-2xl font-bold text-brand-dark mb-2">Booking Confirmed!</h2>
          <p className="text-gray-500 mb-5">You will receive an SMS confirmation shortly.</p>

          <div className="bg-gray-50 rounded-xl p-4 text-left space-y-2 mb-5">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Booking ID</span>
              <span className="font-bold text-brand-blue font-mono text-base">{bookingId}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Patient</span>
              <span className="font-medium">{form.name}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Collection</span>
              <span className="font-medium capitalize">{collectionType === 'home' ? 'Home Collection' : 'Lab Visit'}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Date & Slot</span>
              <span className="font-medium">{date} · {slot}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Total (Pay at collection)</span>
              <span className="font-bold text-brand-green">{formatPrice(total + homeCollectionFee)}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <a href="tel:+919876543210">
              <Button variant="outline" className="w-full border-brand-blue text-brand-blue">
                Call Us
              </Button>
            </a>
            <a href={`https://wa.me/919876543210?text=My booking ID is ${bookingId}`} target="_blank" rel="noopener noreferrer">
              <Button className="w-full bg-green-500 hover:bg-green-600 text-white">
                Share on WhatsApp
              </Button>
            </a>
          </div>
        </div>
      )}
    </div>
  )
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="text-center py-20 text-gray-400">Loading...</div>}>
      <BookingContent />
    </Suspense>
  )
}
