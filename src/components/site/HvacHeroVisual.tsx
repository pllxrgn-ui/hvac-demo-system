import { CalendarCheck, ClipboardCheck, Gauge, PhoneCall, Sparkles } from "lucide-react";
import type { DemoTemplate } from "@/data/demoTemplates";

type HvacHeroVisualProps = {
  template: DemoTemplate;
};

export function HvacHeroVisual({ template }: HvacHeroVisualProps) {
  const heroVisualUrl = `${import.meta.env.BASE_URL}${template.imageFile}`;
  const cardBase =
    "gsap-hero-visual hero-visual relative overflow-hidden border border-white/15 bg-[#ebe3d6] shadow-2xl";

  if (template.heroLayout === "editorial-comfort") {
    return (
      <div className={`${cardBase} min-h-[560px] rounded-[2rem]`}>
        <img
          src={heroVisualUrl}
          alt={`Premium ${template.niche} website demo background`}
          className="gsap-hero-photo absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#14201b]/80 via-transparent to-transparent" />
        <div className="absolute left-5 right-5 top-5 flex items-center justify-between gap-3 rounded-full border border-white/20 bg-white/15 px-4 py-3 text-xs font-bold uppercase tracking-[0.18em] text-white backdrop-blur">
          <span>{template.niche}</span>
          <span>Live demo</span>
        </div>
        <div className="absolute bottom-5 left-5 right-5 rounded-[1.25rem] bg-white/94 p-5 text-[#17201c] shadow-2xl backdrop-blur">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-[#657069]">{template.heroLabel}</p>
          <h2 className="mt-2 text-3xl font-semibold leading-tight">{template.name}</h2>
          <p className="mt-3 text-sm leading-6 text-[#657069]">{template.angle}</p>
        </div>
      </div>
    );
  }

  if (template.heroLayout === "estimate-led") {
    return (
      <div className={`${cardBase} min-h-[500px] rounded-lg bg-[#101412]`}>
        <div className="absolute inset-x-0 top-0 h-2" style={{ backgroundColor: template.accent }} />
        <img
          src={heroVisualUrl}
          alt={`Premium ${template.niche} website demo background`}
          className="gsap-hero-photo absolute inset-y-0 right-0 h-full w-[64%] object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#101412] via-[#101412]/90 to-[#101412]/30" />
        <div className="relative flex min-h-[500px] max-w-md flex-col justify-between p-6 text-white">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-white/62">Estimate pathway</p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight">{template.name}</h2>
            <p className="mt-4 text-sm leading-6 text-white/70">{template.angle}</p>
          </div>
          <div className="grid gap-3">
            {template.quickActions.map((label) => (
              <div key={label} className="flex items-center justify-between rounded-md border border-white/15 bg-white/10 px-4 py-3 backdrop-blur">
                <span className="text-sm font-bold">{label}</span>
                <Gauge className="size-4 text-[#f7a072]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (template.heroLayout === "program-led") {
    return (
      <div className={`${cardBase} min-h-[500px] rounded-[1.5rem] bg-white p-4 text-[#17201c]`}>
        <div className="grid h-full min-h-[468px] grid-rows-[1fr_auto] overflow-hidden rounded-[1.1rem] bg-[#f6f2ea]">
          <div className="relative min-h-[300px]">
            <img
              src={heroVisualUrl}
              alt={`Premium ${template.niche} website demo background`}
              className="gsap-hero-photo absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#17201c]/78 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 text-white">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-white/70">{template.heroLabel}</p>
              <h2 className="mt-2 text-3xl font-semibold">{template.name}</h2>
            </div>
          </div>
          <div className="grid gap-3 p-4 sm:grid-cols-3">
            {template.quickActions.map((label, index) => (
              <div key={label} className="rounded-lg bg-white p-4 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#657069]">0{index + 1}</p>
                <p className="mt-2 text-base font-bold">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (template.heroLayout === "facility-led") {
    return (
      <div className={`${cardBase} min-h-[500px] rounded-md bg-[#0f1713] p-4 text-white`}>
        <div className="grid h-full min-h-[468px] gap-4 lg:grid-rows-[1fr_auto]">
          <div className="relative overflow-hidden rounded-md">
            <img
              src={heroVisualUrl}
              alt={`Premium ${template.niche} website demo background`}
              className="gsap-hero-photo absolute inset-0 h-full w-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f1713]/90 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-white/62">{template.heroLabel}</p>
              <h2 className="mt-2 text-3xl font-semibold">{template.name}</h2>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {template.quickActions.map((label) => (
              <div key={label} className="rounded-md border border-white/10 bg-white/10 p-4">
                <CalendarCheck className="mb-3 size-5 text-[#f7a072]" />
                <p className="text-sm font-bold">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="gsap-hero-visual hero-visual relative min-h-[500px] overflow-hidden rounded-lg border border-white/15 bg-[#ebe3d6] shadow-2xl">
      <img
        src={heroVisualUrl}
        alt={`Premium ${template.niche} website demo background`}
        className="gsap-hero-photo absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#14201b]/92 via-[#14201b]/20 to-transparent" />
      <div className="absolute left-5 top-5 rounded-md border border-white/20 bg-white/15 px-3 py-2 text-xs font-bold uppercase tracking-[0.18em] text-white backdrop-blur">
        Live Preview Visual
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-5 md:p-7">
        <div className="grid gap-4 rounded-lg border border-white/15 bg-white/92 p-4 text-[#17201c] shadow-2xl backdrop-blur md:grid-cols-[1fr_auto] md:p-5">
          <div className="flex min-w-0 flex-col gap-2">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#657069]">
              {template.heroLabel}
            </p>
            <h2 className="text-2xl font-semibold leading-tight md:text-3xl">{template.name}</h2>
            <p className="text-sm leading-6 text-[#657069]">{template.angle}</p>
          </div>
          <div className="grid grid-cols-3 gap-2 md:w-48">
            {template.quickActions.map((label, index) => {
              const Icon = index === 0 ? PhoneCall : ClipboardCheck;

              return (
              <div key={label} className="rounded-md bg-[#f6f2ea] p-3 text-center">
                <Icon className="mx-auto mb-2 size-5 text-[#f05a28]" />
                <p className="text-xs font-bold">{label}</p>
              </div>
              );
            })}
          </div>
        </div>
      </div>
      <div
        className="motion-float absolute right-6 top-24 hidden items-center gap-2 rounded-full px-4 py-2 text-sm font-bold text-white shadow-xl md:flex"
        style={{ backgroundColor: template.accent }}
      >
        <Sparkles className="size-4" />
        Premium demo
      </div>
    </div>
  );
}
