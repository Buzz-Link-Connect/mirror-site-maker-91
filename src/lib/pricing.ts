// Estimate price ranges shown on /pricing and reused on suburb pages, so a
// figure is only ever written once.
//
// All figures below are estimate ranges based on the Victorian / Melbourne metro
// plumbing market average (verified Apr 2026 — sources: independent Australian
// trade pricing aggregators + ServiceSeeking VIC). Final price is always
// confirmed in a fixed written quote on site, before any work starts.
export const COMMON = [
  { job: "Tap washer replacement", price: "$130 – $250", note: "Single tap, accessible · VIC market average" },
  { job: "Toilet cistern repair", price: "$180 – $370", note: "For standard toilet — concealed/wall-hung cisterns cost more · Inlet/outlet valve, flush mech · VIC market average" },
  { job: "Blocked drain (standard)", price: "$250 – $420", note: "Single fixture, electric eel or hand-snake · VIC market average" },
  { job: "Drain jetting + CCTV", price: "$370 – $945", note: "Mainline blockage with HD camera survey · VIC market average" },
  { job: "Hot water service repair", price: "$180 – $550", note: "Element, thermostat or valve · VIC market average" },
  { job: "Hot water unit replacement", price: "$1,900 – $4,800", note: "Gas storage / electric / continuous flow — heat pump up to ~$6,300 · VIC average" },
  { job: "Gas appliance connection", price: "$160 – $420", note: "Per gas point — cooktop, heater, BBQ · certificate included · VIC average" },
  { job: "Dishwasher install", price: "$220 – $380", note: "Standard kitchen, isolation tap fitted" },
  { job: "Leak detection (non-invasive)", price: "$330 – $660", note: "Thermal & acoustic, no wall damage · VIC market average" },
  { job: "Toilet suite replacement", price: "$420 – $945", note: "Like-for-like supply + install · VIC market average" },
  { job: "Burst pipe repair", price: "$210 – $840", note: "Standard repair (excludes major wall/floor reinstatement) · VIC average" },
  { job: "Drain relining (no-dig)", price: "$2,500 – $8,000", note: "Per section · vs $6,000–$15,000+ for excavation · VIC average" },
];

// The jobs shown in the "Plumbing prices in {Suburb}" section — the only
// price list on a suburb page.
const SUBURB_JOBS = [
  "Blocked drain (standard)",
  "Drain jetting + CCTV",
  "Hot water service repair",
  "Hot water unit replacement",
  "Toilet suite replacement",
  "Leak detection (non-invasive)",
  "Burst pipe repair",
];
export const SUBURB_PRICE_JOBS = COMMON.filter((c) => SUBURB_JOBS.includes(c.job));
