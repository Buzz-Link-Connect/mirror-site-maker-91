// Per-suburb metadata used to make each landing page unique for SEO.
// Region groupings drive the "service coverage" / "nearby suburbs" sections.
// Every suburb has hand-written intro/localNote/tip copy so no two pages share
// the same body text — important for search engines treating each page as unique.

export type SuburbMeta = {
  name: string;
  region: "Whitehorse" | "Manningham" | "Maroondah" | "Boroondara" | "Knox" | "Monash" | "Glen Eira / Stonnington";
  postcode: string;
  landmark: string;
  housing: string;
  problem: string; // common local plumbing issue — used for unique copy + meta description
  intro: string;       // 1–2 sentences, used in hero subhead — must be unique per suburb
  localNote: string;   // body paragraph — local context, terrain, infrastructure, history
  tip: string;         // practical advice specific to homes in this suburb
};

export const SUBURB_META: Record<string, SuburbMeta> = {
  // Whitehorse
  "Forest Hill": {
    name: "Forest Hill", region: "Whitehorse", postcode: "3131", landmark: "Forest Hill Chase",
    housing: "1970s–80s brick veneer homes and townhouses",
    problem: "tree-root blockages in older clay sewer lines",
    intro: "Forest Hill is our home base — we've been on the tools around Mahoney's Road and the Chase for years and know almost every sewer easement in 3131.",
    localNote: "A lot of Forest Hill's sewer mains were laid in the 1960s and 70s in earthenware pipe. Mature liquidambars and gums right across the suburb find the joints and choke them. We jet, camera, and where it makes sense reline rather than dig up your driveway.",
    tip: "If your toilet gurgles when the washing machine drains, that's a classic 3131 root-blockage sign — book a CCTV inspection before it backs up onto the floor.",
  },
  "Box Hill": {
    name: "Box Hill", region: "Whitehorse", postcode: "3128", landmark: "Box Hill Central",
    housing: "mix of period homes, units and high-rise apartments",
    problem: "stack and shared-line blockages in apartment buildings",
    intro: "Box Hill has changed faster than any suburb in the east — we work across both the original Federation streets and the new high-rise towers around the station.",
    localNote: "In the towers north of Whitehorse Road, shared sewer stacks and grease blockages from densely-packed kitchens are the issue we get called to most. In the older homes south of Canterbury Road, it's pre-war copper and lead-jointed cast iron giving up.",
    tip: "If you're in a Box Hill apartment and water is bubbling up from a lower-floor shower, don't run more water — it's a stack issue and needs the building manager and a licensed plumber on site fast.",
  },
  "Blackburn": {
    name: "Blackburn", region: "Whitehorse", postcode: "3130", landmark: "Blackburn Lake Sanctuary",
    housing: "leafy older streets with established gardens",
    problem: "root intrusion and stormwater blockages from large trees",
    intro: "Blackburn's leafy streets and the Lake Sanctuary catchment make for beautiful gardens — and some of the most root-prone drains in Whitehorse.",
    localNote: "Around Surrey Road and the streets backing onto the sanctuary, stormwater pits cop a constant load of leaf litter and root intrusion. We carry both small and large jetters so we can clear a 100mm gully or a 225mm stormwater main on the same visit.",
    tip: "After heavy rain, walk your Blackburn yard and check stormwater grates — clearing them yourself before they back up under the house saves a much bigger bill.",
  },
  "Mitcham": {
    name: "Mitcham", region: "Whitehorse", postcode: "3132", landmark: "Mitcham Square",
    housing: "post-war homes and modern subdivisions",
    problem: "ageing galvanised water pipes prone to bursts",
    intro: "Mitcham's post-war homes around Whitehorse Road and the new infill streets behind Mitcham Square keep us busy with water-service replacements every week.",
    localNote: "A surprising number of Mitcham homes still run on the original galvanised water service from the street. After 60+ years they pinhole, drop pressure, and eventually burst — usually on a Sunday night. We swap them to copper or PEX in a day with minimal lawn damage.",
    tip: "If your Mitcham hot water has gone milky or rusty, the galv main is on its way out — plan the replacement before it fails, not after.",
  },
  "Nunawading": {
    name: "Nunawading", region: "Whitehorse", postcode: "3131", landmark: "Brand Drive precinct",
    housing: "weatherboard and brick homes from the 50s–70s",
    problem: "blocked sewer drains and failing hot water systems",
    intro: "Nunawading sits between Mitcham and Forest Hill — we cover both sides of Springvale Road every day and know the local sewer network inside out.",
    localNote: "The 50s weatherboards on the south side of Whitehorse Road were almost all fitted with external gas storage hot water units that are now well past their 10-year expected life. We're replacing two or three a week across 3131.",
    tip: "If your Nunawading hot water unit is more than 12 years old, it's living on borrowed time — replacing it before it floods the laundry costs the same as replacing it after, minus the water damage.",
  },
  "Vermont": {
    name: "Vermont", region: "Whitehorse", postcode: "3133", landmark: "Vermont South Shopping Centre",
    housing: "established family homes on larger blocks",
    problem: "stormwater backflow during heavy rain",
    intro: "Vermont's bigger blocks and gentle slopes around Vermont South make stormwater the number-one problem we solve in 3133.",
    localNote: "A lot of Vermont homes have stormwater pits that drain to a single legal point of discharge at the kerb. When that line silts up or roots in, the next big downpour pushes water back under the house. We CCTV the line and jet or reline as needed.",
    tip: "If water pools near your Vermont house slab after rain, get it inspected before winter — slab edges and brick weep-holes are the first places it'll find a way in.",
  },
  "Burwood": {
    name: "Burwood", region: "Whitehorse", postcode: "3125", landmark: "Deakin University",
    housing: "student rentals, units and original brick homes",
    problem: "dripping taps, leaking toilets and rental maintenance",
    intro: "Burwood is a mix of long-term family homes and Deakin student rentals — we work for owner-occupiers and a number of property managers right across 3125.",
    localNote: "Around Deakin and the Burwood Highway corridor, we get called to a lot of small-but-urgent rental jobs — running toilets, leaking flexi-hoses, blocked kitchen sinks. We can quote, attend and invoice agents directly to keep tenants happy.",
    tip: "If you're a Burwood landlord, replace flexi-hoses every 5 years — a burst flexi in a tenanted unit is the single most expensive insurance claim we see.",
  },
  "Burwood East": {
    name: "Burwood East", region: "Whitehorse", postcode: "3151", landmark: "Tally Ho Business Park",
    housing: "newer townhouses alongside post-war homes",
    problem: "gas hot water replacements and burst flexi-hoses",
    intro: "Burwood East has had a wave of townhouse developments around Tally Ho — we install and service the gas hot water units that come standard in most of them.",
    localNote: "The new townhouse builds in 3151 typically use external instantaneous gas hot water units. They're great when they work, but when the ignitor or flame sensor fails the whole house goes cold. We carry the common Rinnai and Rheem parts on the van.",
    tip: "If your Burwood East instantaneous unit is throwing an error code, take a photo before resetting it — it tells us exactly what's failing before we even arrive.",
  },

  // Monash
  "Glen Waverley": {
    name: "Glen Waverley", region: "Monash", postcode: "3150", landmark: "The Glen",
    housing: "rebuilt double-storey family homes",
    problem: "blocked kitchen drains and dishwasher leaks",
    intro: "Glen Waverley's rebuilt double-storey homes around The Glen and Kingsway are some of the best-equipped kitchens in Melbourne — and the busiest sinks we see.",
    localNote: "Most newer 3150 builds run a single 50mm waste from the kitchen island all the way out to the boundary. Add a dishwasher, an InSinkErator and a heavy cooking schedule and they grease up. We jet from the gully back to the sink and have it running again in under an hour.",
    tip: "Pour boiling water down your Glen Waverley kitchen sink once a week — it's the single best thing you can do to keep grease moving through the line.",
  },
  "Mount Waverley": {
    name: "Mount Waverley", region: "Monash", postcode: "3149", landmark: "Pinewood Shopping Centre",
    housing: "60s–70s brick veneer family homes",
    problem: "tree roots in clay sewer lines and slow shower drains",
    intro: "Mount Waverley's 60s and 70s brick veneers around Pinewood and Stephensons Road are classic root-blockage territory — we know which streets back up first.",
    localNote: "The original sewer connections in 3149 are almost all 100mm earthenware running through nature strips lined with mature plane trees. Roots find the rubber-ring joints, especially in late summer. We can reline the worst sections without trenching the front yard.",
    tip: "If you've got two or more slow drains in the same Mount Waverley house at once, it's the main sewer line — not the individual fixtures. Don't waste money on plungers.",
  },
  "Wheelers Hill": {
    name: "Wheelers Hill", region: "Monash", postcode: "3150", landmark: "Brandon Park",
    housing: "large family homes on elevated blocks",
    problem: "stormwater and sub-floor drainage issues",
    intro: "Wheelers Hill sits high above the rest of Monash — those elevated blocks bring great views and serious sub-floor drainage challenges.",
    localNote: "On the steeper streets around Jells Park and Brandon Park, run-off can sheet straight under the house if the ag lines and stormwater pits aren't maintained. We install and clear ag drains and pump-out wells across 3150 every season.",
    tip: "If you can smell damp under your Wheelers Hill house in winter, it's a sub-floor drainage problem — fix it before timber stumps start rotting.",
  },
  "Mulgrave": {
    name: "Mulgrave", region: "Monash", postcode: "3170", landmark: "Waverley Gardens",
    housing: "70s brick homes and newer unit developments",
    problem: "burst water service mains and ageing copper pipework",
    intro: "Mulgrave is a working suburb full of original 70s brick homes — and most still have the original copper water service from the meter to the house.",
    localNote: "Around the Waverley Gardens and Police Road area, we replace burst copper mains regularly. Soil movement on Mulgrave's clay base puts stress on the joints, and after 50 years they fatigue. We trench and lay PEX in a single day.",
    tip: "If your Mulgrave water meter is spinning while every tap is off, you've got a service leak — switch off at the meter and call us before the bill arrives.",
  },
  "Notting Hill": {
    name: "Notting Hill", region: "Monash", postcode: "3168", landmark: "Monash University precinct",
    housing: "investor units and student housing",
    problem: "leaking taps, blocked toilets and tenant call-outs",
    intro: "Notting Hill is dominated by the Monash University precinct — we work with several local property managers handling tenant plumbing across 3168.",
    localNote: "The 70s and 80s walk-up unit blocks here all share common stack waste lines. When one tenant blocks a toilet badly, the next floor down knows about it. We can attend, identify the unit responsible and clear it without disrupting the whole block.",
    tip: "If you manage a Notting Hill rental, schedule annual flexi-hose and isolation-valve checks — far cheaper than an after-hours flood.",
  },
  "Clayton": {
    name: "Clayton", region: "Monash", postcode: "3168", landmark: "Monash Medical Centre",
    housing: "older fibro and brick homes plus new apartments",
    problem: "blocked sewer mains and gas hot water faults",
    intro: "Clayton's mix of older worker's cottages near the Medical Centre and brand-new apartments off Centre Road keeps every type of plumbing job on our daily list.",
    localNote: "The original homes south of the railway line in 3168 still have earthenware sewer mains, often with offset joints from soil movement. We've cleared and relined dozens through Clayton, and we know the council pit locations on most streets.",
    tip: "If you're buying an older Clayton home, ask for a CCTV drain report before settlement — sewer repair costs aren't covered by standard building inspections.",
  },
  "Oakleigh": {
    name: "Oakleigh", region: "Monash", postcode: "3166", landmark: "Eaton Mall",
    housing: "post-war brick homes and infill townhouses",
    problem: "old earthenware sewer pipes collapsing or blocking",
    intro: "Oakleigh's tight original blocks around Eaton Mall and the new townhouse infill behind them sit on some of the oldest sewer infrastructure in Monash.",
    localNote: "We see a lot of 3166 homes where the original 100mm earthenware drain has partially collapsed — usually under the side passage where there's no access. We can reline most of these without lifting paving thanks to inversion-style relining.",
    tip: "If your Oakleigh drains have a sulphury smell rising from the gully, the trap may have run dry — pour a bucket of water in before assuming it's a blockage.",
  },
  "Chadstone": {
    name: "Chadstone", region: "Monash", postcode: "3148", landmark: "Chadstone Shopping Centre",
    housing: "1950s brick homes and modern townhouses",
    problem: "stormwater overflow and ageing roof drainage",
    intro: "Chadstone is one of the older Monash pockets — a lot of 1950s brick homes still have their original galvanised roof drainage feeding undersized stormwater.",
    localNote: "The original 75mm galv stormwater lines around 3148 simply cannot cope with modern Melbourne summer downpours. We upgrade them to 90mm or 100mm PVC, and add overflow relief gullies where the council requires.",
    tip: "If your Chadstone gutters overflow even when they're clean, it's not the gutter — it's the downpipe and underground drain undersized for the catchment.",
  },

  // Manningham
  "Doncaster": {
    name: "Doncaster", region: "Manningham", postcode: "3108", landmark: "Westfield Doncaster",
    housing: "large hillside homes and modern townhouses",
    problem: "high-pressure burst pipes and leaking shower bases",
    intro: "Doncaster's hillside homes sit at the highest mains pressure in the eastern suburbs — that pressure is the cause of most of the bursts and leaks we see in 3108.",
    localNote: "The hill above Westfield Doncaster runs at over 800kPa from the street main. Without a pressure-limiting valve, it's brutal on flexi-hoses, mixer cartridges and shower bases. We install PLVs and replace ageing fittings to bring pressure into spec.",
    tip: "If your Doncaster taps hammer when you shut them, install a pressure-limiting valve at the meter — it'll add years to every fitting in the house.",
  },
  "Templestowe": {
    name: "Templestowe", region: "Manningham", postcode: "3106", landmark: "The Pines Shopping Centre",
    housing: "established family homes on big blocks",
    problem: "tree roots in stormwater and sewer drains",
    intro: "Templestowe's big established blocks around The Pines and Foote Street come with mature gardens — and almost universally, root-blocked drains.",
    localNote: "The streets behind The Pines were largely developed in the 70s with sewer and stormwater laid alongside what are now 50-year-old gum trees. We're regularly clearing 3106 stormwater pits and relining sewer junctions to stop repeat blockages.",
    tip: "If you've cleared a Templestowe drain twice in 12 months, stop paying to clear it — get it CCTV'd and relined once instead.",
  },
  "Bulleen": {
    name: "Bulleen", region: "Manningham", postcode: "3105", landmark: "Heide Museum",
    housing: "post-war and rebuilt riverside homes",
    problem: "drainage issues from low-lying Yarra-side blocks",
    intro: "Bulleen sits on the Yarra flats — the low-lying blocks near Heide and the river bring drainage problems other suburbs simply don't have.",
    localNote: "Properties on the river side of Manningham Road in 3105 often have a high water table that overwhelms ag lines and pumps. We design and install pump-out systems and overflow relief that can actually handle the local conditions.",
    tip: "If your Bulleen sub-floor pump runs constantly, it's either undersized or the discharge line is partly blocked — both are easy to test before the next storm.",
  },
  "Donvale": {
    name: "Donvale", region: "Manningham", postcode: "3111", landmark: "Tunstall Square",
    housing: "leafy acreage-style properties",
    problem: "septic-to-sewer conversions and outdoor leak detection",
    intro: "Donvale's bigger acreage-style blocks behind Tunstall Square mean longer service runs and the occasional septic system that still hasn't been converted.",
    localNote: "Several 3111 properties on the east side still run on old septic tanks and absorption trenches. As Yarra Valley Water extends sewer into these streets, we handle the full conversion — abolishing the tank, connecting to the new main and certifying the work.",
    tip: "If your Donvale water bill has spiked but no taps drip, you likely have a leak in the long underground service — we can pinpoint it without digging the whole line.",
  },
  "Park Orchards": {
    name: "Park Orchards", region: "Manningham", postcode: "3114", landmark: "Park Orchards Primary",
    housing: "semi-rural homes on large bush blocks",
    problem: "tank, pump and rural drainage issues",
    intro: "Park Orchards is semi-rural — the bush blocks here run rainwater tanks, pressure pumps and onsite wastewater that suburban plumbers rarely touch.",
    localNote: "We're across the rules in 3114 for rainwater-to-mains switching, pump sizing and septic compliance. A lot of homes here rely on tank water for the toilets and laundry — when the pump fails the whole house notices immediately.",
    tip: "Service your Park Orchards pressure pump and pressure-vessel bladder annually — most pump failures are pre-empted by a pressure-vessel test.",
  },
  "Warrandyte": {
    name: "Warrandyte", region: "Manningham", postcode: "3113", landmark: "Warrandyte township",
    housing: "older bush homes near the Yarra",
    problem: "burst pipes, gas leaks and older infrastructure",
    intro: "Warrandyte's older bush homes near the river and the township have some of the trickiest plumbing in Manningham — narrow access, long service runs and ageing infrastructure.",
    localNote: "Homes in 3113 often have copper services snaking through bushland and decking. In summer the fire-rated zoning matters too — exposed gas and water lines need proper protection, and we install to the Bushfire Attack Level requirements where they apply.",
    tip: "If you're rebuilding in Warrandyte after a major reno, ask your plumber about BAL-rated tap fittings and pipework lagging — easier to do upfront than retrofit.",
  },

  // Maroondah
  "Ringwood": {
    name: "Ringwood", region: "Maroondah", postcode: "3134", landmark: "Eastland",
    housing: "mix of unit blocks, townhouses and family homes",
    problem: "blocked drains and emergency burst pipes",
    intro: "Ringwood is the Maroondah hub — Eastland, the new apartment towers and the original brick veneers all sit on us at different times of the week.",
    localNote: "The redevelopment around Eastland has put a lot of new pressure on sewer and stormwater mains in 3134. We get called regularly for shared-line blockages in the older unit blocks along Maroondah Highway and Mt Dandenong Road.",
    tip: "If you live in a Ringwood unit and a downstairs neighbour reports gurgling, act fast — that's the first sign a shared sewer stack is starting to back up.",
  },
  "Croydon": {
    name: "Croydon", region: "Maroondah", postcode: "3136", landmark: "Croydon Main Street",
    housing: "older weatherboards and brick veneers",
    problem: "ageing sewer connections and gas appliance faults",
    intro: "Croydon's older weatherboards along Mt Dandenong Road and the Main Street precinct have the original sewer connections from the 60s — they're due for relining or replacement.",
    localNote: "We see a lot of 3136 homes with offset earthenware joints under the back yard, plus old internal ducted gas heaters that no longer pass a service test. We can recommission, repair or replace, and certify the gas work on the spot.",
    tip: "If your Croydon ducted heater hasn't been serviced in 5+ years, get a CO test before winter — old heat exchangers can crack silently.",
  },

  // Knox
  "Bayswater": {
    name: "Bayswater", region: "Knox", postcode: "3153", landmark: "Bayswater Village",
    housing: "60s–70s brick homes and industrial fringe",
    problem: "commercial and residential blocked drains",
    intro: "Bayswater's mix of 60s brick homes and a busy industrial fringe means we handle both backed-up kitchen sinks and serious commercial drain work in 3153.",
    localNote: "Factories and workshops across Bayswater rely on trade waste systems that need regular jetting and grease arrestor service. We do both, and we hold the licences to certify trade waste compliance for Knox City Council.",
    tip: "If your Bayswater workshop floor waste is gurgling, it's not the drain — it's the trade waste arrestor needing service. Don't keep flushing.",
  },
  "Boronia": {
    name: "Boronia", region: "Knox", postcode: "3155", landmark: "Boronia Mall",
    housing: "post-war homes on flat suburban blocks",
    problem: "blocked sewer drains and leaking hot water units",
    intro: "Boronia's flat post-war streets around the Mall and Dorset Road keep us busy with sewer clearing and the steady drumbeat of hot water unit replacements.",
    localNote: "The bulk of 3155 was developed with very similar gas storage hot water units, all installed at roughly the same time — and they're now all failing within a few years of each other. We carry common Rheem and Dux replacements to swap them in a single visit.",
    tip: "If your Boronia hot water tank has any rust at the base, it's leaking internally — replacement is days away, not months.",
  },
  "Wantirna": {
    name: "Wantirna", region: "Knox", postcode: "3152", landmark: "Westfield Knox",
    housing: "established 70s–80s family homes",
    problem: "burst flexi-hoses and bathroom leaks",
    intro: "Wantirna's 70s and 80s family homes around Westfield Knox are getting their second round of bathroom renos — and the original flexi-hoses are giving up everywhere we look.",
    localNote: "The under-sink and toilet flexi-hoses installed during the 80s and 90s renovation wave in 3152 are now well past their 10-year safe life. We replace them as part of any service call and recommend full audits in older Wantirna homes.",
    tip: "Take 60 seconds in your Wantirna bathroom right now — twist any flexi-hose. If you see rust strands or kinking, replace it before it bursts.",
  },
  "Knoxfield": {
    name: "Knoxfield", region: "Knox", postcode: "3180", landmark: "Knox Gardens",
    housing: "modern family homes and townhouses",
    problem: "stormwater pit blockages and sub-floor drainage",
    intro: "Knoxfield's newer family homes around Knox Gardens were built with proper stormwater systems — but they still need clearing, and we know exactly where the council pits sit.",
    localNote: "Modern 3180 builds typically use 90mm PVC stormwater feeding silt pits, then onto a single legal point of discharge. When the pits fill with leaf litter, water backs up into the slab — we vacuum, jet and re-bed pits as standard.",
    tip: "Lift your Knoxfield silt pit lids twice a year and clear the leaves — five minutes of work prevents a flooded garage during a summer storm.",
  },
  "Rowville": {
    name: "Rowville", region: "Knox", postcode: "3178", landmark: "Stud Park",
    housing: "large 90s–2000s family homes",
    problem: "high-flow burst pipes and gas hot water failures",
    intro: "Rowville's big 90s and 2000s family homes around Stud Park have multiple bathrooms, dual hot water systems and the high water demand to put real stress on every fitting.",
    localNote: "We see a lot of 3178 homes with original twin Rheem or Dux gas storage units installed at construction — both reach end of life within a year of each other. Replacing both at once and re-piping for an instantaneous solution is often the smartest path.",
    tip: "If you've got two hot water units in your Rowville home, check the install dates — if they're within a year of each other and over 10 years old, plan replacement now.",
  },
  "Ferntree Gully": {
    name: "Ferntree Gully", region: "Knox", postcode: "3156", landmark: "Mountain Gate",
    housing: "hillside homes near the Dandenongs",
    problem: "stormwater run-off and tree root drain blockages",
    intro: "Ferntree Gully sits at the foothills of the Dandenongs — that gradient sends serious water down through 3156 and finds every weak point in your drainage.",
    localNote: "The hillside streets around Mountain Gate get hammered every storm. We install retaining-wall ag drains, upgrade undersized stormwater and reline root-cracked sewer mains for properties caught between the run-off above and clay soils below.",
    tip: "If your Ferntree Gully retaining wall weeps water for days after rain, the ag line behind it is blocked or undersized — a quick CCTV will confirm which.",
  },
  "Scoresby": {
    name: "Scoresby", region: "Knox", postcode: "3179", landmark: "Caribbean Gardens",
    housing: "newer homes and commercial precincts",
    problem: "commercial drain clearing and gas line installs",
    intro: "Scoresby is heavy with commercial and light-industrial sites alongside newer estates — we run both sides of 3179 with the right gear for each.",
    localNote: "The business parks around Stud Road and Ferntree Gully Road need regular grease trap pump-outs, trade waste compliance and gas line installs for new fit-outs. We hold the licences and the equipment to handle commercial work to Class 1B and 2 standards.",
    tip: "If you're fitting out a Scoresby commercial kitchen, talk to us before the cabinet maker — getting the trade waste arrestor and drain falls right is far cheaper before tiling than after.",
  },

  // Boroondara
  "Camberwell": {
    name: "Camberwell", region: "Boroondara", postcode: "3124", landmark: "Camberwell Junction",
    housing: "Edwardian and Californian bungalows",
    problem: "old galvanised pipework, lead joints and root blockages",
    intro: "Camberwell's Edwardian and Californian bungalows around the Junction have some of the most original plumbing still in service in Boroondara.",
    localNote: "Many 3124 homes still have lead-jointed cast iron stacks and galvanised water mains from the 1920s and 30s. Modern fittings and the high pressure of Boroondara's mains stress these systems hard. We replace, re-pipe and reline to bring them into the current century.",
    tip: "If your Camberwell cold water tastes metallic in the morning, you may have lead joints upstream — get the service tested before considering it cosmetic.",
  },
  "Hawthorn": {
    name: "Hawthorn", region: "Boroondara", postcode: "3122", landmark: "Glenferrie Road",
    housing: "period terraces, apartments and units",
    problem: "shared sewer lines and apartment leaks",
    intro: "Hawthorn's period terraces and the dense apartment blocks around Glenferrie Road share sewer mains in ways that complicate every blockage and every leak.",
    localNote: "Many 3122 unit buildings drain through a common 100mm sewer that runs under the courtyard or down a side passage. When it blocks, multiple units feel it. We work with body corporates and owners to identify, jet and reline these shared lines without disrupting the whole building.",
    tip: "If you're a Hawthorn body corporate manager, schedule an annual jet of the common sewer main — it's the single best preventative spend you can make.",
  },
  "Kew": {
    name: "Kew", region: "Boroondara", postcode: "3101", landmark: "Kew Junction",
    housing: "Federation and Edwardian homes",
    problem: "heritage plumbing upgrades and slab leaks",
    intro: "Kew's Federation and Edwardian homes around the Junction and Cotham Road are heritage gems — and almost all of them need careful, sympathetic plumbing upgrades.",
    localNote: "We work in 3101 homes where heritage overlays restrict what can be visible. That means concealed pipework, careful re-routing and often slab penetration for new fixtures. We've done dozens of bathroom re-pipes here without disturbing original tiling or joinery.",
    tip: "Planning a Kew bathroom reno? Get the plumber and the cabinet maker in the same room before tiles are ordered — heritage homes always need set-out adjustments.",
  },
  "Balwyn": {
    name: "Balwyn", region: "Boroondara", postcode: "3103", landmark: "Whitehorse Road",
    housing: "rebuilt double-storey homes on big blocks",
    problem: "main water service replacements and gas re-installs",
    intro: "Balwyn's rebuilt double-storey homes along Whitehorse Road and Belmore Road consistently outgrow their original water service — and most need a full upgrade.",
    localNote: "A 25mm copper service that suited a 1950s home cannot supply two ensuites, a kitchen island, a butler's pantry and an outdoor kitchen at once. We upgrade Balwyn services to 32mm or 40mm PEX and re-balance internal pressure throughout 3103.",
    tip: "If your Balwyn shower drops to a dribble when someone runs the kitchen tap, it's not the shower — it's the service main needing an upgrade.",
  },
  "Surrey Hills": {
    name: "Surrey Hills", region: "Boroondara", postcode: "3127", landmark: "Union Road shops",
    housing: "California bungalows and period homes",
    problem: "old clay sewer lines collapsing under tree roots",
    intro: "Surrey Hills' California bungalows on tree-lined streets around Union Road are postcards — and almost all sit above original earthenware sewers under massive established trees.",
    localNote: "Roots in 3127 are particularly aggressive thanks to mature plane and elm trees. We routinely jet, CCTV and reline collapsed sections of sewer under the front gardens here without disturbing heritage hedging or paving.",
    tip: "If your Surrey Hills toilet rocks slightly when you sit on it, the floor flange may be compromised by a slow leak — don't wait for the smell.",
  },
  "Canterbury": {
    name: "Canterbury", region: "Boroondara", postcode: "3126", landmark: "Maling Road village",
    housing: "Edwardian and Federation homes",
    problem: "heritage bathroom renovations and hidden leaks",
    intro: "Canterbury's Edwardian and Federation homes around Maling Road are some of the most beautifully preserved in Boroondara — and the bathroom plumbing behind their tiles is often original.",
    localNote: "When a 3126 client renovates a heritage bathroom, we find lead waste pipes, copper hot water lines with kinks, and shower bases that have been quietly leaking into the floor for years. We re-pipe in PEX or copper and re-tray the wet areas to current waterproofing standards.",
    tip: "If your Canterbury bathroom has any soft tiling underfoot, the hidden leak is already there — get it scoped before it reaches a downstairs ceiling.",
  },
  "Ashburton": {
    name: "Ashburton", region: "Boroondara", postcode: "3147", landmark: "High Street shops",
    housing: "post-war brick veneers",
    problem: "blocked drains and ageing hot water units",
    intro: "Ashburton's post-war brick veneers around High Street are uniform in style — and surprisingly uniform in the plumbing problems they throw at us.",
    localNote: "Most 3147 homes were built with similar fittings from the same era. We see waves of identical hot water unit failures, identical shower mixer ages and identical sewer blockage patterns. That makes it fast for us to diagnose and quote in Ashburton.",
    tip: "If your Ashburton neighbour just replaced their hot water, take it as a warning — yours is probably weeks away.",
  },
  "Ashwood": {
    name: "Ashwood", region: "Boroondara", postcode: "3147", landmark: "Holmesglen TAFE",
    housing: "post-war homes and unit blocks",
    problem: "rental maintenance and blocked toilet call-outs",
    intro: "Ashwood's mix of original post-war homes and the 70s unit blocks around Holmesglen TAFE means we handle a steady rotation of tenant and landlord plumbing in 3147.",
    localNote: "The unit blocks along Warrigal Road were built before low-flow toilet design was a consideration — they block easily and frequently. We can attend tenanted properties and invoice the managing agent directly, with a same-day reporting summary.",
    tip: "If you're a tenant in an Ashwood unit and the toilet keeps blocking, ask your agent for a CCTV inspection — repeated blockages mean the line itself, not the user.",
  },

  // Glen Eira / Stonnington fringe
  "Carnegie": {
    name: "Carnegie", region: "Glen Eira / Stonnington", postcode: "3163", landmark: "Koornang Road",
    housing: "art-deco units and California bungalows",
    problem: "old shared sewer stacks and unit-block leaks",
    intro: "Carnegie's art-deco unit blocks along Koornang Road and the bungalows behind them share sewer infrastructure that's been stretched well past its design life.",
    localNote: "Many 3163 deco-era buildings have a single cast-iron sewer stack serving every kitchen and bathroom. After 80 years of soap, hair and grease, they restrict and back up. We can scope the stack with CCTV and reline rather than rebuild.",
    tip: "If your Carnegie deco unit's bath drains slowly, don't wait — talk to the body corporate. Slow drains in shared stacks become floods quickly.",
  },
  "Murrumbeena": {
    name: "Murrumbeena", region: "Glen Eira / Stonnington", postcode: "3163", landmark: "Murrumbeena Village",
    housing: "interwar homes and new townhouses",
    problem: "drain root intrusion and gas appliance faults",
    intro: "Murrumbeena's interwar homes around the Village and the new townhouse infill behind them keep us busy with both root-blocked sewers and modern gas appliance faults.",
    localNote: "The interwar homes in 3163 sit on earthenware sewers under decades of garden growth. Meanwhile the new townhouses next door run instantaneous gas hot water that throws cryptic error codes when undersized for the demand. We handle both ends of that range.",
    tip: "If your Murrumbeena instantaneous unit can't keep up with two showers running, it's not faulty — it's undersized for the actual usage. We can spec a replacement properly.",
  },
  "Hughesdale": {
    name: "Hughesdale", region: "Glen Eira / Stonnington", postcode: "3166", landmark: "Poath Road shops",
    housing: "post-war brick homes",
    problem: "blocked sewer lines and hot water replacements",
    intro: "Hughesdale's post-war brick homes around Poath Road are tightly packed on small blocks — sewer access is often through narrow side passages and that's our specialty.",
    localNote: "We work in 3166 every week clearing blocked sewer mains via the boundary trap or rear-yard inspection point. We carry the right cameras and jetters to operate where larger trucks can't fit.",
    tip: "If you have a Hughesdale boundary trap with a missing cap, replace it now — it stops mains pressure forcing sewer gas back into the yard during big-flow events.",
  },
};
