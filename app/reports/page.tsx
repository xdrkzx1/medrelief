'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { FileDown, Phone, Lock, Check, FlaskConical, Calendar, MapPin, RefreshCw, Share2 } from 'lucide-react'
import type { Metadata } from 'next'

const mockReports = [
  {
    id: 'MR202401',
    name: 'Complete Blood Count (CBC)',
    date: '2024-12-10',
    location: 'Bihar Sharif',
    status: 'Ready',
    tests: 17,
  },
  {
    id: 'MR202402',
    name: 'Thyroid Profile Total',
    date: '2024-11-22',
    location: 'Bihar Sharif',
    status: 'Ready',
    tests: 3,
  },
  {
    id: 'MR202403',
    name: 'Full Body Checkup – Basic',
    date: '2024-09-15',
    location: 'Madhubani',
    status: 'Ready',
    tests: 42,
  },
  {
    id: 'MR202404',
    name: 'Lipid Profile',
    date: '2024-07-08',
    location: 'Bihar Sharif',
    status: 'Ready',
    tests: 7,
  },
]

export default function ReportsPage() {
  const [loggedIn, setLoggedIn] = useState(false)
  const [mobile, setMobile] = useState('')
  const [otp, setOtp] = useState('')
  const [otpSent, setOtpSent] = useState(false)
  const [labId, setLabId] = useState('')
  const [password, setPassword] = useState('')
  const [downloading, setDownloading] = useState<string | null>(null)

  function sendOtp() {
    if (mobile.length >= 10) setOtpSent(true)
  }

  function loginWithOtp() {
    if (otp.length >= 4) setLoggedIn(true)
  }

  function loginWithLabId() {
    if (labId && password) setLoggedIn(true)
  }

  function handleDownload(id: string) {
    setDownloading(id)
    setTimeout(() => {
      setDownloading(null)
      alert(`Report ${id} download simulated. In production, a PDF will be served from the secure backend.`)
    }, 1500)
  }

  return (
    <div>
      <div className="bg-brand-dark py-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-2">
            <FileDown className="h-7 w-7 text-white" />
            <h1 className="text-3xl font-bold text-white">Download Lab Reports</h1>
          </div>
          <p className="text-gray-400">Securely access and download your MedRelief diagnostic reports</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-10">
        {!loggedIn ? (
          <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h2 className="font-bold text-gray-800 text-lg mb-1">Patient Login</h2>
              <p className="text-sm text-gray-500">Login to view and download your lab reports</p>
            </div>

            <div className="p-6">
              <Tabs defaultValue="otp">
                <TabsList className="w-full mb-5">
                  <TabsTrigger value="otp" className="flex-1 gap-2">
                    <Phone className="h-4 w-4" /> Mobile + OTP
                  </TabsTrigger>
                  <TabsTrigger value="labid" className="flex-1 gap-2">
                    <Lock className="h-4 w-4" /> Lab ID + Password
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="otp">
                  <div className="space-y-4">
                    <div>
                      <Label className="text-sm mb-1.5 block">Mobile Number</Label>
                      <div className="flex gap-2">
                        <Input
                          placeholder="10-digit mobile number"
                          value={mobile}
                          onChange={(e) => setMobile(e.target.value)}
                          maxLength={10}
                          type="tel"
                        />
                        <Button
                          onClick={sendOtp}
                          disabled={mobile.length < 10 || otpSent}
                          className="bg-brand-blue hover:bg-blue-800 text-white shrink-0"
                        >
                          {otpSent ? 'Sent ✓' : 'Send OTP'}
                        </Button>
                      </div>
                    </div>
                    {otpSent && (
                      <div>
                        <Label className="text-sm mb-1.5 block">Enter OTP</Label>
                        <Input
                          placeholder="4-digit OTP"
                          value={otp}
                          onChange={(e) => setOtp(e.target.value)}
                          maxLength={6}
                          type="text"
                        />
                        <p className="text-xs text-gray-500 mt-1">
                          OTP sent to +91 {mobile}.{' '}
                          <button className="text-brand-blue hover:underline" onClick={() => setOtpSent(false)}>Resend</button>
                        </p>
                        <p className="text-xs text-gray-400 mt-1 italic">(Demo: enter any 4+ digits)</p>
                      </div>
                    )}
                    <Button
                      onClick={loginWithOtp}
                      disabled={!otpSent || otp.length < 4}
                      className="w-full bg-brand-blue hover:bg-blue-800 text-white h-11"
                    >
                      Login & View Reports
                    </Button>
                  </div>
                </TabsContent>

                <TabsContent value="labid">
                  <div className="space-y-4">
                    <div>
                      <Label className="text-sm mb-1.5 block">Lab-issued Patient ID</Label>
                      <Input
                        placeholder="e.g. MRBSH-12345"
                        value={labId}
                        onChange={(e) => setLabId(e.target.value)}
                      />
                    </div>
                    <div>
                      <Label className="text-sm mb-1.5 block">Password / Date of Birth</Label>
                      <Input
                        type="password"
                        placeholder="Password or DD/MM/YYYY"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                      <p className="text-xs text-gray-400 mt-1 italic">(Demo: enter anything)</p>
                    </div>
                    <Button
                      onClick={loginWithLabId}
                      disabled={!labId || !password}
                      className="w-full bg-brand-blue hover:bg-blue-800 text-white h-11"
                    >
                      Login & View Reports
                    </Button>
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            <div className="bg-gray-50 p-4 text-center text-sm text-gray-500 border-t border-gray-100">
              Having trouble? <a href="tel:+919876543210" className="text-brand-blue hover:underline font-medium">Call +91 98765 43210</a> or{' '}
              <a href="https://wa.me/919876543210" className="text-brand-green hover:underline font-medium" target="_blank" rel="noopener noreferrer">WhatsApp us</a>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-bold text-gray-800 text-lg">My Reports</h2>
                <p className="text-sm text-gray-500">Logged in as +91 {mobile || labId}</p>
              </div>
              <button onClick={() => { setLoggedIn(false); setOtp(''); setOtpSent(false); setMobile(''); }} className="text-sm text-gray-500 hover:text-red-500 flex items-center gap-1">
                <RefreshCw className="h-4 w-4" /> Logout
              </button>
            </div>

            {mockReports.map((report) => (
              <div key={report.id} className="bg-white border border-gray-200 rounded-2xl p-5 hover:border-brand-blue transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-brand-blue-light flex items-center justify-center shrink-0">
                      <FlaskConical className="h-5 w-5 text-brand-blue" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800 mb-1">{report.name}</h3>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500">
                        <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" />{report.date}</span>
                        <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" />{report.location}</span>
                        <span>{report.tests} parameters</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2 shrink-0">
                    <Badge className="bg-green-100 text-green-700 border-0 text-xs flex items-center gap-1">
                      <Check className="h-3 w-3" /> {report.status}
                    </Badge>
                    <span className="text-xs text-gray-400 font-mono">{report.id}</span>
                  </div>
                </div>
                <div className="flex gap-2 mt-4 pt-3 border-t border-gray-100">
                  <Button
                    onClick={() => handleDownload(report.id)}
                    disabled={downloading === report.id}
                    className="bg-brand-blue hover:bg-blue-800 text-white gap-2 text-sm h-9"
                    size="sm"
                  >
                    {downloading === report.id ? (
                      <><RefreshCw className="h-3.5 w-3.5 animate-spin" /> Downloading...</>
                    ) : (
                      <><FileDown className="h-3.5 w-3.5" /> Download PDF</>
                    )}
                  </Button>
                  <Button variant="outline" size="sm" className="gap-2 text-sm h-9 border-gray-300">
                    <Share2 className="h-3.5 w-3.5" /> Share
                  </Button>
                </div>
              </div>
            ))}

            <div className="bg-brand-blue-light border border-blue-200 rounded-xl p-4 text-sm text-brand-blue">
              <strong>Note:</strong> Only your most recent reports are shown. For older reports, contact our lab at +91 98765 43210.
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
