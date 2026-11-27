export const SITE = {
  name: "J.O. Plumbing",
  shortName: "J.O. Plumbing",
  email: "info@joplumbing.com.au",
  phone: "+61489260640",
  phoneDisplay: "+61 489 260 640",
  url: "https://joplumbing.com.au",
  hours: "Mon–Sun 7:00am–8:00pm · 24/7 Emergency Response",
  region: "Melbourne's Eastern Suburbs",
  city: "Melbourne",
  state: "VIC",
  address: "Forest Hill VIC 3131",
  founder: "John Oldfield",
  callOutWeekday: 55,
  callOutWeekend: 185,
  callOutAfterHours: 275,
  callOutWeekdayDisplay: "$55",
  callOutWeekendDisplay: "$185",
  callOutAfterHoursDisplay: "$275",
};

// Services in the order J.O. Plumbing prioritises them.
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

// Eastern Suburbs of Melbourne — J.O. Plumbing's actual service area
// (Boroondara, Whitehorse, Manningham, Maroondah, Knox, Yarra Ranges, Monash, Whitehorse → Frankston corridor)
export const SUBURBS = [
  "Forest Hill","Box Hill","Blackburn","Mitcham","Ringwood","Vermont",
  "Nunawading","Burwood","Burwood East","Glen Waverley","Mount Waverley","Wheelers Hill",
  "Camberwell","Hawthorn","Kew","Balwyn","Surrey Hills","Canterbury",
  "Doncaster","Templestowe","Bulleen","Donvale","Park Orchards","Warrandyte",
  "Croydon","Bayswater","Boronia","Wantirna","Knoxfield","Rowville",
  "Ferntree Gully","Scoresby","Mulgrave","Notting Hill","Clayton","Oakleigh",
  "Chadstone","Ashburton","Ashwood","Carnegie","Murrumbeena","Hughesdale",
];

// South-east Melbourne suburbs with their own /areas pages. Kept separate from
// SUBURBS so the 42 eastern-suburb pages and blog link rotation are unaffected.
export const SE_REGION = "South-East Melbourne";

export const SE_SUBURBS = [
  "Berwick",
  "Cranbourne",
  "Clyde",
  "Clyde North",
  "Officer",
  "Hampton Park",
  "Narre Warren",
  "Pakenham",
  "Springvale",
  "Beaconsfield",
  "Koo Wee Rup",
  "Emerald",
  "Bunyip",
] as const;
