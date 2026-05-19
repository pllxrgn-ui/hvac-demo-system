import { useMemo, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  Filter,
  ListChecks,
  MapPin,
  MonitorSmartphone,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { demoBusinesses } from "@/data/businesses";
import type { DemoBusiness } from "@/data/businesses";
import { demoTemplates } from "@/data/demoTemplates";
import {
  ownerFitGuides,
  productionChecklist,
  publicSafetyRules,
  showroomMetrics,
  showroomStages,
  templateSalesNotes,
} from "@/data/showroom";
import { cn } from "@/lib/utils";

const filters = ["All", "HVAC", "Automotive", "Home Cleaning", "Veterinary", "Healthcare"] as const;

type ShowroomFilter = (typeof filters)[number];

function demoUrl(slug: string) {
  return `/hvac-demo-system/demo/${slug}`;
}

function getFilteredBusinesses(activeFilter: ShowroomFilter) {
  if (activeFilter === "All") {
    return demoBusinesses;
  }

  return demoBusinesses.filter((business) => demoTemplates[business.template].niche === activeFilter);
}

function getBusinessForTemplate(templateId: DemoBusiness["template"]) {
  return demoBusinesses.find((business) => business.template === templateId) ?? demoBusinesses[0];
}

export function ShowroomPage() {
  const [activeFilter, setActiveFilter] = useState<ShowroomFilter>("All");
  const visibleBusinesses = useMemo(() => getFilteredBusinesses(activeFilter), [activeFilter]);
  const featuredBusiness = demoBusinesses[0];
  const featuredTemplate = demoTemplates[featuredBusiness.template];

  return (
    <main className="min-h-[100dvh] bg-[#f4efe6] text-[#17201c]">
      <section className="relative overflow-hidden bg-[#101812] px-5 py-6 text-white md:px-8">
        <div className="absolute inset-x-0 top-0 h-px bg-white/15" />
        <div className="absolute left-0 top-0 h-full w-1/2 bg-[radial-gradient(circle_at_20%_20%,rgba(240,90,40,0.24),transparent_34%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-12">
          <header className="flex items-center justify-between gap-4">
            <a href="/hvac-demo-system/" className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-lg bg-[#f05a28] font-black text-white">
                GC
              </span>
              <span>
                <span className="block text-sm font-black">GEMFIELD CONSULTING</span>
                <span className="block text-xs font-bold uppercase text-white/58">Demo showroom</span>
              </span>
            </a>
            <div className="hidden items-center gap-2 rounded-full border border-white/12 bg-white/8 px-4 py-2 text-sm font-bold text-white/72 md:flex">
              <MonitorSmartphone className="size-4" />
              Live sales previews
            </div>
          </header>

          <div className="grid gap-10 py-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end lg:py-20">
            <div className="flex flex-col gap-7">
              <p className="flex w-fit items-center gap-2 rounded-full border border-[#f05a28]/35 bg-[#f05a28]/12 px-4 py-2 text-sm font-black uppercase text-[#ffb18d]">
                <Sparkles className="size-4" />
                Sales offer demo sites
              </p>
              <div className="flex flex-col gap-5">
                <h1 className="max-w-4xl text-5xl font-black leading-[0.95] md:text-7xl">
                  A live demo library built for owner calls.
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-white/72">
                  Use this hub to choose a niche, open a polished preview, and explain the free-demo-to-monthly-management offer without relying on screenshots.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href="#demo-library"
                  className={cn(buttonVariants({ size: "lg" }), "w-full rounded-none px-7 sm:w-auto")}
                >
                  View Demo Library
                  <ArrowRight data-icon="inline-end" />
                </a>
                <a
                  href={demoUrl(featuredBusiness.slug)}
                  className={cn(
                    buttonVariants({ size: "lg", variant: "outline" }),
                    "w-full rounded-none border-white/25 bg-white/10 text-white hover:bg-white/15 sm:w-auto",
                  )}
                >
                  Open Featured Demo
                  <ExternalLink data-icon="inline-end" />
                </a>
              </div>
            </div>

            <div className="grid gap-4">
              <div className="border border-white/12 bg-white/8 p-5 backdrop-blur">
                <div className="flex items-start justify-between gap-4 border-b border-white/12 pb-5">
                  <div>
                    <p className="text-sm font-black uppercase text-[#ffb18d]">Presentation lane</p>
                    <h2 className="mt-2 text-2xl font-black">Free preview, monthly management after approval.</h2>
                  </div>
                  <ShieldCheck className="size-7 text-[#ffb18d]" />
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="bg-[#f05a28] p-4 text-white">
                    <p className="text-xs font-black uppercase text-white/72">Featured</p>
                    <p className="mt-2 text-xl font-black">{featuredBusiness.name}</p>
                    <p className="mt-2 text-sm leading-6 text-white/80">{featuredTemplate.angle}</p>
                  </div>
                  <div className="border border-white/12 p-4">
                    <p className="text-xs font-black uppercase text-white/50">Owner talk track</p>
                    <p className="mt-2 text-sm leading-6 text-white/78">
                      "This is a working preview. If you like the direction, we customize it, launch it, maintain it, and keep improving it monthly."
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-4">
                {showroomMetrics.map((metric) => (
                  <div key={metric.label} className="border border-white/12 bg-white/8 p-4">
                    <p className="text-3xl font-black text-white">{metric.value}</p>
                    <p className="mt-1 text-xs font-bold uppercase leading-5 text-white/58">{metric.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#ded5c7] bg-[#fffaf2] px-5 py-14 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <div>
            <p className="text-sm font-black uppercase text-[#f05a28]">How to show it</p>
            <h2 className="mt-3 max-w-xl text-4xl font-black leading-tight md:text-5xl">
              A simple call flow for business owners.
            </h2>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {showroomStages.map((stage) => (
              <div key={stage.label} className="border-l-4 border-[#f05a28] bg-white p-5 shadow-sm">
                <p className="text-sm font-black text-[#f05a28]">{stage.label}</p>
                <h3 className="mt-4 text-xl font-black">{stage.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#657069]">{stage.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[#ded5c7] bg-[#f4efe6] px-5 py-14 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-start">
          <div>
            <p className="flex w-fit items-center gap-2 text-sm font-black uppercase text-[#f05a28]">
              <Target className="size-4" />
              Best demo to show
            </p>
            <h2 className="mt-3 max-w-xl text-4xl font-black leading-tight md:text-5xl">
              Match the preview to the owner's pain first.
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-8 text-[#657069]">
              The point is not to show every template. Pick the one that makes the owner say, "that is exactly the problem."
            </p>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {ownerFitGuides.map((guide) => {
              const business = getBusinessForTemplate(guide.template);
              const template = demoTemplates[guide.template];

              return (
                <a
                  key={guide.label}
                  href={demoUrl(business.slug)}
                  className="group grid min-h-64 border border-[#ded5c7] bg-white p-5 transition hover:-translate-y-1 hover:border-[#17201c] hover:shadow-xl"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-black uppercase" style={{ color: template.accent }}>
                        {template.niche}
                      </p>
                      <h3 className="mt-2 text-2xl font-black">{guide.label}</h3>
                    </div>
                    <ExternalLink className="size-5 text-[#9a8f7f] transition group-hover:text-[#17201c]" />
                  </div>
                  <div className="mt-5 grid gap-4">
                    <InfoRow label="Owner signal" value={guide.ownerSignal} />
                    <InfoRow label="Show when" value={guide.showWhen} />
                    <InfoRow label="Open demo" value={business.name} />
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <section id="demo-library" className="px-5 py-18 md:px-8 md:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-8">
          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <div>
              <p className="flex w-fit items-center gap-2 text-sm font-black uppercase text-[#f05a28]">
                <Filter className="size-4" />
                Demo library
              </p>
              <h2 className="mt-3 text-4xl font-black leading-tight md:text-5xl">Pick the closest niche before the sales call.</h2>
            </div>
            <div className="flex flex-wrap gap-2 lg:justify-end">
              {filters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`min-h-11 rounded-full border px-4 text-sm font-black transition ${
                    activeFilter === filter
                      ? "border-[#17201c] bg-[#17201c] text-white"
                      : "border-[#d8cbb8] bg-white text-[#17201c] hover:border-[#f05a28]"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="grid items-stretch gap-4 md:grid-cols-2 xl:grid-cols-3">
            {visibleBusinesses.map((business) => (
              <DemoShowroomCard key={business.slug} business={business} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[#ded5c7] bg-[#fffaf2] px-5 py-16 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          <div>
            <p className="flex w-fit items-center gap-2 text-sm font-black uppercase text-[#f05a28]">
              <ListChecks className="size-4" />
              Production checklist
            </p>
            <h2 className="mt-3 max-w-xl text-4xl font-black leading-tight md:text-5xl">
              Use the same gate before every owner link.
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-8 text-[#657069]">
              This keeps fast demo production from turning into clone pages, fake claims, or broken mobile previews.
            </p>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {productionChecklist.map((item, index) => (
              <div key={item.label} className="border border-[#ded5c7] bg-white p-5">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center bg-[#17201c] text-sm font-black text-white">
                    0{index + 1}
                  </span>
                  <h3 className="text-xl font-black">{item.label}</h3>
                </div>
                <p className="mt-4 text-sm leading-6 text-[#657069]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#17201c] px-5 py-16 text-white md:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
          <div>
            <p className="text-sm font-black uppercase text-[#ffb18d]">Public safety</p>
            <h2 className="mt-3 text-4xl font-black leading-tight md:text-5xl">
              Keep previews impressive, but not stealable as final client assets.
            </h2>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {publicSafetyRules.map((rule) => (
              <div key={rule} className="flex gap-3 border border-white/12 bg-white/8 p-5">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[#ffb18d]" />
                <p className="text-sm leading-6 text-white/76">{rule}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function DemoShowroomCard({ business }: { business: DemoBusiness }) {
  const template = demoTemplates[business.template];
  const salesNote = templateSalesNotes[business.template];

  return (
    <Card className="group flex h-full flex-col overflow-hidden rounded-none border-[#d8cbb8] bg-white transition duration-200 hover:-translate-y-1 hover:border-[#17201c] hover:shadow-xl">
      <div className="h-2" style={{ backgroundColor: template.accent }} />
      <CardHeader className="flex-1 gap-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-black uppercase text-[#f05a28]">{template.niche}</p>
            <CardTitle className="mt-2 text-2xl font-black">{business.name}</CardTitle>
            <CardDescription className="mt-2 flex items-center gap-2">
              <MapPin className="size-4 shrink-0" />
              {business.city}, {business.region}
            </CardDescription>
          </div>
          <span className="shrink-0 whitespace-nowrap rounded-full border border-[#ded5c7] px-3 py-1 text-xs font-black text-[#657069]">
            {salesNote.readiness}
          </span>
        </div>

        <div className="grid gap-3 border-y border-[#eee4d6] py-4">
          <InfoRow label="Best for" value={salesNote.bestFor} />
          <InfoRow label="Owner concern" value={salesNote.ownerConcern} />
          <InfoRow label="Sales angle" value={salesNote.presentationAngle} />
        </div>

        <div className="mt-auto flex flex-col gap-5">
          <div className="grid gap-2 border border-[#eee4d6] bg-[#fffaf2] p-3">
            <p className="flex items-center gap-2 text-xs font-black uppercase text-[#f05a28]">
              <ClipboardCheck className="size-4" />
              Owner info needed
            </p>
            <p className="text-sm leading-6 text-[#657069]">{salesNote.nextStep}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {template.quickActions.map((action) => (
              <span key={action} className="rounded-full bg-[#f6f2ea] px-3 py-1 text-xs font-black text-[#657069]">
                {action}
              </span>
            ))}
          </div>

          <a
            href={demoUrl(business.slug)}
            className={cn(buttonVariants(), "w-full rounded-none")}
          >
            Open Live Demo
            <ExternalLink data-icon="inline-end" />
          </a>
        </div>
      </CardHeader>
    </Card>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-1">
      <p className="text-xs font-black uppercase text-[#9a8f7f]">{label}</p>
      <p className="text-sm leading-6 text-[#17201c]">{value}</p>
    </div>
  );
}
