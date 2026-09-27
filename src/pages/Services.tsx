import { Link } from "@/lib/router-compat";
import { Wrench, Droplets, Flame, Search, AlertTriangle, Toilet, Camera, Pipette } from "lucide-react";
import { Seo } from "@/components/Seo";
import { CtaBand } from "@/components/CtaBand";
import { SERVICES } from "@/lib/site";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "blocked-drains": Droplets,
  "cctv-drain-inspections": Camera,
  "drain-relining": Pipette,
  "burst-pipes": AlertTriangle,
  "leak-detection": Search,
  "gas-repairs": Flame,
  "gas-installations": Flame,
  "leaking-taps-toilets": Toilet,
};

const DETAILS: Record<string, string> = {
  "blocked-drains":
    "Blocked sinks, toilets, showers, sewer and stormwater drains cleared the same day. We find out why it blocked — hair, wipes, fat or tree roots — and run a camera on anything suspicious so you're not calling us again next month.",
  "cctv-drain-inspections":
    "An HD camera goes down the pipe so we can see exactly what's there: roots, cracks, collapsed sections or a build-up. You watch the footage on screen with us before we recommend a thing, which means no guesswork and no digging up the yard to look.",
  "drain-relining":
    "If a drain is cracked or full of roots, relining puts a new pipe inside the old one without excavation. It's the no-dig option for pipes under driveways, paths and gardens, and we'll show you the camera footage before and after.",
  "burst-pipes":
    "A burst or split pipe can flood a house fast, so we answer 24/7. We'll talk you through shutting the water off over the phone, get there as quickly as we can, and fix it properly rather than just patching it.",
  "leak-detection":
    "Rising water bill, damp wall or the sound of running water when everything's off? We use non-invasive thermal and acoustic tools to find hidden leaks, so we only open up the spot that actually needs repair.",
  "gas-repairs":
    "Licensed gas leak detection, appliance fault finding and certified repairs. If you smell gas, ring straight away — every gas job comes with the compliance certificate it's legally meant to have.",
  "gas-installations":
    "New gas lines, cooktops, gas hot water units and BBQ points, installed and certified. You get a written fixed price before we start and the paperwork at the end.",
  "leaking-taps-toilets":
    "Running toilets, dripping taps and leaking cisterns waste water and money. Most are quick fixes, and we'll tell you honestly whether it's a repair or whether replacing the part is the better value.",
};

const Services = () => (
  <>
    <Seo
      title="Plumbing Services Melbourne | J.O. Plumbing"
      description="Plumbing services across Melbourne: blocked drains, CCTV inspections, drain relining, burst pipes, leak detection, gas work, leaking taps and toilets."
      path="/services"
    />
    <section className="bg-[image:var(--gradient-hero)] text-primary-foreground">
      <div className="container-prose py-20 md:py-28">
        <p className="eyebrow text-accent">Our services</p>
        <h1 className="text-primary-foreground max-w-3xl mb-4">Plumbing services for every Melbourne home and business</h1>
        <p className="text-lg text-primary-foreground/85 max-w-2xl">
          One trusted local team for every plumbing job — from quick fixes to full installations and 24/7 emergencies.
        </p>
      </div>
    </section>
    <section className="section">
      <div className="container-prose grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES.map((s) => {
          const Icon = ICONS[s.slug] ?? Wrench;
          return (
            <Link key={s.slug} to={`/services/${s.slug}`} className="group bg-card p-7 rounded-xl border border-border hover:border-accent shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elevated)] transition-all">
              <div className="h-11 w-11 rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-4">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="text-xl mb-2 group-hover:text-accent transition-colors">{s.title}</h2>
              <p className="text-muted-foreground text-sm mb-4">{s.short}</p>
              <span className="text-accent text-sm font-medium">View service →</span>
            </Link>
          );
        })}
      </div>
    </section>
    <section className="section bg-secondary">
      <div className="container-prose max-w-4xl">
        <h2 className="mb-4">What each service covers</h2>
        <p className="text-muted-foreground text-lg mb-10">
          We're licensed by the Victorian Building Authority and work across 42 suburbs in {"Melbourne's"} east. Every job gets a fixed price in writing before we touch a thing, and genuine emergencies are answered 24/7. Here's a plain-English rundown of what we do.
        </p>
        <div className="space-y-8">
          {SERVICES.map((s) => (
            <div key={s.slug}>
              <h3 className="text-xl mb-2">
                <Link to={`/services/${s.slug}`} className="hover:text-accent transition-colors">{s.title}</Link>
              </h3>
              <p className="text-muted-foreground mb-2">{DETAILS[s.slug]}</p>
              <Link to={`/services/${s.slug}`} className="text-accent text-sm font-medium">More about {s.title.toLowerCase()} →</Link>
            </div>
          ))}
        </div>
      </div>
    </section>
    <section className="section">
      <div className="container-prose max-w-4xl">
        <h2 className="mb-4">Not sure which service you need?</h2>
        <p className="text-muted-foreground text-lg mb-4">
          That's normal — a slow drain might be a simple blockage or a root-damaged pipe, and a damp patch could be a tap or a hidden leak. Tell us what you're seeing and we'll point you in the right direction.
        </p>
        <p className="text-muted-foreground text-lg mb-6">
          Our 60-second estimate asks a few quick questions and gives you a price range straight away. Or just call — if it's something you can fix yourself, we'll tell you over the phone, free.
        </p>
        <Link to="/estimate" className="inline-flex items-center rounded-md bg-accent px-5 py-3 font-semibold text-accent-foreground hover:opacity-90">Get a 60-second estimate</Link>
      </div>
    </section>
    <CtaBand />
  </>
);

export default Services;
