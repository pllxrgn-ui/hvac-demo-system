import {
  ArrowRight,
  BadgeCheck,
  Phone,
} from "lucide-react";
import type { CSSProperties } from "react";
import { Button } from "@/components/ui/button";
import { DemoLogo } from "@/components/site/DemoLogo";
import { HvacHeroVisual } from "@/components/site/HvacHeroVisual";
import { demoTemplates } from "@/data/demoTemplates";
import { AutomotiveDemoPage } from "@/features/demo-pages/niches/automotive/AutomotiveDemoPage";
import { CleaningDemoPage } from "@/features/demo-pages/niches/cleaning/CleaningDemoPage";
import { HealthcareDemoPage } from "@/features/demo-pages/niches/healthcare/HealthcareDemoPage";
import { HvacDemoPage } from "@/features/demo-pages/niches/hvac/HvacDemoPage";
import { VeterinaryDemoPage } from "@/features/demo-pages/niches/veterinary/VeterinaryDemoPage";
import { TemplateContent } from "@/features/demo-pages/TemplateContent";
import { useHvacDemoAnimations } from "@/features/demo-pages/useHvacDemoAnimations";
import type { DemoBusiness } from "@/data/businesses";

type DemoPageProps = {
  business: DemoBusiness;
};

export function DemoPage({ business }: DemoPageProps) {
  const template = demoTemplates[business.template];

  if (template.id === "auto-repair") {
    return <AutomotiveDemoPage business={business} template={template} />;
  }

  if (template.id === "home-cleaning") {
    return <CleaningDemoPage business={business} template={template} />;
  }

  if (template.id === "veterinary-care") {
    return <VeterinaryDemoPage business={business} template={template} />;
  }

  if (template.id === "healthcare-clinic") {
    return <HealthcareDemoPage business={business} template={template} />;
  }

  if (template.niche === "HVAC") {
    return <HvacDemoPage business={business} template={template} />;
  }

  return <GenericDemoPage business={business} />;
}

function GenericDemoPage({ business }: DemoPageProps) {
  const animationScopeRef = useHvacDemoAnimations();
  const template = demoTemplates[business.template];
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
      className="demo-theme min-h-[100dvh] bg-[var(--demo-bg)] text-[var(--demo-text)]"
    >
      <section
        className="demo-hero-bg relative overflow-hidden border-b border-[var(--demo-border)] text-white"
        style={{ backgroundColor: template.theme.heroBg, backgroundImage: `${template.theme.heroOverlay}, url(${heroVisualUrl})` }}
      >
        <div
          className={
            template.heroLayout === "editorial-comfort"
              ? "relative mx-auto grid max-w-7xl gap-10 px-5 py-8 md:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:py-10"
              : template.heroLayout === "facility-led"
                ? "relative mx-auto grid max-w-7xl gap-10 px-5 py-8 md:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:py-10"
                : "relative mx-auto grid max-w-7xl gap-10 px-5 py-8 md:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:py-10"
          }
        >
          <header className="flex items-center justify-between gap-4 lg:col-span-2">
            <a href="#top" className="min-w-0">
              <DemoLogo name={business.name} label={template.demoLabel} className="gsap-logo" />
            </a>
            <div className="hidden items-center gap-3 md:flex">
              <span className="text-sm text-white/70">Demo preview by GEMFIELD CONSULTING</span>
              <Button variant="outline" className="border-white/25 bg-white/10 text-white hover:bg-white/15">
                <Phone data-icon="inline-start" />
                Call Placeholder
              </Button>
            </div>
          </header>

          <div id="top" className="flex flex-col justify-center gap-7 py-8 lg:py-20">
            <div className="gsap-hero-item inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white/80 backdrop-blur">
              <BadgeCheck />
              {template.heroLabel}
            </div>
            <div className="gsap-hero-item flex flex-col gap-5">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#f7a072]">
                {business.city}, {business.region}
              </p>
              <h1 className="max-w-4xl text-5xl font-semibold leading-[0.98] md:text-7xl">
                {business.headline}
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-white/76">{business.subheadline}</p>
            </div>
            <div className="gsap-hero-item flex flex-col gap-3 sm:flex-row">
              <Button size="lg">
                <Phone data-icon="inline-start" />
                {business.cta}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/25 bg-white/10 text-white hover:bg-white/15"
              >
                {template.secondaryCta}
                <ArrowRight data-icon="inline-end" />
              </Button>
            </div>
          </div>

          <HvacHeroVisual template={template} />
        </div>
      </section>
      <TemplateContent business={business} template={template} />
    </main>
  );
}
