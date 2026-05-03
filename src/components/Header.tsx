import { Link, NavLink } from "react-router-dom";
import { Phone, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { SITE, SERVICES } from "@/lib/site";
import logo from "@/assets/logo.png";

const nav = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/areas", label: "Service Areas" },
  { to: "/pricing", label: "Pricing" },
  { to: "/reviews", label: "Reviews" },
  { to: "/blog", label: "Blog" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export const Header = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
      <div className="bg-primary text-primary-foreground text-xs">
        <div className="container-prose flex justify-between items-center h-8">
          <span className="hidden sm:inline">{SITE.hours} · Licensed & insured · Servicing {SITE.region}</span>
          <a href={`mailto:${SITE.email}`} className="hover:text-accent transition-colors">{SITE.email}</a>
        </div>
      </div>
      <div className="container-prose flex items-center justify-between h-20 gap-4">
        <Link
          to="/"
          className="flex items-center flex-shrink-0 bg-primary rounded-xl px-4 py-2.5 shadow-[var(--shadow-cta)] ring-2 ring-accent/30 hover:ring-accent transition-all"
          aria-label={SITE.name}
        >
          <img
            src={logo}
            alt={`${SITE.name} logo`}
            className="h-14 md:h-16 w-auto object-contain"
            width={280}
            height={140}
            loading="eager"
            decoding="async"
          />
        </Link>
        <nav className="hidden xl:flex items-center gap-6" aria-label="Primary">
          {nav.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.to === "/"}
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
            <Link to="/estimate">Get estimate</Link>
          </Button>
          <Button asChild className="hidden sm:inline-flex bg-accent hover:bg-accent/90 shadow-[var(--shadow-cta)]">
            <a href={`tel:${SITE.phone.replace(/\s/g, "")}`}>
              <Phone className="mr-2 h-4 w-4" /> {SITE.phoneDisplay}
            </a>
          </Button>
          <button
            className="xl:hidden p-2 text-primary"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <div className="xl:hidden border-t border-border bg-background max-h-[calc(100vh-7rem)] overflow-y-auto">
          <nav className="container-prose py-4 flex flex-col gap-1" aria-label="Mobile">
            {nav.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `py-2 px-2 rounded-md text-sm font-medium ${isActive ? "bg-secondary text-accent" : "text-foreground hover:bg-secondary"}`
                }
              >
                {n.label}
              </NavLink>
            ))}
            <div className="border-t border-border my-2" />
            <p className="px-2 text-xs uppercase tracking-wider text-muted-foreground mb-1">Services</p>
            {SERVICES.map((s) => (
              <Link key={s.slug} to={`/services/${s.slug}`} onClick={() => setOpen(false)} className="py-2 px-2 text-sm text-muted-foreground hover:text-accent">
                {s.title}
              </Link>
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
