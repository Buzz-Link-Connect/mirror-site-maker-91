import { useEffect, useMemo, useState } from "react";
import { z } from "zod";
import { Link, useSearchParams } from "@/lib/router-compat";
import { ArrowLeft, Check, Download, Loader2, Phone, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { SITE } from "@/lib/site";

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

// Base price ranges (AUD) per service
const BASE_PRICING: Record<string, [number, number]> = {
  "Blocked drain": [220, 480],
  "CCTV inspection": [280, 450],
  "Drain relining": [2200, 6500],
  "Burst pipe": [320, 850],
  "Leak detection": [350, 650],
  "Gas repair": [240, 580],
  "Gas installation": [380, 1400],
  "Leaking tap/toilet": [180, 380],
  "Other": [180, 550],
};

const calcEstimate = (
  service: string,
  answers: Record<string, string>,
  property: string,
  urgency: string,
): { low: number; high: number; label: string } | null => {
  const base = BASE_PRICING[service];
  if (!base) return null;
  let [low, high] = base;

  // Branch modifiers
  if (service === "Blocked drain") {
    if (answers.fixture === "Outside drain") { low *= 1.2; high *= 1.4; }
    if (answers.fixture === "Multiple") { low *= 1.5; high *= 1.6; }
    if (answers.water_backup === "Yes") { low *= 1.15; high *= 1.25; }
  }
  if (service === "Drain relining") {
    if (answers.length === "5-15m") { low *= 1.4; high *= 1.5; }
    if (answers.length === "15m+") { low *= 1.8; high *= 2.2; }
  }
  if (service === "Burst pipe") {
    if (answers.location === "Wall/Ceiling") { low *= 1.3; high *= 1.5; }
    if (answers.location === "Under floor") { low *= 1.4; high *= 1.7; }
  }
  if (service === "Gas installation") {
    if (answers.appliance === "Gas hot water") { low *= 1.2; high *= 1.4; }
    if (answers.appliance === "New line") { low *= 1.5; high *= 1.8; }
  }

  // Property modifier
  if (property === "Commercial") { low *= 1.25; high *= 1.35; }
  if (property === "Apartment" || property === "Strata") { low *= 1.05; high *= 1.15; }

  // Urgency modifier (after-hours / emergency callout)
  if (urgency === "emergency") { low += 120; high += 180; }
  else if (urgency === "today") { low += 40; high += 80; }

  // Round to nearest $10
  const round = (n: number) => Math.round(n / 10) * 10;
  return { low: round(low), high: round(high), label: service };
};

const downloadEstimatePdf = async ({
  est,
  service,
  property,
  urgency,
  answers,
  details,
}: {
  est: { low: number; high: number; label: string } | null;
  service: string;
  property: string;
  urgency: string;
  answers: Record<string, string>;
  details: { name: string; email: string; phone: string; suburb: string; message: string };
}) => {
  const { default: jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageW = doc.internal.pageSize.getWidth();
  const margin = 48;
  let y = margin;

  doc.setFillColor(15, 76, 117);
  doc.rect(0, 0, pageW, 90, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text(SITE.name || "JO Plumbing Australia", margin, 45);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.text("Instant Plumbing Estimate", margin, 65);
  doc.text(
    new Date().toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric" }),
    pageW - margin,
    65,
    { align: "right" },
  );

  y = 130;
  doc.setTextColor(20, 20, 20);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text(`Hi ${details.name || "there"},`, margin, y);
  y += 22;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  const intro = doc.splitTextToSize(
    "Thanks for using our instant estimator. Below is your estimated price range based on the answers you provided.",
    pageW - margin * 2,
  );
  doc.text(intro, margin, y);
  y += intro.length * 14 + 18;

  if (est) {
    doc.setDrawColor(15, 76, 117);
    doc.setFillColor(240, 248, 252);
    doc.roundedRect(margin, y, pageW - margin * 2, 110, 8, 8, "FD");
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(90, 90, 90);
    doc.text("ESTIMATED PRICE RANGE", margin + 18, y + 26);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(24);
    doc.setTextColor(15, 76, 117);
    doc.text(`$${est.low.toLocaleString()} - $${est.high.toLocaleString()} AUD`, margin + 18, y + 60);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(80, 80, 80);
    doc.text(
      `${est.label} | ${property}${urgency === "emergency" ? " | after-hours callout included" : ""}`,
      margin + 18,
      y + 84,
    );
    y += 130;
  }

  doc.setTextColor(20, 20, 20);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("Your details", margin, y);
  y += 18;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  const rows: [string, string][] = [
    ["Name", details.name],
    ["Phone", details.phone],
    ["Email", details.email],
    ["Suburb", details.suburb],
    ["Service", service],
    ["Property", property],
    ["Urgency", urgency],
    ...Object.entries(answers).map(([k, v]) => [k.replace(/_/g, " "), v] as [string, string]),
  ];
  rows.forEach(([k, v]) => {
    if (!v) return;
    doc.setTextColor(110, 110, 110);
    doc.text(`${k.charAt(0).toUpperCase() + k.slice(1)}:`, margin, y);
    doc.setTextColor(20, 20, 20);
    doc.text(String(v), margin + 110, y);
    y += 16;
  });

  if (details.message) {
    y += 6;
    doc.setTextColor(110, 110, 110);
    doc.text("Notes:", margin, y);
    y += 14;
    doc.setTextColor(20, 20, 20);
    const notes = doc.splitTextToSize(details.message, pageW - margin * 2);
    doc.text(notes, margin, y);
    y += notes.length * 14;
  }

  y += 18;
  doc.setFillColor(252, 247, 232);
  doc.setDrawColor(230, 200, 110);
  const disclaimer =
    "This is an estimate, not a final quote. Actual pricing depends on on-site conditions. A licensed plumber will inspect the job and confirm a fixed price in writing before any work starts - you're never charged more than agreed.";
  const disclaimerLines = doc.splitTextToSize(disclaimer, pageW - margin * 2 - 24);
  const boxH = disclaimerLines.length * 14 + 28;
  doc.roundedRect(margin, y, pageW - margin * 2, boxH, 6, 6, "FD");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(120, 80, 0);
  doc.text("Important", margin + 12, y + 18);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(60, 50, 20);
  doc.text(disclaimerLines, margin + 12, y + 34);
  y += boxH + 24;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(110, 110, 110);
  doc.text(`Questions? Call ${SITE.phoneDisplay}`, margin, y);

  doc.save(`JO-Plumbing-Estimate-${(details.name || "quote").replace(/\s+/g, "-")}.pdf`);
};

type Props = {
  variant?: "page" | "compact";
  source?: string;
};

export const EstimateFunnel = ({ variant = "page", source = "estimate-funnel" }: Props) => {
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
  const [calculating, setCalculating] = useState(false);
  const [done, setDone] = useState(false);

  const branchQuestions = useMemo(() => (service ? BRANCHES[service] || [] : []), [service]);
  const totalSteps = 1 + branchQuestions.length + 3;
  const propertyStep = 1 + branchQuestions.length;
  const urgencyStep = propertyStep + 1;
  const detailsStep = urgencyStep + 1;

  useEffect(() => {
    if (service && step === 0) setStep(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const next = () => setStep((s) => Math.min(totalSteps - 1, s + 1));
  const back = () => setStep((s) => Math.max(0, s - 1));

  const submit = async () => {
    const parsed = detailsSchema.safeParse(details);
    if (!parsed.success) { toast.error(parsed.error.issues[0].message); return; }
    setLoading(true);
    const { supabase } = await import("@/integrations/supabase/client");
    const { error } = await supabase.functions.invoke("submit-lead", {
      body: {
        ...parsed.data, service, property, urgency, answers: branchAnswers, source,
        answers_readable: branchQuestions
          .filter((q) => branchAnswers[q.id])
          .map((q) => ({
            question: q.title,
            answer: q.choices.find((c) => c.value === branchAnswers[q.id])?.label || branchAnswers[q.id],
          })),
      },
    });
    setLoading(false);
    if (error) {
      console.error(error);
      toast.error("Couldn't submit. Please call us instead.");
      return;
    }
    setCalculating(true);
    setTimeout(() => {
      setCalculating(false);
      setDone(true);
    }, 1800);
  };

  if (calculating) {
    const stages = [
      { label: "Details received", sub: "Your info is in" },
      { label: "Calculating estimate", sub: "Matching to job pricing" },
      { label: "Ready", sub: "Almost there" },
    ];
    return (
      <div className="py-10 animate-fade-in">
        <div className="flex flex-col items-center text-center mb-8">
          <div className="relative h-16 w-16 mb-4">
            <div className="absolute inset-0 rounded-full border-4 border-accent/20" />
            <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-accent animate-spin" />
          </div>
          <h3 className="mb-1">Calculating your estimate…</h3>
          <p className="text-sm text-muted-foreground">Crunching the numbers based on your job details.</p>
        </div>
        <ol className="space-y-3 max-w-sm mx-auto">
          {stages.map((s, i) => (
            <li
              key={s.label}
              className="flex items-start gap-3 animate-fade-in"
              style={{ animationDelay: `${i * 400}ms`, animationFillMode: "both" }}
            >
              <span
                className="mt-0.5 h-6 w-6 rounded-full bg-accent text-accent-foreground flex items-center justify-center shrink-0 animate-scale-in"
                style={{ animationDelay: `${i * 400}ms`, animationFillMode: "both" }}
              >
                <Check className="h-3.5 w-3.5" />
              </span>
              <div className="text-left">
                <p className="text-sm font-medium text-foreground leading-tight">{s.label}</p>
                <p className="text-xs text-muted-foreground">{s.sub}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  if (done) {
    const est = calcEstimate(service, branchAnswers, property, urgency);
    return (
      <div className="py-2 animate-fade-in">
        <div className="text-center mb-5">
          <div className="h-14 w-14 rounded-full bg-success/10 text-success mx-auto flex items-center justify-center mb-4 animate-scale-in">
            <Check className="h-7 w-7" />
          </div>
          <h3 className="mb-2">Here's your estimate</h3>
          <p className="text-muted-foreground text-sm">Based on your answers — confirmed in writing before any work starts.</p>
        </div>

        {est && (
          <div className="rounded-2xl border-2 border-accent/30 bg-accent/5 p-6 text-center mb-5">
            <p className="text-xs uppercase tracking-wide text-muted-foreground mb-1">Estimated price range</p>
            <p className="text-3xl sm:text-4xl font-bold text-accent">
              ${est.low.toLocaleString()} – ${est.high.toLocaleString()}
            </p>
            <p className="text-sm text-muted-foreground mt-2">{est.label} · {property}{urgency === "emergency" ? " · after-hours callout included" : ""}</p>
            <p className="text-xs text-muted-foreground/90 mt-4 pt-3 border-t border-accent/20 leading-relaxed">
              <strong className="text-foreground">This is an estimate, not a final quote.</strong> Actual pricing depends on on-site conditions. A licensed plumber will inspect the job and confirm a <strong className="text-foreground">fixed price in writing before any work starts</strong> — you're never charged more than agreed.
            </p>
          </div>
        )}

        <div className="rounded-xl bg-muted/40 p-4 text-sm text-muted-foreground mb-5 flex gap-3">
          <ShieldCheck className="h-5 w-5 text-accent shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-foreground mb-1">No surprises guarantee</p>
            We've sent a copy to {details.email}. A licensed plumber will call you shortly to confirm a fixed price before any work starts. You're under no obligation.
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <Button asChild size="lg" className="w-full bg-accent hover:bg-accent/90">
            <a href={`tel:${SITE.phone.replace(/\s/g, "")}`}><Phone className="mr-2 h-4 w-4" />Call {SITE.phoneDisplay}</a>
          </Button>
          <Button
            type="button"
            size="lg"
            variant="outline"
            className="w-full"
            onClick={() => downloadEstimatePdf({ est, service, property, urgency, answers: branchAnswers, details })}
          >
            <Download className="mr-2 h-4 w-4" />Download PDF
          </Button>
        </div>
      </div>
    );
  }

  const renderStep = () => {
    if (step === 0) {
      return (
        <div>
          <h3 className="text-lg mb-4">What's the problem?</h3>
          <div className="grid sm:grid-cols-2 gap-2">
            {SERVICES.map((p) => (
              <button key={p.value} type="button"
                onClick={() => { setService(p.value); setBranchAnswers({}); setTimeout(next, 150); }}
                className={`p-3 rounded-lg border-2 text-left text-sm font-medium transition-all ${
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
          <h3 className="text-lg mb-4">{q.title}</h3>
          <div className="grid sm:grid-cols-2 gap-2">
            {q.choices.map((c) => (
              <button key={c.value} type="button"
                onClick={() => { setBranchAnswers({ ...branchAnswers, [q.id]: c.value }); setTimeout(next, 150); }}
                className={`p-3 rounded-lg border-2 text-left text-sm font-medium transition-all ${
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
          <h3 className="text-lg mb-4">What kind of property?</h3>
          <div className="grid sm:grid-cols-2 gap-2">
            {PROPERTY.map((p) => (
              <button key={p.value} type="button"
                onClick={() => { setProperty(p.value); setTimeout(next, 150); }}
                className={`p-3 rounded-lg border-2 text-left text-sm font-medium transition-all ${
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
          <h3 className="text-lg mb-4">How urgent is it?</h3>
          <div className="space-y-2">
            {URGENCY.map((u) => (
              <button key={u.value} type="button"
                onClick={() => { setUrgency(u.value); setTimeout(next, 150); }}
                className={`w-full p-3 rounded-lg border-2 text-left text-sm font-medium transition-all ${
                  urgency === u.value ? "border-accent bg-accent/5 text-accent" : "border-border hover:border-accent/50"
                }`}>{u.label}</button>
            ))}
          </div>
        </div>
      );
    }
    return (
      <div>
        <h3 className="text-lg mb-4">Where do we send the quote?</h3>
        <div className="grid sm:grid-cols-2 gap-3">
          <div><Label htmlFor="ef-name">Name *</Label><Input id="ef-name" value={details.name} onChange={(e) => setDetails({ ...details, name: e.target.value })} /></div>
          <div><Label htmlFor="ef-phone">Phone *</Label><Input id="ef-phone" value={details.phone} onChange={(e) => setDetails({ ...details, phone: e.target.value })} /></div>
          <div><Label htmlFor="ef-email">Email *</Label><Input id="ef-email" type="email" value={details.email} onChange={(e) => setDetails({ ...details, email: e.target.value })} /></div>
          <div><Label htmlFor="ef-suburb">Suburb *</Label><Input id="ef-suburb" value={details.suburb} onChange={(e) => setDetails({ ...details, suburb: e.target.value })} /></div>
        </div>
        <div className="mt-3">
          <Label htmlFor="ef-message">Anything else? (optional)</Label>
          <Textarea id="ef-message" rows={3} value={details.message} onChange={(e) => setDetails({ ...details, message: e.target.value })} placeholder="Photos help — mention if you can text/email any." />
        </div>
        <Button onClick={submit} disabled={loading} size="lg" className="w-full mt-5 bg-accent hover:bg-accent/90">
          {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
          Show my instant estimate
        </Button>
      </div>
    );
  };

  const progressLabel = step === 0 ? "Problem"
    : step < propertyStep ? "Details"
    : step === propertyStep ? "Property"
    : step === urgencyStep ? "Urgency"
    : "Contact";

  const isCompact = variant === "compact";

  return (
    <div className={isCompact ? "" : "max-w-2xl mx-auto"}>
      <div className="mb-5">
        <div className="flex justify-between text-xs text-muted-foreground mb-2">
          <span className="font-semibold text-accent">{progressLabel}</span>
          <span>Step {step + 1} of {totalSteps}</span>
        </div>
        <div className="h-1.5 bg-border rounded-full overflow-hidden">
          <div className="h-full bg-accent transition-all" style={{ width: `${((step + 1) / totalSteps) * 100}%` }} />
        </div>
      </div>

      <div className={isCompact ? "" : "bg-card border border-border rounded-2xl shadow-[var(--shadow-elevated)] p-6 sm:p-8"}>
        {renderStep()}

        <div className="flex justify-between mt-5 pt-4 border-t border-border">
          <Button variant="ghost" size="sm" onClick={back} disabled={step === 0}><ArrowLeft className="mr-1 h-4 w-4" />Back</Button>
          <span className="text-xs text-muted-foreground self-center">No obligation · Fixed price confirmed before any work</span>
        </div>
      </div>

      {!isCompact && (
        <p className="text-center text-sm text-muted-foreground mt-6">
          Prefer to talk? <Link to="/contact" className="text-accent hover:underline">Contact page</Link> or call <a className="text-accent hover:underline" href={`tel:${SITE.phone.replace(/\s/g, "")}`}>{SITE.phoneDisplay}</a>.
        </p>
      )}
    </div>
  );
};
