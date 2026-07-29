// Server-rendered SEO copy for each /services/* page.
// Kept in a plain data module so route `head()` can emit it in the SSR HTML.
export const SERVICE_SEO: Record<string, { title: string; description: string }> = {
  "blocked-drains": {
    title: "Blocked Drains Melbourne | Same-Day Drain Clearing | JO Plumbing",
    description:
      "Honest pricing, same-day blocked drain clearing across Melbourne's eastern suburbs. CCTV-verified results so the blockage doesn't come back next month.",
  },
  "cctv-drain-inspections": {
    title: "CCTV Drain Inspection Melbourne | JO Plumbing",
    description:
      "HD CCTV drain camera surveys for property buyers, insurance claims and recurring blockages. Recorded footage you keep — and an honest verdict, not an upsell.",
  },
  "drain-relining": {
    title: "Drain Relining Melbourne | No-Dig Pipe Repair | JO Plumbing",
    description:
      "No-dig drain relining vs. excavation in Melbourne — honest comparison, real costs, 50-year warranty. Find out whether relining is the right fix for your pipe.",
  },
  "burst-pipes": {
    title: "Burst Pipe Repair Melbourne | 24/7 Emergency Plumber | JO Plumbing",
    description:
      "Burst pipe in Melbourne? Step-by-step what to do right now, fair after-hours pricing, and how we repair properly — not patch — so it doesn't fail again.",
  },
  "leak-detection": {
    title: "Leak Detection Melbourne | Hidden Leak Finders | JO Plumbing",
    description:
      "Hidden leak in a wall, slab or shower? Non-invasive thermal & acoustic leak detection in Melbourne. Find it before it costs you a renovation.",
  },
  "gas-repairs": {
    title: "Gas Repairs Melbourne | Leaks & Appliances | JO Plumbing",
    description:
      "Smell gas? What to do right now. Licensed Victorian gas fitters for leaks, cooktops, ovens, heaters & hot water. Compliance certificate every job.",
  },
  "gas-installations": {
    title: "Gas Installations Melbourne | Cooktops, Hot Water, BBQs | JO Plumbing",
    description:
      "Planning a new gas cooktop, hot water unit or outdoor BBQ? Real Melbourne pricing, what's involved, and why a compliant install protects your home and insurance.",
  },
  "leaking-taps-toilets": {
    title: "Leaking Tap & Toilet Repairs Melbourne | Same-Day Service | JO Plumbing",
    description:
      "A dripping tap wastes 20,000L a year; a running toilet doubles your water bill. Real Melbourne prices, repair vs. replace advice, fixed quote in writing.",
  },
};
