export type DemoTemplateId =
  | "emergency-repair"
  | "premium-residential"
  | "ac-installation"
  | "maintenance-plan"
  | "commercial-hvac"
  | "auto-repair"
  | "veterinary-care"
  | "healthcare-clinic"
  | "home-cleaning";

export type DemoSectionId = "proof" | "services" | "specialty" | "process" | "offer" | "faq";

export type DemoTemplate = {
  id: DemoTemplateId;
  name: string;
  niche: string;
  demoLabel: string;
  imageFile: string;
  angle: string;
  accent: string;
  heroLabel: string;
  secondaryCta: string;
  quickActions: string[];
  theme: {
    bodyFont: string;
    headingFont: string;
    pageBg: string;
    surface: string;
    text: string;
    muted: string;
    border: string;
    heroBg: string;
    heroOverlay: string;
    cardRadius: string;
    sectionTint: string;
  };
  heroLayout: "split-urgent" | "editorial-comfort" | "estimate-led" | "program-led" | "facility-led";
  sectionOrder: DemoSectionId[];
  servicesTitle: string;
  servicesBody: string;
  processTitle: string;
  processBody: string;
  processSteps: Array<{
    title: string;
    body: string;
  }>;
  specialty: {
    eyebrow: string;
    title: string;
    body: string;
    points: string[];
  };
};

export const demoTemplates: Record<DemoTemplateId, DemoTemplate> = {
  "emergency-repair": {
    id: "emergency-repair",
    name: "Emergency HVAC Repair",
    niche: "HVAC",
    demoLabel: "Demo HVAC website",
    imageFile: "hvac-emergency-repair.jpg",
    angle: "Fast response, urgent repair, clear call path.",
    accent: "#f05a28",
    heroLabel: "24/7 comfort response",
    secondaryCta: "Request A Quote",
    quickActions: ["Call", "Repair", "Area"],
    theme: {
      bodyFont: "Inter, ui-sans-serif, system-ui, sans-serif",
      headingFont: "Inter, ui-sans-serif, system-ui, sans-serif",
      pageBg: "#f6f2ea",
      surface: "#ffffff",
      text: "#17201c",
      muted: "#657069",
      border: "#ded5c7",
      heroBg: "#14201b",
      heroOverlay: "linear-gradient(115deg, rgba(20, 32, 27, 0.98), rgba(20, 32, 27, 0.76))",
      cardRadius: "0.5rem",
      sectionTint: "#ffffff",
    },
    heroLayout: "split-urgent",
    sectionOrder: ["proof", "services", "process", "offer", "faq"],
    servicesTitle: "Emergency services built for fast decisions",
    servicesBody: "Urgent pages should remove friction: call, describe the issue, and book help.",
    processTitle: "From no-cool call to dispatched repair",
    processBody: "The structure keeps urgency high while still avoiding fake response promises.",
    processSteps: [
      {
        title: "Request Service",
        body: "The visitor can call, request a quote, or ask for scheduling from the first screen.",
      },
      {
        title: "Confirm The Issue",
        body: "The site frames diagnostics around comfort, urgency, equipment age, and service area.",
      },
      {
        title: "Show The Plan",
        body: "The contractor can explain repair, replacement, maintenance, or commercial options clearly.",
      },
      {
        title: "Convert To A Booking",
        body: "The final CTA keeps the next step simple without overloading the owner or customer.",
      },
    ],
    specialty: {
      eyebrow: "Emergency flow",
      title: "A first-screen call path for hot-house moments",
      body: "This layout prioritizes speed, visible phone action, and quick issue framing before deeper education.",
      points: ["Sticky emergency CTA", "Issue-first service cards", "Short quote path"],
    },
  },
  "premium-residential": {
    id: "premium-residential",
    name: "Premium Residential Comfort",
    niche: "HVAC",
    demoLabel: "Demo HVAC website",
    imageFile: "hvac-residential-comfort.jpg",
    angle: "Quiet comfort, clean installs, trust-first residential service.",
    accent: "#2f7d6d",
    heroLabel: "Whole-home comfort planning",
    secondaryCta: "Request A Visit",
    quickActions: ["Plan", "Comfort", "Visit"],
    theme: {
      bodyFont: "Aptos, ui-sans-serif, system-ui, sans-serif",
      headingFont: "Georgia, 'Times New Roman', serif",
      pageBg: "#f3efe7",
      surface: "#fffaf2",
      text: "#24322d",
      muted: "#66766d",
      border: "#d8cbb8",
      heroBg: "#24322d",
      heroOverlay: "linear-gradient(115deg, rgba(36, 50, 45, 0.94), rgba(36, 50, 45, 0.62))",
      cardRadius: "1.5rem",
      sectionTint: "#fffaf2",
    },
    heroLayout: "editorial-comfort",
    sectionOrder: ["services", "specialty", "proof", "process", "offer", "faq"],
    servicesTitle: "Whole-home comfort services with a calmer rhythm",
    servicesBody: "Residential pages need a softer hierarchy: comfort, cleanliness, trust, then booking.",
    processTitle: "A residential consultation path",
    processBody: "The layout gives homeowners confidence before asking them to schedule.",
    processSteps: [
      { title: "Comfort Concern", body: "Start with the room, season, or comfort issue the homeowner actually feels." },
      { title: "Home Assessment", body: "Frame diagnostics around comfort, cleanliness, equipment age, and household needs." },
      { title: "Service Options", body: "Show repair, maintenance, installation, or indoor air options without pressure." },
      { title: "Schedule Visit", body: "Close with a simple appointment request and verified service-area language." },
    ],
    specialty: {
      eyebrow: "Comfort planning",
      title: "A premium home-service story, not just a repair menu",
      body: "This template makes the contractor feel like a long-term comfort partner.",
      points: ["Comfort assessment", "Clean install promise placeholder", "Indoor air quality angle"],
    },
  },
  "ac-installation": {
    id: "ac-installation",
    name: "AC Installation / Replacement",
    niche: "HVAC",
    demoLabel: "Demo HVAC website",
    imageFile: "hvac-ac-installation.jpg",
    angle: "Replacement estimates, financing placeholders, high-efficiency systems.",
    accent: "#2563eb",
    heroLabel: "System replacement made clear",
    secondaryCta: "Request A Quote",
    quickActions: ["Estimate", "Options", "Install"],
    theme: {
      bodyFont: "'Segoe UI', ui-sans-serif, system-ui, sans-serif",
      headingFont: "'Segoe UI', ui-sans-serif, system-ui, sans-serif",
      pageBg: "#eef3f8",
      surface: "#ffffff",
      text: "#111827",
      muted: "#5d6b7a",
      border: "#c9d7e6",
      heroBg: "#101827",
      heroOverlay: "linear-gradient(115deg, rgba(16, 24, 39, 0.98), rgba(37, 99, 235, 0.45))",
      cardRadius: "0.75rem",
      sectionTint: "#f8fbff",
    },
    heroLayout: "estimate-led",
    sectionOrder: ["specialty", "services", "proof", "process", "offer", "faq"],
    servicesTitle: "Installation options organized around homeowner confidence",
    servicesBody: "Replacement demos need estimate clarity, equipment education, and verified proof points.",
    processTitle: "From old system to replacement options",
    processBody: "The structure supports bigger-ticket decisions without inventing financing or warranty claims.",
    processSteps: [
      { title: "Estimate Request", body: "Lead with replacement intent, not a generic repair form." },
      { title: "System Review", body: "Ask about age, comfort issues, home size, and current equipment condition." },
      { title: "Option Breakdown", body: "Explain replacement choices and mark financing/warranty details as unverified." },
      { title: "Install Planning", body: "Move the owner toward a consultation instead of promising exact pricing." },
    ],
    specialty: {
      eyebrow: "Estimate path",
      title: "A quote-first page for high-value replacement jobs",
      body: "This version leads with replacement logic, equipment age, and estimate options.",
      points: ["Replacement quiz placeholder", "Efficiency upgrade framing", "Financing marked Needs Verification"],
    },
  },
  "maintenance-plan": {
    id: "maintenance-plan",
    name: "Maintenance Plan",
    niche: "HVAC",
    demoLabel: "Demo HVAC website",
    imageFile: "hvac-maintenance-plan.jpg",
    angle: "Recurring tune-ups, seasonal readiness, membership value.",
    accent: "#a15c22",
    heroLabel: "Seasonal maintenance program",
    secondaryCta: "Compare Plans",
    quickActions: ["Plan", "Tune-Up", "Reminder"],
    theme: {
      bodyFont: "Trebuchet MS, ui-sans-serif, system-ui, sans-serif",
      headingFont: "Trebuchet MS, ui-sans-serif, system-ui, sans-serif",
      pageBg: "#fbf3e6",
      surface: "#fffaf0",
      text: "#2d2218",
      muted: "#7b6a56",
      border: "#e7d4b8",
      heroBg: "#2d2218",
      heroOverlay: "linear-gradient(115deg, rgba(45, 34, 24, 0.96), rgba(161, 92, 34, 0.48))",
      cardRadius: "1.25rem",
      sectionTint: "#fff5e6",
    },
    heroLayout: "program-led",
    sectionOrder: ["specialty", "process", "services", "proof", "offer", "faq"],
    servicesTitle: "Maintenance services framed as a recurring plan",
    servicesBody: "Maintenance pages should sell prevention, reminders, and predictable comfort.",
    processTitle: "A simple membership-style rhythm",
    processBody: "The page turns one-time tune-ups into a monthly management conversation.",
    processSteps: [
      { title: "Choose A Plan", body: "Show recurring comfort as a clear program instead of scattered tune-up copy." },
      { title: "Seasonal Reminder", body: "Make spring and fall scheduling feel proactive and easy." },
      { title: "Priority Placeholder", body: "Mention priority only as a placeholder until the contractor verifies it." },
      { title: "Renew Comfort", body: "Connect maintenance to monthly website management and recurring lead flow." },
    ],
    specialty: {
      eyebrow: "Plan structure",
      title: "A recurring comfort program owners can understand quickly",
      body: "This template uses plan-style blocks instead of a standard repair-service layout.",
      points: ["Seasonal tune-up cadence", "Priority scheduling placeholder", "Reminder campaign angle"],
    },
  },
  "commercial-hvac": {
    id: "commercial-hvac",
    name: "Commercial HVAC",
    niche: "HVAC",
    demoLabel: "Demo HVAC website",
    imageFile: "hvac-commercial-units.jpg",
    angle: "Uptime, scheduled service, facility-ready commercial support.",
    accent: "#4c5b3f",
    heroLabel: "Business climate support",
    secondaryCta: "Request Scope",
    quickActions: ["Facility", "Service", "Uptime"],
    theme: {
      bodyFont: "Arial, ui-sans-serif, system-ui, sans-serif",
      headingFont: "Arial Black, Arial, ui-sans-serif, system-ui, sans-serif",
      pageBg: "#eef1ea",
      surface: "#f9faf7",
      text: "#1c261b",
      muted: "#5e6858",
      border: "#cfd7c7",
      heroBg: "#111811",
      heroOverlay: "linear-gradient(115deg, rgba(17, 24, 17, 0.98), rgba(76, 91, 63, 0.62))",
      cardRadius: "0.375rem",
      sectionTint: "#f9faf7",
    },
    heroLayout: "facility-led",
    sectionOrder: ["proof", "specialty", "services", "process", "offer", "faq"],
    servicesTitle: "Commercial HVAC support for facilities and operators",
    servicesBody: "Commercial pages need operational language: uptime, scheduling, documentation, and risk reduction.",
    processTitle: "A facility-ready service path",
    processBody: "The structure speaks to managers who care about continuity more than decoration.",
    processSteps: [
      { title: "Facility Review", body: "Start with the building type, equipment, and operating hours." },
      { title: "Service Scope", body: "Separate urgent repair, scheduled maintenance, and replacement planning." },
      { title: "Documentation", body: "Frame notes, service history, and communication as part of commercial value." },
      { title: "Ongoing Support", body: "Close around continuity, response clarity, and verified commercial capability." },
    ],
    specialty: {
      eyebrow: "Facility operations",
      title: "A business-facing layout for uptime and scheduled support",
      body: "This version leads with commercial credibility and operational clarity.",
      points: ["Facility review CTA", "Scheduled maintenance language", "Commercial references marked Needs Verification"],
    },
  },
  "auto-repair": {
    id: "auto-repair",
    name: "Automotive Repair",
    niche: "Automotive",
    demoLabel: "Demo auto repair website",
    imageFile: "auto-repair-shop.jpg",
    angle: "Trust-first vehicle diagnostics, booking, and service transparency.",
    accent: "#c2410c",
    heroLabel: "Clear repair estimate path",
    secondaryCta: "Request Estimate",
    quickActions: ["Diagnose", "Estimate", "Approve"],
    theme: {
      bodyFont: "Inter, ui-sans-serif, system-ui, sans-serif",
      headingFont: "'Barlow Condensed', 'Arial Narrow', Arial, sans-serif",
      pageBg: "#f3f0ed",
      surface: "#ffffff",
      text: "#191614",
      muted: "#6f625b",
      border: "#d7cbc3",
      heroBg: "#12100f",
      heroOverlay: "linear-gradient(115deg, rgba(18, 16, 15, 0.98), rgba(194, 65, 12, 0.42))",
      cardRadius: "0.25rem",
      sectionTint: "#fff8f1",
    },
    heroLayout: "estimate-led",
    sectionOrder: ["specialty", "proof", "services", "process", "offer", "faq"],
    servicesTitle: "Repair services organized around trust and clarity",
    servicesBody: "Automotive pages should reduce estimate anxiety and make booking a diagnostic visit obvious.",
    processTitle: "From car problem to booked diagnostic",
    processBody: "The structure leads with symptoms, inspection, estimate clarity, and appointment conversion.",
    processSteps: [
      { title: "Describe The Symptom", body: "Let the driver start with noise, warning light, leak, or performance issue." },
      { title: "Book Diagnostic", body: "Move the visitor toward a scheduled inspection instead of guessing online." },
      { title: "Explain Estimate", body: "Make pricing and repair scope feel transparent without inventing guarantees." },
      { title: "Approve Repair", body: "Close with a clear next step for approval, pickup, or follow-up." },
    ],
    specialty: {
      eyebrow: "Diagnostic trust",
      title: "A repair-shop layout that makes estimates feel less risky",
      body: "This template emphasizes transparency, symptoms, scheduling, and proof instead of flashy car visuals only.",
      points: ["Symptom-first booking", "Estimate transparency block", "Review and certification placeholders"],
    },
  },
  "veterinary-care": {
    id: "veterinary-care",
    name: "Veterinary Care",
    niche: "Veterinary",
    demoLabel: "Demo veterinary website",
    imageFile: "veterinary-care.jpg",
    angle: "Warm pet-care storytelling with appointment-first structure.",
    accent: "#7c3aed",
    heroLabel: "Compassionate appointment flow",
    secondaryCta: "Ask A Question",
    quickActions: ["Call", "Visit", "Care"],
    theme: {
      bodyFont: "Nunito, Verdana, ui-sans-serif, sans-serif",
      headingFont: "Georgia, 'Times New Roman', serif",
      pageBg: "#fbf7ff",
      surface: "#ffffff",
      text: "#2c2138",
      muted: "#71627d",
      border: "#decff0",
      heroBg: "#2c2138",
      heroOverlay: "linear-gradient(115deg, rgba(44, 33, 56, 0.94), rgba(124, 58, 237, 0.34))",
      cardRadius: "1.75rem",
      sectionTint: "#fff7fb",
    },
    heroLayout: "editorial-comfort",
    sectionOrder: ["services", "specialty", "proof", "process", "offer", "faq"],
    servicesTitle: "Care services grouped for worried pet owners",
    servicesBody: "Veterinary pages need warmth, clarity, appointment options, and trust without fake credentials.",
    processTitle: "From pet concern to scheduled visit",
    processBody: "The flow should feel calm and supportive while keeping urgent-care boundaries clear.",
    processSteps: [
      { title: "Choose Pet Concern", body: "Guide owners by wellness, illness, dental, vaccine, or urgent concern." },
      { title: "Request Appointment", body: "Keep the booking path visible without promising emergency availability." },
      { title: "Prepare Visit", body: "Show what to bring, what to expect, and what details the clinic needs." },
      { title: "Follow-Up Care", body: "Frame ongoing reminders, records, and wellness plans as long-term value." },
    ],
    specialty: {
      eyebrow: "Pet-owner confidence",
      title: "A warmer site structure for clinics where trust matters first",
      body: "This version uses softer pacing, appointment clarity, and care categories instead of a contractor-style sales page.",
      points: ["Wellness-first navigation", "Urgent-care boundary note", "Team credentials marked Needs Verification"],
    },
  },
  "healthcare-clinic": {
    id: "healthcare-clinic",
    name: "Healthcare Clinic",
    niche: "Healthcare",
    demoLabel: "Demo healthcare website",
    imageFile: "healthcare-clinic.jpg",
    angle: "Patient-friendly service clarity, appointment routing, and compliance-aware copy.",
    accent: "#0f766e",
    heroLabel: "Patient appointment pathway",
    secondaryCta: "Request Info",
    quickActions: ["Care", "Intake", "Visit"],
    theme: {
      bodyFont: "Inter, ui-sans-serif, system-ui, sans-serif",
      headingFont: "Cambria, Georgia, serif",
      pageBg: "#eef7f5",
      surface: "#ffffff",
      text: "#102a27",
      muted: "#5c7470",
      border: "#c3ded9",
      heroBg: "#092522",
      heroOverlay: "linear-gradient(115deg, rgba(9, 37, 34, 0.98), rgba(15, 118, 110, 0.42))",
      cardRadius: "0.875rem",
      sectionTint: "#f4fbfa",
    },
    heroLayout: "facility-led",
    sectionOrder: ["proof", "services", "specialty", "process", "offer", "faq"],
    servicesTitle: "Clinic services presented with patient clarity",
    servicesBody: "Healthcare pages must be careful, easy to scan, and never make unverifiable medical claims.",
    processTitle: "From patient need to appointment request",
    processBody: "The flow supports appointment routing, intake preparation, and safe informational language.",
    processSteps: [
      { title: "Select Care Need", body: "Help patients route themselves by service type without diagnosing them online." },
      { title: "Request Appointment", body: "Make scheduling and contact options visible, calm, and accessible." },
      { title: "Prepare Intake", body: "Explain insurance, documents, and visit prep as placeholders until verified." },
      { title: "Continue Care", body: "Connect follow-up reminders and patient communication to ongoing management." },
    ],
    specialty: {
      eyebrow: "Patient safety",
      title: "A healthcare layout that stays clear without overclaiming",
      body: "This template prioritizes accessibility, cautious language, and appointment routing over aggressive sales copy.",
      points: ["No medical outcome promises", "Insurance details marked Needs Verification", "Accessible appointment CTA"],
    },
  },
  "home-cleaning": {
    id: "home-cleaning",
    name: "Home Cleaning",
    niche: "Home Cleaning",
    demoLabel: "Demo cleaning website",
    imageFile: "home-cleaning.jpg",
    angle: "Package-led booking for recurring, deep, and move-out cleaning.",
    accent: "#0891b2",
    heroLabel: "Fresh-home booking flow",
    secondaryCta: "Compare Packages",
    quickActions: ["Quote", "Clean", "Repeat"],
    theme: {
      bodyFont: "Nunito, ui-sans-serif, system-ui, sans-serif",
      headingFont: "Nunito, ui-sans-serif, system-ui, sans-serif",
      pageBg: "#eefcff",
      surface: "#ffffff",
      text: "#12313a",
      muted: "#58747d",
      border: "#c4e7ef",
      heroBg: "#07313a",
      heroOverlay: "linear-gradient(115deg, rgba(7, 49, 58, 0.94), rgba(8, 145, 178, 0.42))",
      cardRadius: "1.5rem",
      sectionTint: "#f4fdff",
    },
    heroLayout: "program-led",
    sectionOrder: ["specialty", "services", "proof", "process", "offer", "faq"],
    servicesTitle: "Cleaning packages designed for quick comparison",
    servicesBody: "Cleaning sites should make package selection, recurring service, and quote requests easy.",
    processTitle: "From messy room to scheduled clean",
    processBody: "The structure makes recurring cleaning feel easy without inventing pricing or availability.",
    processSteps: [
      { title: "Pick Cleaning Type", body: "Separate standard, deep, move-in, move-out, and recurring service." },
      { title: "Share Home Details", body: "Ask for rooms, bathrooms, pets, and special requests before estimating." },
      { title: "Confirm Scope", body: "Set clear expectations around supplies, add-ons, and timing as placeholders." },
      { title: "Schedule Recurring", body: "Turn one-time cleanings into recurring monthly service opportunities." },
    ],
    specialty: {
      eyebrow: "Package booking",
      title: "A package-first layout for homeowners who want a clean answer fast",
      body: "This template uses comparison blocks and recurring-service framing instead of repair-style urgency.",
      points: ["Standard vs deep clean", "Recurring plan CTA", "Move-out cleaning angle"],
    },
  },
};
