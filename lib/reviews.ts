export interface CustomerReview {
  quote: string
  name: string
  location: string
  rating: number
}

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    quote:
      "The team at OCHospitalBeds made everything so easy. They delivered the hospital bed the same day and set it up perfectly for my mother.",
    name: "Sarah M.",
    location: "Orange County",
    rating: 5,
  },
  {
    quote:
      "Professional service and clean equipment. The bed was exactly what we needed for dad's recovery at home.",
    name: "Michael R.",
    location: "Los Angeles",
    rating: 5,
  },
  {
    quote:
      "Great customer service and fair prices. They were available whenever we had questions about the equipment.",
    name: "Linda K.",
    location: "San Diego",
    rating: 5,
  },
]
