import type { DemoTemplateId } from "@/data/demoTemplates";

export type DemoBusiness = {
  slug: string;
  name: string;
  city: string;
  region: string;
  phone: string;
  template: DemoTemplateId;
  headline: string;
  subheadline: string;
  services: string[];
  serviceAreas: string[];
  trustSignals: string[];
  cta: string;
};

export const demoBusinesses: DemoBusiness[] = [
  {
    slug: "coolpro-air-x7k29",
    name: "CoolPro Air & Heating",
    city: "Phoenix",
    region: "Arizona",
    phone: "Needs Verification",
    template: "emergency-repair",
    headline: "Fast HVAC help when the house will not cool down.",
    subheadline:
      "A working demo for urgent AC repair calls, same-day comfort requests, and clear quote flow.",
    services: ["Emergency AC Repair", "Heating Repair", "Thermostat Issues", "System Diagnostics"],
    serviceAreas: ["Phoenix", "Tempe", "Scottsdale", "Needs Verification"],
    trustSignals: ["Licensed status: Needs Verification", "Review count: Needs Verification"],
    cta: "Request Emergency Help",
  },
  {
    slug: "summit-comfort-k4p82",
    name: "Summit Comfort HVAC",
    city: "Denver",
    region: "Colorado",
    phone: "Needs Verification",
    template: "premium-residential",
    headline: "Cleaner installs and calmer comfort for mountain homes.",
    subheadline:
      "A polished residential direction built around trust, comfort planning, and clear service choices.",
    services: ["Residential HVAC", "Furnace Repair", "Heat Pump Service", "Indoor Air Quality"],
    serviceAreas: ["Denver", "Lakewood", "Aurora", "Needs Verification"],
    trustSignals: ["Family-owned claim: Needs Verification", "Warranty details: Needs Verification"],
    cta: "Plan My Comfort Upgrade",
  },
  {
    slug: "bluepeak-mechanical-r8m41",
    name: "BluePeak Mechanical",
    city: "Austin",
    region: "Texas",
    phone: "Needs Verification",
    template: "ac-installation",
    headline: "Replace the old AC with a clearer estimate path.",
    subheadline:
      "A demo focused on high-efficiency installation, estimate requests, and homeowner confidence.",
    services: ["AC Replacement", "New Installations", "Ductwork Review", "Efficiency Upgrades"],
    serviceAreas: ["Austin", "Round Rock", "Cedar Park", "Needs Verification"],
    trustSignals: ["Financing: Needs Verification", "Brand certifications: Needs Verification"],
    cta: "Get Replacement Options",
  },
  {
    slug: "primeflow-heating-air-v6d33",
    name: "PrimeFlow Heating & Air",
    city: "Charlotte",
    region: "North Carolina",
    phone: "Needs Verification",
    template: "maintenance-plan",
    headline: "Keep comfort predictable before peak season hits.",
    subheadline:
      "A recurring maintenance demo for tune-ups, membership value, and seasonal reminder campaigns.",
    services: ["Seasonal Tune-Ups", "Filter Programs", "Priority Scheduling", "Safety Checks"],
    serviceAreas: ["Charlotte", "Concord", "Matthews", "Needs Verification"],
    trustSignals: ["Maintenance plan terms: Needs Verification", "Priority service: Needs Verification"],
    cta: "See Maintenance Plans",
  },
  {
    slug: "metroclimate-solutions-q9r15",
    name: "MetroClimate Solutions",
    city: "Chicago",
    region: "Illinois",
    phone: "Needs Verification",
    template: "commercial-hvac",
    headline: "Commercial climate support built around uptime.",
    subheadline:
      "A business-facing HVAC demo for facility managers, scheduled service, and responsive repair.",
    services: ["Rooftop Units", "Commercial Repair", "Preventive Service", "Facility Support"],
    serviceAreas: ["Chicago", "Evanston", "Oak Park", "Needs Verification"],
    trustSignals: ["Commercial references: Needs Verification", "Insurance status: Needs Verification"],
    cta: "Schedule A Facility Review",
  },
  {
    slug: "redline-auto-works-a4n72",
    name: "Redline Auto Works",
    city: "Tampa",
    region: "Florida",
    phone: "Needs Verification",
    template: "auto-repair",
    headline: "Vehicle repair booking that feels clear before the first call.",
    subheadline:
      "A demo for auto shops that need diagnostic trust, transparent estimates, and faster appointment requests.",
    services: ["Brake Repair", "Engine Diagnostics", "Oil Change", "AC Service", "Transmission Check", "Battery Service"],
    serviceAreas: ["Tampa", "Brandon", "Riverview", "Needs Verification"],
    trustSignals: ["ASE certification: Needs Verification", "Review count: Needs Verification"],
    cta: "Book A Diagnostic",
  },
  {
    slug: "pawswell-veterinary-c7p18",
    name: "Pawswell Veterinary Care",
    city: "Portland",
    region: "Oregon",
    phone: "Needs Verification",
    template: "veterinary-care",
    headline: "A calmer way for pet owners to request care.",
    subheadline:
      "A warm clinic demo built around appointment clarity, care categories, and verified trust details.",
    services: ["Wellness Exams", "Vaccinations", "Dental Care", "Sick Visits", "Pet Surgery", "Senior Pet Care"],
    serviceAreas: ["Portland", "Beaverton", "Gresham", "Needs Verification"],
    trustSignals: ["Veterinarian credentials: Needs Verification", "Emergency availability: Needs Verification"],
    cta: "Request A Pet Appointment",
  },
  {
    slug: "harborpoint-clinic-m2d64",
    name: "Harborpoint Family Clinic",
    city: "San Diego",
    region: "California",
    phone: "Needs Verification",
    template: "healthcare-clinic",
    headline: "Patient appointment routing with less confusion.",
    subheadline:
      "A compliance-aware clinic demo that keeps service information careful, accessible, and easy to act on.",
    services: ["Primary Care", "Preventive Visits", "Lab Coordination", "Telehealth", "Insurance Intake", "Follow-Up Care"],
    serviceAreas: ["San Diego", "Chula Vista", "La Mesa", "Needs Verification"],
    trustSignals: ["Provider credentials: Needs Verification", "Insurance acceptance: Needs Verification"],
    cta: "Request An Appointment",
  },
  {
    slug: "sparkhome-cleaning-z5h90",
    name: "SparkHome Cleaning Co.",
    city: "Nashville",
    region: "Tennessee",
    phone: "Needs Verification",
    template: "home-cleaning",
    headline: "Cleaning packages that make booking feel easy.",
    subheadline:
      "A package-led demo for cleaning companies selling recurring, deep, and move-out cleaning services.",
    services: ["Standard Cleaning", "Deep Cleaning", "Move-Out Cleaning", "Recurring Cleaning", "Kitchen Detail", "Bathroom Detail"],
    serviceAreas: ["Nashville", "Franklin", "Murfreesboro", "Needs Verification"],
    trustSignals: ["Bonded/insured status: Needs Verification", "Background checks: Needs Verification"],
    cta: "Get A Cleaning Quote",
  },
];

export function getBusinessBySlug(slug: string) {
  return demoBusinesses.find((business) => business.slug === slug);
}
