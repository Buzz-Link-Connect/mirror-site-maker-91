import { useState } from "react";
import { z } from "zod";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, Loader2, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Seo } from "@/components/Seo";
import { SITE } from "@/lib/site";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const PROBLEMS = ["Blocked drain", "Hot water", "Burst pipe", "Leak detection", "Toilet repair", "Gas fitting", "Tap repair", "Other"];
const PROPERTY = ["House", "Apartment / Unit", "Townhouse", "Commercial", "Strata"];
const URGENCY = [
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
  const [step, setStep] = useState(0);
  const [data, setData] = useState({
    problem: "", property: "", urgency: "",
    name: "", email: "", phone: "", suburb: "", message: "",
  });
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const next = () => setStep((s) => s + 1);
  const back = () => setStep((s) => Math.max(0, s - 1));

  const submit = async () => {
    const parsed = detailsSchema.safeParse(data);
    if (!parsed.success) { toast.error(parsed.error.issues[0].message); return; }
    setLoading(true);
    const summary = `Problem: ${data.problem}\nProperty: ${data.property}\nUrgency: ${data.urgency}\n\n${data.message || ""}`.trim();
    const { error } = await supabase.from("contact_enquiries").insert({
      name: parsed.data.name, email: parsed.data.email, phone: parsed.data.phone,
      suburb: parsed.data.suburb, service: data.problem, message: summary, source: "estimate-funnel",
    });
    setLoading(false);
    if (error) { toast.error("Couldn't submit. Please call us instead."); return; }
    setDone(true);
  };

  if (done) {
    return (
      <>
        <Seo title="Estimate received | JO Plumbing" description="Thanks — your estimate request has been received." path="/estimate" />
        <section className="section">
          <div className="container-prose max-w-xl text-center">
            <div className="h-16 w-16 rounded-full bg-success/10 text-success mx-auto flex items-center justify-center mb-6">
              <Check className="h-8 w-8" />
            </div>
            <h1 className="mb-4">Got it — we're on the way</h1>
            <p className="text-muted-foreground text-lg mb-8">
              We've received your request and a licensed plumber will be in touch within minutes during business hours. For emergencies right now, please call.
            </p>
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90">
              <a href={`tel:${SITE.phone.replace(/\s/g,"")}`}><Phone className="mr-2 h-4 w-4" />Call {SITE.phoneDisplay}</a>
            </Button>
          </div>
        </section>
      </>
    );
  }

  const steps = ["Problem", "Property", "Urgency", "Details"];
  const canNext =
    (step === 0 && data.problem) ||
    (step === 1 && data.property) ||
    (step === 2 && data.urgency);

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
            <p className="eyebrow">Instant estimate</p>
            <h1 className="mb-3">Get your plumbing estimate</h1>
            <p className="text-muted-foreground">Takes 30 seconds. No obligation.</p>
          </div>

          {/* Progress */}
          <div className="flex gap-2 mb-8">
            {steps.map((label, i) => (
              <div key={label} className="flex-1">
                <div className={`h-1.5 rounded-full ${i <= step ? "bg-accent" : "bg-border"}`} />
                <p className={`text-xs mt-2 text-center ${i <= step ? "text-accent font-semibold" : "text-muted-foreground"}`}>{label}</p>
              </div>
            ))}
          </div>

          <div className="bg-card border border-border rounded-2xl shadow-[var(--shadow-elevated)] p-6 sm:p-8">
            {step === 0 && (
              <div>
                <h2 className="text-xl mb-5">What's the problem?</h2>
                <div className="grid sm:grid-cols-2 gap-2">
                  {PROBLEMS.map((p) => (
                    <button key={p} type="button" onClick={() => { setData({ ...data, problem: p }); setTimeout(next, 150); }}
                      className={`p-4 rounded-lg border-2 text-left text-sm font-medium transition-all ${
                        data.problem === p ? "border-accent bg-accent/5 text-accent" : "border-border hover:border-accent/50"
                      }`}>{p}</button>
                  ))}
                </div>
              </div>
            )}

            {step === 1 && (
              <div>
                <h2 className="text-xl mb-5">What kind of property?</h2>
                <div className="grid sm:grid-cols-2 gap-2">
                  {PROPERTY.map((p) => (
                    <button key={p} type="button" onClick={() => { setData({ ...data, property: p }); setTimeout(next, 150); }}
                      className={`p-4 rounded-lg border-2 text-left text-sm font-medium transition-all ${
                        data.property === p ? "border-accent bg-accent/5 text-accent" : "border-border hover:border-accent/50"
                      }`}>{p}</button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h2 className="text-xl mb-5">How urgent is it?</h2>
                <div className="space-y-2">
                  {URGENCY.map((u) => (
                    <button key={u.value} type="button" onClick={() => { setData({ ...data, urgency: u.value }); setTimeout(next, 150); }}
                      className={`w-full p-4 rounded-lg border-2 text-left text-sm font-medium transition-all ${
                        data.urgency === u.value ? "border-accent bg-accent/5 text-accent" : "border-border hover:border-accent/50"
                      }`}>{u.label}</button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <h2 className="text-xl mb-5">Where do we send the quote?</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div><Label htmlFor="name">Name *</Label><Input id="name" value={data.name} onChange={(e) => setData({ ...data, name: e.target.value })} /></div>
                  <div><Label htmlFor="phone">Phone *</Label><Input id="phone" value={data.phone} onChange={(e) => setData({ ...data, phone: e.target.value })} /></div>
                  <div><Label htmlFor="email">Email *</Label><Input id="email" type="email" value={data.email} onChange={(e) => setData({ ...data, email: e.target.value })} /></div>
                  <div><Label htmlFor="suburb">Suburb *</Label><Input id="suburb" value={data.suburb} onChange={(e) => setData({ ...data, suburb: e.target.value })} /></div>
                </div>
                <div className="mt-4">
                  <Label htmlFor="message">Anything else? (optional)</Label>
                  <Textarea id="message" rows={3} value={data.message} onChange={(e) => setData({ ...data, message: e.target.value })} placeholder="Photos help — mention if you can text/email any." />
                </div>
                <Button onClick={submit} disabled={loading} size="lg" className="w-full mt-6 bg-accent hover:bg-accent/90">
                  {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                  Send my estimate request
                </Button>
              </div>
            )}

            <div className="flex justify-between mt-6 pt-4 border-t border-border">
              <Button variant="ghost" onClick={back} disabled={step === 0}><ArrowLeft className="mr-1 h-4 w-4" />Back</Button>
              {step < 3 && <Button onClick={next} disabled={!canNext}>Next<ArrowRight className="ml-1 h-4 w-4" /></Button>}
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
