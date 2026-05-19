import {
  ArrowRight,
  Bubbles,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  Home,
  MapPin,
  Phone,
  Repeat,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { CSSProperties } from "react";
import { Button } from "@/components/ui/button";
import { DoodlePattern } from "@/components/site/DoodlePattern";
import type { DemoBusiness } from "@/data/businesses";
import type { DemoTemplate } from "@/data/demoTemplates";
import { useHvacDemoAnimations } from "@/features/demo-pages/useHvacDemoAnimations";

type CleaningDemoPageProps = {
  business: DemoBusiness;
  template: DemoTemplate;
};

const cleaningPackages = [
  { name: "Standard", detail: "Weekly or biweekly upkeep for lived-in homes.", rooms: "Kitchen, baths, floors" },
  { name: "Deep Clean", detail: "Detail pass before guests, seasons, or reset days.", rooms: "Baseboards, appliances, fixtures" },
  { name: "Move-Out", detail: "Checklist-style turnover for rentals and listings.", rooms: "Cabinets, closets, surfaces" },
];

const quoteDetails = ["Bedrooms", "Bathrooms", "Pets", "Add-ons"];

export function CleaningDemoPage({ business, template }: CleaningDemoPageProps) {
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
      className="demo-theme min-h-[100dvh] bg-[#eefcff] text-[#12313a]"
    >
      <section className="relative overflow-hidden bg-[#effcff] px-5 py-6 md:px-8">
        <DoodlePattern variant="cleaning" className="text-[#0891b2]" />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-8">
          <header className="gsap-logo flex items-center justify-between gap-4 border-b border-[#bfe6ee] pb-5">
            <a href="#top" className="flex min-w-0 items-center gap-3">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#0891b2] text-white">
                <Sparkles className="size-6" />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-lg font-black">{business.name}</span>
                <span className="block text-xs font-bold uppercase text-[#58747d]">Package booking demo</span>
              </span>
            </a>
            <Button className="hidden rounded-full bg-[#12313a] hover:bg-[#1f4853] md:inline-flex">
              <Phone data-icon="inline-start" />
              Quote Placeholder
            </Button>
          </header>

          <div id="top" className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div className="flex flex-col gap-7 py-8 lg:py-16">
              <div className="gsap-hero-item flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-black text-[#0891b2] shadow-sm">
                <Home className="size-4" />
                {template.heroLabel}
              </div>
              <div className="gsap-hero-item flex flex-col gap-5">
                <h1 className="max-w-3xl text-5xl font-black leading-[0.95] md:text-7xl">
                  {business.headline}
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-[#58747d]">{business.subheadline}</p>
              </div>
              <div className="gsap-hero-item flex flex-col gap-3 sm:flex-row">
                <Button size="lg" className="rounded-full bg-[#0891b2] px-7 hover:bg-[#0e7490]">
                  <Sparkles data-icon="inline-start" />
                  {business.cta}
                </Button>
                <Button size="lg" variant="outline" className="rounded-full border-[#9edce8] bg-white text-[#12313a]">
                  Compare Packages
                  <ArrowRight data-icon="inline-end" />
                </Button>
              </div>
            </div>

            <div className="gsap-hero-visual grid gap-4">
              <div className="relative min-h-[520px] overflow-hidden rounded-[2rem] bg-white shadow-2xl">
                <img
                  src={heroVisualUrl}
                  alt="Clean home interior"
                  className="gsap-hero-photo absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#12313a]/70 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 rounded-[1.5rem] bg-white/95 p-5 text-[#12313a] shadow-xl">
                  <p className="text-sm font-black uppercase text-[#0891b2]">Instant scope builder</p>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    {quoteDetails.map((detail) => (
                      <div key={detail} className="rounded-2xl border border-[#c4e7ef] bg-[#f4fdff] p-4">
                        <p className="font-black">{detail}</p>
                        <p className="mt-1 text-sm text-[#58747d]">Choose option</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CleaningScopeRibbon />

      <section className="gsap-reveal px-5 py-20 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-10">
          <div className="max-w-3xl">
            <p className="text-sm font-black uppercase text-[#0891b2]">Cleaning packages</p>
            <h2 className="mt-3 text-4xl font-black leading-tight md:text-6xl">
              Package comparison before the quote form.
            </h2>
            <p className="mt-4 text-lg leading-8 text-[#58747d]">
              Cleaning leads convert faster when homeowners can compare the job type before submitting room details.
            </p>
          </div>
          <div className="gsap-stagger grid gap-4 lg:grid-cols-3">
            {cleaningPackages.map((item) => (
              <div key={item.name} className="gsap-card rounded-[1.75rem] border border-[#c4e7ef] bg-white p-6 shadow-sm">
                <Sparkles className="mb-6 size-7 text-[#0891b2]" />
                <h3 className="text-3xl font-black">{item.name}</h3>
                <p className="mt-3 leading-7 text-[#58747d]">{item.detail}</p>
                <p className="mt-5 rounded-full bg-[#eefcff] px-4 py-3 text-sm font-black text-[#12313a]">
                  {item.rooms}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="gsap-reveal bg-white px-5 py-16 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-3 md:grid-cols-3">
          {business.trustSignals.map((signal) => (
            <div key={signal} className="rounded-2xl border border-[#c4e7ef] p-5">
              <ShieldCheck className="mb-3 size-5 text-[#0891b2]" />
              <p className="font-bold text-[#58747d]">{signal}</p>
            </div>
          ))}
          <div className="rounded-2xl border border-[#c4e7ef] p-5">
            <MapPin className="mb-3 size-5 text-[#0891b2]" />
            <p className="font-bold text-[#58747d]">{business.serviceAreas.join(" / ")}</p>
          </div>
        </div>
      </section>

      <section className="gsap-reveal bg-[#12313a] px-5 py-20 text-white md:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-black uppercase text-[#7dd3fc]">{template.specialty.eyebrow}</p>
            <h2 className="mt-3 text-4xl font-black leading-tight md:text-6xl">{template.specialty.title}</h2>
            <p className="mt-5 text-lg leading-8 text-white/74">{template.specialty.body}</p>
          </div>
          <div className="gsap-stagger grid gap-3">
            {template.specialty.points.map((point) => (
              <div key={point} className="gsap-card flex items-center gap-4 rounded-2xl bg-white/10 p-5">
                <CheckCircle2 className="size-5 shrink-0 text-[#7dd3fc]" />
                <p className="font-black">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="gsap-reveal bg-white px-5 py-20 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="text-sm font-black uppercase text-[#0891b2]">Recurring rhythm</p>
            <h2 className="mt-3 text-4xl font-black leading-tight md:text-6xl">{template.processTitle}</h2>
          </div>
          <div className="gsap-stagger grid gap-4 md:grid-cols-2">
            {template.processSteps.map((step, index) => (
              <div key={step.title} className="gsap-card rounded-[1.5rem] bg-[#f4fdff] p-5">
                {index % 2 === 0 ? <ClipboardList className="mb-4 size-6 text-[#0891b2]" /> : <Repeat className="mb-4 size-6 text-[#0891b2]" />}
                <h3 className="text-2xl font-black">{step.title}</h3>
                <p className="mt-2 leading-7 text-[#58747d]">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="gsap-reveal bg-[#e5fbff] px-5 py-16 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-[2rem] bg-white p-6 shadow-sm md:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-black uppercase text-[#0891b2]">GEMFIELD CONSULTING sales offer</p>
            <h2 className="mt-2 max-w-3xl text-3xl font-black md:text-5xl">
              Free cleaning demo preview. Monthly website management after approval.
            </h2>
          </div>
          <Button size="lg" className="rounded-full bg-[#0891b2] hover:bg-[#0e7490]">
            <CalendarCheck data-icon="inline-start" />
            Start Cleaning Demo
          </Button>
        </div>
      </section>
    </main>
  );
}

function CleaningScopeRibbon() {
  return (
    <section className="gsap-reveal bg-[#d9f8ff] px-5 py-14 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-4 rounded-[2rem] bg-white p-5 shadow-sm md:grid-cols-[0.72fr_1.28fr] md:p-6">
        <div className="rounded-[1.5rem] bg-[#12313a] p-5 text-white">
          <Bubbles className="mb-8 size-7 text-[#7dd3fc]" />
          <p className="text-sm font-black uppercase text-[#7dd3fc]">Quote worksheet</p>
          <h2 className="mt-3 text-3xl font-black leading-tight">Room count before package cards.</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-4">
          {quoteDetails.map((detail, index) => (
            <div key={detail} className="gsap-card rounded-[1.25rem] border border-[#c4e7ef] bg-[#f4fdff] p-4">
              <p className="text-xs font-black text-[#0891b2]">0{index + 1}</p>
              <p className="mt-8 font-black">{detail}</p>
              <p className="mt-1 text-sm text-[#58747d]">Choose first</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
