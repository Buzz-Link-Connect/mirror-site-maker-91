import { Link } from "@/lib/router-compat";
import { useEffect, useRef, useState } from "react";
import { Phone, MessageSquare, Shield, Clock, Star, Wrench, Check, Download, ArrowRight, ArrowDown, Calendar, AlertTriangle, HandHeart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Seo } from "@/components/Seo";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { ProblemSelector } from "@/components/ProblemSelector";
import { EstimateFunnel } from "@/components/EstimateFunnel";
import { ReviewsStrip } from "@/components/Reviews";
import { SITE, SERVICES } from "@/lib/site";
import { faqSchema, localBusinessSchema, teamSchema } from "@/lib/seo";
import { POSTS } from "./Blog";
import hero from "@/assets/hero-plumber-1920.webp";
import hero800 from "@/assets/hero-plumber-800.webp";
import hero1280 from "@/assets/hero-plumber-1280.webp";
import teamPhoto from "@/assets/team-jo-plumbing-1400.webp";
import teamPhoto800 from "@/assets/team-jo-plumbing-800.webp";
import gJob1 from "@/assets/gallery/job-1.jpg";
import gJob2 from "@/assets/gallery/job-2.jpg";
import gJob3 from "@/assets/gallery/job-3.jpg";
import gReline1 from "@/assets/gallery/reline-1.jpg";
import gReline2 from "@/assets/gallery/reline-2.jpg";
import gSalisburyBefore from "@/assets/gallery/salisbury-broken-drain.jpg";
import gSalisburyAfter from "@/assets/gallery/salisbury-repair.jpg";

const GALLERY = [
  { src: gSalisburyBefore, alt: "CCTV camera footage of a broken, root-infested drain in Salisbury before repair", caption: "Before — collapsed clay drain, Salisbury" },
  { src: gSalisburyAfter, alt: "Smooth, sealed drain interior after pipe relining repair", caption: "After — same drain, fully relined" },
  { src: gReline2, alt: "Tree roots and debris inside a stormwater pipe captured by drain camera", caption: "Tree roots invading a stormwater pipe" },
  { src: gReline1, alt: "Inside view of a freshly relined sewer pipe", caption: "Freshly relined sewer pipe — no dig" },
  { src: gJob2, alt: "Modern open-plan kitchen renovation with new plumbing fit-off in Melbourne", caption: "Kitchen reno fit-off, inner east" },
  { src: gJob3, alt: "Marble bathroom with freestanding bath and twin vessel basins after plumbing rough-in and fit-off", caption: "Bathroom rough-in & fit-off" },
  { src: gJob1, alt: "Galley kitchen with new tapware and undermount sink installed by JO Plumbing", caption: "Kitchen tapware & sink install" },
];

const FAQS = [
  {
    q: "Why do some plumbers seem cheaper than you?",
    a: "Because the number on the ad isn't the number on the invoice. A $0 or $49 call-out usually means the markup gets buried in 'parts', 'labour hours' or 'extras' once they're already in your house and you're not going to send them away. We quote the whole job in writing up front. If our number's higher than someone else's, ask them to put theirs in writing too — then compare. That's the only fair fight.",
  },
  {
    q: "Can the price actually change after you start?",
    a: "Only if something genuinely changes — and only after we've stopped, shown you, and you've said yes to a new fixed price. Example: we open a wall to fix one leaking joint and find the copper behind it is corroded through. We don't just keep going and add it to the bill. We pause, show you the pipe, give you a written variation, and you decide. If you say no, we put it back together and you only pay for what was originally quoted. No silent extras. Ever.",
  },
  {
    q: "What's the worst-case scenario with a blocked drain?",
    a: "Honestly? Tree roots through a collapsed clay pipe under a concrete driveway. That can mean camera inspection, hydro-jetting, then either pipe relining ($2.5k–$6k) or excavation and replacement (more again). The good news: 8 out of 10 blockages we see are nothing like that — they're hair, wipes, fat or roots in an accessible section, cleared in under an hour for $250–$420. We run a camera on anything that looks suspicious and show you the footage on the screen before we recommend a thing.",
  },
  {
    q: "Do I always need a plumber, or can I fix it myself?",
    a: "Plenty of stuff you can sort yourself — a running toilet flapper, a slow sink full of hair, a tap aerator clogged with sediment. We'd genuinely rather you tried that first than pay us $200 to do it. Where you need a licensed plumber: anything gas, anything hot water, anything behind a wall or under a slab, and anything you need a compliance certificate for (insurance won't cover unlicensed work if it floods later). If you're not sure, ring us — we'll tell you over the phone, free.",
  },
  {
    q: "What happens if you find a bigger problem than expected?",
    a: "We stop work and have a conversation. We show you what we've found — usually with the camera, or by literally pointing at it — explain your options (fix now, fix later, replace, leave it), and give you a written price for each. You're never locked in. If the bigger problem can wait safely, we'll tell you. If it can't, we'll tell you that too. Your call, every time.",
  },
  {
    q: "How quickly can you actually get here?",
    a: "Genuine emergencies in Melbourne's eastern suburbs — burst pipe, no water, sewage backing up — usually within the hour. Standard jobs are same-day or first thing next morning. If we're slammed and can't get to you fast enough, we'll say so straight up so you can ring someone else, instead of having you wait around all day.",
  },
  {
    q: "Do you charge a call-out fee?",
    a: "Yes — $55 weekdays (Mon–Fri 7am–5pm), $185 weekends (Sat & Sun 7am–5pm), and $275 after-hours and public holidays. It covers fuel, the van, and our plumber's time getting to you. Only the $55 weekday call-out comes off the invoice if you go ahead with the job. If you decide not to proceed after seeing the quote, you only pay the call-out and we leave. No pressure, no hard sell.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Every plumber and gas fitter on the team is licensed by the Victorian Building Authority. Full public liability insurance. Every gas and hot water job comes with the compliance certificate it's legally meant to have. Ask to see the licence card on site — we'll show you, no awkwardness.",
  },
  {
    q: "Do you do payment plans?",
    a: "On bigger jobs (relining, hot water replacement, full gas installs), yes — we can split it across a few payments. Just ask when you're looking at the quote, before the work starts.",
  },
];

const Home = () => {
  const [pulse, setPulse] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lightbox = lightboxIndex !== null ? GALLERY[lightboxIndex] : null;
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const showPrev = () => setLightboxIndex((i) => (i === null ? i : (i - 1 + GALLERY.length) % GALLERY.length));
  const showNext = () => setLightboxIndex((i) => (i === null ? i : (i + 1) % GALLERY.length));
  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIndex]);
  const triggerPulse = () => {
    setPulse(false);
    requestAnimationFrame(() => setPulse(true));
    setTimeout(() => setPulse(false), 1600);
  };
  return (
  <>
    <Seo
      title="Plumber Near Me — Melbourne's Eastern Suburbs | J.O. Plumbing"
      description="Looking for a plumber near you? We cover 42 suburbs across Melbourne's east. Fixed prices in writing, same-day service and 24/7 emergency call-outs."
      path="/"
      keywords={[
        "plumber near me",
        "plumbers near me",
        "emergency plumber near me",
        "local plumber near me",
        "24 hour plumber near me",
        "plumber melbourne",
        "plumber melbourne eastern suburbs",
      ]}
      jsonLd={{ "@context": "https://schema.org", "@graph": [localBusinessSchema, faqSchema(FAQS), teamSchema(`${SITE.url}/team.jpg`)] }}
    />

    {/* HERO */}
    <section className="relative overflow-hidden flex items-center min-h-[640px]">
      <img src={hero} srcSet={`${hero800} 800w, ${hero1280} 1280w, ${hero} 1920w`} sizes="100vw" alt="J.O. Plumbing Australia team standing in front of branded work van in Melbourne" width={1920} height={1440} fetchPriority="high" decoding="async" className="absolute inset-0 w-full h-full object-cover object-[60%_30%] md:object-[55%_35%]" />
      {/* Layered overlays for depth + readability */}
      <div className="absolute inset-0 bg-[image:var(--gradient-overlay)]" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/85 via-primary/55 to-transparent" />
      <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-accent/20 blur-3xl pointer-events-none" />

      <div className="container-prose relative py-12 md:py-20 text-primary-foreground w-full">
        <div className="grid lg:grid-cols-[1.05fr_1fr] gap-14 lg:gap-14 items-center">
          {/* LEFT — message + CTAs */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 px-3 py-1 text-xs font-medium tracking-wide text-primary-foreground mb-5">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              Plumber near you · Melbourne's Eastern Suburbs · 24/7
            </span>
            <h1 className="text-primary-foreground mb-5 leading-[1.05] tracking-tight">
              Plumber near you.<br />
              <span className="bg-gradient-to-r from-accent-bright to-sky-200 bg-clip-text text-transparent">Fixed prices.</span><br />
              No surprises.
            </h1>
            <p className="text-base md:text-lg text-primary-foreground/85 mb-8 max-w-md">
              Local Melbourne plumbers covering 42 eastern suburbs. Written quote before we start, same-day service, often there within the hour.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 shadow-[var(--shadow-cta)] text-base h-14 px-7 group">
                <a href={`tel:${SITE.phone.replace(/\s/g,"")}`}><Phone className="mr-2 h-5 w-5 group-hover:rotate-12 transition-transform" />Call Now</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-primary-foreground/5 backdrop-blur-sm border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/15 hover:text-primary-foreground hover:border-primary-foreground/60 h-14 px-7">
                <a href="#estimator" onClick={triggerPulse}><MessageSquare className="mr-2 h-5 w-5" />Get a Quick Estimate<ArrowRight className="ml-2 h-5 w-5 hidden lg:inline-block animate-[nudge-x_1.2s_ease-in-out_infinite] text-accent" /><ArrowDown className="ml-2 h-5 w-5 lg:hidden animate-[nudge-y_1.2s_ease-in-out_infinite] text-accent" /></a>
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-primary-foreground/90">
              {[
                { icon: Star, label: "4.9★ rated" },
                { icon: Shield, label: "Licensed & insured" },
                { icon: Clock, label: "Often within the hour" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-1.5">
                  <Icon className="h-4 w-4 text-accent flex-shrink-0" /> {label}
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — full estimator, embedded (no redirect) */}
          <div className="relative">
            <div className={`absolute -inset-1 bg-gradient-to-br from-accent/40 to-primary-glow/30 rounded-2xl blur-lg opacity-70 transition-opacity ${pulse ? "opacity-100 animate-pulse" : ""}`} />
            <div id="estimator" className={`relative bg-card text-foreground rounded-2xl shadow-[var(--shadow-elevated)] border overflow-hidden scroll-mt-24 transition-all duration-300 ${pulse ? "border-accent ring-4 ring-accent/40 animate-[pulse-highlight_1.5s_ease-out]" : "border-border"}`}>
              <div className="bg-gradient-to-r from-secondary to-card px-5 py-4 border-b border-border text-center">
                <p className="text-[11px] font-semibold tracking-[0.15em] uppercase text-accent mb-1">60-sec instant estimate</p>
                <h2 className="text-xl md:text-2xl font-bold text-foreground mb-1 leading-tight">Get your plumbing estimate</h2>
                
              </div>
              <div className="p-5">
                <EstimateFunnel variant="compact" source="home-hero" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* REVIEWS STRIP */}
    <ReviewsStrip />

    {/* MEET THE TEAM */}
    <section className="section">
      <div className="container-prose">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="absolute -inset-2 bg-gradient-to-br from-accent/30 to-primary/20 rounded-2xl blur-xl opacity-60" />
            <img
              src={teamPhoto}
              srcSet={`${teamPhoto800} 800w, ${teamPhoto} 1400w`}
              sizes="(min-width: 1024px) 50vw, 100vw"
              alt="The J.O. Plumbing Australia team standing in front of their branded work van in Melbourne's eastern suburbs"
              width={1480}
              height={1110}
              loading="lazy"
              className="relative w-full h-auto rounded-2xl shadow-[var(--shadow-elevated)] border border-border object-cover"
            />
          </div>
          <div className="order-1 lg:order-2">
            <p className="eyebrow">Meet the team</p>
            <h2 className="mb-4">Real local plumbers — not a faceless call centre</h2>
            <p className="text-muted-foreground text-lg mb-6">
              When you ring J.O. Plumbing, one of these blokes turns up at your door. Same team, same van, every job. Licensed, insured, and living right here in Melbourne's eastern suburbs.
            </p>
            <ul className="space-y-3 mb-7">
              {[
                "Fully licensed Victorian plumbers & gas fitters",
                "Marked van, uniform, ID — you'll know exactly who's at the door",
                "Family-run business with skin in the local community",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                  <span className="text-foreground">{t}</span>
                </li>
              ))}
            </ul>
            <Button asChild size="lg" variant="outline">
              <Link to="/about">More about us<ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </div>
    </section>

    {/* RECENT WORK GALLERY */}
    <section className="bg-secondary section">
      <div className="container-prose">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="eyebrow">Recent work</p>
          <h2 className="mb-4">Real jobs, real results</h2>
          <p className="text-muted-foreground text-lg">
            A few recent jobs from around Melbourne's eastern suburbs — drain cameras, relines, kitchen and bathroom fit-offs.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {GALLERY.map((g, i) => (
            <figure key={g.src} className="group relative overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-card)]">
              <button
                type="button"
                onClick={() => setLightboxIndex(i)}
                className="block w-full text-left focus:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                aria-label={`View larger: ${g.caption}`}
              >
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  className="w-full h-48 md:h-56 object-cover group-hover:scale-105 transition-transform duration-500 cursor-zoom-in"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/90 to-transparent text-primary-foreground text-xs md:text-sm p-3 pt-8 font-medium pointer-events-none">
                  {g.caption}
                </figcaption>
              </button>
            </figure>
          ))}
        </div>
      </div>
    </section>

    <Dialog open={!!lightbox} onOpenChange={(o) => !o && setLightboxIndex(null)}>
      <DialogContent className="max-w-5xl p-0 bg-background border-border overflow-hidden">
        {lightbox && (
          <>
            <DialogTitle className="sr-only">{lightbox.caption}</DialogTitle>
            <DialogDescription className="sr-only">{lightbox.alt}</DialogDescription>
            <div
              className="relative select-none touch-pan-y"
              onTouchStart={(e) => {
                touchStartX.current = e.touches[0].clientX;
                touchStartY.current = e.touches[0].clientY;
              }}
              onTouchEnd={(e) => {
                if (touchStartX.current === null || touchStartY.current === null) return;
                const dx = e.changedTouches[0].clientX - touchStartX.current;
                const dy = e.changedTouches[0].clientY - touchStartY.current;
                if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
                  if (dx < 0) showNext();
                  else showPrev();
                }
                touchStartX.current = null;
                touchStartY.current = null;
              }}
            >
              <img
                src={lightbox.src}
                alt={lightbox.alt}
                draggable={false}
                className="w-full max-h-[80vh] object-contain bg-black"
              />
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photo"
                className="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full bg-background/80 hover:bg-background border border-border text-foreground"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next photo"
                className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center rounded-full bg-background/80 hover:bg-background border border-border text-foreground"
              >
                ›
              </button>
            </div>
            <div className="p-4 text-sm md:text-base text-foreground flex items-center justify-between gap-4">
              <span>{lightbox.caption}</span>
              <span className="text-xs text-muted-foreground tabular-nums">
                {(lightboxIndex ?? 0) + 1} / {GALLERY.length}
              </span>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>


    <section className="section">
      <div className="container-prose max-w-4xl">
        <div className="mb-10">
          <p className="eyebrow">Pricing, the honest version</p>
          <h2 className="mb-4">Fixed price in writing — before we touch a thing</h2>
          <p className="text-muted-foreground text-lg">
            Here's how it works at our place: we turn up, take a proper look, then hand you a written fixed-price quote. You read it. You decide. Nothing happens until you say go. If you don't want to proceed, you only pay the call-out and we leave — no pressure, no hard sell.
          </p>
        </div>

        <div className="bg-secondary border-l-4 border-accent rounded-r-xl p-6 mb-10">
          <p className="font-semibold mb-2">Our promise to you:</p>
          <ul className="space-y-2 text-muted-foreground">
            <li>✓ Written fixed price <strong>before</strong> any work begins</li>
            <li>✓ You approve the quote — nothing starts until you do</li>
            <li>✓ No hidden fees, no "emergency surcharge" tricks, no surprise line items</li>
            <li>✓ $55 weekday call-out credited back to the invoice when you go ahead</li>
          </ul>
        </div>

        <div className="mb-10">
          <h3 className="mb-3">Here's when plumbing jobs can get more expensive</h3>
          <p className="text-muted-foreground mb-5">
            We'd rather tell you this up front than have you feel ambushed when the quote comes in. Real plumbing prices move around, and here's exactly why:
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { t: "Hard-to-reach pipework", d: "Pipes behind tiles, under slabs, inside two-storey walls or up in roof cavities all take longer to access — and sometimes mean cutting and patching afterwards." },
              { t: "How bad the problem actually is", d: "A simple hair-clog blockage is one thing. Tree roots through a collapsed clay pipe is a completely different job — camera, hydro-jet, possibly relining." },
              { t: "After-hours and emergency call-outs", d: "11pm Saturday burst pipe costs more than 10am Tuesday. We're honest about it: weekend and after-hours rates are higher because we're paying our plumber to leave home." },
              { t: "Hidden damage we find on the job", d: "Sometimes we open a wall and find rotten pipework, a second leak, or DIY work that needs redoing. If that happens, we stop and re-quote — never silent extras." },
            ].map((it) => (
              <div key={it.t} className="bg-card border border-border rounded-xl p-5">
                <h4 className="font-semibold mb-2 flex items-start gap-2"><AlertTriangle className="h-4 w-4 text-accent flex-shrink-0 mt-1" /> {it.t}</h4>
                <p className="text-sm text-muted-foreground">{it.d}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground mt-5 italic">
            The rule: if anything changes mid-job, we stop, show you what we've found, and get your sign-off on a new fixed price. You stay in control of the bill from start to finish.
          </p>
        </div>

        <div>
          <h3 className="mb-3">Rough price ranges (so you're not guessing)</h3>
          <p className="text-muted-foreground mb-4">
            These are honest Victorian market averages — not a bait-and-switch low number. Your exact price gets locked in writing on site.
          </p>
          <div className="bg-card border border-border rounded-xl divide-y divide-border">
            {[
              ["Tap washer / mixer repair", "$130 – $250"],
              ["Toilet cistern repair (standard toilet)", "$180 – $370"],
              ["Blocked drain (standard, accessible)", "$250 – $420"],
              ["Blocked drain with camera + jet", "$450 – $850"],
              ["Hot water service repair", "$180 – $550"],
              ["Burst pipe repair (accessible)", "$280 – $650"],
            ].map(([j, p]) => (
              <div key={j} className="flex justify-between items-center px-5 py-3">
                <span className="font-medium text-sm md:text-base">{j}</span>
                <span className="text-accent font-semibold whitespace-nowrap">{p}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* SERVICES */}
    <section className="bg-secondary section">
      <div className="container-prose">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="eyebrow">What we fix</p>
          <h2 className="mb-4">The plumbing problems we sort every week</h2>
          <p className="text-muted-foreground text-lg">
            Real problems, real outcomes. Click through for honest pricing ranges and what to expect.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((s) => (
            <Link
              key={s.slug}
              to={`/services/${s.slug}`}
              className="group bg-card p-6 rounded-xl border border-border hover:border-accent shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elevated)] hover:-translate-y-0.5 transition-all"
            >
              <div className="h-11 w-11 rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-4">
                <Wrench className="h-5 w-5" />
              </div>
              <h3 className="text-lg mb-2 group-hover:text-accent transition-colors">{s.title}</h3>
              <p className="text-muted-foreground text-sm mb-4">{s.short}</p>
              <span className="text-accent text-sm font-medium inline-flex items-center gap-1">See pricing & details <ArrowRight className="h-3 w-3" /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>

    {/* PROBLEM SELECTOR */}
    <ProblemSelector />

    {/* WHEN YOU MIGHT NOT NEED A PLUMBER */}
    <section className="section">
      <div className="container-prose max-w-4xl">
        <div className="mb-10">
          <p className="eyebrow">Trust over upsell</p>
          <h2 className="mb-4">When you probably don't need to call us</h2>
          <p className="text-muted-foreground text-lg">
            We'd rather lose a $200 job than charge you for something you can fix in five minutes. Try these first — if it's still playing up, then give us a ring.
          </p>
        </div>

        <div className="space-y-4">
          {[
            {
              t: "A toilet that's running quietly after a flush",
              d: "Nine times out of ten it's the flapper or fill valve — a $15 part from Bunnings and a YouTube video. Only call a plumber if water is visibly leaking from the base or you've already replaced the parts.",
            },
            {
              t: "A slow-draining bathroom sink",
              d: "Try removing the pop-up plug and pulling out the hair trapped underneath. Then half a kettle of hot water (not boiling — it can crack porcelain). If that doesn't shift it, it's likely deeper in the line and worth a camera.",
            },
            {
              t: "Low water pressure at one tap only",
              d: "Unscrew the aerator on the end of the spout and clean out the sediment. If pressure's low everywhere in the house at the same time, that's when it's a real problem — call us.",
            },
          ].map((item) => (
            <div key={item.t} className="bg-card border border-border rounded-xl p-6 flex gap-4">
              <HandHeart className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-base mb-1">{item.t}</h3>
                <p className="text-muted-foreground text-sm">{item.d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* PROCESS */}
    <section className="bg-secondary section">
      <div className="container-prose">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="eyebrow">How a job actually goes</p>
          <h2 className="mb-3">Call. Quote. Fix. Done.</h2>
          <p className="text-muted-foreground text-lg">No surprises at any step. Here's exactly what happens.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              n: "1",
              t: "You call (or get a 60-sec estimate)",
              d: "Tell us what's going on — even just over the phone we can usually narrow down what you're dealing with and ballpark a price. We'll book a window that suits, same-day if you need it.",
            },
            {
              n: "2",
              t: "We arrive, diagnose, quote in writing",
              d: "Our plumber turns up in a marked van, takes a proper look (camera if needed), and hands you a written fixed-price quote. If you don't want to proceed, you only pay the call-out. No pressure.",
            },
            {
              n: "3",
              t: "Job done, site clean, guaranteed",
              d: "We do the work, clean up properly (boots off, drop sheets down), and back it with a workmanship guarantee. You pay the quoted amount — not a dollar more.",
            },
          ].map((s) => (
            <div key={s.n} className="bg-card p-7 rounded-xl border border-border shadow-[var(--shadow-card)] relative">
              <div className="absolute -top-4 left-7 h-10 w-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-bold shadow-[var(--shadow-cta)]">{s.n}</div>
              <h3 className="text-xl mt-3 mb-2">{s.t}</h3>
              <p className="text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* WHY US + STATS + STORY */}
    <section className="section">
      <div className="container-prose grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="eyebrow">Why locals stick with us</p>
          <h2 className="mb-6">Built on word-of-mouth, not Google ads</h2>
          <ul className="space-y-4 mb-8">
            {[
              "Fully licensed Victorian plumbers and gas fitters",
              "Written, fixed price before we start — every single job",
              "Same-day service and genuine 24/7 emergency response",
              "Workmanship guarantee in writing on every invoice",
              "A local crew who knows the quirks of eastern suburbs homes",
            ].map((p) => (
              <li key={p} className="flex gap-3">
                <Check className="h-6 w-6 text-success flex-shrink-0" />
                <span className="text-base">{p}</span>
              </li>
            ))}
          </ul>
          <div className="bg-secondary border-l-4 border-accent rounded-r-xl p-6">
            <p className="text-sm text-muted-foreground italic mb-2">A recent one:</p>
            <p className="text-base">
              "A Ringwood homeowner called us at 9pm — sewage was backing up into the laundry tub before her in-laws arrived the next morning. We were there in 40 minutes, cleared the line, ran the camera, and showed her the tree root we'd found. Quoted relining for two weeks later (she didn't want to deal with it that night), gave her a temporary fix, and she had a working bathroom by 10:30pm. Total bill: exactly what we'd quoted on the phone."
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { n: "10+", l: "Years on Melbourne's east" },
            { n: "5,000+", l: "Jobs completed locally" },
            { n: "24/7", l: "Real after-hours response" },
            { n: "4.9★", l: "From verified reviews" },
          ].map((s) => (
            <div key={s.l} className="bg-card p-6 rounded-xl text-center shadow-[var(--shadow-card)] border border-border">
              <p className="text-4xl font-bold text-accent mb-1">{s.n}</p>
              <p className="text-sm text-muted-foreground">{s.l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* PRICING TEASER */}
    <section className="bg-secondary section">
      <div className="container-prose">
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div>
            <p className="eyebrow">Pricing</p>
            <h2 className="mb-4">Here's roughly what things cost</h2>
            <p className="text-muted-foreground text-lg mb-4">
              These are honest market ranges — not a bait-and-switch low number. Where you land in the range depends on access, parts, and how complex the job turns out to be.
            </p>
            <p className="text-muted-foreground mb-6">
              The important bit: <strong>you'll see the exact price for your job in writing before we start</strong>. If something changes mid-job, we stop and re-quote. You always say yes or no.
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "No hidden 'emergency surcharge' tricks",
                "$55 weekday call-out credited to the job when you proceed",
                "Payment plans available on larger jobs",
                "If a repair isn't worth it, we'll tell you",
              ].map((b) => (
                <li key={b} className="flex gap-3"><Check className="h-5 w-5 text-success flex-shrink-0 mt-0.5" />{b}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90"><Link to="/pricing">View full pricing guide</Link></Button>
              <Button asChild size="lg" variant="outline"><Link to="/estimate">60-sec instant estimate</Link></Button>
            </div>
          </div>
          <div className="bg-card border border-border rounded-2xl p-8 shadow-[var(--shadow-elevated)]">
            <div className="flex items-baseline justify-between gap-3 mb-4">
              <h3 className="mb-0">Sample estimate prices</h3>
              <span className="text-xs text-muted-foreground whitespace-nowrap">VIC market avg.</span>
            </div>
            <ul className="divide-y divide-border">
              {[
                ["Tap washer replacement", "$130 – $250"],
                ["Toilet cistern repair (standard toilet)", "$180 – $370"],
                ["Blocked drain (standard)", "$250 – $420"],
                ["Hot water service repair", "$180 – $550"],
                ["Dishwasher install", "$220 – $380"],
              ].map(([j, p]) => (
                <li key={j} className="flex justify-between py-3">
                  <span className="font-medium">{j}</span>
                  <span className="text-accent font-semibold">{p}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-muted-foreground mt-4">
              Ranges based on the Victorian plumbing market average (Apr 2026). Your exact price is locked in writing on site before any work begins.
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* LEAD MAGNET */}
    <section className="bg-primary text-primary-foreground section">
      <div className="container-prose grid md:grid-cols-[auto_1fr_auto] items-center gap-8">
        <div className="h-16 w-16 rounded-xl bg-accent/20 text-accent flex items-center justify-center">
          <Download className="h-8 w-8" />
        </div>
        <div>
          <p className="eyebrow text-accent">Free download</p>
          <h2 className="text-primary-foreground mb-2">The Melbourne homeowner's plumbing checklist</h2>
          <p className="text-primary-foreground/85">10 things to check every season to dodge burst pipes, blocked drains and the bills that come with them.</p>
        </div>
        <Button asChild size="lg" className="bg-accent hover:bg-accent/90 whitespace-nowrap"><Link to="/contact">Get the checklist</Link></Button>
      </div>
    </section>

    {/* BLOG PREVIEW */}
    <section className="section">
      <div className="container-prose">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <p className="eyebrow">Learning centre</p>
            <h2>Honest answers, not sales pitches</h2>
          </div>
          <Link to="/learning-centre" className="text-accent font-semibold inline-flex items-center gap-1 hover:underline">All articles <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {POSTS.slice(0, 3).map((p) => (
            <Link key={p.slug} to={`/blog/${p.slug}`} className="group bg-card border border-border rounded-xl p-6 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elevated)] hover:border-accent transition-all">
              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                <span className="px-2 py-0.5 rounded-full bg-accent/10 text-accent font-semibold">{p.category}</span>
                <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{new Date(p.date).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" })}</span>
              </div>
              <h3 className="text-lg mb-2 group-hover:text-accent transition-colors">{p.title}</h3>
              <p className="text-sm text-muted-foreground">{p.excerpt}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>

    {/* FAQ */}
    <section className="bg-secondary section">
      <div className="container-prose max-w-3xl">
        <div className="text-center mb-10">
          <p className="eyebrow">The questions everyone asks</p>
          <h2 className="mb-3">Straight answers, no dodging</h2>
          <p className="text-muted-foreground">If you've got a question that's not here, just call. We'd rather talk it through than have you guess.</p>
        </div>
        <Faq items={FAQS} />
      </div>
    </section>

    <CtaBand
      title="Leaks don't fix themselves — and they get worse overnight."
      subtitle="One phone call, a fixed price you agree to before we start, and it's sorted today. Local plumbers on the road across Melbourne's eastern suburbs, 24/7."
    />
  </>
  );
};

export default Home;
