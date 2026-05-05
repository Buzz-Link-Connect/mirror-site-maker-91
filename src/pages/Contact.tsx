import { useState } from "react";
import { z } from "zod";
import { Mail, Phone, Clock, MapPin, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Seo } from "@/components/Seo";
import { SITE, SERVICES } from "@/lib/site";
import { supabase } from "@/integrations/supabase/client";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  suburb: z.string().trim().max(100).optional().or(z.literal("")),
  service: z.string().trim().max(100).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Please tell us a little more").max(2000),
});

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", suburb: "", service: "", message: "" });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }
    setLoading(true);
    const { error } = await supabase.from("contact_enquiries").insert({
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone || null,
      suburb: parsed.data.suburb || null,
      service: parsed.data.service || null,
      message: parsed.data.message,
      source: "website",
    });
    setLoading(false);
    if (error) {
      toast.error("Couldn't send your message. Please call us instead.");
      return;
    }
    toast.success("Thanks! We'll be in touch shortly.");
    setForm({ name: "", email: "", phone: "", suburb: "", service: "", message: "" });
  };

  return (
    <>
      <Seo
        title="Contact JO Plumbing Melbourne | Get a Quote 24/7"
        description="Get in touch with JO Plumbing. Call 24/7 for emergencies or request a free quote online. Servicing Melbourne's eastern suburbs."
        path="/contact"
      />
      <section className="bg-[image:var(--gradient-hero)] text-primary-foreground">
        <div className="container-prose py-20 md:py-28">
          <p className="eyebrow text-accent">Contact us</p>
          <h1 className="text-primary-foreground max-w-3xl mb-4">Get in touch — we're here 24/7</h1>
          <p className="text-lg text-primary-foreground/85 max-w-2xl">
            Call now for emergency plumbing or send us a quick message and we'll get back to you fast.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-prose grid lg:grid-cols-[1fr_1.2fr] gap-12">
          <div>
            <h2 className="mb-6">Talk to a plumber</h2>
            <ul className="space-y-5 mb-8">
              <li className="flex gap-4">
                <div className="h-11 w-11 rounded-lg bg-accent/10 text-accent flex items-center justify-center flex-shrink-0"><Phone className="h-5 w-5" /></div>
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <a href={`tel:${SITE.phone.replace(/\s/g,"")}`} className="text-lg font-semibold text-primary hover:text-accent">{SITE.phoneDisplay}</a>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="h-11 w-11 rounded-lg bg-accent/10 text-accent flex items-center justify-center flex-shrink-0"><Mail className="h-5 w-5" /></div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <a href={`mailto:${SITE.email}`} className="text-lg font-semibold text-primary hover:text-accent">{SITE.email}</a>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="h-11 w-11 rounded-lg bg-accent/10 text-accent flex items-center justify-center flex-shrink-0"><Clock className="h-5 w-5" /></div>
                <div>
                  <p className="text-sm text-muted-foreground">Hours</p>
                  <p className="text-lg font-semibold text-primary">{SITE.hours}</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="h-11 w-11 rounded-lg bg-accent/10 text-accent flex items-center justify-center flex-shrink-0"><MapPin className="h-5 w-5" /></div>
                <div>
                  <p className="text-sm text-muted-foreground">Service area</p>
                  <p className="text-lg font-semibold text-primary">{SITE.region}</p>
                </div>
              </li>
            </ul>
          </div>

          <form onSubmit={onSubmit} className="bg-card p-8 rounded-xl shadow-[var(--shadow-elevated)] border border-border space-y-4">
            <h3 className="mb-2">Request a free quote</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Name *</Label>
                <Input id="name" required maxLength={100} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div>
                <Label htmlFor="email">Email *</Label>
                <Input id="email" type="email" required maxLength={255} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
              <div>
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" maxLength={30} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              </div>
              <div>
                <Label htmlFor="suburb">Suburb</Label>
                <Input id="suburb" maxLength={100} value={form.suburb} onChange={(e) => setForm({ ...form, suburb: e.target.value })} />
              </div>
            </div>
            <div>
              <Label htmlFor="service">Service needed</Label>
              <select
                id="service"
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
                className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="">Select a service…</option>
                {SERVICES.map((s) => <option key={s.slug} value={s.title}>{s.title}</option>)}
              </select>
            </div>
            <div>
              <Label htmlFor="message">Message *</Label>
              <Textarea id="message" required maxLength={2000} rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Briefly describe what you need help with…" />
            </div>
            <Button type="submit" disabled={loading} size="lg" className="w-full bg-accent hover:bg-accent/90">
              {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
              Send enquiry
            </Button>
            <p className="text-xs text-muted-foreground text-center">For emergencies please call us directly on {SITE.phoneDisplay}.</p>
          </form>
        </div>
      </section>
    </>
  );
};

export default Contact;
