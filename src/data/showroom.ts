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

export type OwnerFitGuide = {
  label: string;
  template: DemoTemplateId;
  ownerSignal: string;
  showWhen: string;
};

export type TemplateSalesNote = {
  bestFor: string;
  ownerConcern: string;
  presentationAngle: string;
  readiness: string;
  nextStep: string;
};

export type ProductionChecklistItem = {
  label: string;
  detail: string;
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

export const ownerFitGuides: OwnerFitGuide[] = [
  {
    label: "Emergency calls",
    template: "emergency-repair",
    ownerSignal: "They complain about missed calls, urgent jobs, or no-cool leads.",
    showWhen: "Start here when speed and obvious call buttons matter most.",
  },
  {
    label: "Bigger-ticket estimates",
    template: "ac-installation",
    ownerSignal: "They want more replacement, installation, or quote requests.",
    showWhen: "Use this when buyers need confidence before asking for pricing.",
  },
  {
    label: "Recurring revenue",
    template: "maintenance-plan",
    ownerSignal: "They want tune-ups, memberships, or repeat maintenance visits.",
    showWhen: "Use this to explain monthly value beyond a one-time website.",
  },
  {
    label: "Adjacent local service",
    template: "auto-repair",
    ownerSignal: "The owner is outside HVAC but still sells appointment-based services.",
    showWhen: "Use this to prove the system adapts without looking cloned.",
  },
];

export const publicSafetyRules = [
  "Use placeholder contact info until the business details are verified.",
  "Keep demo routes unlisted and marked noindex/nofollow for outreach previews.",
  "Replace Needs Verification fields only when the source is confirmed.",
  "Do not publish fake licenses, awards, review counts, pricing, or guarantees.",
];

export const productionChecklist: ProductionChecklistItem[] = [
  {
    label: "Pick the closest sales angle",
    detail: "Choose the demo by owner pain: urgent calls, replacements, memberships, commercial scope, or another niche.",
  },
  {
    label: "Verify visible claims",
    detail: "Keep licenses, reviews, warranties, service areas, photos, and contact details as placeholders until confirmed.",
  },
  {
    label: "Run visual QA",
    detail: "Check desktop and mobile for hero strength, CTA clarity, awkward wrapping, overflow, broken images, and lower-section sameness.",
  },
  {
    label: "Publish only after approval",
    detail: "Build, deploy through GitHub Pages, smoke-test public links, then send the live preview to the owner.",
  },
];

export const templateSalesNotes: Record<DemoTemplateId, TemplateSalesNote> = {
  "emergency-repair": {
    bestFor: "AC repair companies that need urgent call volume",
    ownerConcern: "Customers do not know if help is available fast enough.",
    presentationAngle: "Lead with the no-cool moment, then show how the CTA keeps the call path obvious.",
    readiness: "Sales-ready",
    nextStep: "Replace phone, service area, and real emergency availability.",
  },
  "premium-residential": {
    bestFor: "Residential HVAC brands selling comfort and trust",
    ownerConcern: "The company looks generic even when the service is higher quality.",
    presentationAngle: "Show the calmer consultation flow and room-by-room comfort framing.",
    readiness: "Sales-ready",
    nextStep: "Add verified brand proof, install photos, and warranty language.",
  },
  "ac-installation": {
    bestFor: "Contractors chasing replacement and install leads",
    ownerConcern: "Bigger-ticket buyers need more clarity before requesting an estimate.",
    presentationAngle: "Walk through the estimate matrix and option-led replacement path.",
    readiness: "Sales-ready",
    nextStep: "Add financing, equipment brands, and estimate process details only if verified.",
  },
  "maintenance-plan": {
    bestFor: "HVAC teams building recurring service plans",
    ownerConcern: "Tune-ups are treated as one-time jobs instead of a retention system.",
    presentationAngle: "Show seasonal reminders, membership framing, and the recurring-service pitch.",
    readiness: "Sales-ready",
    nextStep: "Confirm plan names, visit cadence, and priority-service terms.",
  },
  "commercial-hvac": {
    bestFor: "Commercial HVAC and facility service providers",
    ownerConcern: "Facility managers care about uptime, scope, and documentation.",
    presentationAngle: "Use the operations-style layout to sell reliability and scheduled support.",
    readiness: "Sales-ready",
    nextStep: "Confirm facility types, documentation process, and commercial coverage.",
  },
  "auto-repair": {
    bestFor: "Auto shops that need diagnostic bookings",
    ownerConcern: "Drivers worry about vague repair estimates and surprise costs.",
    presentationAngle: "Start with symptom intake, then show how the estimate flow builds trust.",
    readiness: "Sales-ready",
    nextStep: "Replace certifications, review proof, and shop-specific services.",
  },
  "veterinary-care": {
    bestFor: "Veterinary clinics that need calmer appointment requests",
    ownerConcern: "Pet owners need quick clarity without aggressive sales language.",
    presentationAngle: "Show the warm service grouping, care pathway, and appointment-first structure.",
    readiness: "Sales-ready",
    nextStep: "Verify providers, emergency availability, and appointment policies.",
  },
  "healthcare-clinic": {
    bestFor: "Clinics that need careful appointment routing",
    ownerConcern: "Patients need clear service information without risky medical claims.",
    presentationAngle: "Focus on cautious copy, intake routing, and accessibility.",
    readiness: "Sales-ready",
    nextStep: "Confirm provider credentials, insurance acceptance, and clinic hours.",
  },
  "home-cleaning": {
    bestFor: "Cleaning companies selling packages and recurring service",
    ownerConcern: "Visitors need to compare service packages quickly.",
    presentationAngle: "Show the package-led quote path and recurring-cleaning upsell.",
    readiness: "Sales-ready",
    nextStep: "Confirm package names, service radius, inclusions, and recurring cadence.",
  },
};
