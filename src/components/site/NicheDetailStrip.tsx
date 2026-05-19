import {
  Bubbles,
  Building2,
  CalendarCheck,
  Car,
  ClipboardCheck,
  Fan,
  Gauge,
  HeartPulse,
  Home,
  PawPrint,
  Pill,
  Snowflake,
  Sparkles,
  Stethoscope,
  Thermometer,
  Wrench,
} from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { cn } from "@/lib/utils";

type NicheDetailStripVariant =
  | "hvac-emergency"
  | "hvac-residential"
  | "hvac-install"
  | "hvac-maintenance"
  | "hvac-commercial"
  | "automotive"
  | "cleaning"
  | "veterinary"
  | "healthcare";

type NicheDetailStripProps = {
  variant: NicheDetailStripVariant;
  className?: string;
};

type StripIcon = ComponentType<SVGProps<SVGSVGElement>>;

const stripDetails: Record<NicheDetailStripVariant, Array<{ label: string; icon: StripIcon }>> = {
  "hvac-emergency": [
    { label: "Issue intake", icon: Thermometer },
    { label: "Dispatch path", icon: Fan },
    { label: "Repair scope", icon: Wrench },
    { label: "Area check", icon: Snowflake },
  ],
  "hvac-residential": [
    { label: "Room comfort", icon: Home },
    { label: "Airflow notes", icon: Fan },
    { label: "Visit plan", icon: CalendarCheck },
    { label: "Clean handoff", icon: Sparkles },
  ],
  "hvac-install": [
    { label: "System sizing", icon: Gauge },
    { label: "Option review", icon: ClipboardCheck },
    { label: "Install planning", icon: Wrench },
    { label: "Cooling goals", icon: Snowflake },
  ],
  "hvac-maintenance": [
    { label: "Tune-up rhythm", icon: Fan },
    { label: "Filter reminders", icon: CalendarCheck },
    { label: "Seasonal check", icon: Gauge },
    { label: "Priority placeholder", icon: Sparkles },
  ],
  "hvac-commercial": [
    { label: "Facility scope", icon: Building2 },
    { label: "Service history", icon: ClipboardCheck },
    { label: "Uptime notes", icon: Gauge },
    { label: "Rooftop units", icon: Fan },
  ],
  automotive: [
    { label: "Symptom scan", icon: Gauge },
    { label: "Bay assignment", icon: Car },
    { label: "Estimate review", icon: ClipboardCheck },
    { label: "Repair approval", icon: Wrench },
  ],
  cleaning: [
    { label: "Room scope", icon: Home },
    { label: "Deep-clean pass", icon: Sparkles },
    { label: "Recurring rhythm", icon: CalendarCheck },
    { label: "Bubble detail", icon: Bubbles },
  ],
  veterinary: [
    { label: "Wellness visit", icon: PawPrint },
    { label: "Care notes", icon: HeartPulse },
    { label: "Clinic prep", icon: Stethoscope },
    { label: "Follow-up", icon: CalendarCheck },
  ],
  healthcare: [
    { label: "Patient intake", icon: ClipboardCheck },
    { label: "Provider info", icon: Stethoscope },
    { label: "Medication notes", icon: Pill },
    { label: "Follow-up path", icon: HeartPulse },
  ],
};

export function NicheDetailStrip({ variant, className }: NicheDetailStripProps) {
  const details = stripDetails[variant];

  return (
    <section
      data-niche-strip={variant}
      className={cn("gsap-reveal relative overflow-hidden border-y border-current/10 px-5 py-4 md:px-8", className)}
    >
      <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-current/10" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-7xl flex-wrap items-center gap-3 md:justify-between">
        {details.map(({ label, icon: Icon }, index) => (
          <div key={label} className="flex min-w-[12rem] flex-1 items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-full border border-current/15 bg-white/10 text-current shadow-sm shadow-black/5">
              <Icon className="size-4 stroke-[1.8]" />
            </span>
            <span className="text-sm font-black uppercase leading-tight opacity-75">{label}</span>
            {index < details.length - 1 ? <span className="hidden h-px flex-1 bg-current/12 lg:block" aria-hidden="true" /> : null}
          </div>
        ))}
      </div>
    </section>
  );
}
