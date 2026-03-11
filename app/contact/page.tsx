'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Phone, MessageCircle, Mail, MapPin, Clock, Send, Check } from 'lucide-react'
import { locations } from '@/lib/data/locations'
import WhatsAppButton from '@/components/shared/WhatsAppButton'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', phone: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <div className="bg-brand-dark py-10">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl font-bold text-white mb-2">Contact &amp; Help</h1>
          <p className="text-gray-400">We are here to help. Reach us by phone, WhatsApp, or fill the form below.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact methods */}
          <div className="space-y-4">
            <h2 className="font-bold text-gray-800 text-lg mb-4">Get in Touch</h2>

            <a href="tel:+919876543210" className="flex items-center gap-4 p-4 bg-white border border-gray-200 rounded-2xl hover:border-brand-blue hover:shadow-sm transition-all group">
              <div className="w-11 h-11 rounded-xl bg-brand-blue-light flex items-center justify-center shrink-0 group-hover:bg-brand-blue transition-colors">
                <Phone className="h-5 w-5 text-brand-blue group-hover:text-white transition-colors" />
              </div>
              <div>
                <div className="font-semibold text-gray-800 text-sm">Call Us</div>
                <div className="text-brand-blue font-medium">+91 98765 43210</div>
                <div className="text-xs text-gray-500">Mon–Sat, 6 AM – 8 PM</div>
              </div>
            </a>

            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-white border border-gray-200 rounded-2xl hover:border-green-400 hover:shadow-sm transition-all group">
              <div className="w-11 h-11 rounded-xl bg-green-50 flex items-center justify-center shrink-0 group-hover:bg-green-500 transition-colors">
                <MessageCircle className="h-5 w-5 text-green-500 group-hover:text-white transition-colors" />
              </div>
              <div>
                <div className="font-semibold text-gray-800 text-sm">WhatsApp</div>
                <div className="text-green-600 font-medium">+91 98765 43210</div>
                <div className="text-xs text-gray-500">Fast response via WhatsApp</div>
              </div>
            </a>

            <a href="mailto:info@medrelief.in" className="flex items-center gap-4 p-4 bg-white border border-gray-200 rounded-2xl hover:border-brand-blue hover:shadow-sm transition-all group">
              <div className="w-11 h-11 rounded-xl bg-brand-blue-light flex items-center justify-center shrink-0">
                <Mail className="h-5 w-5 text-brand-blue" />
              </div>
              <div>
                <div className="font-semibold text-gray-800 text-sm">Email</div>
                <div className="text-brand-blue font-medium">info@medrelief.in</div>
                <div className="text-xs text-gray-500">Replies within 24 hours</div>
              </div>
            </a>

            <div className="mt-6">
              <h3 className="font-semibold text-gray-700 mb-3">Lab Addresses</h3>
              {locations.map((loc) => (
                <div key={loc.id} className="mb-4 p-4 bg-gray-50 rounded-xl">
                  <div className="font-medium text-brand-blue mb-1">{loc.city}</div>
                  <div className="flex items-start gap-2 text-sm text-gray-600">
                    <MapPin className="h-4 w-4 text-gray-400 mt-0.5 shrink-0" />
                    {loc.address}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-500 mt-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    {loc.hours.weekdays}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Enquiry form */}
          <div className="lg:col-span-2">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <h2 className="font-bold text-gray-800 text-lg mb-5">Send an Enquiry</h2>

              {submitted ? (
                <div className="text-center py-10">
                  <div className="w-16 h-16 rounded-full bg-brand-green-light flex items-center justify-center mx-auto mb-4">
                    <Check className="h-8 w-8 text-brand-green" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Message Sent!</h3>
                  <p className="text-gray-500">We'll get back to you within a few hours. For urgent queries, please call <a href="tel:+919876543210" className="text-brand-blue font-medium">+91 98765 43210</a>.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm mb-1.5 block">Full Name *</Label>
                      <Input placeholder="Your name" required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
                    </div>
                    <div>
                      <Label className="text-sm mb-1.5 block">Mobile Number *</Label>
                      <Input placeholder="+91 XXXXX XXXXX" required value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm mb-1.5 block">Subject</Label>
                    <Input placeholder="e.g. Query about a test, report issue..." value={form.subject} onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))} />
                  </div>
                  <div>
                    <Label className="text-sm mb-1.5 block">Message *</Label>
                    <Textarea
                      placeholder="Write your query or message here..."
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    />
                  </div>
                  <Button type="submit" className="w-full bg-brand-blue hover:bg-blue-800 text-white h-11 gap-2">
                    <Send className="h-4 w-4" />
                    Send Message
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
      <WhatsAppButton />
    </>
  )
}
