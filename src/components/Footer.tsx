import { Link } from "react-router-dom";
import { Mail, MapPin, Clock, Phone } from "lucide-react";
import { SITE, SERVICES, SUBURBS } from "@/lib/site";

export const Footer = () => (
  <footer className="bg-primary text-primary-foreground mt-16">
    <div className="container-prose py-16 grid gap-10 md:grid-cols-4">
      <div>
        <h3 className="text-primary-foreground text-lg mb-3">{SITE.name}</h3>
        <p className="text-sm text-primary-foreground/80">
          Licensed Sydney plumbers delivering fast, reliable service 24 hours a day, 7 days a week.
        </p>
      </div>
      <div>
        <h4 className="text-primary-foreground text-sm font-semibold uppercase tracking-wider mb-3">Services</h4>
        <ul className="space-y-2 text-sm text-primary-foreground/80">
          {SERVICES.map((s) => (
            <li key={s.slug}><Link to={`/services/${s.slug}`} className="hover:text-accent">{s.title}</Link></li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="text-primary-foreground text-sm font-semibold uppercase tracking-wider mb-3">Service Areas</h4>
        <ul className="grid grid-cols-2 gap-x-3 gap-y-1 text-sm text-primary-foreground/80">
          {SUBURBS.slice(0, 12).map((s) => <li key={s}>{s}</li>)}
        </ul>
        <Link to="/areas" className="text-sm text-accent mt-3 inline-block hover:underline">View all areas →</Link>
      </div>
      <div>
        <h4 className="text-primary-foreground text-sm font-semibold uppercase tracking-wider mb-3">Contact</h4>
        <ul className="space-y-3 text-sm text-primary-foreground/80">
          <li className="flex items-start gap-2"><Phone className="h-4 w-4 mt-0.5 text-accent" /><a href={`tel:${SITE.phone.replace(/\s/g,"")}`} className="hover:text-accent">{SITE.phone}</a></li>
          <li className="flex items-start gap-2"><Mail className="h-4 w-4 mt-0.5 text-accent" /><a href={`mailto:${SITE.email}`} className="hover:text-accent">{SITE.email}</a></li>
          <li className="flex items-start gap-2"><Clock className="h-4 w-4 mt-0.5 text-accent" />{SITE.hours}</li>
          <li className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 text-accent" />{SITE.region}</li>
        </ul>
      </div>
    </div>
    <div className="border-t border-primary-foreground/10">
      <div className="container-prose py-6 flex flex-col sm:flex-row justify-between items-center text-xs text-primary-foreground/60">
        <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
        <p>Licensed plumbers · Fully insured · NSW</p>
      </div>
    </div>
  </footer>
);
