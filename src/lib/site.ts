export const SITE = {
  name: "JO Plumbing Australia",
  shortName: "JO Plumbing",
  email: "info@joplumbing.com.au",
  phone: "+61 000 000 000",
  phoneDisplay: "Call 24/7",
  url: "https://joplumbing.com.au",
  hours: "Open 24 hours, 7 days a week",
  region: "South East Melbourne, VIC",
  city: "Melbourne",
  state: "VIC",
};

// Services in the order JO Plumbing prioritises them.
// This order drives the header, footer, services page, suburb pages and homepage.
export const SERVICES = [
  { slug: "blocked-drains", title: "Blocked Drains", short: "Same-day clearing for blocked sinks, toilets, sewer and stormwater drains." },
  { slug: "cctv-drain-inspections", title: "CCTV Camera Inspections", short: "HD camera surveys to pinpoint blockages, roots, cracks and pipe damage." },
  { slug: "drain-relining", title: "Drain Relining", short: "No-dig pipe repair — restore broken or root-damaged drains without excavation." },
  { slug: "burst-pipes", title: "Burst Pipes", short: "24/7 emergency response for burst, split or leaking pipes — fast." },
  { slug: "leak-detection", title: "Leak Detection", short: "Non-invasive thermal & acoustic detection to find hidden water leaks." },
  { slug: "gas-repairs", title: "Gas Repairs", short: "Licensed gas leak detection, appliance fault finding and certified repairs." },
  { slug: "gas-installations", title: "Gas Installations", short: "New gas lines, cooktops, hot water units and BBQs — installed and certified." },
  { slug: "leaking-taps-toilets", title: "Leaking Taps & Toilets", short: "Running toilets, dripping taps, leaking cisterns — fixed properly, fast." },
] as const;

// South East Melbourne suburbs
export const SUBURBS = [
  "Dandenong","Berwick","Cranbourne","Pakenham","Narre Warren","Hampton Park",
  "Endeavour Hills","Frankston","Carrum Downs","Seaford","Mornington","Mount Eliza",
  "Glen Waverley","Mulgrave","Wheelers Hill","Springvale","Noble Park","Keysborough",
  "Clayton","Oakleigh","Chadstone","Caulfield","Bentleigh","Brighton",
  "Mentone","Cheltenham","Mordialloc","Parkdale","Beaumaris","Black Rock",
  "Sandringham","Hampton","Moorabbin","Highett","Patterson Lakes","Edithvale",
  "Aspendale","Chelsea","Bonbeach","Officer","Beaconsfield","Clyde",
];
