import { Link } from "@/lib/router-compat";
import { Mail, MapPin, Clock, Phone } from "lucide-react";
import { SITE, SERVICES, SUBURBS, SE_REGION, SE_SUBURBS } from "@/lib/site";
import { slugify } from "@/lib/slug";
import { TIPS_BLOG_URL, TIPS_BLOG_TITLE } from "@/lib/plumbingTips";

export const Footer = () => (
  <footer className="bg-primary text-primary-foreground mt-16 pb-20 lg:pb-0">
    <div className="container-prose py-16 grid gap-10 md:grid-cols-4">
      <div>
        <h3 className="text-primary-foreground text-lg mb-3">{SITE.name}</h3>
        <p className="text-sm text-primary-foreground/80 mb-4">
          Licensed Melbourne plumbers delivering fast, reliable service 24 hours a day, 7 days a week across Melbourne's eastern suburbs.
        </p>
        <Link to="/estimate" className="inline-block px-4 py-2 bg-accent text-accent-foreground rounded-md text-sm font-semibold hover:bg-accent/90">60-sec instant estimate</Link>
        <h4 className="text-primary-foreground text-sm font-semibold uppercase tracking-wider mt-8 mb-3">Resources</h4>
        <ul className="space-y-2 text-sm text-primary-foreground/80">
          <li><a href={TIPS_BLOG_URL} className="hover:text-accent-bright">{TIPS_BLOG_TITLE}</a></li>
        </ul>
      </div>
      <div>
        <h4 className="text-primary-foreground text-sm font-semibold uppercase tracking-wider mb-3">Services</h4>
        <ul className="space-y-2 text-sm text-primary-foreground/80">
          {SERVICES.map((s) => (
            <li key={s.slug}><Link to={`/services/${s.slug}`} className="hover:text-accent-bright">{s.title}</Link></li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="text-primary-foreground text-sm font-semibold uppercase tracking-wider mb-3">Service Areas</h4>
        <ul className="grid grid-cols-2 gap-x-3 gap-y-1 text-sm text-primary-foreground/80">
          {SUBURBS.slice(0, 12).map((s) => (
            <li key={s}><Link to={`/areas/${slugify(s)}`} className="hover:text-accent-bright">{s}</Link></li>
          ))}
        </ul>
        <h4 className="text-primary-foreground text-sm font-semibold uppercase tracking-wider mt-5 mb-3">{SE_REGION}</h4>
        <ul className="grid grid-cols-2 gap-x-3 gap-y-1 text-sm text-primary-foreground/80">
          {SE_SUBURBS.map((s) => (
            <li key={s}><Link to={`/areas/${slugify(s)}`} className="hover:text-accent-bright">{s}</Link></li>
          ))}
        </ul>
        <Link to="/areas" className="text-sm text-accent-bright mt-3 inline-block hover:underline">View all areas →</Link>
      </div>
      <div>
        <h4 className="text-primary-foreground text-sm font-semibold uppercase tracking-wider mb-3">Contact</h4>
        <ul className="space-y-3 text-sm text-primary-foreground/80">
          <li className="flex items-start gap-2"><Phone className="h-4 w-4 mt-0.5 text-accent-bright" /><a href={`tel:${SITE.phone.replace(/\s/g,"")}`} className="hover:text-accent-bright">{SITE.phoneDisplay}</a></li>
          <li className="flex items-start gap-2"><Mail className="h-4 w-4 mt-0.5 text-accent-bright" /><a href={`mailto:${SITE.email}`} className="hover:text-accent-bright">{SITE.email}</a></li>
          <li className="flex items-start gap-2"><Clock className="h-4 w-4 mt-0.5 text-accent-bright" />{SITE.hours}</li>
          <li className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 text-accent-bright" />{SITE.region}</li>
        </ul>
        <ul className="mt-4 space-y-1 text-sm text-primary-foreground/80">
          <li><Link to="/about" className="hover:text-accent-bright">About us</Link></li>
          <li><Link to="/property-managers" className="hover:text-accent-bright">Property managers & OC</Link></li>
          <li><Link to="/trusted-partners" className="hover:text-accent-bright">Trusted partners</Link></li>
          <li><Link to="/pricing" className="hover:text-accent-bright">Pricing guide</Link></li>
          <li><Link to="/reviews" className="hover:text-accent-bright">Reviews</Link></li>
          <li><Link to="/learning-centre" className="hover:text-accent-bright">Learning Centre</Link></li>
        </ul>
      </div>
    </div>
    <div className="border-t border-primary-foreground/20">
      <div className="container-prose py-6 flex flex-col sm:flex-row justify-between items-center text-xs text-primary-foreground/90">
        <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
        <p>Licensed plumbers · Fully insured · VIC</p>
      </div>
    </div>
  </footer>
);
