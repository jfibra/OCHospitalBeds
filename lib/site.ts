export const SITE = {
  name: "OCHospitalBeds.com",
  shortName: "OCHospitalBeds",
  url: "https://www.ochospitalbeds.com",
  description:
    "Professional hospital bed rental and home medical equipment delivery throughout Southern California, including Orange County, Los Angeles, San Diego, Riverside, and San Bernardino.",
  gaMeasurementId: "G-VSHWTKDWRK",
  gtmContainerId: "GTM-M6QZMLCN",
  serviceAreas: [
    "Orange County",
    "Los Angeles County",
    "San Diego County",
    "Riverside County",
    "San Bernardino County",
  ],
} as const

export const SITE_CONTACT = {
  phoneDisplay: "(714) 900-2625",
  phoneHref: "tel:+1-714-900-2625",
  phonePlain: "+1-714-900-2625",
  email: "info@ochospitalbeds.com",
  emailHref: "mailto:info@ochospitalbeds.com",
} as const

// Matches the opening hours in StructuredData.tsx.
export const SITE_HOURS = {
  weekdays: "Mon–Fri: 8AM–6PM",
  emergency: "24/7 emergency support",
} as const