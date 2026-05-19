import {
  ArrowRight,
  CalendarCheck,
  Car,
  CheckCircle2,
  ClipboardCheck,
  Gauge,
  MapPin,
  Phone,
  ShieldCheck,
  Timer,
  Wrench,
} from "lucide-react";
import type { CSSProperties } from "react";
import { Button } from "@/components/ui/button";
import { DoodlePattern } from "@/components/site/DoodlePattern";
import { NicheDetailStrip } from "@/components/site/NicheDetailStrip";
import type { DemoBusiness } from "@/data/businesses";
import type { DemoTemplate } from "@/data/demoTemplates";
import { useHvacDemoAnimations } from "@/features/demo-pages/useHvacDemoAnimations";

type AutomotiveDemoPageProps = {
  business: DemoBusiness;
  template: DemoTemplate;
};

const symptomOptions = ["Warning light", "Grinding noise", "No cold air", "Fluid leak"];
const serviceLanes = [
  { label: "Brake bay", note: "Inspection, pads, rotors, and stopping concerns.", icon: Gauge },
  { label: "Engine scan", note: "Check-engine diagnostics and drivability issues.", icon: Wrench },
  { label: "AC service", note: "Cooling performance, leaks, and cabin comfort.", icon: Car },
];
const pathwaySignals = ["Symptom captured", "Inspection booked", "Estimate explained", "Approval ready"];

export function AutomotiveDemoPage({ business, template }: AutomotiveDemoPageProps) {
  const animationScopeRef = useHvacDemoAnimations();
  const heroVisualUrl = `${import.meta.env.BASE_URL}${template.imageFile}`;
  const themeVars = {
    "--demo-font": template.theme.bodyFont,
    "--demo-heading-font": template.theme.headingFont,
    "--demo-bg": template.theme.pageBg,
    "--demo-surface": template.theme.surface,
    "--demo-text": template.theme.text,
    "--demo-muted": template.theme.muted,
    "--demo-border": template.theme.border,
    "--demo-radius": template.theme.cardRadius,
    "--demo-section-tint": template.theme.sectionTint,
    "--demo-accent": template.accent,
  } as CSSProperties;

  return (
    <main
      ref={animationScopeRef}
      style={themeVars}
      className="demo-theme min-h-[100dvh] bg-[#f4f1ed] text-[#191614]"
    >
      <section className="relative overflow-hidden bg-[#11100f] text-white">
        <div className="absolute inset-0">
          <img
            src={heroVisualUrl}
            alt="Auto repair shop service bay"
            className="gsap-hero-photo h-full w-full object-cover opacity-35 lg:opacity-55"
          />
          <div className="absolute inset-0 bg-[#11100f]/82 lg:bg-gradient-to-r lg:from-[#11100f] lg:via-[#11100f]/82 lg:to-[#11100f]/42" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#11100f]/35 via-transparent to-[#11100f]/42" />
        </div>
        <DoodlePattern variant="automotive" className="text-[#fb923c] opacity-60" />

        <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-6 md:px-8 lg:min-h-[760px] lg:grid-cols-[0.9fr_1.1fr]">
          <header className="gsap-logo flex items-center justify-between gap-4 lg:col-span-2">
            <a href="#top" className="flex min-w-0 items-center gap-3">
              <span className="grid size-12 shrink-0 place-items-center border-2 border-[#c2410c] bg-[#c2410c] text-lg font-black">
                RA
              </span>
              <span className="min-w-0">
                <span className="block truncate text-lg font-black uppercase">{business.name}</span>
                <span className="block text-xs font-bold uppercase text-white/58">Diagnostic repair demo</span>
              </span>
            </a>
            <div className="hidden items-center gap-2 border border-white/14 bg-white/8 px-3 py-2 text-sm font-bold md:flex">
              <MapPin className="size-4 text-[#fb923c]" />
              {business.city}, {business.region}
            </div>
          </header>

          <div id="top" className="flex flex-col justify-center gap-8 py-10 lg:py-16">
            <div className="gsap-hero-item flex w-fit items-center gap-3 border border-[#c2410c]/55 bg-[#c2410c]/16 px-4 py-2 text-sm font-black uppercase text-[#fed7aa]">
              <Gauge className="size-4" />
              {template.heroLabel}
            </div>
            <div className="gsap-hero-item flex flex-col gap-5">
              <h1 className="max-w-3xl text-5xl font-black uppercase leading-[0.9] md:text-7xl">
                {business.headline}
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-white/72">{business.subheadline}</p>
            </div>
            <div className="gsap-hero-item grid gap-3 sm:grid-cols-[auto_auto]">
              <Button
                size="lg"
                className="rounded-none bg-[#c2410c] px-7 font-black uppercase hover:bg-[#9a3412]"
              >
                <Phone data-icon="inline-start" />
                {business.cta}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-none border-white/25 bg-transparent px-7 font-black uppercase text-white hover:bg-white/10"
              >
                View Estimate Flow
                <ArrowRight data-icon="inline-end" />
              </Button>
            </div>
          </div>

          <div className="gsap-hero-visual grid content-end gap-4 lg:pb-16">
            <div className="border border-white/14 bg-[#f5f1eb] p-4 text-[#191614] shadow-2xl lg:max-w-xl">
              <div className="grid gap-3 border-b border-[#d8c8bc] pb-4 sm:grid-cols-[1fr_auto] sm:items-start">
                <div>
                  <p className="text-sm font-black uppercase text-[#7c2d12]">Start with the symptom</p>
                  <h2 className="mt-1 text-3xl font-black uppercase leading-none">Repair intake board</h2>
                </div>
                <span className="bg-[#191614] px-3 py-2 text-xs font-black uppercase text-white">
                  No quote guessing
                </span>
              </div>
              <div className="grid gap-2 py-4 sm:grid-cols-2">
                {symptomOptions.map((symptom) => (
                  <button
                    key={symptom}
                    type="button"
                    className="flex items-center justify-between border border-[#d8c8bc] bg-white px-3 py-3 text-left text-sm font-black uppercase transition hover:border-[#c2410c] hover:text-[#c2410c]"
                  >
                    {symptom}
                    <CheckCircle2 className="size-4" />
                  </button>
                ))}
              </div>
              <div className="grid gap-3 border-t border-[#d8c8bc] pt-4 sm:grid-cols-3">
                {template.quickActions.map((action, index) => (
                  <div key={action} className="bg-[#191614] p-3 text-white">
                    <p className="text-xs font-black text-[#fb923c]">0{index + 1}</p>
                    <p className="mt-1 text-sm font-black uppercase">{action}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <RepairTicketBoard template={template} />

      <section className="gsap-reveal border-b border-[#d8c8bc] bg-[#f5f1eb] px-5 py-10 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-3 md:grid-cols-3">
          {business.trustSignals.map((signal) => (
            <div key={signal} className="flex items-center gap-3 border-l-4 border-[#c2410c] bg-white px-4 py-4">
              <ShieldCheck className="size-5 text-[#c2410c]" />
              <p className="text-sm font-bold text-[#4f453f]">{signal}</p>
            </div>
          ))}
          <div className="flex items-center gap-3 border-l-4 border-[#191614] bg-white px-4 py-4">
            <MapPin className="size-5 text-[#191614]" />
            <p className="text-sm font-bold text-[#4f453f]">{business.serviceAreas.join(" / ")}</p>
          </div>
        </div>
      </section>

      <NicheDetailStrip variant="automotive" className="bg-[#191614] text-[#fed7aa]" />

      <section className="gsap-reveal px-5 py-20 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.78fr_1.22fr]">
          <div className="max-w-xl">
            <p className="text-sm font-black uppercase text-[#c2410c]">Shop floor services</p>
            <h2 className="mt-3 text-5xl font-black uppercase leading-none md:text-6xl">
              Built like service lanes, not generic cards.
            </h2>
            <p className="mt-5 text-lg leading-8 text-[#6f625b]">
              Drivers need to understand where their vehicle fits: symptom, inspection, estimate, then repair approval.
            </p>
          </div>
          <div className="gsap-stagger grid gap-4">
            {serviceLanes.map((lane) => {
              const Icon = lane.icon;
              return (
                <div
                  key={lane.label}
                  className="gsap-card grid gap-4 border border-[#d8c8bc] bg-white p-5 sm:grid-cols-[auto_1fr_auto] sm:items-center"
                >
                  <span className="grid size-14 place-items-center bg-[#191614] text-white">
                    <Icon className="size-6" />
                  </span>
                  <div>
                    <h3 className="text-2xl font-black uppercase">{lane.label}</h3>
                    <p className="mt-1 text-sm leading-6 text-[#6f625b]">{lane.note}</p>
                  </div>
                  <span className="w-fit border border-[#d8c8bc] px-3 py-2 text-xs font-black uppercase text-[#7c2d12]">
                    Needs shop data
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="gsap-reveal bg-[#191614] px-5 py-14 text-white md:px-8 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col justify-center gap-5">
            <p className="text-sm font-black uppercase text-[#fb923c]">{template.specialty.eyebrow}</p>
            <h2 className="text-5xl font-black uppercase leading-none md:text-6xl">
              {template.specialty.title}
            </h2>
            <p className="max-w-2xl text-lg leading-8 text-white/72">{template.specialty.body}</p>
          </div>
          <div className="gsap-stagger grid gap-3">
            {template.specialty.points.map((point, index) => (
              <div key={point} className="gsap-card grid grid-cols-[auto_1fr] gap-4 border border-white/12 bg-white/8 p-5">
                <span className="text-3xl font-black text-[#fb923c]">0{index + 1}</span>
                <p className="text-lg font-black uppercase leading-tight">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="gsap-reveal bg-[#f4f1ed] px-5 py-12 md:px-8 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="rounded-none border-y border-[#d8c8bc] py-6 md:border-y-0 md:py-0">
            <p className="text-sm font-black uppercase text-[#c2410c]">Estimate pathway</p>
            <h2 className="mt-3 text-5xl font-black uppercase leading-none md:text-6xl">
              {template.processTitle}
            </h2>
            <p className="mt-5 text-lg leading-8 text-[#6f625b]">{template.processBody}</p>
            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              {pathwaySignals.map((signal) => (
                <div key={signal} className="border border-[#d8c8bc] bg-white px-3 py-3 text-sm font-black uppercase text-[#4f453f]">
                  {signal}
                </div>
              ))}
            </div>
          </div>
          <div className="gsap-stagger grid gap-0 border border-[#d8c8bc] bg-white shadow-sm">
            {template.processSteps.map((step, index) => (
              <div
                key={step.title}
                className="gsap-card grid gap-4 border-b border-[#d8c8bc] p-5 last:border-b-0 sm:grid-cols-[5rem_1fr]"
              >
                <div className="flex items-center gap-2 text-[#c2410c]">
                  {index === 0 ? <ClipboardCheck className="size-5" /> : <Timer className="size-5" />}
                  <span className="text-xl font-black">0{index + 1}</span>
                </div>
                <div>
                  <h3 className="text-2xl font-black uppercase">{step.title}</h3>
                  <p className="mt-2 leading-7 text-[#6f625b]">{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="gsap-reveal px-5 py-14 md:px-8 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 bg-[#c2410c] p-6 text-white md:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm font-black uppercase text-[#ffedd5]">GEMFIELD CONSULTING sales offer</p>
            <h2 className="mt-3 max-w-4xl text-4xl font-black uppercase leading-none md:text-6xl">
              Free shop demo first. Monthly website management after approval.
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/82">
              Replace placeholder shop details with verified services, booking links, certifications, and service-area proof before launch.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:w-80 lg:grid-cols-1">
            <Button size="lg" className="rounded-none bg-[#191614] font-black uppercase hover:bg-[#2b2622]">
              <CalendarCheck data-icon="inline-start" />
              Start Shop Demo
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-none border-white/30 bg-white/10 font-black uppercase text-white hover:bg-white/20"
            >
              Ask For Customization
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}

function RepairTicketBoard({ template }: { template: DemoTemplate }) {
  return (
    <section className="gsap-reveal bg-white px-5 py-16 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 border-y border-[#d8c8bc] py-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-sm font-black uppercase text-[#c2410c]">Repair ticket flow</p>
          <h2 className="mt-3 text-4xl font-black uppercase leading-none md:text-6xl">
            A shop-board section before any service list.
          </h2>
        </div>
        <div className="gsap-stagger grid gap-0 border border-[#d8c8bc]">
          {template.processSteps.slice(0, 3).map((step, index) => (
            <div key={step.title} className="gsap-card grid gap-4 border-b border-[#d8c8bc] p-5 last:border-b-0 md:grid-cols-[4rem_1fr_auto] md:items-center">
              <span className="text-2xl font-black text-[#c2410c]">T{index + 1}</span>
              <div>
                <h3 className="text-xl font-black uppercase">{step.title}</h3>
                <p className="mt-1 text-sm leading-6 text-[#6f625b]">{step.body}</p>
              </div>
              <span className="w-fit bg-[#191614] px-3 py-2 text-xs font-black uppercase text-white">Ticket</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
