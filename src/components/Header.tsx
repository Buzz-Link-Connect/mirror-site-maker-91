import { Link, NavLink } from "@/lib/router-compat";
import { Phone, Menu, X, ChevronDown } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { SITE, SERVICES } from "@/lib/site";
import logo from "@/assets/logo.webp";

type Item = { to: string; label: string };
type Group = { label: string; items: Item[] };

const servicesItems: Item[] = [
  { to: "/services", label: "All plumbing services" },
  ...SERVICES.map((s) => ({ to: `/services/${s.slug}`, label: s.title })),
];

const learningItems: Item[] = [
  { to: "/learning-centre", label: "Learning Centre — plumbing guides" },
  { to: "/pricing", label: "Pricing guide" },
  { to: "/reviews", label: "Reviews" },
  { to: "/emergency-plumber-melbourne", label: "Emergency plumbing help" },
  { to: "/24-hour-plumber-melbourne", label: "24-hour plumber Melbourne" },
  { to: "/about", label: "About us" },
];

const groups: Group[] = [
  { label: "Services", items: servicesItems },
  { label: "Learning Centre", items: learningItems },
];

const nav: Item[] = [
  { to: "/areas", label: "Service Areas" },
  { to: "/property-managers", label: "Property Managers" },
  { to: "/trusted-partners", label: "Trusted Partners" },
  { to: "/contact", label: "Contact" },
];

export const Header = () => {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);
  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
      <div className="bg-primary text-primary-foreground text-xs">
        <div className="container-prose flex justify-between items-center h-8">
          <span className="hidden sm:inline">{SITE.hours} · Licensed & insured · Servicing {SITE.region}</span>
          <a href={`mailto:${SITE.email}`} className="hover:text-accent-bright transition-colors">{SITE.email}</a>
        </div>
      </div>
      <div className="container-prose flex items-center justify-between h-20 gap-4">
        <Link
          to="/"
          className="flex items-center flex-shrink-0"
          aria-label={SITE.name}
        >
          <img
            src={logo}
            alt={`${SITE.name} logo`}
            className="h-14 md:h-16 w-auto object-contain"
            width={482}
            height={134}
            loading="eager"
            decoding="async"
          />
        </Link>
        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary">
          {groups.map((g) => (
            <div key={g.label} className="group relative">
              <button className="flex items-center gap-1 text-sm font-medium text-foreground hover:text-accent transition-colors">
                {g.label} <ChevronDown className="h-4 w-4" />
              </button>
              <div className="absolute left-0 top-full hidden group-hover:block pt-2 min-w-[270px]">
                <div className="rounded-lg border border-border bg-popover p-2 shadow-lg">
                  {g.items.map((s) => (
                    <NavLink
                      key={s.to}
                      to={s.to}
                      className="block rounded-md px-3 py-2 text-sm text-foreground hover:bg-secondary hover:text-accent"
                    >
                      {s.label}
                    </NavLink>
                  ))}
                </div>
              </div>
            </div>
          ))}
          {nav.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors hover:text-accent ${isActive ? "text-accent" : "text-foreground"}`
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild variant="outline" className="hidden md:inline-flex">
            <Link to="/estimate">60-sec instant estimate</Link>
          </Button>
          <Button asChild className="hidden sm:inline-flex bg-accent hover:bg-accent/90 shadow-[var(--shadow-cta)]">
            <a href={`tel:${SITE.phone.replace(/\s/g, "")}`}>
              <Phone className="mr-2 h-4 w-4" /> {SITE.phoneDisplay}
            </a>
          </Button>
          <button
            className="lg:hidden p-2 text-primary"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <div className="lg:hidden border-t border-border bg-background max-h-[calc(100vh-7rem)] overflow-y-auto">
          <nav className="container-prose py-4 flex flex-col gap-1" aria-label="Mobile">
            <NavLink to="/" end onClick={closeMenu} className="py-2 px-2 rounded-md text-sm font-medium text-foreground hover:bg-secondary">
              Home
            </NavLink>
            {nav.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `py-2 px-2 rounded-md text-sm font-medium ${isActive ? "bg-secondary text-accent" : "text-foreground hover:bg-secondary"}`
                }
              >
                {n.label}
              </NavLink>
            ))}
            {groups.map((g) => (
              <div key={g.label} className="mt-2">
                <div className="border-t border-border mb-2" />
                <p className="px-2 text-xs uppercase tracking-wider text-muted-foreground mb-1">{g.label}</p>
                {g.items.map((s) => (
                  <Link
                    key={s.to}
                    to={s.to}
                    onClick={closeMenu}
                    className="block py-2 px-2 rounded-md text-sm text-foreground hover:bg-secondary hover:text-accent"
                  >
                    {s.label}
                  </Link>
                ))}
              </div>
            ))}
            <Button asChild className="mt-3 bg-accent hover:bg-accent/90">
              <a href={`tel:${SITE.phone.replace(/\s/g, "")}`}><Phone className="mr-2 h-4 w-4" />{SITE.phoneDisplay}</a>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
};
