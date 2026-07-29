// Learning Centre taxonomy + curated non-blog entries.
// Blog posts (static + AI-published) are merged in at runtime by the hub page.

export const LC_TOPICS = [
  "Emergency & Urgent",
  "Blocked Drains",
  "Leaks & Burst Pipes",
  "Gas & Hot Water",
  "Cost & Pricing",
  "Choosing a Plumber",
] as const;
export type LCTopic = (typeof LC_TOPICS)[number];

export const LC_TYPES = ["Article", "Service guide", "Pricing", "FAQ"] as const;
export type LCType = (typeof LC_TYPES)[number];

export const LC_AUDIENCES = ["Homeowners", "Renters", "Property managers", "Business"] as const;
export type LCAudience = (typeof LC_AUDIENCES)[number];

export type LCTagSet = { topic: LCTopic; type: LCType; audiences: LCAudience[] };

// Service + landing pages surfaced inside the hub
export const LC_PAGES: { id: string; title: string; description: string; href: string; tags: LCTagSet }[] = [
  {
    id: "emergency-melbourne",
    title: "Emergency plumber Melbourne — what to do first",
    description: "Step-by-step actions for burst pipes, sewer overflows and gas smells while you wait for a plumber.",
    href: "/emergency-plumber-melbourne",
    tags: { topic: "Emergency & Urgent", type: "Service guide", audiences: ["Homeowners", "Renters", "Property managers"] },
  },
  {
    id: "24-hour",
    title: "24-hour plumber Melbourne — after-hours explained",
    description: "How after-hours call-outs work, what they cost, and when it's cheaper to wait until morning.",
    href: "/24-hour-plumber-melbourne",
    tags: { topic: "Emergency & Urgent", type: "Service guide", audiences: ["Homeowners", "Business"] },
  },
  {
    id: "pricing",
    title: "Plumbing prices Melbourne — call-out fees & typical job costs",
    description: "Our three call-out tiers plus indicative pricing for drains, taps, toilets, gas and leak detection.",
    href: "/pricing",
    tags: { topic: "Cost & Pricing", type: "Pricing", audiences: ["Homeowners", "Property managers", "Business"] },
  },
  {
    id: "estimate",
    title: "60-second instant estimate",
    description: "Answer a few questions and get an indicative price range for your job before you book.",
    href: "/estimate",
    tags: { topic: "Cost & Pricing", type: "Pricing", audiences: ["Homeowners", "Renters"] },
  },
  {
    id: "blocked-drains",
    title: "Blocked drains — causes, clearing methods and prevention",
    description: "Jetting, electric eel and CCTV: how blockages are cleared and how to stop them coming back.",
    href: "/services/blocked-drains",
    tags: { topic: "Blocked Drains", type: "Service guide", audiences: ["Homeowners", "Property managers"] },
  },
  {
    id: "cctv",
    title: "CCTV drain inspections — what the camera actually shows",
    description: "When a camera survey is worth it, what you get in the report, and how it prevents repeat blockages.",
    href: "/services/cctv-drain-inspections",
    tags: { topic: "Blocked Drains", type: "Service guide", audiences: ["Homeowners", "Property managers"] },
  },
  {
    id: "relining",
    title: "Drain relining vs excavation",
    description: "No-dig pipe repair compared with digging up the yard — cost, disruption and lifespan.",
    href: "/services/drain-relining",
    tags: { topic: "Blocked Drains", type: "Service guide", audiences: ["Homeowners", "Business"] },
  },
  {
    id: "burst-pipes",
    title: "Burst pipes — emergency response guide",
    description: "How to isolate the water, limit damage and what a permanent repair involves.",
    href: "/services/burst-pipes",
    tags: { topic: "Leaks & Burst Pipes", type: "Service guide", audiences: ["Homeowners", "Renters"] },
  },
  {
    id: "leak-detection",
    title: "Hidden leak detection — thermal and acoustic",
    description: "How leaks under slabs and inside walls are located without demolishing your home.",
    href: "/services/leak-detection",
    tags: { topic: "Leaks & Burst Pipes", type: "Service guide", audiences: ["Homeowners", "Business"] },
  },
  {
    id: "taps-toilets",
    title: "Leaking taps and running toilets",
    description: "What causes drips and phantom flushes, and what a proper repair costs.",
    href: "/services/leaking-taps-toilets",
    tags: { topic: "Leaks & Burst Pipes", type: "Service guide", audiences: ["Homeowners", "Renters"] },
  },
  {
    id: "gas-repairs",
    title: "Gas leaks and appliance faults",
    description: "Warning signs of a gas leak, what to do immediately, and how certified repairs work.",
    href: "/services/gas-repairs",
    tags: { topic: "Gas & Hot Water", type: "Service guide", audiences: ["Homeowners", "Business"] },
  },
  {
    id: "gas-installations",
    title: "Gas installations — cooktops, hot water and BBQ points",
    description: "New gas lines and appliance installs, compliance certificates and what's involved.",
    href: "/services/gas-installations",
    tags: { topic: "Gas & Hot Water", type: "Service guide", audiences: ["Homeowners", "Business"] },
  },
  {
    id: "property-managers",
    title: "Plumbing for property managers & owners corporations",
    description: "Same-day attendance, detailed reports and photo documentation for agencies and OCs.",
    href: "/property-managers",
    tags: { topic: "Choosing a Plumber", type: "Service guide", audiences: ["Property managers", "Business"] },
  },
  {
    id: "areas",
    title: "Suburbs we service across Melbourne's east",
    description: "Local plumbing information, response times and common issues suburb by suburb.",
    href: "/areas",
    tags: { topic: "Choosing a Plumber", type: "Article", audiences: ["Homeowners", "Property managers"] },
  },
  {
    id: "reviews",
    title: "What Melbourne customers say about us",
    description: "Verified reviews from homeowners and agencies across the eastern suburbs.",
    href: "/reviews",
    tags: { topic: "Choosing a Plumber", type: "Article", audiences: ["Homeowners", "Property managers"] },
  },
  {
    id: "about",
    title: "About J.O. Plumbing — licensed, local, family-run",
    description: "Who turns up at your door, our licensing and our workmanship guarantee.",
    href: "/about",
    tags: { topic: "Choosing a Plumber", type: "Article", audiences: ["Homeowners", "Business"] },
  },
];

// Quick answers rendered as FAQ cards (expand in place)
export const LC_FAQS: { q: string; a: string; tags: LCTagSet }[] = [
  {
    q: "How much is a plumber call-out fee in Melbourne?",
    a: "Our standard weekday call-out (Mon–Fri 7am–5pm) is $55 and includes a site inspection. Weekends (Sat & Sun 7am–5pm) are $185, and after 5pm weekdays and weekends is $275. Only the $55 weekday call-out is deducted from the final invoice if you proceed with repairs.",
    tags: { topic: "Cost & Pricing", type: "FAQ", audiences: ["Homeowners", "Renters", "Property managers"] },
  },
  {
    q: "How fast can you get to me in an emergency?",
    a: "For burst pipes, sewer overflows and gas leaks across Melbourne's eastern suburbs we aim to be on site the same day, and usually within a couple of hours. Call us and we'll tell you honestly when we can arrive.",
    tags: { topic: "Emergency & Urgent", type: "FAQ", audiences: ["Homeowners", "Renters", "Business"] },
  },
  {
    q: "What should I do before the plumber arrives for a burst pipe?",
    a: "Turn off the water at the meter, switch off electricity to any affected area, move valuables away from the water, and open a low tap to drain the remaining pressure. Then take photos for insurance.",
    tags: { topic: "Leaks & Burst Pipes", type: "FAQ", audiences: ["Homeowners", "Renters"] },
  },
  {
    q: "Why does my drain keep blocking?",
    a: "Repeat blockages almost always mean a structural cause — tree roots, a collapsed section, or a sag in the line. A CCTV inspection shows exactly what's happening so it can be fixed once rather than cleared every few months.",
    tags: { topic: "Blocked Drains", type: "FAQ", audiences: ["Homeowners", "Property managers"] },
  },
  {
    q: "I can smell gas — what now?",
    a: "Don't switch anything electrical on or off. Open windows, turn the gas off at the meter if it's safe to reach, get everyone outside, then call us. Gas work must be done by a licensed gas fitter.",
    tags: { topic: "Gas & Hot Water", type: "FAQ", audiences: ["Homeowners", "Renters", "Business"] },
  },
  {
    q: "Are you licensed and insured?",
    a: "Yes. We're fully licensed Victorian plumbers and gas fitters with public liability insurance, and every job is backed by our workmanship guarantee.",
    tags: { topic: "Choosing a Plumber", type: "FAQ", audiences: ["Homeowners", "Property managers", "Business"] },
  },
];

// Ordered ids for the "Start here" strip
export const START_HERE_IDS = ["pricing", "emergency-melbourne", "blocked-drains", "24-hour"];
