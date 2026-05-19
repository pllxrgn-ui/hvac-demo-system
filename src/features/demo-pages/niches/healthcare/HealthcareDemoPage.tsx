import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  FileText,
  HeartPulse,
  MapPin,
  Phone,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import type { CSSProperties } from "react";
import { Button } from "@/components/ui/button";
import { DoodlePattern } from "@/components/site/DoodlePattern";
import type { DemoBusiness } from "@/data/businesses";
import type { DemoTemplate } from "@/data/demoTemplates";
import { useHvacDemoAnimations } from "@/features/demo-pages/useHvacDemoAnimations";

type HealthcareDemoPageProps = {
  business: DemoBusiness;
  template: DemoTemplate;
};

const patientRoutes = ["New patient", "Existing patient", "Insurance question", "Follow-up"];
const clinicNotes = [
  "No diagnosis or outcome promises on the public page.",
  "Insurance, providers, and hours stay marked Needs Verification.",
  "Appointment routing stays calm, readable, and accessible.",
];
const clinicHeroStats = ["No medical claims", "Insurance marked TBD", "Safe appointment path"];

export function HealthcareDemoPage({ business, template }: HealthcareDemoPageProps) {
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
      className="demo-theme min-h-[100dvh] bg-[#eef7f5] text-[#102a27]"
    >
      <section className="border-b border-[#c3ded9] bg-white px-5 py-5 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-5">
          <header className="gsap-logo grid gap-4 md:grid-cols-[1fr_auto_auto] md:items-center">
            <a href="#top" className="flex min-w-0 items-center gap-3">
              <span className="grid size-12 shrink-0 place-items-center rounded-md bg-[#0f766e] text-white">
                <HeartPulse className="size-6" />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-lg font-black">{business.name}</span>
                <span className="block text-xs font-bold uppercase text-[#5c7470]">Patient routing demo</span>
              </span>
            </a>
            <div className="hidden text-sm font-bold text-[#5c7470] md:block">
              {business.city}, {business.region}
            </div>
            <Button className="hidden rounded-md bg-[#0f766e] hover:bg-[#115e59] md:inline-flex">
              <Phone data-icon="inline-start" />
              Contact Placeholder
            </Button>
          </header>
        </div>
      </section>

      <section id="top" className="relative overflow-hidden bg-[#e8f5f2] px-5 py-10 md:px-8">
        <div className="absolute inset-y-0 right-0 hidden w-[44%] bg-[#0d3b35] lg:block" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_20%,rgba(15,118,110,0.18),transparent_34%)]" />
        <DoodlePattern variant="healthcare" className="text-[#0f766e] opacity-35" />
        <div className="relative mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="flex flex-col gap-7 py-6 lg:py-12">
            <div className="gsap-hero-item flex w-fit items-center gap-2 rounded-md border border-[#c3ded9] bg-white px-4 py-2 text-sm font-black text-[#0f766e]">
              <Stethoscope className="size-4" />
              {template.heroLabel}
            </div>
            <div className="gsap-hero-item flex flex-col gap-5">
              <h1 className="max-w-3xl text-5xl font-semibold leading-[1.02] md:text-7xl">
                {business.headline}
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-[#5c7470]">{business.subheadline}</p>
            </div>
            <div className="gsap-hero-item grid gap-2 sm:grid-cols-3">
              {clinicHeroStats.map((stat) => (
                <div key={stat} className="rounded-md border border-[#c3ded9] bg-white/86 px-3 py-3 text-xs font-black uppercase text-[#0f766e]">
                  {stat}
                </div>
              ))}
            </div>
            <div className="gsap-hero-item grid gap-3 sm:grid-cols-[auto_auto]">
              <Button size="lg" className="rounded-md bg-[#0f766e] px-7 hover:bg-[#115e59]">
                <CalendarCheck data-icon="inline-start" />
                {business.cta}
              </Button>
              <Button size="lg" variant="outline" className="rounded-md border-[#c3ded9] bg-white text-[#102a27]">
                Patient Info
                <ArrowRight data-icon="inline-end" />
              </Button>
            </div>
          </div>

          <div className="gsap-hero-visual grid gap-4 rounded-[1.5rem] bg-[#0d3b35] p-4 shadow-2xl lg:grid-cols-[0.9fr_1.1fr]">
            <div className="relative min-h-[520px] overflow-hidden rounded-xl bg-[#d7ebe7]">
              <img
                src={heroVisualUrl}
                alt="Healthcare clinic reception"
                className="gsap-hero-photo absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#102a27]/60 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 rounded-lg bg-white/94 p-4 shadow-xl">
                <p className="text-sm font-black text-[#0f766e]">Clinic information stays verification-safe</p>
              </div>
            </div>
            <div className="grid content-center gap-3">
              <div className="rounded-xl border border-white/16 bg-white p-5 shadow-sm">
                <p className="text-sm font-black uppercase text-[#0f766e]">Appointment router</p>
                <div className="mt-4 grid gap-2">
                  {patientRoutes.map((route) => (
                    <button
                      key={route}
                      type="button"
                      className="flex items-center justify-between rounded-md border border-[#c3ded9] px-4 py-3 text-left font-bold transition hover:border-[#0f766e] hover:bg-[#eef7f5]"
                    >
                      {route}
                      <ArrowRight className="size-4" />
                    </button>
                  ))}
                </div>
              </div>
              <div className="rounded-xl border border-white/12 bg-white/10 p-5 text-white">
                <p className="text-sm font-black uppercase text-[#99f6e4]">Intake reminder</p>
                <p className="mt-2 text-sm leading-6 text-white/74">
                  Documents, insurance, and provider details remain placeholders until the clinic verifies them.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PatientRoutingLedger />

      <section className="gsap-reveal bg-white px-5 py-14 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-3 md:grid-cols-3">
          {business.trustSignals.map((signal) => (
            <div key={signal} className="rounded-lg border border-[#c3ded9] p-5">
              <ShieldCheck className="mb-3 size-5 text-[#0f766e]" />
              <p className="font-bold text-[#5c7470]">{signal}</p>
            </div>
          ))}
          <div className="rounded-lg border border-[#c3ded9] p-5">
            <MapPin className="mb-3 size-5 text-[#0f766e]" />
            <p className="font-bold text-[#5c7470]">{business.serviceAreas.join(" / ")}</p>
          </div>
        </div>
      </section>

      <section className="gsap-reveal px-5 py-20 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-black uppercase text-[#0f766e]">Patient-safe structure</p>
            <h2 className="mt-3 text-4xl font-semibold leading-tight md:text-6xl">
              Clear routing without medical overclaiming.
            </h2>
            <p className="mt-5 text-lg leading-8 text-[#5c7470]">
              Healthcare demos need to be quieter and more careful than home-service sales pages.
            </p>
          </div>
          <div className="gsap-stagger grid gap-4">
            {clinicNotes.map((note) => (
              <div key={note} className="gsap-card flex gap-4 rounded-lg border border-[#c3ded9] bg-white p-5">
                <CheckCircle2 className="mt-1 size-5 shrink-0 text-[#0f766e]" />
                <p className="font-bold leading-7">{note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="gsap-reveal bg-[#102a27] px-5 py-20 text-white md:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.95fr]">
          <div>
            <p className="text-sm font-black uppercase text-[#99f6e4]">{template.specialty.eyebrow}</p>
            <h2 className="mt-3 text-4xl font-semibold leading-tight md:text-6xl">{template.specialty.title}</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/74">{template.specialty.body}</p>
          </div>
          <div className="gsap-stagger grid gap-3">
            {template.specialty.points.map((point) => (
              <div key={point} className="gsap-card rounded-lg border border-white/12 bg-white/8 p-5">
                <p className="font-bold">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="gsap-reveal bg-white px-5 py-20 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="text-sm font-black uppercase text-[#0f766e]">Intake path</p>
            <h2 className="mt-3 text-4xl font-semibold leading-tight md:text-6xl">{template.processTitle}</h2>
            <p className="mt-5 text-lg leading-8 text-[#5c7470]">{template.processBody}</p>
          </div>
          <div className="gsap-stagger grid gap-4 md:grid-cols-2">
            {template.processSteps.map((step, index) => (
              <div key={step.title} className="gsap-card rounded-lg bg-[#eef7f5] p-5">
                {index % 2 === 0 ? <ClipboardList className="mb-4 size-6 text-[#0f766e]" /> : <FileText className="mb-4 size-6 text-[#0f766e]" />}
                <h3 className="text-2xl font-semibold">{step.title}</h3>
                <p className="mt-2 leading-7 text-[#5c7470]">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="gsap-reveal bg-[#f4fbfa] px-5 py-16 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 rounded-xl border border-[#c3ded9] bg-white p-6 md:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm font-black uppercase text-[#0f766e]">GEMFIELD CONSULTING sales offer</p>
            <h2 className="mt-2 max-w-3xl text-3xl font-semibold md:text-5xl">
              Free healthcare demo preview. Monthly website management after approval.
            </h2>
          </div>
          <Button size="lg" className="rounded-md bg-[#0f766e] hover:bg-[#115e59]">
            <CalendarCheck data-icon="inline-start" />
            Start Patient Demo
          </Button>
        </div>
      </section>
    </main>
  );
}

function PatientRoutingLedger() {
  return (
    <section className="gsap-reveal bg-[#102a27] px-5 py-16 text-white md:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.75fr_1.25fr]">
        <div>
          <p className="text-sm font-black uppercase text-[#99f6e4]">Patient routing ledger</p>
          <h2 className="mt-3 max-w-[13ch] text-4xl font-semibold leading-tight md:text-5xl xl:text-6xl">
            Intake categories before care details.
          </h2>
        </div>
        <div className="gsap-stagger overflow-hidden rounded-lg border border-white/12">
          {patientRoutes.map((route, index) => (
            <div key={route} className="gsap-card grid gap-3 border-b border-white/12 p-5 last:border-b-0 sm:grid-cols-[4rem_1fr_auto] sm:items-center">
              <span className="font-black text-[#99f6e4]">0{index + 1}</span>
              <p className="text-xl font-semibold">{route}</p>
              <span className="text-sm font-black uppercase text-white/62">Route safely</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
