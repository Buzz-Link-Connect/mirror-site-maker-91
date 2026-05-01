// Per-suburb metadata used to make each landing page unique for SEO.
// Region groupings drive the "service coverage" / "nearby suburbs" sections.

export type SuburbMeta = {
  name: string;
  region: "Whitehorse" | "Manningham" | "Maroondah" | "Boroondara" | "Knox" | "Monash" | "Glen Eira / Stonnington";
  postcode: string;
  landmark: string;
  housing: string;
  problem: string; // common local plumbing issue — used for unique copy + meta description
};

export const SUBURB_META: Record<string, SuburbMeta> = {
  // Whitehorse
  "Forest Hill":   { name: "Forest Hill",   region: "Whitehorse",  postcode: "3131", landmark: "Forest Hill Chase",      housing: "1970s–80s brick veneer homes and townhouses", problem: "tree-root blockages in older clay sewer lines" },
  "Box Hill":      { name: "Box Hill",      region: "Whitehorse",  postcode: "3128", landmark: "Box Hill Central",       housing: "mix of period homes, units and high-rise apartments", problem: "stack and shared-line blockages in apartment buildings" },
  "Blackburn":     { name: "Blackburn",     region: "Whitehorse",  postcode: "3130", landmark: "Blackburn Lake Sanctuary", housing: "leafy older streets with established gardens", problem: "root intrusion and stormwater blockages from large trees" },
  "Mitcham":       { name: "Mitcham",       region: "Whitehorse",  postcode: "3132", landmark: "Mitcham Square",         housing: "post-war homes and modern subdivisions", problem: "ageing galvanised water pipes prone to bursts" },
  "Nunawading":    { name: "Nunawading",    region: "Whitehorse",  postcode: "3131", landmark: "Brand Drive precinct",   housing: "weatherboard and brick homes from the 50s–70s", problem: "blocked sewer drains and failing hot water systems" },
  "Vermont":       { name: "Vermont",       region: "Whitehorse",  postcode: "3133", landmark: "Vermont South Shopping Centre", housing: "established family homes on larger blocks", problem: "stormwater backflow during heavy rain" },
  "Burwood":       { name: "Burwood",       region: "Whitehorse",  postcode: "3125", landmark: "Deakin University",      housing: "student rentals, units and original brick homes", problem: "dripping taps, leaking toilets and rental maintenance" },
  "Burwood East":  { name: "Burwood East",  region: "Whitehorse",  postcode: "3151", landmark: "Tally Ho Business Park", housing: "newer townhouses alongside post-war homes", problem: "gas hot water replacements and burst flexi-hoses" },

  // Monash
  "Glen Waverley": { name: "Glen Waverley", region: "Monash",      postcode: "3150", landmark: "The Glen",              housing: "rebuilt double-storey family homes", problem: "blocked kitchen drains and dishwasher leaks" },
  "Mount Waverley":{ name: "Mount Waverley",region: "Monash",      postcode: "3149", landmark: "Pinewood Shopping Centre", housing: "60s–70s brick veneer family homes", problem: "tree roots in clay sewer lines and slow shower drains" },
  "Wheelers Hill": { name: "Wheelers Hill", region: "Monash",      postcode: "3150", landmark: "Brandon Park",          housing: "large family homes on elevated blocks", problem: "stormwater and sub-floor drainage issues" },
  "Mulgrave":      { name: "Mulgrave",      region: "Monash",      postcode: "3170", landmark: "Waverley Gardens",      housing: "70s brick homes and newer unit developments", problem: "burst water service mains and ageing copper pipework" },
  "Notting Hill":  { name: "Notting Hill",  region: "Monash",      postcode: "3168", landmark: "Monash University precinct", housing: "investor units and student housing", problem: "leaking taps, blocked toilets and tenant call-outs" },
  "Clayton":       { name: "Clayton",       region: "Monash",      postcode: "3168", landmark: "Monash Medical Centre", housing: "older fibro and brick homes plus new apartments", problem: "blocked sewer mains and gas hot water faults" },
  "Oakleigh":      { name: "Oakleigh",      region: "Monash",      postcode: "3166", landmark: "Eaton Mall",            housing: "post-war brick homes and infill townhouses", problem: "old earthenware sewer pipes collapsing or blocking" },
  "Chadstone":     { name: "Chadstone",     region: "Monash",      postcode: "3148", landmark: "Chadstone Shopping Centre", housing: "1950s brick homes and modern townhouses", problem: "stormwater overflow and ageing roof drainage" },

  // Manningham
  "Doncaster":     { name: "Doncaster",     region: "Manningham",  postcode: "3108", landmark: "Westfield Doncaster",   housing: "large hillside homes and modern townhouses", problem: "high-pressure burst pipes and leaking shower bases" },
  "Templestowe":   { name: "Templestowe",   region: "Manningham",  postcode: "3106", landmark: "The Pines Shopping Centre", housing: "established family homes on big blocks", problem: "tree roots in stormwater and sewer drains" },
  "Bulleen":       { name: "Bulleen",       region: "Manningham",  postcode: "3105", landmark: "Heide Museum",          housing: "post-war and rebuilt riverside homes", problem: "drainage issues from low-lying Yarra-side blocks" },
  "Donvale":       { name: "Donvale",       region: "Manningham",  postcode: "3111", landmark: "Tunstall Square",       housing: "leafy acreage-style properties", problem: "septic-to-sewer conversions and outdoor leak detection" },
  "Park Orchards": { name: "Park Orchards", region: "Manningham",  postcode: "3114", landmark: "Park Orchards Primary",  housing: "semi-rural homes on large bush blocks", problem: "tank, pump and rural drainage issues" },
  "Warrandyte":    { name: "Warrandyte",    region: "Manningham",  postcode: "3113", landmark: "Warrandyte township",   housing: "older bush homes near the Yarra", problem: "burst pipes, gas leaks and older infrastructure" },

  // Maroondah
  "Ringwood":      { name: "Ringwood",      region: "Maroondah",   postcode: "3134", landmark: "Eastland",              housing: "mix of unit blocks, townhouses and family homes", problem: "blocked drains and emergency burst pipes" },
  "Croydon":       { name: "Croydon",       region: "Maroondah",   postcode: "3136", landmark: "Croydon Main Street",   housing: "older weatherboards and brick veneers", problem: "ageing sewer connections and gas appliance faults" },

  // Knox
  "Bayswater":     { name: "Bayswater",     region: "Knox",        postcode: "3153", landmark: "Bayswater Village",     housing: "60s–70s brick homes and industrial fringe", problem: "commercial and residential blocked drains" },
  "Boronia":       { name: "Boronia",       region: "Knox",        postcode: "3155", landmark: "Boronia Mall",          housing: "post-war homes on flat suburban blocks", problem: "blocked sewer drains and leaking hot water units" },
  "Wantirna":      { name: "Wantirna",      region: "Knox",        postcode: "3152", landmark: "Westfield Knox",        housing: "established 70s–80s family homes", problem: "burst flexi-hoses and bathroom leaks" },
  "Knoxfield":     { name: "Knoxfield",     region: "Knox",        postcode: "3180", landmark: "Knox Gardens",          housing: "modern family homes and townhouses", problem: "stormwater pit blockages and sub-floor drainage" },
  "Rowville":      { name: "Rowville",      region: "Knox",        postcode: "3178", landmark: "Stud Park",             housing: "large 90s–2000s family homes", problem: "high-flow burst pipes and gas hot water failures" },
  "Ferntree Gully":{ name: "Ferntree Gully",region: "Knox",        postcode: "3156", landmark: "Mountain Gate",         housing: "hillside homes near the Dandenongs", problem: "stormwater run-off and tree root drain blockages" },
  "Scoresby":      { name: "Scoresby",      region: "Knox",        postcode: "3179", landmark: "Caribbean Gardens",     housing: "newer homes and commercial precincts", problem: "commercial drain clearing and gas line installs" },

  // Boroondara
  "Camberwell":    { name: "Camberwell",    region: "Boroondara",  postcode: "3124", landmark: "Camberwell Junction",   housing: "Edwardian and Californian bungalows", problem: "old galvanised pipework, lead joints and root blockages" },
  "Hawthorn":      { name: "Hawthorn",      region: "Boroondara",  postcode: "3122", landmark: "Glenferrie Road",       housing: "period terraces, apartments and units", problem: "shared sewer lines and apartment leaks" },
  "Kew":           { name: "Kew",           region: "Boroondara",  postcode: "3101", landmark: "Kew Junction",          housing: "Federation and Edwardian homes", problem: "heritage plumbing upgrades and slab leaks" },
  "Balwyn":        { name: "Balwyn",        region: "Boroondara",  postcode: "3103", landmark: "Whitehorse Road",       housing: "rebuilt double-storey homes on big blocks", problem: "main water service replacements and gas re-installs" },
  "Surrey Hills":  { name: "Surrey Hills",  region: "Boroondara",  postcode: "3127", landmark: "Union Road shops",      housing: "California bungalows and period homes", problem: "old clay sewer lines collapsing under tree roots" },
  "Canterbury":    { name: "Canterbury",    region: "Boroondara",  postcode: "3126", landmark: "Maling Road village",   housing: "Edwardian and Federation homes", problem: "heritage bathroom renovations and hidden leaks" },
  "Ashburton":     { name: "Ashburton",     region: "Boroondara",  postcode: "3147", landmark: "High Street shops",     housing: "post-war brick veneers", problem: "blocked drains and ageing hot water units" },
  "Ashwood":       { name: "Ashwood",       region: "Boroondara",  postcode: "3147", landmark: "Holmesglen TAFE",       housing: "post-war homes and unit blocks", problem: "rental maintenance and blocked toilet call-outs" },

  // Glen Eira / Stonnington fringe
  "Carnegie":      { name: "Carnegie",      region: "Glen Eira / Stonnington", postcode: "3163", landmark: "Koornang Road",         housing: "art-deco units and California bungalows", problem: "old shared sewer stacks and unit-block leaks" },
  "Murrumbeena":   { name: "Murrumbeena",   region: "Glen Eira / Stonnington", postcode: "3163", landmark: "Murrumbeena Village",   housing: "interwar homes and new townhouses", problem: "drain root intrusion and gas appliance faults" },
  "Hughesdale":    { name: "Hughesdale",    region: "Glen Eira / Stonnington", postcode: "3166", landmark: "Poath Road shops",      housing: "post-war brick homes", problem: "blocked sewer lines and hot water replacements" },
};
