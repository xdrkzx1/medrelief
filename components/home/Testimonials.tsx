import { Star, MapPin } from 'lucide-react'

const testimonials = [
  {
    name: 'Rajesh Kumar',
    city: 'Bihar Sharif',
    rating: 5,
    text: 'Very professional service. The phlebotomist came on time at 7 AM and collected the sample very gently. Reports were ready by 2 PM. Highly recommended.',
    source: 'Google Review',
  },
  {
    name: 'Priya Devi',
    city: 'Bihar Sharif',
    rating: 5,
    text: 'I booked a Full Body Checkup for my parents. The staff was very courteous and explained the reports clearly. Prices are much lower than other labs.',
    source: 'Google Review',
  },
  {
    name: 'Mohammed Azam',
    city: 'Madhubani',
    rating: 5,
    text: 'Excellent lab. Clean collection area, friendly staff. My diabetic monitoring reports come the same evening. Very convenient online portal.',
    source: 'Justdial Review',
  },
  {
    name: 'Sunita Singh',
    city: 'Bihar Sharif',
    rating: 5,
    text: 'Home collection service is the best part. The phlebotomist was trained and used proper sterile gloves. I\'ve been using MedRelief for 2 years now.',
    source: 'Google Review',
  },
  {
    name: 'Dr. Amit Sinha',
    city: 'Madhubani',
    rating: 5,
    text: 'As a referring doctor, I trust MedRelief for their accuracy. Reports are always consistent and the turnaround time is excellent for a tier-2 city lab.',
    source: 'Google Review',
  },
  {
    name: 'Geeta Kumari',
    city: 'Madhubani',
    rating: 4,
    text: 'Good lab with affordable packages. Booked Senior Citizen package for my in-laws — comprehensive tests at a very reasonable price. Thank you!',
    source: 'Justdial Review',
  },
]

export default function Testimonials() {
  return (
    <section className="py-14 bg-brand-blue-light">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-brand-dark mb-2">What Our Patients Say</h2>
          <p className="text-gray-500">Trusted by thousands of families in Bihar Sharif & Madhubani</p>
          <div className="flex items-center justify-center gap-2 mt-3">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="font-semibold text-gray-800">4.8 / 5</span>
            <span className="text-gray-500 text-sm">based on 200+ reviews</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((review) => (
            <div key={review.name} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
                {Array.from({ length: 5 - review.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-gray-300" />
                ))}
              </div>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">"{review.text}"</p>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-sm text-gray-800">{review.name}</div>
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <MapPin className="h-3 w-3" />
                    {review.city}
                  </div>
                </div>
                <span className="text-xs text-gray-400 bg-gray-50 px-2 py-1 rounded-full">{review.source}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
