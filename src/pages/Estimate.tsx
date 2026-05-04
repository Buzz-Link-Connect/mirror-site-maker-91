import { useEffect, useMemo, useState } from "react";
import { z } from "zod";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, Loader2, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Seo } from "@/components/Seo";
import { SITE } from "@/lib/site";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

type Choice = { label: string; value: string };
type Q = { id: string; title: string; choices: Choice[] };

const SERVICES: Choice[] = [
  { label: "Blocked drain or toilet", value: "Blocked drain" },
  { label: "CCTV camera inspection", value: "CCTV inspection" },
  { label: "Drain relining (cracked / collapsed)", value: "Drain relining" },
  { label: "Burst pipe", value: "Burst pipe" },
  { label: "Hidden water leak", value: "Leak detection" },
  { label: "Gas repair / leak", value: "Gas repair" },
  { label: "Gas installation", value: "Gas installation" },
  { label: "Leaking tap or toilet", value: "Leaking tap/toilet" },
  { label: "Something else", value: "Other" },
];

// Smart branching by service
const BRANCHES: Record<string, Q[]> = {
  "Blocked drain": [
    { id: "fixture", title: "Which fixture is blocked?", choices: [
      { label: "Toilet", value: "Toilet" },
      { label: "Sink / basin", value: "Sink" },
      { label: "Shower / bath", value: "Shower" },
      { label: "Outside drain / gully", value: "Outside drain" },
      { label: "Multiple fixtures", value: "Multiple" },
    ]},
    { id: "water_backup", title: "Is water backing up or overflowing?", choices: [
      { label: "Yes — overflowing now", value: "Yes" },
      { label: "Slow drain only", value: "Slow" },
      { label: "Smell only", value: "Smell" },
    ]},
  ],
  "CCTV inspection": [
    { id: "reason", title: "Why do you need a CCTV inspection?", choices: [
      { label: "Recurring blockages", value: "Recurring blockage" },
      { label: "Pre-purchase property check", value: "Pre-purchase" },
      { label: "Suspect root damage", value: "Root damage" },
      { label: "Insurance claim", value: "Insurance" },
    ]},
  ],
  "Drain relining": [
    { id: "diagnosed", title: "Has the damage already been diagnosed?", choices: [
      { label: "Yes — CCTV done, need a quote", value: "Diagnosed" },
      { label: "No — need inspection first", value: "Not diagnosed" },
      { label: "Suspected but not confirmed", value: "Suspected" },
    ]},
    { id: "length", title: "Roughly how long is the affected section?", choices: [
      { label: "Under 5 metres", value: "<5m" },
      { label: "5–15 metres", value: "5-15m" },
      { label: "15+ metres or unknown", value: "15m+" },
    ]},
  ],
  "Burst pipe": [
    { id: "location", title: "Where is the burst?", choices: [
      { label: "Inside the house", value: "Inside" },
      { label: "Wall / ceiling", value: "Wall/Ceiling" },
      { label: "Outside / yard", value: "Outside" },
      { label: "Under the floor", value: "Under floor" },
    ]},
    { id: "water_off", title: "Have you turned the water off at the meter?", choices: [
      { label: "Yes", value: "Yes" },
      { label: "No — need help", value: "No" },
    ]},
  ],
  "Leak detection": [
    { id: "signs", title: "What's the sign of the leak?", choices: [
      { label: "High water bill", value: "High bill" },
      { label: "Damp wall / ceiling stain", value: "Damp patch" },
      { label: "Sound of running water", value: "Running sound" },
      { label: "Mould or musty smell", value: "Mould" },
    ]},
  ],
  "Gas repair": [
    { id: "type", title: "What's the issue?", choices: [
      { label: "Smell gas — possible leak", value: "Gas leak" },
      { label: "Appliance not working", value: "Appliance fault" },
      { label: "Pilot light won't stay lit", value: "Pilot light" },
      { label: "Compliance certificate needed", value: "Compliance" },
    ]},
  ],
  "Gas installation": [
    { id: "appliance", title: "What are you installing?", choices: [
      { label: "Cooktop / oven", value: "Cooktop" },
      { label: "Gas hot water unit", value: "Gas hot water" },
      { label: "Gas heater", value: "Heater" },
      { label: "Outdoor BBQ / pizza oven", value: "BBQ" },
      { label: "New gas line", value: "New line" },
    ]},
  ],
  "Leaking tap/toilet": [
    { id: "fixture", title: "Which is leaking?", choices: [
      { label: "Tap — dripping", value: "Tap" },
      { label: "Mixer tap", value: "Mixer" },
      { label: "Toilet — running", value: "Toilet running" },
      { label: "Toilet — leaking from base/cistern", value: "Toilet leaking" },
    ]},
  ],
  "Other": [],
};

const PROPERTY: Choice[] = [
  { label: "House", value: "House" },
  { label: "Apartment / Unit", value: "Apartment" },
  { label: "Townhouse", value: "Townhouse" },
  { label: "Commercial", value: "Commercial" },
  { label: "Strata", value: "Strata" },
];

const URGENCY: Choice[] = [
  { label: "Emergency — now", value: "emergency" },
  { label: "Today / same-day", value: "today" },
  { label: "This week", value: "week" },
  { label: "Just a quote", value: "quote" },
];

const detailsSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().min(6, "Enter a phone number").max(30),
  suburb: z.string().trim().min(2, "Enter your suburb").max(100),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
});

const Estimate = () => {
  const [searchParams] = useSearchParams();
  const prefService = searchParams.get("service") || "";
  const prefUrgency = searchParams.get("urgency") || "";
  const prefSuburb = searchParams.get("suburb") || "";

  const [step, setStep] = useState(0);
  const [service, setService] = useState(prefService && BRANCHES[prefService] !== undefined ? prefService : "");
  const [branchAnswers, setBranchAnswers] = useState<Record<string, string>>({});
  const [property, setProperty] = useState("");
  const [urgency, setUrgency] = useState(URGENCY.find((u) => u.value === prefUrgency)?.value || "");
  const [details, setDetails] = useState({ name: "", email: "", phone: "", suburb: prefSuburb, message: "" });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  // Skip ahead past any pre-filled steps from the hero mini-form
  useEffect(() => {
    if (service) setStep((s) => (s === 0 ? 1 : s));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const branchQuestions = useMemo(() => (service ? BRANCHES[service] || [] : []), [service]);

  // Step layout: 0=service, then N branch questions, then property, urgency, details
  const totalSteps = 1 + branchQuestions.length + 3;
  const propertyStep = 1 + branchQuestions.length;
  const urgencyStep = propertyStep + 1;
  const detailsStep = urgencyStep + 1;

  const next = () => setStep((s) => Math.min(totalSteps - 1, s + 1));
  const back = () => setStep((s) => Math.max(0, s - 1));

  const submit = async () => {
    const parsed = detailsSchema.safeParse(details);
    if (!parsed.success) { toast.error(parsed.error.issues[0].message); return; }
    setLoading(true);

    const { data, error } = await supabase.functions.invoke("submit-lead", {
      body: {
        ...parsed.data,
        service,
        property,
        urgency,
        answers: branchAnswers,
        source: "estimate-funnel",
      },
    });

    setLoading(false);
    if (error) {
      console.error(error);
      toast.error("Couldn't submit. Please call us instead.");
      return;
    }
    setDone(true);
  };

  if (done) {
    return (
      <>
        <Seo title="Estimate received | JO Plumbing" description="Thanks — your estimate request has been received." path="/estimate" robots="noindex, follow" />
        <section className="section">
          <div className="container-prose max-w-xl text-center">
            <div className="h-16 w-16 rounded-full bg-success/10 text-success mx-auto flex items-center justify-center mb-6">
              <Check className="h-8 w-8" />
            </div>
            <h1 className="mb-4">Got it — we're on the way</h1>
            <p className="text-muted-foreground text-lg mb-8">
              We've received your request and a licensed plumber will be in touch within minutes during business hours. Check your email for a confirmation. For emergencies right now, please call.
            </p>
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90">
              <a href={`tel:${SITE.phone.replace(/\s/g,"")}`}><Phone className="mr-2 h-4 w-4" />Call {SITE.phoneDisplay}</a>
            </Button>
          </div>
        </section>
      </>
    );
  }

  // Decide which question to render based on step
  const renderStep = () => {
    if (step === 0) {
      return (
        <div>
          <h2 className="text-xl mb-5">What's the problem?</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {SERVICES.map((p) => (
              <button key={p.value} type="button"
                onClick={() => { setService(p.value); setBranchAnswers({}); setTimeout(next, 150); }}
                className={`p-4 rounded-lg border-2 text-left text-sm font-medium transition-all ${
                  service === p.value ? "border-accent bg-accent/5 text-accent" : "border-border hover:border-accent/50"
                }`}>{p.label}</button>
            ))}
          </div>
        </div>
      );
    }
    if (step > 0 && step < propertyStep) {
      const q = branchQuestions[step - 1];
      return (
        <div>
          <h2 className="text-xl mb-5">{q.title}</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {q.choices.map((c) => (
              <button key={c.value} type="button"
                onClick={() => { setBranchAnswers({ ...branchAnswers, [q.id]: c.value }); setTimeout(next, 150); }}
                className={`p-4 rounded-lg border-2 text-left text-sm font-medium transition-all ${
                  branchAnswers[q.id] === c.value ? "border-accent bg-accent/5 text-accent" : "border-border hover:border-accent/50"
                }`}>{c.label}</button>
            ))}
          </div>
        </div>
      );
    }
    if (step === propertyStep) {
      return (
        <div>
          <h2 className="text-xl mb-5">What kind of property?</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {PROPERTY.map((p) => (
              <button key={p.value} type="button"
                onClick={() => { setProperty(p.value); setTimeout(next, 150); }}
                className={`p-4 rounded-lg border-2 text-left text-sm font-medium transition-all ${
                  property === p.value ? "border-accent bg-accent/5 text-accent" : "border-border hover:border-accent/50"
                }`}>{p.label}</button>
            ))}
          </div>
        </div>
      );
    }
    if (step === urgencyStep) {
      return (
        <div>
          <h2 className="text-xl mb-5">How urgent is it?</h2>
          <div className="space-y-2">
            {URGENCY.map((u) => (
              <button key={u.value} type="button"
                onClick={() => { setUrgency(u.value); setTimeout(next, 150); }}
                className={`w-full p-4 rounded-lg border-2 text-left text-sm font-medium transition-all ${
                  urgency === u.value ? "border-accent bg-accent/5 text-accent" : "border-border hover:border-accent/50"
                }`}>{u.label}</button>
            ))}
          </div>
        </div>
      );
    }
    // details
    return (
      <div>
        <h2 className="text-xl mb-5">Where do we send the quote?</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div><Label htmlFor="name">Name *</Label><Input id="name" value={details.name} onChange={(e) => setDetails({ ...details, name: e.target.value })} /></div>
          <div><Label htmlFor="phone">Phone *</Label><Input id="phone" value={details.phone} onChange={(e) => setDetails({ ...details, phone: e.target.value })} /></div>
          <div><Label htmlFor="email">Email *</Label><Input id="email" type="email" value={details.email} onChange={(e) => setDetails({ ...details, email: e.target.value })} /></div>
          <div><Label htmlFor="suburb">Suburb *</Label><Input id="suburb" value={details.suburb} onChange={(e) => setDetails({ ...details, suburb: e.target.value })} /></div>
        </div>
        <div className="mt-4">
          <Label htmlFor="message">Anything else? (optional)</Label>
          <Textarea id="message" rows={3} value={details.message} onChange={(e) => setDetails({ ...details, message: e.target.value })} placeholder="Photos help — mention if you can text/email any." />
        </div>
        <Button onClick={submit} disabled={loading} size="lg" className="w-full mt-6 bg-accent hover:bg-accent/90">
          {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
          Send my estimate request
        </Button>
      </div>
    );
  };

  // Progress label
  const progressLabel = step === 0 ? "Problem"
    : step < propertyStep ? "Details"
    : step === propertyStep ? "Property"
    : step === urgencyStep ? "Urgency"
    : "Contact";

  return (
    <>
      <Seo
        title="Get an Instant Plumbing Estimate | JO Plumbing Melbourne"
        description="Get a fast, no-obligation plumbing estimate online. Tell us your problem, property type and urgency — we'll get back to you in minutes."
        path="/estimate"
      />
      <section className="section">
        <div className="container-prose max-w-2xl">
          <div className="text-center mb-8">
            <p className="eyebrow">60-sec instant estimate</p>
            <h1 className="mb-3">Get your plumbing estimate</h1>
            <p className="text-muted-foreground">Takes 30 seconds. No obligation.</p>
          </div>

          {/* Progress bar */}
          <div className="mb-8">
            <div className="flex justify-between text-xs text-muted-foreground mb-2">
              <span className="font-semibold text-accent">{progressLabel}</span>
              <span>Step {step + 1} of {totalSteps}</span>
            </div>
            <div className="h-1.5 bg-border rounded-full overflow-hidden">
              <div className="h-full bg-accent transition-all" style={{ width: `${((step + 1) / totalSteps) * 100}%` }} />
            </div>
          </div>

          <div className="bg-card border border-border rounded-2xl shadow-[var(--shadow-elevated)] p-6 sm:p-8">
            {renderStep()}

            <div className="flex justify-between mt-6 pt-4 border-t border-border">
              <Button variant="ghost" onClick={back} disabled={step === 0}><ArrowLeft className="mr-1 h-4 w-4" />Back</Button>
              {step < detailsStep && step !== 0 && step !== propertyStep && step !== urgencyStep && step >= propertyStep === false && null}
            </div>
          </div>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Prefer to talk? <Link to="/contact" className="text-accent hover:underline">Contact page</Link> or call <a className="text-accent hover:underline" href={`tel:${SITE.phone.replace(/\s/g,"")}`}>{SITE.phone}</a>.
          </p>
        </div>
      </section>
    </>
  );
};

export default Estimate;
