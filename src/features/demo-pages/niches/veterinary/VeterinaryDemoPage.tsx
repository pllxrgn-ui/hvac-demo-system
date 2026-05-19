import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  HeartPulse,
  MapPin,
  PawPrint,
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

type VeterinaryDemoPageProps = {
  business: DemoBusiness;
  template: DemoTemplate;
};

const careTypes = [
  { label: "Wellness visit", note: "Annual exams, vaccines, and prevention reminders." },
  { label: "Sick pet visit", note: "Clear path for symptoms without diagnosing online." },
  { label: "Dental care", note: "Education-led section for verified clinic services." },
  { label: "Senior care", note: "Supportive messaging for ongoing pet health." },
];

export function VeterinaryDemoPage({ business, template }: VeterinaryDemoPageProps) {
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
      className="demo-theme min-h-[100dvh] bg-[#fbf7ff] text-[#2c2138]"
    >
      <section className="relative overflow-hidden bg-[#fffaf3] px-5 py-6 md:px-8">
        <DoodlePattern variant="veterinary" className="text-[#7c3aed]" />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-8">
          <header className="gsap-logo flex items-center justify-between gap-4">
            <a href="#top" className="flex min-w-0 items-center gap-3">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#6f8f72] text-white">
                <PawPrint className="size-6" />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-lg font-black">{business.name}</span>
                <span className="block text-xs font-bold uppercase text-[#7a6b66]">Pet appointment demo</span>
              </span>
            </a>
            <div className="hidden rounded-full border border-[#e7d8cf] bg-white px-4 py-2 text-sm font-bold md:block">
              {business.city}, {business.region}
            </div>
          </header>

          <div id="top" className="grid gap-10 py-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:py-14">
            <div className="gsap-hero-visual relative order-2 min-h-[360px] overflow-hidden rounded-[2rem] bg-[#eadfd8] lg:order-1 lg:min-h-[580px]">
              <img
                src={heroVisualUrl}
                alt="Veterinary care appointment"
                className="gsap-hero-photo absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2c2138]/64 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 rounded-[1.5rem] bg-white/94 p-5 shadow-xl">
                <p className="text-sm font-black uppercase text-[#6f8f72]">Visit preparation</p>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {template.quickActions.map((action) => (
                    <div key={action} className="rounded-2xl bg-[#f8f1ec] p-4 text-center">
                      <PawPrint className="mx-auto mb-2 size-5 text-[#7c3aed]" />
                      <p className="font-black">{action}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="order-1 flex flex-col gap-7 lg:order-2">
              <div className="gsap-hero-item flex w-fit items-center gap-2 rounded-full bg-[#eef4e8] px-4 py-2 text-sm font-black text-[#436348]">
                <HeartPulse className="size-4" />
                {template.heroLabel}
              </div>
              <div className="gsap-hero-item flex flex-col gap-5">
                <h1 className="max-w-3xl text-5xl font-semibold leading-[1.02] md:text-7xl">
                  {business.headline}
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-[#71627d]">{business.subheadline}</p>
              </div>
              <div className="gsap-hero-item grid gap-3 sm:grid-cols-[auto_auto]">
                <Button size="lg" className="rounded-full bg-[#6f8f72] px-7 hover:bg-[#58745b]">
                  <CalendarCheck data-icon="inline-start" />
                  {business.cta}
                </Button>
                <Button size="lg" variant="outline" className="rounded-full border-[#decff0] bg-white text-[#2c2138]">
                  Ask A Question
                  <ArrowRight data-icon="inline-end" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PetCareTrail />

      <section className="gsap-reveal px-5 py-20 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-black uppercase text-[#6f8f72]">Care categories</p>
            <h2 className="mt-3 text-4xl font-semibold leading-tight md:text-6xl">
              Appointment choices for worried pet owners.
            </h2>
            <p className="mt-5 text-lg leading-8 text-[#71627d]">
              This niche should feel supportive and calm, with urgent-care boundaries clearly marked as verification items.
            </p>
          </div>
          <div className="gsap-stagger grid gap-4 sm:grid-cols-2">
            {careTypes.map((care) => (
              <div key={care.label} className="gsap-card rounded-[1.75rem] border border-[#decff0] bg-white p-5">
                <Stethoscope className="mb-5 size-6 text-[#7c3aed]" />
                <h3 className="text-2xl font-semibold">{care.label}</h3>
                <p className="mt-2 leading-7 text-[#71627d]">{care.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="gsap-reveal bg-white px-5 py-16 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
          {business.trustSignals.map((signal) => (
            <div key={signal} className="rounded-[1.5rem] border border-[#e7d8cf] bg-[#fffaf3] p-5">
              <ShieldCheck className="mb-3 size-5 text-[#6f8f72]" />
              <p className="font-bold text-[#71627d]">{signal}</p>
            </div>
          ))}
          <div className="rounded-[1.5rem] border border-[#e7d8cf] bg-[#fffaf3] p-5">
            <MapPin className="mb-3 size-5 text-[#6f8f72]" />
            <p className="font-bold text-[#71627d]">{business.serviceAreas.join(" / ")}</p>
          </div>
        </div>
      </section>

      <section className="gsap-reveal bg-[#2c2138] px-5 py-20 text-white md:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.95fr]">
          <div>
            <p className="text-sm font-black uppercase text-[#c4e7c8]">{template.specialty.eyebrow}</p>
            <h2 className="mt-3 text-4xl font-semibold leading-tight md:text-6xl">{template.specialty.title}</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/74">{template.specialty.body}</p>
          </div>
          <div className="gsap-stagger grid gap-3">
            {template.specialty.points.map((point) => (
              <div key={point} className="gsap-card flex gap-4 rounded-[1.5rem] bg-white/10 p-5">
                <CheckCircle2 className="mt-1 size-5 shrink-0 text-[#c4e7c8]" />
                <p className="text-lg font-bold">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="gsap-reveal bg-[#fffaf3] px-5 py-20 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="text-sm font-black uppercase text-[#6f8f72]">Visit flow</p>
            <h2 className="mt-3 text-4xl font-semibold leading-tight md:text-6xl">{template.processTitle}</h2>
            <p className="mt-5 text-lg leading-8 text-[#71627d]">{template.processBody}</p>
          </div>
          <div className="gsap-stagger grid gap-4">
            {template.processSteps.map((step, index) => (
              <div key={step.title} className="gsap-card grid gap-4 rounded-[1.5rem] bg-white p-5 sm:grid-cols-[auto_1fr]">
                <span className="grid size-11 place-items-center rounded-full bg-[#eef4e8] font-black text-[#436348]">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-2xl font-semibold">{step.title}</h3>
                  <p className="mt-2 leading-7 text-[#71627d]">{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="gsap-reveal bg-white px-5 py-16 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 rounded-[2rem] border border-[#e7d8cf] bg-[#fffaf3] p-6 md:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm font-black uppercase text-[#6f8f72]">GEMFIELD CONSULTING sales offer</p>
            <h2 className="mt-2 max-w-3xl text-3xl font-semibold md:text-5xl">
              Free veterinary demo preview. Monthly website management after approval.
            </h2>
          </div>
          <Button size="lg" className="rounded-full bg-[#6f8f72] hover:bg-[#58745b]">
            <Phone data-icon="inline-start" />
            Start Pet-Care Demo
          </Button>
        </div>
      </section>
    </main>
  );
}

function PetCareTrail() {
  return (
    <section className="gsap-reveal bg-[#fbf7ff] px-5 py-16 md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <div className="max-w-3xl">
          <p className="text-sm font-black uppercase text-[#6f8f72]">Paw-trail navigation</p>
          <h2 className="mt-3 text-4xl font-semibold leading-tight md:text-6xl">
            A calmer bridge from trust details into care choices.
          </h2>
        </div>
        <div className="gsap-stagger grid gap-4 md:grid-cols-4">
          {careTypes.map((care, index) => (
            <div key={care.label} className="gsap-card relative rounded-[2rem] bg-white p-5 shadow-sm">
              <PawPrint className="mb-10 size-6 text-[#7c3aed]" />
              <p className="text-sm font-black text-[#6f8f72]">Step {index + 1}</p>
              <h3 className="mt-2 text-2xl font-semibold">{care.label}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
