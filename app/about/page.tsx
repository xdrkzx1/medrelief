import type { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ShieldCheck, Award, Users, FlaskConical, CheckCircle, Microscope } from 'lucide-react'
import WhatsAppButton from '@/components/shared/WhatsAppButton'

export const metadata: Metadata = {
  title: 'About Us & Quality | MedRelief Diagnostic',
  description: 'Learn about MedRelief Diagnostic\'s commitment to quality, accuracy, and affordability in Bihar Sharif and Madhubani.',
}

export default function AboutPage() {
  return (
    <>
      <div className="bg-brand-blue py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl font-bold text-white mb-2">About MedRelief Diagnostic</h1>
          <p className="text-blue-200 max-w-2xl">Bringing precision diagnostics and compassionate care to Bihar Sharif and Madhubani.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 space-y-16">
        {/* Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-2xl font-bold text-brand-dark mb-4">Our Story</h2>
            <div className="space-y-3 text-gray-600 leading-relaxed">
              <p>
                MedRelief Diagnostic was founded with a clear mission: to bring the diagnostic quality of national chains to the heart of Bihar — without the price tag that comes with them.
              </p>
              <p>
                Operating in Bihar Sharif and Madhubani, we have served tens of thousands of families, helping doctors diagnose faster, patients recover sooner, and communities stay healthier.
              </p>
              <p>
                Our labs are equipped with modern analyzers, run by qualified MD pathologists, and staffed by trained technical professionals who care deeply about accuracy and patient dignity.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { value: '50,000+', label: 'Tests Processed' },
              { value: '10+', label: 'Years of Service' },
              { value: '200+', label: 'Tests Available' },
              { value: '4.8★', label: 'Patient Rating' },
            ].map((s) => (
              <div key={s.label} className="bg-brand-blue-light rounded-2xl p-5 text-center border border-blue-100">
                <div className="text-3xl font-bold text-brand-blue mb-1">{s.value}</div>
                <div className="text-sm text-gray-500">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="bg-brand-blue-light rounded-2xl p-6 border border-blue-100">
            <h3 className="font-bold text-brand-blue text-lg mb-2">Our Mission</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              To provide accurate, affordable, and accessible diagnostic services that empower patients and support healthcare providers in tier-2 and tier-3 cities of Bihar.
            </p>
          </div>
          <div className="bg-brand-green-light rounded-2xl p-6 border border-green-100">
            <h3 className="font-bold text-brand-green text-lg mb-2">Our Vision</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              A Bihar where quality diagnostics are not a privilege of big cities — where every patient, regardless of location or income, gets accurate results they can trust.
            </p>
          </div>
        </div>

        {/* Quality section */}
        <div>
          <h2 className="text-2xl font-bold text-brand-dark mb-6 text-center">Quality &amp; Accreditation</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: ShieldCheck,
                title: 'NABL-Aligned Processes',
                desc: 'Our quality management processes are designed in alignment with NABL (National Accreditation Board for Testing and Calibration Laboratories) standards.',
              },
              {
                icon: Microscope,
                title: 'Advanced Analyzers',
                desc: 'Fully automated hematology analyzers, biochemistry analyzers, and immunoassay systems ensure consistent, accurate results.',
              },
              {
                icon: CheckCircle,
                title: 'Barcode Sample Tracking',
                desc: 'Every sample is barcoded from the moment of collection, ensuring sample identity is maintained through every step of processing.',
              },
              {
                icon: FlaskConical,
                title: 'External Quality Programs',
                desc: 'We participate in external quality assurance (EQA) programs to benchmark our performance against national and international standards.',
              },
              {
                icon: Users,
                title: 'Qualified Pathologists',
                desc: 'All reports are reviewed and digitally signed by MD Pathologists with extensive experience in clinical laboratory medicine.',
              },
              {
                icon: Award,
                title: 'Continuous Training',
                desc: 'Our technical staff undergoes regular training and competency assessment to maintain the highest standards of pre-analytical and analytical quality.',
              },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="bg-white border border-gray-200 rounded-2xl p-5 hover:shadow-md transition-shadow">
                  <Icon className="h-7 w-7 text-brand-blue mb-3" />
                  <h3 className="font-semibold text-gray-800 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Team */}
        <div>
          <h2 className="text-2xl font-bold text-brand-dark mb-6 text-center">Our Team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { name: 'Dr. Sanjay Kumar Sinha', role: 'MD Pathology – Chief Pathologist', bio: 'Over 15 years in clinical pathology. Specialized in hematology and histopathology. Previously worked at PMCH Patna.', location: 'Bihar Sharif' },
              { name: 'Dr. Meena Devi', role: 'MD Pathology – Consultant Pathologist', bio: '12 years of experience in biochemistry and immunology. Expert in diabetes and thyroid disorder diagnostics.', location: 'Bihar Sharif' },
              { name: 'Dr. Rajesh Jha', role: 'DMLT, MSc – Lab Manager', bio: 'Senior lab technician with 10 years at MedRelief. Specialist in quality management and internal audits.', location: 'Madhubani' },
            ].map((member) => (
              <div key={member.name} className="bg-white border border-gray-200 rounded-2xl p-5">
                <div className="w-14 h-14 rounded-full bg-brand-blue-light flex items-center justify-center mb-3 text-2xl font-bold text-brand-blue">
                  {member.name.split(' ')[1][0]}
                </div>
                <h3 className="font-bold text-gray-800">{member.name}</h3>
                <p className="text-xs text-brand-blue font-medium mb-2">{member.role}</p>
                <p className="text-sm text-gray-500 mb-2">{member.bio}</p>
                <span className="text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded-full">{member.location}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <Link href="/contact">
            <Button className="bg-brand-blue hover:bg-blue-800 text-white gap-2">
              Contact Us <FlaskConical className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
      <WhatsAppButton />
    </>
  )
}
