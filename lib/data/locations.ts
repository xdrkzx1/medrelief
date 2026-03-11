export type Location = {
  id: string
  slug: string
  name: string
  city: string
  address: string
  landmark: string
  phone: string[]
  email: string
  hours: {
    weekdays: string
    saturday: string
    sunday: string
  }
  homeCollectionHours: string
  homeCollectionAreas: string[]
  facilities: string[]
  googleMapsUrl: string
  googleMapsEmbed: string
  coordinates: { lat: number; lng: number }
  imageUrl?: string
}

export const locations: Location[] = [
  {
    id: '1',
    slug: 'bihar-sharif',
    name: 'MedRelief Diagnostic – Bihar Sharif',
    city: 'Bihar Sharif',
    address: 'Station Road, Near Nalanda Medical College, Bihar Sharif, Nalanda – 803101',
    landmark: 'Near Nalanda Medical College & Hospital',
    phone: ['+91 98765 43210', '+91 06112 234567'],
    email: 'biharshareef@medrelief.in',
    hours: {
      weekdays: '6:00 AM – 8:00 PM',
      saturday: '6:00 AM – 6:00 PM',
      sunday: '7:00 AM – 12:00 PM (Urgent only)',
    },
    homeCollectionHours: '6:00 AM – 10:00 AM',
    homeCollectionAreas: [
      'Bihar Sharif City',
      'Asthawan',
      'Rajgir',
      'Nalanda',
      'Ben',
      'Sarmera',
      'Hilsa',
    ],
    facilities: [
      'NABL-aligned Quality Processes',
      'Barcode-based Sample Tracking',
      'Online Report Access',
      'Home Sample Collection',
      'Air-conditioned Waiting Area',
      'Separate Collection Bays',
      'Female Phlebotomist Available',
      'COVID-safe protocols',
    ],
    googleMapsUrl: 'https://maps.google.com/?q=Bihar+Sharif+Nalanda+Bihar',
    googleMapsEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3602.4!2d85.523!3d25.197!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDExJzQ5LjIiTiA4NcKwMzEnMjIuOCJF!5e0!3m2!1sen!2sin!4v1',
    coordinates: { lat: 25.197, lng: 85.523 },
  },
  {
    id: '2',
    slug: 'madhubani',
    name: 'MedRelief Diagnostic – Madhubani',
    city: 'Madhubani',
    address: 'Nehru Chowk, Near District Hospital, Madhubani – 847211',
    landmark: 'Near District Hospital Madhubani',
    phone: ['+91 98765 43211', '+91 06276 234567'],
    email: 'madhubani@medrelief.in',
    hours: {
      weekdays: '6:00 AM – 7:00 PM',
      saturday: '6:00 AM – 5:00 PM',
      sunday: 'Closed',
    },
    homeCollectionHours: '6:00 AM – 10:00 AM',
    homeCollectionAreas: [
      'Madhubani City',
      'Jainagar',
      'Jhanjharpur',
      'Benipatti',
      'Phulparas',
      'Bisfi',
    ],
    facilities: [
      'NABL-aligned Quality Processes',
      'Barcode-based Sample Tracking',
      'Online Report Access',
      'Home Sample Collection',
      'Comfortable Waiting Area',
      'Dedicated Collection Room',
      'Female Phlebotomist Available',
    ],
    googleMapsUrl: 'https://maps.google.com/?q=Madhubani+Bihar',
    googleMapsEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3577.4!2d86.074!3d26.355!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDIxJzE4LjAiTiA4NsKwMDQnMjYuNCJF!5e0!3m2!1sen!2sin!4v1',
    coordinates: { lat: 26.355, lng: 86.074 },
  },
]

export function getLocationBySlug(slug: string): Location | undefined {
  return locations.find((l) => l.slug === slug)
}
