import {
  ArrowRight,
  Building2,
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  Gauge,
  Home,
  MapPin,
  Phone,
  ShieldCheck,
  Snowflake,
  SunMedium,
  Thermometer,
} from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { DoodlePattern } from "@/components/site/DoodlePattern";
import { NicheDetailStrip } from "@/components/site/NicheDetailStrip";
import type { DemoBusiness } from "@/data/businesses";
import type { DemoTemplate } from "@/data/demoTemplates";
import { useHvacDemoAnimations } from "@/features/demo-pages/useHvacDemoAnimations";

type HvacDemoPageProps = {
  business: DemoBusiness;
  template: DemoTemplate;
};

const issueOptions = ["No cool air", "No heat", "Strange noise", "System leaking"];
const comfortZones = ["Bedrooms", "Main living", "Air quality", "Energy use"];
const installChecks = ["System age", "Home size", "Duct condition", "Efficiency goals"];
const maintenancePlans = ["Seasonal Tune-Up", "Filter Reminder", "Priority Placeholder"];
const facilityRows = ["Rooftop units", "Operating hours", "Service history", "Urgent repair path"];
const residentialRoomStories = [
  { room: "Primary bedroom", focus: "Night comfort", detail: "Quiet airflow, thermostat schedule, and sleep-time temperature swings." },
  { room: "Main living area", focus: "Family comfort", detail: "Hot rooms, return air, and everyday comfort complaints." },
  { room: "Indoor air", focus: "Cleaner breathing", detail: "Filter reminders, humidity questions, and IAQ placeholders." },
];
const replacementRows = ["Existing system", "Home fit", "Efficiency options", "Install readiness"];
const maintenanceCalendar = ["Spring cooling check", "Summer filter reminder", "Fall heat test", "Winter safety note"];
const operationsColumns = ["Risk", "Record", "Next action"];

export function HvacDemoPage({ business, template }: HvacDemoPageProps) {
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
    <main ref={animationScopeRef} style={themeVars} className="demo-theme min-h-[100dvh]">
      {template.id === "emergency-repair" ? (
        <EmergencyRepair business={business} template={template} heroVisualUrl={heroVisualUrl} />
      ) : template.id === "premium-residential" ? (
        <ResidentialComfort business={business} template={template} heroVisualUrl={heroVisualUrl} />
      ) : template.id === "ac-installation" ? (
        <InstallationEstimate business={business} template={template} heroVisualUrl={heroVisualUrl} />
      ) : template.id === "maintenance-plan" ? (
        <MaintenanceProgram business={business} template={template} heroVisualUrl={heroVisualUrl} />
      ) : (
        <CommercialFacility business={business} template={template} heroVisualUrl={heroVisualUrl} />
      )}
    </main>
  );
}

function EmergencyRepair({ business, template, heroVisualUrl }: HvacDemoPageProps & { heroVisualUrl: string }) {
  return (
    <div className="bg-[#100f0c] text-white">
      <section className="relative overflow-hidden">
        <img src={heroVisualUrl} alt="HVAC condenser service" className="gsap-hero-photo absolute inset-0 h-full w-full object-cover opacity-28" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#100f0c] via-[#100f0c]/92 to-[#100f0c]/50" />
        <DoodlePattern variant="hvac-emergency" className="text-[#f05a28] opacity-60" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-5 md:px-8 lg:min-h-[760px] lg:grid-cols-[0.95fr_1.05fr]">
          <SimpleHeader business={business} label="Emergency HVAC demo" icon={<Thermometer className="size-5" />} className="lg:col-span-2" />
          <div id="top" className="flex flex-col justify-center gap-7 pb-10 lg:pb-20">
            <Badge className="border-[#f05a28]/50 bg-[#f05a28]/16 text-[#fed7aa]">
              <Phone className="size-4" /> {template.heroLabel}
            </Badge>
            <div className="gsap-hero-item">
              <h1 className="max-w-4xl text-5xl font-black leading-[0.94] md:text-7xl">{business.headline}</h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-white/72">{business.subheadline}</p>
            </div>
            <div className="gsap-hero-item grid gap-3 sm:grid-cols-[auto_auto]">
              <Button size="lg" className="rounded-md bg-[#f05a28] px-7 hover:bg-[#d94c1f]">
                <Phone data-icon="inline-start" /> {business.cta}
              </Button>
              <Button size="lg" variant="outline" className="rounded-md border-white/25 bg-white/10 text-white hover:bg-white/15">
                Check Service Area <ArrowRight data-icon="inline-end" />
              </Button>
            </div>
          </div>
          <div className="gsap-hero-visual grid content-center gap-4">
            <div className="border border-white/14 bg-white p-5 text-[#17201c] shadow-2xl">
              <div className="flex items-center justify-between gap-3 border-b border-[#ded5c7] pb-4">
                <div>
                  <p className="text-sm font-black uppercase text-[#f05a28]">Emergency intake</p>
                  <h2 className="text-3xl font-black">What is happening now?</h2>
                </div>
                <span className="rounded-full bg-[#17201c] px-3 py-2 text-xs font-black text-white">Fast path</span>
              </div>
              <div className="grid gap-2 py-4 sm:grid-cols-2">
                {issueOptions.map((issue) => (
                  <button key={issue} type="button" className="flex items-center justify-between rounded-md border border-[#ded5c7] px-4 py-3 text-left font-bold transition hover:border-[#f05a28] hover:text-[#f05a28]">
                    {issue}
                    <CheckCircle2 className="size-4" />
                  </button>
                ))}
              </div>
              <div className="grid gap-3 border-t border-[#ded5c7] pt-4 sm:grid-cols-3">
                {template.quickActions.map((action) => (
                  <div key={action} className="rounded-md bg-[#f6f2ea] p-4">
                    <Phone className="mb-3 size-5 text-[#f05a28]" />
                    <p className="font-black">{action}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <EmergencyProofBand business={business} />
      <NicheDetailStrip variant="hvac-emergency" className="bg-[#181511] text-[#fed7aa]" />
      <EmergencyTriageBoard business={business} template={template} />
      <EmergencyDispatchTimeline template={template} />
      <FinalOffer tone="dark" title="Free emergency HVAC demo preview. Monthly website management after approval." />
    </div>
  );
}

function ResidentialComfort({ business, template, heroVisualUrl }: HvacDemoPageProps & { heroVisualUrl: string }) {
  return (
    <div className="bg-[#f3efe7] text-[#24322d]">
      <section className="relative overflow-hidden px-5 py-6 md:px-8">
        <DoodlePattern variant="hvac-residential" className="text-[#2f7d6d]" />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-10">
          <SimpleHeader business={business} label="Residential comfort demo" icon={<Home className="size-5" />} />
          <div id="top" className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div className="gsap-hero-visual relative order-2 min-h-[360px] overflow-hidden rounded-[2rem] bg-[#d8cbb8] lg:order-1 lg:min-h-[610px]">
              <img src={heroVisualUrl} alt="Residential HVAC service" className="gsap-hero-photo absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#24322d]/66 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 rounded-[1.5rem] bg-[#fffaf2]/94 p-5 shadow-xl">
                <p className="text-sm font-black uppercase text-[#2f7d6d]">Room-by-room comfort</p>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {comfortZones.map((zone) => (
                    <div key={zone} className="rounded-2xl bg-white p-4 text-center font-bold">{zone}</div>
                  ))}
                </div>
              </div>
            </div>
            <div className="order-1 flex flex-col gap-7 lg:order-2">
              <Badge className="bg-[#e7efe9] text-[#2f7d6d]">
                <SunMedium className="size-4" /> {template.heroLabel}
              </Badge>
              <div className="gsap-hero-item">
                <h1 className="max-w-3xl text-5xl font-semibold leading-[1.02] md:text-7xl">{business.headline}</h1>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-[#66766d]">{business.subheadline}</p>
              </div>
              <div className="gsap-hero-item flex flex-col gap-3 sm:flex-row">
                <Button size="lg" className="rounded-full bg-[#2f7d6d] px-7 hover:bg-[#27695c]">{business.cta}</Button>
                <Button size="lg" variant="outline" className="rounded-full border-[#d8cbb8] bg-[#fffaf2]">Plan A Visit</Button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <ResidentialRoomStory business={business} template={template} />
      <ResidentialProofJournal business={business} />
      <ResidentialConsultationPath template={template} />
      <FinalOffer tone="cream" title="Free residential comfort demo. Monthly website care after approval." />
    </div>
  );
}

function InstallationEstimate({ business, template, heroVisualUrl }: HvacDemoPageProps & { heroVisualUrl: string }) {
  return (
    <div className="bg-[#eef3f8] text-[#111827]">
      <section className="relative overflow-hidden border-b border-[#c9d7e6] bg-[#101827] px-5 py-6 text-white md:px-8">
        <img src={heroVisualUrl} alt="AC installation estimate" className="gsap-hero-photo absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#101827] via-[#101827]/95 to-[#101827]/78" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_34%,rgba(37,99,235,0.22),transparent_42%)]" />
        <DoodlePattern variant="hvac-install" className="text-[#60a5fa] opacity-60" />
        <div className="relative mx-auto grid w-full max-w-7xl min-w-0 gap-10 lg:min-h-[720px] lg:grid-cols-[0.92fr_1.08fr]">
          <SimpleHeader business={business} label="Installation estimate demo" icon={<Snowflake className="size-5" />} className="lg:col-span-2" />
          <div id="top" className="flex min-w-0 flex-col justify-center gap-7 pb-10 lg:pb-20">
            <Badge className="border-[#60a5fa]/40 bg-[#2563eb]/18 text-[#bfdbfe]">
              <Gauge className="size-4" /> {template.heroLabel}
            </Badge>
            <div className="gsap-hero-item">
              <h1 className="max-w-3xl text-[2.85rem] font-black leading-[0.96] min-[430px]:text-5xl md:text-7xl">{business.headline}</h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-white/74">{business.subheadline}</p>
            </div>
            <div className="gsap-hero-item flex flex-col gap-3 sm:flex-row">
              <Button size="lg" className="rounded-md bg-[#2563eb] px-7 hover:bg-[#1d4ed8]">{business.cta}</Button>
              <Button size="lg" variant="outline" className="rounded-md border-white/25 bg-white/10 text-white hover:bg-white/15">Compare Options</Button>
            </div>
          </div>
          <div className="gsap-hero-visual grid min-w-0 content-center">
            <div className="w-full overflow-hidden rounded-xl border border-white/14 bg-white p-5 text-[#111827] shadow-2xl">
              <p className="text-sm font-black uppercase text-[#2563eb]">Replacement estimate checklist</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {installChecks.map((check) => (
                  <div key={check} className="rounded-lg border border-[#c9d7e6] bg-[#f8fbff] p-4">
                    <ClipboardCheck className="mb-4 size-5 text-[#2563eb]" />
                    <p className="font-black">{check}</p>
                    <p className="mt-1 text-sm text-[#5d6b7a]">Needs verified details</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <InstallationQuoteMatrix business={business} template={template} />
      <InstallationProofChecklist business={business} />
      <InstallationDecisionRail template={template} />
      <FinalOffer tone="blue" title="Free AC replacement demo. Monthly website management after approval." />
    </div>
  );
}

function MaintenanceProgram({ business, template, heroVisualUrl }: HvacDemoPageProps & { heroVisualUrl: string }) {
  return (
    <div className="bg-[#fbf3e6] text-[#2d2218]">
      <section className="relative overflow-hidden px-5 py-6 md:px-8">
        <DoodlePattern variant="hvac-maintenance" className="text-[#a15c22]" />
        <div className="relative mx-auto flex max-w-7xl flex-col gap-10">
          <SimpleHeader business={business} label="Maintenance plan demo" icon={<CalendarCheck className="size-5" />} />
          <div id="top" className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div className="flex flex-col gap-7 rounded-[2rem] bg-[#2d2218] p-6 text-white md:p-10">
              <Badge className="bg-[#a15c22]/22 text-[#fed7aa]">
                <CalendarCheck className="size-4" /> {template.heroLabel}
              </Badge>
              <div className="gsap-hero-item">
                <h1 className="max-w-4xl text-5xl font-black leading-[0.96] md:text-7xl">{business.headline}</h1>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-white/72">{business.subheadline}</p>
              </div>
              <div className="gsap-hero-item flex flex-col gap-3 sm:flex-row">
                <Button size="lg" className="rounded-full bg-[#a15c22] px-7 hover:bg-[#854a1b]">{business.cta}</Button>
                <Button size="lg" variant="outline" className="rounded-full border-white/25 bg-white/10 text-white hover:bg-white/15">Compare Plans</Button>
              </div>
            </div>
            <div className="gsap-hero-visual relative min-h-[560px] overflow-hidden rounded-[2rem]">
              <img src={heroVisualUrl} alt="HVAC seasonal maintenance" className="gsap-hero-photo absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2d2218]/72 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 grid gap-3">
                {maintenancePlans.map((plan) => (
                  <div key={plan} className="rounded-2xl bg-[#fffaf0]/94 p-4 font-black shadow-xl">{plan}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <MaintenanceMembershipBoard template={template} />
      <MaintenanceProofMeter business={business} />
      <MaintenanceSeasonCalendar template={template} />
      <FinalOffer tone="warm" title="Free maintenance-plan demo. Monthly website management after approval." />
    </div>
  );
}

function CommercialFacility({ business, template, heroVisualUrl }: HvacDemoPageProps & { heroVisualUrl: string }) {
  return (
    <div className="bg-[#eef1ea] text-[#1c261b]">
      <section className="relative overflow-hidden bg-[#111811] px-5 py-6 text-white md:px-8">
        <DoodlePattern variant="hvac-commercial" className="text-[#94a684] opacity-60" />
        <div className="relative mx-auto grid w-full max-w-7xl min-w-0 gap-10 lg:min-h-[740px] lg:grid-cols-[1.08fr_0.92fr]">
          <SimpleHeader business={business} label="Commercial HVAC demo" icon={<Building2 className="size-5" />} className="lg:col-span-2" />
          <div id="top" className="flex min-w-0 flex-col justify-center gap-7 pb-10 lg:pb-20">
            <Badge className="border-[#94a684]/35 bg-white/8 text-[#d8e7ce]">
              <Building2 className="size-4" /> {template.heroLabel}
            </Badge>
            <div className="gsap-hero-item">
              <h1 className="max-w-4xl text-[2.85rem] font-black uppercase leading-[0.95] min-[430px]:text-5xl md:text-7xl">
                {business.headline}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-white/72">{business.subheadline}</p>
            </div>
            <div className="gsap-hero-item flex flex-col gap-3 sm:flex-row">
              <Button size="lg" className="rounded-none bg-[#4c5b3f] px-7 hover:bg-[#647653]">{business.cta}</Button>
              <Button size="lg" variant="outline" className="rounded-none border-white/25 bg-white/10 text-white hover:bg-white/15">Request Scope</Button>
            </div>
          </div>
          <div className="gsap-hero-visual grid min-w-0 content-center gap-4">
            <div className="overflow-hidden rounded-md border border-white/12">
              <img src={heroVisualUrl} alt="Commercial HVAC facility support" className="gsap-hero-photo h-72 w-full object-cover opacity-80" />
              <div className="bg-[#f9faf7] p-5 text-[#1c261b]">
                <p className="text-sm font-black uppercase text-[#4c5b3f]">Facility service board</p>
                <div className="mt-4 divide-y divide-[#cfd7c7]">
                  {facilityRows.map((row) => (
                    <div key={row} className="grid grid-cols-[1fr_auto] gap-3 py-3">
                      <span className="font-bold">{row}</span>
                      <span className="text-sm font-black text-[#4c5b3f]">Review</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <CommercialOperationsDashboard business={business} template={template} />
      <CommercialServiceLedger template={template} />
      <CommercialProofBar business={business} />
      <FinalOffer tone="commercial" title="Free commercial HVAC demo. Monthly website management after approval." />
    </div>
  );
}

function SimpleHeader({ business, label, icon, className = "" }: { business: DemoBusiness; label: string; icon: ReactNode; className?: string }) {
  return (
    <header className={`gsap-logo flex min-w-0 items-center justify-between gap-4 ${className}`}>
      <a href="#top" className="flex min-w-0 items-center gap-3">
        <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-[var(--demo-accent)] text-white shadow-lg">{icon}</span>
        <span className="min-w-0">
          <span className="block truncate text-lg font-black">{business.name}</span>
          <span className="block text-xs font-bold uppercase opacity-70">{label}</span>
        </span>
      </a>
      <span className="hidden items-center gap-2 rounded-full border border-current/15 px-4 py-2 text-sm font-bold opacity-80 md:flex">
        <MapPin className="size-4" />
        {business.city}, {business.region}
      </span>
    </header>
  );
}

function Badge({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`gsap-hero-item flex w-fit items-center gap-2 rounded-full border border-transparent px-4 py-2 text-sm font-black ${className}`}>
      {children}
    </div>
  );
}

function EmergencyProofBand({ business }: { business: DemoBusiness }) {
  return (
    <section className="gsap-reveal border-y border-[#f05a28]/16 bg-[#181511] px-5 py-8 text-white md:px-8">
      <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="grid gap-3 md:grid-cols-2">
          {business.trustSignals.map((signal) => (
            <div key={signal} className="border border-white/12 bg-white/8 p-5">
              <ShieldCheck className="mb-4 size-5 text-[#f05a28]" />
              <p className="text-sm font-black uppercase text-white/58">Dispatch confidence</p>
              <p className="mt-2 font-bold text-white/82">{signal}</p>
            </div>
          ))}
        </div>
        <div className="border border-[#f05a28]/30 bg-[#f05a28]/10 p-5">
          <MapPin className="mb-4 size-5 text-[#f05a28]" />
          <p className="text-sm font-black uppercase text-[#fed7aa]">Emergency area check</p>
          <p className="mt-2 text-2xl font-black">{business.serviceAreas.join(" / ")}</p>
        </div>
      </div>
    </section>
  );
}

function ResidentialProofJournal({ business }: { business: DemoBusiness }) {
  return (
    <section className="gsap-reveal bg-[#fffaf2] px-5 py-12 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-[2rem] bg-[#24322d] p-6 text-white">
          <Home className="mb-10 size-6 text-[#a9d4c7]" />
          <p className="text-sm font-black uppercase text-[#a9d4c7]">Homeowner proof journal</p>
          <p className="mt-3 text-3xl font-semibold leading-tight">{business.city}, {business.region}</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {business.trustSignals.map((signal) => (
            <div key={signal} className="rounded-[1.5rem] border border-[#d8cbb8] bg-white p-5">
              <ShieldCheck className="mb-8 size-5 text-[#2f7d6d]" />
              <p className="font-bold text-[#66766d]">{signal}</p>
            </div>
          ))}
          <div className="rounded-[1.5rem] border border-[#d8cbb8] bg-white p-5">
            <MapPin className="mb-8 size-5 text-[#2f7d6d]" />
            <p className="font-bold text-[#66766d]">{business.serviceAreas.join(" / ")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function InstallationProofChecklist({ business }: { business: DemoBusiness }) {
  return (
    <section className="gsap-reveal bg-white px-5 py-10 md:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-xl border border-[#c9d7e6]">
        {[...business.trustSignals, business.serviceAreas.join(" / ")].map((signal, index) => (
          <div key={signal} className="grid gap-4 border-b border-[#c9d7e6] p-5 last:border-b-0 md:grid-cols-[4rem_1fr_auto] md:items-center">
            <span className="grid size-11 place-items-center rounded-lg bg-[#eef3f8] font-black text-[#2563eb]">{index + 1}</span>
            <p className="font-black text-[#111827]">{signal}</p>
            <span className="text-sm font-black uppercase text-[#2563eb]">Verify before launch</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function MaintenanceProofMeter({ business }: { business: DemoBusiness }) {
  return (
    <section className="gsap-reveal bg-[#2d2218] px-5 py-12 text-white md:px-8">
      <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
        {business.trustSignals.map((signal) => (
          <div key={signal} className="rounded-[1.5rem] border border-white/12 bg-white/8 p-5">
            <CalendarCheck className="mb-10 size-6 text-[#fed7aa]" />
            <p className="text-sm font-black uppercase text-[#fed7aa]">Plan proof</p>
            <p className="mt-3 text-lg font-black">{signal}</p>
          </div>
        ))}
        <div className="rounded-[1.5rem] border border-[#a15c22]/35 bg-[#a15c22]/20 p-5">
          <MapPin className="mb-10 size-6 text-[#fed7aa]" />
          <p className="text-sm font-black uppercase text-[#fed7aa]">Recurring area</p>
          <p className="mt-3 text-lg font-black">{business.serviceAreas.join(" / ")}</p>
        </div>
      </div>
    </section>
  );
}

function CommercialProofBar({ business }: { business: DemoBusiness }) {
  return (
    <section className="gsap-reveal bg-[#f9faf7] px-5 py-8 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-0 overflow-hidden rounded-md border border-[#cfd7c7] md:grid-cols-3">
        {business.trustSignals.map((signal) => (
          <div key={signal} className="border-b border-[#cfd7c7] p-5 md:border-b-0 md:border-r">
            <ShieldCheck className="mb-6 size-5 text-[#4c5b3f]" />
            <p className="text-sm font-black uppercase text-[#4c5b3f]">Compliance placeholder</p>
            <p className="mt-2 font-bold text-[#5e6858]">{signal}</p>
          </div>
        ))}
        <div className="p-5">
          <MapPin className="mb-6 size-5 text-[#4c5b3f]" />
          <p className="text-sm font-black uppercase text-[#4c5b3f]">Facility coverage</p>
          <p className="mt-2 font-bold text-[#5e6858]">{business.serviceAreas.join(" / ")}</p>
        </div>
      </div>
    </section>
  );
}

function EmergencyTriageBoard({ business, template }: HvacDemoPageProps) {
  return (
    <section className="gsap-reveal bg-[#100f0c] px-5 py-20 text-white md:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.68fr_1.32fr]">
        <SectionIntro eyebrow="Urgent problem selector" title={template.servicesTitle} body={template.servicesBody} dark />
        <div className="gsap-stagger border-y border-white/12">
          {business.services.map((service, index) => (
            <div key={service} className="gsap-card grid gap-4 border-b border-white/12 py-5 last:border-b-0 md:grid-cols-[4.5rem_1fr_auto] md:items-center">
              <span className="text-4xl font-black text-[#f05a28]">0{index + 1}</span>
              <div>
                <h3 className="text-2xl font-black">{service}</h3>
                <p className="mt-1 text-sm leading-6 text-white/62">Route the caller by symptom, equipment state, and service area before deeper copy.</p>
              </div>
              <span className="w-fit rounded-full border border-white/14 px-3 py-2 text-xs font-black uppercase text-[#fed7aa]">
                Triage
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function EmergencyDispatchTimeline({ template }: { template: DemoTemplate }) {
  return (
    <section className="gsap-reveal bg-[#181511] px-5 py-20 text-white md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-10">
        <SectionIntro eyebrow="Dispatch timeline" title={template.processTitle} body={template.processBody} dark />
        <div className="gsap-stagger grid gap-0 overflow-hidden rounded-md border border-white/12 md:grid-cols-4">
          {template.processSteps.map((step, index) => (
            <div key={step.title} className="gsap-card min-h-72 border-b border-white/12 bg-[#100f0c] p-5 md:border-b-0 md:border-r md:last:border-r-0">
              <span className="flex size-11 items-center justify-center rounded-full bg-[#f05a28] text-sm font-black">0{index + 1}</span>
              <h3 className="mt-12 text-2xl font-black">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/66">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ResidentialRoomStory({ business, template }: HvacDemoPageProps) {
  return (
    <section className="gsap-reveal px-5 py-20 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.82fr_1.18fr]">
        <div className="max-w-xl">
          <SectionIntro eyebrow="Home comfort menu" title={template.servicesTitle} body={template.servicesBody} />
          <div className="mt-8 rounded-[2rem] bg-[#fffaf2] p-5 shadow-sm">
            <p className="text-sm font-black uppercase text-[#2f7d6d]">Service area note</p>
            <p className="mt-2 text-lg font-semibold text-[#24322d]">{business.serviceAreas.join(" / ")}</p>
          </div>
        </div>
        <div className="gsap-stagger divide-y divide-[#d8cbb8] border-y border-[#d8cbb8]">
          {residentialRoomStories.map((story, index) => (
            <div key={story.room} className="gsap-card grid gap-5 py-7 md:grid-cols-[10rem_1fr]">
              <div>
                <span className="text-sm font-black text-[#2f7d6d]">0{index + 1}</span>
                <h3 className="mt-2 text-3xl font-semibold">{story.room}</h3>
              </div>
              <div>
                <p className="text-lg font-black">{story.focus}</p>
                <p className="mt-2 leading-7 text-[#66766d]">{story.detail}</p>
                <p className="mt-4 rounded-full bg-[#e7efe9] px-4 py-2 text-sm font-bold text-[#2f7d6d]">
                  Related service: {business.services[index % business.services.length]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ResidentialConsultationPath({ template }: { template: DemoTemplate }) {
  return (
    <section className="gsap-reveal bg-[#fffaf2] px-5 py-20 text-[#24322d] md:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[2rem] bg-[#24322d] p-6 text-white md:p-10">
          <p className="text-sm font-black uppercase text-[#a9d4c7]">Consultation note</p>
          <h2 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">{template.processTitle}</h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/72">{template.processBody}</p>
        </div>
        <div className="gsap-stagger grid content-center gap-4">
          {template.processSteps.map((step, index) => (
            <div key={step.title} className="gsap-card grid grid-cols-[auto_1fr] gap-4 rounded-[1.5rem] bg-white p-5">
              <span className="grid size-12 place-items-center rounded-full bg-[#e7efe9] font-black text-[#2f7d6d]">{index + 1}</span>
              <div>
                <h3 className="text-2xl font-semibold">{step.title}</h3>
                <p className="mt-2 leading-7 text-[#66766d]">{step.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function InstallationQuoteMatrix({ business, template }: HvacDemoPageProps) {
  return (
    <section className="gsap-reveal bg-white px-5 py-20 md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-10">
        <SectionIntro eyebrow="Replacement scope" title={template.servicesTitle} body={template.servicesBody} />
        <div className="gsap-stagger overflow-hidden rounded-xl border border-[#c9d7e6]">
          <div className="hidden grid-cols-[1fr_1fr_1fr] bg-[#eef3f8] text-sm font-black uppercase text-[#2563eb] md:grid">
            {operationsColumns.map((column) => (
              <div key={column} className="border-r border-[#c9d7e6] p-4 last:border-r-0">{column}</div>
            ))}
          </div>
          {replacementRows.map((row, index) => (
            <div key={row} className="gsap-card grid gap-0 border-t border-[#c9d7e6] md:grid-cols-[1fr_1fr_1fr]">
              <div className="p-5">
                <p className="text-sm font-black text-[#2563eb]">0{index + 1}</p>
                <h3 className="mt-2 text-2xl font-black">{row}</h3>
              </div>
              <div className="border-t border-[#c9d7e6] p-5 md:border-l md:border-t-0">
                <p className="font-bold">{business.services[index % business.services.length]}</p>
                <p className="mt-1 text-sm text-[#5d6b7a]">Use this row for verified replacement details.</p>
              </div>
              <div className="border-t border-[#c9d7e6] bg-[#f8fbff] p-5 md:border-l md:border-t-0">
                <p className="font-black text-[#2563eb]">Needs Verification</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function InstallationDecisionRail({ template }: { template: DemoTemplate }) {
  return (
    <section className="gsap-reveal bg-[#101827] px-5 py-20 text-white md:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.72fr_1.28fr]">
        <SectionIntro eyebrow="Estimate path" title={template.processTitle} body={template.processBody} dark />
        <div className="gsap-stagger relative border-l border-[#60a5fa]/30 pl-8">
          {template.processSteps.map((step, index) => (
            <div key={step.title} className="gsap-card relative pb-10 last:pb-0">
              <span className="absolute -left-[3.25rem] grid size-10 place-items-center rounded-full border border-[#60a5fa]/40 bg-[#101827] font-black text-[#93c5fd]">
                {index + 1}
              </span>
              <h3 className="text-3xl font-black">{step.title}</h3>
              <p className="mt-2 max-w-2xl leading-7 text-white/68">{step.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MaintenanceMembershipBoard({ template }: { template: DemoTemplate }) {
  return (
    <section className="gsap-reveal px-5 py-20 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <SectionIntro eyebrow={template.specialty.eyebrow} title={template.specialty.title} body={template.specialty.body} />
        <div className="gsap-stagger grid gap-3">
          {template.specialty.points.map((point, index) => (
            <div key={point} className="gsap-card grid gap-4 rounded-[1.5rem] border border-[#e7d4b8] bg-[#fffaf0] p-5 md:grid-cols-[7rem_1fr_auto] md:items-center">
              <span className="text-4xl font-black text-[#a15c22]">Plan {index + 1}</span>
              <h3 className="text-2xl font-black">{point}</h3>
              <span className="w-fit rounded-full bg-[#2d2218] px-4 py-2 text-sm font-black text-white">Placeholder</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MaintenanceSeasonCalendar({ template }: { template: DemoTemplate }) {
  return (
    <section className="gsap-reveal bg-[#fff5e6] px-5 py-20 text-[#2d2218] md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-10">
        <SectionIntro eyebrow="Seasonal calendar" title={template.processTitle} body={template.processBody} />
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="gsap-stagger grid gap-3 sm:grid-cols-2">
            {maintenanceCalendar.map((item) => (
              <div key={item} className="gsap-card min-h-44 rounded-[1.5rem] bg-[#2d2218] p-5 text-white">
                <CalendarCheck className="mb-8 size-6 text-[#fed7aa]" />
                <p className="text-2xl font-black">{item}</p>
              </div>
            ))}
          </div>
          <div className="gsap-stagger rounded-[1.5rem] border border-[#e7d4b8] bg-white">
            {template.processSteps.map((step) => (
              <div key={step.title} className="gsap-card border-b border-[#e7d4b8] p-5 last:border-b-0">
                <h3 className="text-2xl font-black">{step.title}</h3>
                <p className="mt-2 leading-7 text-[#7b6a56]">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CommercialOperationsDashboard({ business, template }: HvacDemoPageProps) {
  return (
    <section className="gsap-reveal px-5 py-20 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.72fr_1.28fr]">
        <SectionIntro eyebrow={template.specialty.eyebrow} title={template.specialty.title} body={template.specialty.body} />
        <div className="gsap-stagger grid gap-4">
          <div className="grid gap-3 md:grid-cols-3">
            {template.specialty.points.map((point) => (
              <div key={point} className="gsap-card rounded-md bg-[#111811] p-5 text-white">
                <Building2 className="mb-8 size-6 text-[#94a684]" />
                <p className="font-black uppercase">{point}</p>
              </div>
            ))}
          </div>
          <div className="overflow-hidden rounded-md border border-[#cfd7c7] bg-[#f9faf7]">
            {business.services.map((service) => (
              <div key={service} className="gsap-card grid gap-3 border-b border-[#cfd7c7] p-5 last:border-b-0 md:grid-cols-[1fr_auto]">
                <div>
                  <h3 className="text-xl font-black uppercase">{service}</h3>
                  <p className="mt-1 text-sm text-[#5e6858]">Commercial service scope placeholder for verified details.</p>
                </div>
                <span className="font-black text-[#4c5b3f]">Needs Verification</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CommercialServiceLedger({ template }: { template: DemoTemplate }) {
  return (
    <section className="gsap-reveal bg-[#111811] px-5 py-20 text-white md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-10">
        <SectionIntro eyebrow="Operations ledger" title={template.processTitle} body={template.processBody} dark />
        <div className="gsap-stagger overflow-hidden rounded-md border border-white/12">
          {template.processSteps.map((step, index) => (
            <div key={step.title} className="gsap-card grid gap-4 border-b border-white/12 p-5 last:border-b-0 md:grid-cols-[5rem_1fr_10rem] md:items-center">
              <span className="font-black text-[#94a684]">LOG {index + 1}</span>
              <div>
                <h3 className="text-2xl font-black uppercase">{step.title}</h3>
                <p className="mt-1 leading-7 text-white/66">{step.body}</p>
              </div>
              <span className="text-sm font-black uppercase text-[#d8e7ce]">Review</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionIntro({ eyebrow, title, body, dark = false }: { eyebrow: string; title: string; body?: string; dark?: boolean }) {
  return (
    <div>
      <p className="text-sm font-black uppercase text-[var(--demo-accent)]">{eyebrow}</p>
      <h2 className={`mt-3 text-4xl font-black leading-tight md:text-6xl ${dark ? "text-white" : "text-[var(--demo-text)]"}`}>{title}</h2>
      {body ? <p className={`mt-5 text-lg leading-8 ${dark ? "text-white/70" : "text-[var(--demo-muted)]"}`}>{body}</p> : null}
    </div>
  );
}

function FinalOffer({ title, tone }: { title: string; tone: "dark" | "cream" | "blue" | "warm" | "commercial" }) {
  if (tone === "dark") {
    return (
      <section className="gsap-reveal bg-[#100f0c] px-5 py-16 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 border border-[#f05a28]/30 bg-[#f05a28] p-6 text-white md:p-10 lg:grid-cols-[1fr_22rem] lg:items-center">
          <div>
            <p className="text-sm font-black uppercase text-white/72">GEMFIELD CONSULTING emergency offer</p>
            <h2 className="mt-2 max-w-4xl text-3xl font-black leading-tight md:text-5xl">{title}</h2>
          </div>
          <div className="bg-[#100f0c] p-5">
            <p className="text-sm font-black uppercase text-[#fed7aa]">Next step</p>
            <Button size="lg" className="mt-4 w-full rounded-md bg-white text-[#17201c] hover:bg-white/90">
              Start Emergency Demo <ArrowRight data-icon="inline-end" />
            </Button>
          </div>
        </div>
      </section>
    );
  }

  if (tone === "blue") {
    return (
      <section className="gsap-reveal bg-white px-5 py-16 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 rounded-xl border border-[#c9d7e6] bg-[#eef3f8] p-6 md:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <p className="text-sm font-black uppercase text-[#2563eb]">Estimate-ready sales offer</p>
          <div>
            <h2 className="max-w-4xl text-3xl font-black leading-tight text-[#111827] md:text-5xl">{title}</h2>
            <Button size="lg" className="mt-6 rounded-md bg-[#2563eb] text-white hover:bg-[#1d4ed8]">
              Start Estimate Demo <ArrowRight data-icon="inline-end" />
            </Button>
          </div>
        </div>
      </section>
    );
  }

  if (tone === "warm") {
    return (
      <section className="gsap-reveal bg-[#fff5e6] px-5 py-16 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 rounded-[2rem] bg-[#2d2218] p-6 text-white md:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-black uppercase text-[#fed7aa]">Membership sales offer</p>
            <h2 className="mt-2 max-w-4xl text-3xl font-black leading-tight md:text-5xl">{title}</h2>
          </div>
          <Button size="lg" className="rounded-full bg-[#a15c22] text-white hover:bg-[#854a1b]">
            Start Plan Demo <ArrowRight data-icon="inline-end" />
          </Button>
        </div>
      </section>
    );
  }

  if (tone === "commercial") {
    return (
      <section className="gsap-reveal bg-[#eef1ea] px-5 py-16 md:px-8">
        <div className="mx-auto max-w-7xl border-y border-[#4c5b3f] py-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-sm font-black uppercase text-[#4c5b3f]">Facility sales offer</p>
              <h2 className="mt-2 max-w-4xl text-3xl font-black uppercase leading-tight text-[#1c261b] md:text-5xl">{title}</h2>
            </div>
            <Button size="lg" className="rounded-none bg-[#4c5b3f] text-white hover:bg-[#647653]">
              Start Facility Demo <ArrowRight data-icon="inline-end" />
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="gsap-reveal px-5 py-16 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 rounded-[2rem] bg-[#2f7d6d] p-6 text-white md:p-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-center">
        <div className="rounded-[1.5rem] bg-white/12 p-5">
          <p className="text-sm font-black uppercase text-white/72">Comfort sales offer</p>
          <p className="mt-3 text-lg font-semibold text-white/82">Built for a homeowner conversation, not an urgent dispatch path.</p>
        </div>
        <div>
          <h2 className="max-w-4xl text-3xl font-semibold leading-tight md:text-5xl">{title}</h2>
          <Button size="lg" className="mt-6 rounded-full bg-white text-[#24322d] hover:bg-white/90">
            Start Comfort Demo <ArrowRight data-icon="inline-end" />
          </Button>
        </div>
      </div>
    </section>
  );
}
