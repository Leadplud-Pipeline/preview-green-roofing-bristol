import type { Icon } from "@phosphor-icons/react";
import { ArrowsClockwise, Drop, House, HouseLine, MagnifyingGlass, Shield } from "@phosphor-icons/react";

export interface ServiceData {
  slug: string;
  name: string;
  shortDesc: string;
  heroDesc: string;
  icon: Icon;
  included: string[];
  whyChoose: string[];
  faqs: { q: string; a: string }[];
  relatedSlugs: string[];
  metaTitle: string;
  metaDesc: string;
}

export const services: ServiceData[] = [
  {
    slug: "roof-repairs",
    name: "Roof Repairs",
    shortDesc: "We fix leaks, replace damaged tiles, and repair guttering to keep your property protected. Our team responds quickly to emergency repairs and provides lasting solutions.",
    heroDesc: "We fix leaks, replace damaged tiles, and repair guttering to keep your property protected. Our team responds quickly to emergency repairs and provides lasting solutions. Green Roofing (Bristol) provides professional roof repairs services across Bristol.",
    icon: HouseLine,
    included: [
      "Free initial consultation and assessment",
      "Fully qualified and experienced tradespeople",
      "Quality materials from trusted suppliers",
      "Full clean-up on completion",
      "Workmanship guarantee on all work",
      "Fully insured for your peace of mind"
    ],
    whyChoose: [
      "Experienced local team with an excellent reputation.",
      "We use only high-quality materials for lasting results.",
      "Transparent pricing with no hidden costs.",
      "Fully insured and guaranteed work."
    ],
    faqs: [
      { q: "How much does roof repairs cost?", a: "Every job is different. We offer free, no-obligation quotes so you know exactly what to expect before any work begins." },
      { q: "How long does the work usually take?", a: "Timescales depend on the scope of the job. We will give you a clear timeline during your free consultation." },
      { q: "Are you fully insured?", a: "Yes. We carry full public liability insurance and all our work is guaranteed." }
    ],
    relatedSlugs: [],
    metaTitle: "Roof Repairs in Bristol | Green Roofing (Bristol)",
    metaDesc: "Professional roof repairs in Bristol and Bristol. Green Roofing (Bristol) offers free quotes, quality workmanship, and fully insured services."
  },
  {
    slug: "roof-replacement",
    name: "Roof Replacement",
    shortDesc: "Complete roof replacements using quality materials and expert installation. We handle everything from removing old roofing to fitting new tiles or slates.",
    heroDesc: "Complete roof replacements using quality materials and expert installation. We handle everything from removing old roofing to fitting new tiles or slates. Green Roofing (Bristol) provides professional roof replacement services across Bristol.",
    icon: ArrowsClockwise,
    included: [
      "Free initial consultation and assessment",
      "Fully qualified and experienced tradespeople",
      "Quality materials from trusted suppliers",
      "Full clean-up on completion",
      "Workmanship guarantee on all work",
      "Fully insured for your peace of mind"
    ],
    whyChoose: [
      "Experienced local team with an excellent reputation.",
      "We use only high-quality materials for lasting results.",
      "Transparent pricing with no hidden costs.",
      "Fully insured and guaranteed work."
    ],
    faqs: [
      { q: "How much does roof replacement cost?", a: "Every job is different. We offer free, no-obligation quotes so you know exactly what to expect before any work begins." },
      { q: "How long does the work usually take?", a: "Timescales depend on the scope of the job. We will give you a clear timeline during your free consultation." },
      { q: "Are you fully insured?", a: "Yes. We carry full public liability insurance and all our work is guaranteed." }
    ],
    relatedSlugs: [],
    metaTitle: "Roof Replacement in Bristol | Green Roofing (Bristol)",
    metaDesc: "Professional roof replacement in Bristol and Bristol. Green Roofing (Bristol) offers free quotes, quality workmanship, and fully insured services."
  },
  {
    slug: "new-roof-installation",
    name: "New Roof Installation",
    shortDesc: "Professional installation of new roofs for extensions, conversions, and new builds. We work with all roofing materials to suit your property and budget.",
    heroDesc: "Professional installation of new roofs for extensions, conversions, and new builds. We work with all roofing materials to suit your property and budget. Green Roofing (Bristol) provides professional new roof installation services across Bristol.",
    icon: House,
    included: [
      "Free initial consultation and assessment",
      "Fully qualified and experienced tradespeople",
      "Quality materials from trusted suppliers",
      "Full clean-up on completion",
      "Workmanship guarantee on all work",
      "Fully insured for your peace of mind"
    ],
    whyChoose: [
      "Experienced local team with an excellent reputation.",
      "We use only high-quality materials for lasting results.",
      "Transparent pricing with no hidden costs.",
      "Fully insured and guaranteed work."
    ],
    faqs: [
      { q: "How much does new roof installation cost?", a: "Every job is different. We offer free, no-obligation quotes so you know exactly what to expect before any work begins." },
      { q: "How long does the work usually take?", a: "Timescales depend on the scope of the job. We will give you a clear timeline during your free consultation." },
      { q: "Are you fully insured?", a: "Yes. We carry full public liability insurance and all our work is guaranteed." }
    ],
    relatedSlugs: [],
    metaTitle: "New Roof Installation in Bristol | Green Roofing (Bristol)",
    metaDesc: "Professional new roof installation in Bristol and Bristol. Green Roofing (Bristol) offers free quotes, quality workmanship, and fully insured services."
  },
  {
    slug: "roof-maintenance",
    name: "Roof Maintenance",
    shortDesc: "Regular inspections and maintenance to prevent costly problems before they start. We clean gutters, check for loose tiles, and ensure your roof stays in top condition.",
    heroDesc: "Regular inspections and maintenance to prevent costly problems before they start. We clean gutters, check for loose tiles, and ensure your roof stays in top condition. Green Roofing (Bristol) provides professional roof maintenance services across Bristol.",
    icon: Shield,
    included: [
      "Free initial consultation and assessment",
      "Fully qualified and experienced tradespeople",
      "Quality materials from trusted suppliers",
      "Full clean-up on completion",
      "Workmanship guarantee on all work",
      "Fully insured for your peace of mind"
    ],
    whyChoose: [
      "Experienced local team with an excellent reputation.",
      "We use only high-quality materials for lasting results.",
      "Transparent pricing with no hidden costs.",
      "Fully insured and guaranteed work."
    ],
    faqs: [
      { q: "How much does roof maintenance cost?", a: "Every job is different. We offer free, no-obligation quotes so you know exactly what to expect before any work begins." },
      { q: "How long does the work usually take?", a: "Timescales depend on the scope of the job. We will give you a clear timeline during your free consultation." },
      { q: "Are you fully insured?", a: "Yes. We carry full public liability insurance and all our work is guaranteed." }
    ],
    relatedSlugs: [],
    metaTitle: "Roof Maintenance in Bristol | Green Roofing (Bristol)",
    metaDesc: "Professional roof maintenance in Bristol and Bristol. Green Roofing (Bristol) offers free quotes, quality workmanship, and fully insured services."
  },
  {
    slug: "guttering-services",
    name: "Guttering Services",
    shortDesc: "Installation, repair, and cleaning of gutters and downpipes to protect your property from water damage. We use quality materials that are built to last.",
    heroDesc: "Installation, repair, and cleaning of gutters and downpipes to protect your property from water damage. We use quality materials that are built to last. Green Roofing (Bristol) provides professional guttering services services across Bristol.",
    icon: Drop,
    included: [
      "Free initial consultation and assessment",
      "Fully qualified and experienced tradespeople",
      "Quality materials from trusted suppliers",
      "Full clean-up on completion",
      "Workmanship guarantee on all work",
      "Fully insured for your peace of mind"
    ],
    whyChoose: [
      "Experienced local team with an excellent reputation.",
      "We use only high-quality materials for lasting results.",
      "Transparent pricing with no hidden costs.",
      "Fully insured and guaranteed work."
    ],
    faqs: [
      { q: "How much does guttering services cost?", a: "Every job is different. We offer free, no-obligation quotes so you know exactly what to expect before any work begins." },
      { q: "How long does the work usually take?", a: "Timescales depend on the scope of the job. We will give you a clear timeline during your free consultation." },
      { q: "Are you fully insured?", a: "Yes. We carry full public liability insurance and all our work is guaranteed." }
    ],
    relatedSlugs: [],
    metaTitle: "Guttering Services in Bristol | Green Roofing (Bristol)",
    metaDesc: "Professional guttering services in Bristol and Bristol. Green Roofing (Bristol) offers free quotes, quality workmanship, and fully insured services."
  },
  {
    slug: "roof-surveys",
    name: "Roof Surveys",
    shortDesc: "Detailed roof inspections and condition reports for insurance claims or property purchases. We provide honest assessments with clear recommendations for any work needed.",
    heroDesc: "Detailed roof inspections and condition reports for insurance claims or property purchases. We provide honest assessments with clear recommendations for any work needed. Green Roofing (Bristol) provides professional roof surveys services across Bristol.",
    icon: MagnifyingGlass,
    included: [
      "Free initial consultation and assessment",
      "Fully qualified and experienced tradespeople",
      "Quality materials from trusted suppliers",
      "Full clean-up on completion",
      "Workmanship guarantee on all work",
      "Fully insured for your peace of mind"
    ],
    whyChoose: [
      "Experienced local team with an excellent reputation.",
      "We use only high-quality materials for lasting results.",
      "Transparent pricing with no hidden costs.",
      "Fully insured and guaranteed work."
    ],
    faqs: [
      { q: "How much does roof surveys cost?", a: "Every job is different. We offer free, no-obligation quotes so you know exactly what to expect before any work begins." },
      { q: "How long does the work usually take?", a: "Timescales depend on the scope of the job. We will give you a clear timeline during your free consultation." },
      { q: "Are you fully insured?", a: "Yes. We carry full public liability insurance and all our work is guaranteed." }
    ],
    relatedSlugs: [],
    metaTitle: "Roof Surveys in Bristol | Green Roofing (Bristol)",
    metaDesc: "Professional roof surveys in Bristol and Bristol. Green Roofing (Bristol) offers free quotes, quality workmanship, and fully insured services."
  }
];

export function getServiceBySlug(slug: string): ServiceData | undefined {
  return services.find(s => s.slug === slug);
}
