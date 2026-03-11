'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Stethoscope, Check, Send, ShieldCheck, FlaskConical, Clock, FileText, Phone } from 'lucide-react'
import WhatsAppButton from '@/components/shared/WhatsAppButton'

const capabilities = [
  'Complete Hematology (CBC, Peripheral Smear, ESR, Reticulocyte)',
  'Clinical Biochemistry (LFT, KFT, Lipids, Electrolytes, Glucose)',
  'Immunoassay (Thyroid, Hormones, Tumour Markers, Infectious)',
  'Microbiology (Cultures, Sensitivity, Parasitology)',
  'Serology (HIV, HBsAg, HCV, VDRL, Dengue, Malaria)',
  'Urinalysis (Routine, Microscopy, Microalbumin, 24-hr)',
  'Coagulation (PT/INR, APTT, D-Dimer)',
  'Histopathology & Cytology (Biopsy, FNAC, Pap Smear)',
]

export default function ForDoctorsPage() {
  const [form, setForm] = useState({ name: '', clinic: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  return (
    <>
      <div className="bg-gradient-to-r from-brand-dark to-blue-900 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-3">
            <Stethoscope className="h-7 w-7 text-white" />
            <h1 className="text-3xl font-bold text-white">For Doctors &amp; Hospitals</h1>
          </div>
          <p className="text-blue-200 max-w-xl">
            Partner with MedRelief Diagnostic for reliable, fast lab results you can trust in your clinical practice.
          </p>
          <div className="flex flex-wrap gap-3 mt-5">
            <a href="tel:+919876543210">
              <Button className="bg-white text-brand-dark hover:bg-gray-100 gap-2 h-11">
                <Phone className="h-4 w-4" /> Call for Rate Card
              </Button>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            {/* Why refer */}
            <div>
              <h2 className="text-xl font-bold text-brand-dark mb-4">Why Refer to MedRelief?</h2>
              <div className="space-y-3">
                {[
                  { icon: ShieldCheck, text: 'NABL-aligned quality with stringent internal QC at every shift' },
                  { icon: Clock, text: 'Fastest TAT in the region — most routine panels same day' },
                  { icon: FlaskConical, text: '200+ tests and specialized panels available under one roof' },
                  { icon: FileText, text: 'Digital reports signed by MD pathologists, accessible by your patients online' },
                  { icon: Check, text: 'Home collection available — reducing patient travel and improving compliance' },
                  { icon: Check, text: 'Transparent, consistent pricing with no hidden fees' },
                ].map((item, i) => {
                  const Icon = item.icon
                  return (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-7 h-7 rounded-lg bg-brand-blue-light flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="h-4 w-4 text-brand-blue" />
                      </div>
                      <p className="text-sm text-gray-600">{item.text}</p>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Referral process */}
            <div className="bg-brand-blue-light border border-blue-200 rounded-2xl p-5">
              <h2 className="text-xl font-bold text-brand-dark mb-4">Simple Referral Process</h2>
              <div className="space-y-3">
                {[
                  { step: 1, text: 'Write the required tests on your prescription pad' },
                  { step: 2, text: 'Patient visits our lab or books home collection' },
                  { step: 3, text: 'Sample collected and processed with your name on the report' },
                  { step: 4, text: 'Patient downloads report via portal — you can review together' },
                ].map((s) => (
                  <div key={s.step} className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-full bg-brand-blue text-white text-sm flex items-center justify-center font-bold shrink-0">
                      {s.step}
                    </div>
                    <p className="text-sm text-gray-700">{s.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Capabilities */}
            <div>
              <h2 className="text-xl font-bold text-brand-dark mb-4">Lab Capabilities</h2>
              <div className="space-y-2">
                {capabilities.map((cap) => (
                  <div key={cap} className="flex items-start gap-2 text-sm text-gray-600">
                    <Check className="h-4 w-4 text-brand-green shrink-0 mt-0.5" />
                    {cap}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div>
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm sticky top-24">
              <h2 className="font-bold text-gray-800 text-lg mb-1">Request Partnership Call</h2>
              <p className="text-sm text-gray-500 mb-5">Leave your details and we'll share our rate card and discuss how we can work together.</p>

              {submitted ? (
                <div className="text-center py-8">
                  <div className="w-14 h-14 rounded-full bg-brand-green-light flex items-center justify-center mx-auto mb-3">
                    <Check className="h-7 w-7 text-brand-green" />
                  </div>
                  <h3 className="font-bold text-gray-800 mb-1">Request Received!</h3>
                  <p className="text-sm text-gray-500">We will call you within 24 hours. For immediate queries, call <a href="tel:+919876543210" className="text-brand-blue font-medium">+91 98765 43210</a>.</p>
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }} className="space-y-4">
                  <div>
                    <Label className="text-sm mb-1.5 block">Your Name *</Label>
                    <Input placeholder="Dr. Full Name" required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
                  </div>
                  <div>
                    <Label className="text-sm mb-1.5 block">Clinic / Hospital Name</Label>
                    <Input placeholder="Clinic or hospital name" value={form.clinic} onChange={(e) => setForm((f) => ({ ...f, clinic: e.target.value }))} />
                  </div>
                  <div>
                    <Label className="text-sm mb-1.5 block">Mobile Number *</Label>
                    <Input placeholder="+91 XXXXX XXXXX" required value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} />
                  </div>
                  <div>
                    <Label className="text-sm mb-1.5 block">Message (optional)</Label>
                    <Textarea placeholder="Any specific requirements or questions..." rows={3} value={form.message} onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))} />
                  </div>
                  <Button type="submit" className="w-full bg-brand-blue hover:bg-blue-800 text-white h-11 gap-2">
                    <Send className="h-4 w-4" />
                    Request Partnership Call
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
