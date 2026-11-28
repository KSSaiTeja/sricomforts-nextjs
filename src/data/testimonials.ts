export type Testimonial = {
  id: string;
  name: string;
  role: string;
  company: string;
  headline: string;
  body: string;
  rating: number;
  badge?: string;
  documentUrl?: string;
  documentLabel?: string;
  image?: string;
  imageAlt?: string;
};

export type TestimonialsSectionData = {
  label: string;
  title: string;
  subtitle: string;
  ctaPrompt: string;
  ctaLabel: string;
  ctaHref: string;
};

export const testimonialsSection: TestimonialsSectionData = {
  label: "What Clients Say",
  title: "Proven Track Record Across South India's Landmarks.",
  subtitle:
    "Metro rail leadership, healthcare directors, industrial manufacturers, and decade-long commercial partners share how Sri\u00A0Comforts delivers engineering excellence and dependable service.",
  ctaPrompt: "Ready for an HVAC partner you can rely on year after year?",
  ctaLabel: "Schedule a Consultation",
  ctaHref: "#website-contact-form",
};

/**
 * Authentic client testimonials backed by official commendation letters and certificates.
 */
export const testimonials: Testimonial[] = [
  {
    id: "lt-metro-rail",
    name: "T. V. Ganesh",
    role: "MEP - Head, Hyderabad Metro Rail Project",
    company: "Larsen & Toubro Construction (Buildings & Factories IC)",
    badge: "Mega Infrastructure · Metro Rail",
    headline:
      "Tireless commitment to completion, adhering to high standards of quality and safety.",
    body: "On behalf of the Stations Team at Hyderabad Metro Rail Project, I would like to extend my gratitude & appreciation for the HVAC work carried by M/s Sri\u00A0Comforts at Stage 1 & 2 of the Prestigious Hyderabad Metro Rail Project. Your tireless commitment to completions of work and adherence to high standard of quality and safety is highly appreciated. I feel honored to be associated with such a wonderful team.",
    rating: 5,
    documentUrl: "/images/testimonials/lt-metro-testimonial.png",
    documentLabel: "Official Commendation",
  },
  {
    id: "southern-gem-hospital",
    name: "Dr. Nitesh Agarwal",
    role: "Managing Director",
    company: "Southern Gem Hospital, Basheerbagh, Hyderabad",
    badge: "Healthcare · Critical OT & AMC",
    headline:
      "Same-day emergency response for our OT, followed by comprehensive AMC across 30+ units.",
    body: "In today's world, air conditioning is not a luxury but a necessity. When two units failed in our operation theatre and deluxe room, the Sri\u00A0Comforts tech team came around the same day. They not only sorted the ACs but also did a general service the real way it has to be done. We were so impressed that we gave them the AMC of all our 30+ Daikin ACs and purchased units for our home as well. All our ACs are in good health, and we have no complaints about their turnaround time for breakdown calls.",
    rating: 5,
  },
  {
    id: "agromech-industries",
    name: "Sanjay C. Jain",
    role: "Managing Partner",
    company: "Agromech Industries, Sanathnagar, Hyderabad",
    badge: "Commercial · Turnkey Plant",
    headline:
      "Total turnkey HVAC project delivered with professional attitude in service and pricing.",
    body: "We are into the business of kitchenware, catering to both commercial and domestic segments. We have taken the services of Sri\u00A0Comforts for the total turnkey project of installing HVAC for our new project. We are very much pleased with their professional attitude in terms of service and pricing. We look forward to work with them again and we highly recommend Sri\u00A0Comforts air products and services.",
    rating: 5,
    documentUrl: "/images/testimonials/agromech-testimonial.jpg",
    documentLabel: "Framed Testimonial",
  },
  {
    id: "4-wheel-driven-cafe",
    name: "S.M. Jain",
    role: "Managing Partner & Member, BNI Artha Chapter",
    company: "4 Wheel Travels & Driven Cafe (Hyderabad & Bangalore)",
    badge: "Hospitality & Corporate · 10-Yr VRV Partner",
    headline:
      "A 10-year relationship: 10,000 sft VRV plant plus multi-city cafe expansions.",
    body: "I am associated with Sri\u00A0Comforts since 10 years. They installed a central AC plant for my office & residence covering an area of 10,000 sft in Banjara Hills 9 years back. The performance of Daikin VRV Technology AC plant & their amazing service levels are commendable. Ever since, Sri\u00A0Comforts have also installed two more central AC plants at Driven Cafe in Hyderabad (2,300 sft) & Bangalore (4,000 sft). Sri\u00A0Comforts is truly the trusted 'one stop shop' for all air conditioning needs.",
    rating: 5,
    documentUrl: "/images/testimonials/4wheel-driven-cafe-testimonial.jpg",
    documentLabel: "Official Letter",
  },
  {
    id: "southern-gem-certificate",
    name: "Clinical & Facility Operations",
    role: "Hospital Facility Administration",
    company: "Southern Gem Hospital (Certificate of Achievement)",
    badge: "Healthcare · Certificate of Achievement",
    headline:
      "Top-notch from initial discussion to immaculate install: calm, cool, and comfortable.",
    body: "From the moment that we met with Sri\u00A0Comforts and got the services accomplished, both our facilities are 'Calm, Cool and Comfortable'. Every step in the process, from the initial discussion of purchase and service options, to the installation, then the follow-up by the tech, was top notch. The staff that installed the system were extremely courteous, cleaned up after they were finished, and were very informative about the new system. We strongly recommend Sri\u00A0Comforts to all our spheres.",
    rating: 5,
  },
];


