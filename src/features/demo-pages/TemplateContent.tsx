import {
  ArrowRight,
  Building2,
  CalendarCheck,
  CheckCircle2,
  Flame,
  MapPin,
  ShieldCheck,
  Snowflake,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SectionHeader } from "@/components/site/SectionHeader";
import { faqs } from "@/data/hvacContent";
import type { DemoBusiness } from "@/data/businesses";
import type { DemoSectionId, DemoTemplate } from "@/data/demoTemplates";

type TemplateContentProps = {
  business: DemoBusiness;
  template: DemoTemplate;
};

const serviceIcons = [Snowflake, Flame, Wrench, CalendarCheck, ShieldCheck, Building2];

export function TemplateContent({ business, template }: TemplateContentProps) {
  return (
    <>
      {template.sectionOrder.map((sectionId) => (
        <TemplateSection
          key={sectionId}
          business={business}
          sectionId={sectionId}
          template={template}
        />
      ))}
    </>
  );
}

function TemplateSection({
  business,
  sectionId,
  template,
}: TemplateContentProps & { sectionId: DemoSectionId }) {
  switch (sectionId) {
    case "proof":
      return <ProofSection business={business} />;
    case "services":
      return <ServicesSection business={business} template={template} />;
    case "specialty":
      return <SpecialtySection template={template} />;
    case "process":
      return <ProcessSection template={template} />;
    case "offer":
      return <OfferSection />;
    case "faq":
      return <FaqSection />;
  }
}

function ProofSection({ business }: { business: DemoBusiness }) {
  return (
    <section className="gsap-stagger mx-auto grid max-w-7xl gap-4 px-5 py-12 md:grid-cols-3 md:px-8">
      {business.trustSignals.map((signal) => (
        <Card key={signal} className="gsap-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <ShieldCheck />
              Verification-safe proof
            </CardTitle>
            <CardDescription>{signal}</CardDescription>
          </CardHeader>
        </Card>
      ))}
      <Card className="gsap-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <MapPin />
            Service area clarity
          </CardTitle>
          <CardDescription>{business.serviceAreas.join(" / ")}</CardDescription>
        </CardHeader>
      </Card>
    </section>
  );
}

function ServicesSection({ business, template }: TemplateContentProps) {
  const isList = template.heroLayout === "facility-led";
  const isProgram = template.heroLayout === "program-led";
  const gridClass = isList
    ? "gsap-stagger grid gap-3"
    : isProgram
      ? "gsap-stagger grid gap-4 md:grid-cols-3"
      : "gsap-stagger grid gap-4 md:grid-cols-2 lg:grid-cols-3";

  return (
    <section className={isProgram ? "gsap-reveal bg-[var(--demo-section-tint)] px-5 py-20 md:px-8" : "gsap-reveal bg-[var(--demo-surface)] px-5 py-20 md:px-8"}>
      <div className={isList ? "mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.78fr_1.22fr]" : "mx-auto flex max-w-7xl flex-col gap-12"}>
        <SectionHeader
          eyebrow="Services"
          title={template.servicesTitle}
          body={template.servicesBody}
        />
        <div className={gridClass}>
          {business.services.map((service, index) => {
            const Icon = serviceIcons[index % serviceIcons.length];

            return (
              <Card
                key={service}
                className={
                  isList
                    ? "gsap-card border-[var(--demo-border)] shadow-none"
                    : isProgram
                      ? "gsap-card rounded-[var(--demo-radius)] border-[var(--demo-border)]"
                      : index === 0
                        ? "gsap-card border-[#f05a28]"
                        : "gsap-card"
                }
              >
                <CardHeader className={isList ? "grid gap-4 sm:grid-cols-[auto_1fr] sm:items-center" : undefined}>
                  <div
                    className={
                      isProgram
                        ? "mb-2 grid size-12 place-items-center rounded-full bg-white text-[#0891b2]"
                        : "mb-2 grid size-11 place-items-center rounded-md bg-[#f6f2ea] text-[#f05a28]"
                    }
                  >
                    <Icon />
                  </div>
                  <CardTitle>{service}</CardTitle>
                  <CardDescription>
                    {index === 0
                      ? "Featured primary service for this demo direction."
                      : "Reusable service block that can be verified and customized."}
                  </CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function SpecialtySection({ template }: { template: DemoTemplate }) {
  if (template.heroLayout === "estimate-led") {
    return (
      <section className="gsap-reveal bg-[#17201c] px-5 py-20 text-white md:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col justify-center gap-5">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#f7a072]">
              {template.specialty.eyebrow}
            </p>
            <h2 className="text-4xl font-semibold leading-tight md:text-6xl">
              {template.specialty.title}
            </h2>
            <p className="max-w-2xl text-lg leading-8 text-white/72">{template.specialty.body}</p>
          </div>
          <div className="gsap-stagger grid gap-3">
            {template.specialty.points.map((point) => (
              <Card key={point} className="gsap-card border-white/10 bg-white/10 text-white">
                <CardHeader>
                  <CardTitle className="text-white">{point}</CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (template.heroLayout === "program-led") {
    return (
      <section className="gsap-reveal px-5 py-20 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-10">
          <SectionHeader
            eyebrow={template.specialty.eyebrow}
            title={template.specialty.title}
            body={template.specialty.body}
          />
          <div className="gsap-stagger grid gap-4 md:grid-cols-3">
            {template.specialty.points.map((point, index) => (
              <Card key={point} className="gsap-card rounded-[1.5rem]">
                <CardHeader>
                  <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#657069]">
                    Package {index + 1}
                  </p>
                  <CardTitle>{point}</CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="gsap-reveal px-5 py-20 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="flex flex-col justify-center gap-5">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#f05a28]">
            {template.specialty.eyebrow}
          </p>
          <h2 className="text-4xl font-semibold leading-tight text-[var(--demo-text)] md:text-6xl">
            {template.specialty.title}
          </h2>
          <p className="max-w-2xl text-lg leading-8 text-[var(--demo-muted)]">{template.specialty.body}</p>
        </div>
        <div className="gsap-stagger grid gap-4">
          {template.specialty.points.map((point, index) => (
            <Card key={point} className="gsap-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <span
                    className="grid size-10 place-items-center rounded-md text-sm font-bold text-white"
                    style={{ backgroundColor: template.accent }}
                  >
                    {index + 1}
                  </span>
                  {point}
                </CardTitle>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessSection({ template }: { template: DemoTemplate }) {
  const isTimeline = template.heroLayout === "program-led";

  return (
    <section className="gsap-reveal px-5 py-20 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <SectionHeader eyebrow="Conversion path" title={template.processTitle} body={template.processBody} />
        <div className={isTimeline ? "gsap-stagger grid gap-3" : "gsap-stagger grid gap-4 sm:grid-cols-2"}>
          {template.processSteps.map((step, index) => (
            <Card key={step.title} className="gsap-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-full bg-[#17201c] text-sm text-white">
                    {index + 1}
                  </span>
                  {step.title}
                </CardTitle>
                <CardDescription>{step.body}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function OfferSection() {
  return (
    <section className="gsap-reveal bg-[#17201c] px-5 py-20 text-white md:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.9fr]">
        <div className="flex flex-col gap-5">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#f7a072]">
            Website management offer
          </p>
          <h2 className="text-4xl font-semibold leading-tight md:text-6xl">
            Free demo preview. Monthly website management after approval.
          </h2>
          <p className="max-w-2xl text-lg leading-8 text-white/75">
            GEMFIELD CONSULTING can customize this direction, replace placeholders with verified
            details, launch the site, and keep improving it monthly.
          </p>
        </div>
        <Card className="border-white/10 bg-white/10 text-white">
          <CardHeader>
            <CardTitle className="text-white">Placeholder contact</CardTitle>
            <CardDescription className="text-white/70">
              Replace this with email, phone, booking link, Messenger, or WhatsApp.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <Button size="lg">
              Start From This Demo
              <ArrowRight data-icon="inline-end" />
            </Button>
            <Button size="lg" variant="outline" className="border-white/25 bg-white/10 text-white">
              Ask For Customization
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section className="gsap-reveal bg-[var(--demo-surface)] px-5 py-20 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeader eyebrow="FAQ" title="Safe answers for demo conversations" />
        <div className="gsap-stagger grid gap-4">
          {faqs.map((faq) => (
            <Card key={faq.question} className="gsap-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <CheckCircle2 />
                  {faq.question}
                </CardTitle>
                <CardDescription>{faq.answer}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
