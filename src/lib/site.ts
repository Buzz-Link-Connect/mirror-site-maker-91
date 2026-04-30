export const SITE = {
  name: "JO Plumbing Australia",
  shortName: "JO Plumbing",
  email: "info@joplumbing.com.au",
  phone: "+61 000 000 000",
  phoneDisplay: "Call 24/7",
  url: "https://joplumbing.com.au",
  hours: "Open 24 hours, 7 days a week",
  region: "Greater Sydney, NSW",
};

export const SERVICES = [
  { slug: "blocked-drains", title: "Blocked Drains", short: "High-pressure jetting & CCTV diagnosis to clear any blockage, fast." },
  { slug: "hot-water", title: "Hot Water Systems", short: "Repairs, replacements and new installs — gas, electric, solar & heat pump." },
  { slug: "leak-detection", title: "Leak Detection", short: "Non-invasive thermal & acoustic detection to find hidden leaks." },
  { slug: "taps-toilets", title: "Taps & Toilets", short: "Dripping taps, running toilets, and full bathroom fit-outs." },
  { slug: "gas-fitting", title: "Gas Fitting", short: "Licensed gas installation, leak repair and appliance connection." },
  { slug: "emergency", title: "24/7 Emergency", short: "Burst pipes, no hot water, blocked toilets — we're on the way." },
  { slug: "commercial", title: "Commercial & Strata", short: "Reliable plumbing for offices, retail, hospitality and strata." },
] as const;

export const SUBURBS = [
  "Sydney CBD","Bondi","Surry Hills","Paddington","Newtown","Glebe","Balmain",
  "Manly","Mosman","Chatswood","North Sydney","Lane Cove","Ryde","Parramatta",
  "Strathfield","Burwood","Marrickville","Randwick","Coogee","Maroubra","Hurstville",
];
