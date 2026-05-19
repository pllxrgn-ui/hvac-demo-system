import type { DemoTemplateId } from "@/data/demoTemplates";

export type ShowroomMetric = {
  value: string;
  label: string;
};

export type ShowroomStage = {
  label: string;
  title: string;
  body: string;
};

export type TemplateSalesNote = {
  bestFor: string;
  ownerConcern: string;
  presentationAngle: string;
};

export const showroomMetrics: ShowroomMetric[] = [
  { value: "9", label: "live demo routes" },
  { value: "5", label: "HVAC sales angles" },
  { value: "4", label: "adjacent local-service niches" },
  { value: "0", label: "real client claims published" },
];

export const showroomStages: ShowroomStage[] = [
  {
    label: "01",
    title: "Open the live preview",
    body: "Start with the route that matches the owner conversation: emergency repair, install, maintenance, commercial, or adjacent service.",
  },
  {
    label: "02",
    title: "Walk through the sales logic",
    body: "Use the first screen, trust placeholders, service flow, and CTA path to show how the site would turn visitors into leads.",
  },
  {
    label: "03",
    title: "Close around monthly management",
    body: "Position the demo as the free preview. Launch, maintenance, content updates, and growth work happen after approval.",
  },
];

export const publicSafetyRules = [
  "Use placeholder contact info until the business details are verified.",
  "Keep demo routes unlisted and marked noindex/nofollow for outreach previews.",
  "Replace Needs Verification fields only when the source is confirmed.",
  "Do not publish fake licenses, awards, review counts, pricing, or guarantees.",
];

export const templateSalesNotes: Record<DemoTemplateId, TemplateSalesNote> = {
  "emergency-repair": {
    bestFor: "AC repair companies that need urgent call volume",
    ownerConcern: "Customers do not know if help is available fast enough.",
    presentationAngle: "Lead with the no-cool moment, then show how the CTA keeps the call path obvious.",
  },
  "premium-residential": {
    bestFor: "Residential HVAC brands selling comfort and trust",
    ownerConcern: "The company looks generic even when the service is higher quality.",
    presentationAngle: "Show the calmer consultation flow and room-by-room comfort framing.",
  },
  "ac-installation": {
    bestFor: "Contractors chasing replacement and install leads",
    ownerConcern: "Bigger-ticket buyers need more clarity before requesting an estimate.",
    presentationAngle: "Walk through the estimate matrix and option-led replacement path.",
  },
  "maintenance-plan": {
    bestFor: "HVAC teams building recurring service plans",
    ownerConcern: "Tune-ups are treated as one-time jobs instead of a retention system.",
    presentationAngle: "Show seasonal reminders, membership framing, and the recurring-service pitch.",
  },
  "commercial-hvac": {
    bestFor: "Commercial HVAC and facility service providers",
    ownerConcern: "Facility managers care about uptime, scope, and documentation.",
    presentationAngle: "Use the operations-style layout to sell reliability and scheduled support.",
  },
  "auto-repair": {
    bestFor: "Auto shops that need diagnostic bookings",
    ownerConcern: "Drivers worry about vague repair estimates and surprise costs.",
    presentationAngle: "Start with symptom intake, then show how the estimate flow builds trust.",
  },
  "veterinary-care": {
    bestFor: "Veterinary clinics that need calmer appointment requests",
    ownerConcern: "Pet owners need quick clarity without aggressive sales language.",
    presentationAngle: "Show the warm service grouping, care pathway, and appointment-first structure.",
  },
  "healthcare-clinic": {
    bestFor: "Clinics that need careful appointment routing",
    ownerConcern: "Patients need clear service information without risky medical claims.",
    presentationAngle: "Focus on cautious copy, intake routing, and accessibility.",
  },
  "home-cleaning": {
    bestFor: "Cleaning companies selling packages and recurring service",
    ownerConcern: "Visitors need to compare service packages quickly.",
    presentationAngle: "Show the package-led quote path and recurring-cleaning upsell.",
  },
};
