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

export const SERVICES = [
  { slug: "blocked-drains", title: "Blocked Drains", short: "High-pressure jetting & CCTV diagnosis to clear any blockage, fast." },
  { slug: "hot-water", title: "Hot Water Systems", short: "Repairs, replacements and new installs — gas, electric, solar & heat pump." },
  { slug: "leak-detection", title: "Leak Detection", short: "Non-invasive thermal & acoustic detection to find hidden leaks." },
  { slug: "gas-fitting", title: "Gas Fitting", short: "Licensed gas installation, leak repair and appliance connection." },
  { slug: "emergency", title: "Emergency Plumbing", short: "Burst pipes, no hot water, blocked toilets — 24/7 across Melbourne." },
  { slug: "toilet-repairs", title: "Toilet Repairs", short: "Running, blocked or broken toilets repaired and replaced same day." },
  { slug: "cctv-drain-inspections", title: "CCTV Drain Inspections", short: "See exactly what's inside your drains with HD camera inspections." },
  { slug: "dishwasher-installation", title: "Dishwasher Installation", short: "Safe, certified dishwasher installs and disconnections." },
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
