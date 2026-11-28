import { ServicePage } from "@/components/ServicePage";
import { Link } from "@/lib/router-compat";
import drains from "@/assets/service-drains.jpg";
import cctv from "@/assets/service-cctv.jpg";
import relining from "@/assets/service-relining.jpg";
import burst from "@/assets/service-burst.jpg";
import leak from "@/assets/service-leak.jpg";
import gas from "@/assets/service-gas.jpg";
import taps from "@/assets/service-taps.jpg";

/**
 * Each ServicePage is written using the Endless Customer / They Ask, You Answer framework:
 *  - Cost & pricing transparency
 *  - Problems (what could go wrong / what to watch for)
 *  - Comparisons (vs. alternatives or DIY)
 *  - Reviews / "best of" thinking
 *  - Best-in-class / how to choose
 *
 * Content is intentionally unique per page (no shared paragraphs) to avoid
 * duplicate-content SEO penalties. Tone, angle, structure and examples differ
 * deliberately between services.
 */

export const BlockedDrains = () => (
  <ServicePage
    slug="blocked-drains"
    title="Blocked Drains"
    h1="Blocked Drains Melbourne — Same-Day Clearing"
    hero="Drain specialists"
    image={drains}
    metaTitle="Blocked Drains Melbourne | Same-Day | J.O. Plumbing"
    metaDescription="Honest pricing, same-day blocked drain clearing across Melbourne's eastern suburbs. CCTV-verified results so the blockage doesn't come back next month."
    intro="Looking for a blocked drain plumber in Melbourne's eastern suburbs? Most homeowners don't really want a plumber — they want the gurgling sound to stop, the bad smell gone, and confidence the same blockage isn't back in six weeks. That's the lens we work through. Here's exactly what causes blockages in eastern-suburbs homes, what fair pricing looks like in 2026, and how to tell whether you need a quick clear or a deeper fix."
    bullets={[
      "Transparent pricing published before we arrive — no 'shock quotes' on the doorstep",
      "Every clear is verified with a CCTV camera so you can see the pipe is actually clean",
      "Honest recommendation if the pipe is structurally damaged (not just blocked)",
      "Same-day across Boroondara, Whitehorse, Manningham, Knox & Monash",
    ]}
    body={[
      { heading: "What does a blocked drain actually cost in Melbourne?", text: "Standard kitchen, basin or toilet blockages typically run $250–$420 with a machine. If we need a high-pressure water jetter and CCTV verification (usually for sewer or recurring blockages), expect $370–$945. Anything quoted under $99 is almost always a bait price — read the fine print before you book." },
      { heading: "Quick clear vs. fixing the cause", text: "An eel or jetter clears the symptom. But if tree roots, a belly in the line, or a cracked clay pipe is the real cause, you'll be calling a plumber again before Christmas. We CCTV every drain after clearing it — if there's a structural issue, you'll see it on screen and get options (relining vs. excavation) instead of a sales pitch." },
      { heading: "How to choose a blocked-drain plumber", text: "Three things to ask: do you publish your call-out fee, do you provide CCTV footage I can keep, and do you charge inflated emergency rates? If the answer to any of those is vague, keep dialling. Our call-out is $55 weekday / $185 weekend / $275 after-hours, flat — and the footage is yours." },
    ]}
    faqs={[
      { q: "How much does it cost to clear a blocked drain in Melbourne (2026)?", a: "Most standard blockages are $250–$420. Tougher jobs needing jetting and CCTV are $370–$945. These match the Victorian market average — your final price is confirmed in writing before any work starts." },
      { q: "How do I know if my drain is actually blocked or just slow?", a: "Multiple fixtures draining slowly at once, gurgling toilets, or a sewer smell outside near a gully trap usually mean a main-line blockage. A single slow basin is normally a localised hair or grease build-up." },
      { q: "Will clearing the drain fix it permanently?", a: "Only if the cause was something temporary like grease or wipes. If CCTV shows root intrusion or pipe damage, the blockage will return — we'll show you the footage and explain whether relining or excavation is the better long-term fix." },
      { q: "Do you charge extra for after-hours blocked drains?", a: "Our weekend call-out is a flat $185 (Sat & Sun 7am–5pm) and after-hours is $275 (vs $55 weekday). Hourly rate and parts are the same — we don't gouge because it's Sunday night." },
      { q: "How much does it cost to unblock a drain in Melbourne?", a: "A standard blockage in a sink, basin or toilet is usually $250–$420. A blocked drain that needs a camera and high-pressure jetter is typically $370–$945. You get a fixed written quote before any work starts." },
      { q: "Can you clear a blocked toilet the same day?", a: "Yes. We offer same-day blocked drain clearing across Melbourne's eastern suburbs, and a blocked toilet is one of the most common jobs we do. For after-hours emergencies we respond 24/7." },
      { q: "What causes blocked sewer drains?", a: "Tree roots getting into older clay pipes are the number one cause, followed by wet wipes, cooking fat and hair. If roots or pipe damage are the cause, the blockage will come back until the pipe itself is fixed." },
      { q: "Do I need a CCTV inspection?", a: "Not for every blockage. It's worth it if a drain keeps blocking, if you suspect tree roots or a cracked pipe, or if you're buying an older home. We CCTV-check drains after clearing so you can see the pipe is actually clean." },
    ]}
    sections={[
      { heading: "Blocked toilet? When to call a plumber", content: (<>
        <p>If a plunger hasn't shifted it after a few tries, stop — forcing it can push the blockage further down the line. Call a plumber straight away if the toilet gurgles when other fixtures drain, water rises in the shower when you flush, or more than one fixture is slow at once. Those are signs the blockage is in the main line, not the toilet itself.</p>
        <p>We clear blocked toilets the same day across Melbourne's eastern suburbs, with a fixed written quote before we start.</p>
      </>) },
      { heading: "Blocked sewer and stormwater drains", content: (<>
        <p>Sewer blockages usually show up as a sewer smell outside, an overflowing gully trap or several fixtures backing up together. In older eastern-suburbs homes the cause is very often tree roots getting into clay pipes. Stormwater drains block with leaves, silt and roots, and show up as pooling water or overflowing gutters in heavy rain.</p>
        <p>We clear the line, then check it with a camera. If the pipe is cracked or full of roots, a <Link to="/services/cctv-drain-inspections">CCTV drain inspection</Link> shows you exactly where, and <Link to="/services/drain-relining">drain relining</Link> can repair it without digging up the yard.</p>
      </>) },
      { heading: "What a blocked drain costs in Melbourne", content: (<>
        <ul>
          <li>Standard blocked drain (sink, basin or toilet): $250–$420</li>
          <li>Blocked drain with camera and jetter: $370–$945</li>
          <li>Call-out: $55 weekday, $185 weekend, $275 after-hours</li>
        </ul>
        <p>Your price is fixed and confirmed in writing before any work starts. For a full breakdown, read our guide to <Link to="/blog/blocked-drain-cost-melbourne">blocked drain costs in Melbourne</Link>.</p>
      </>) },
      { heading: "Signs your drain is about to block", content: (<>
        <ul>
          <li>Gurgling sounds from sinks, showers or the toilet</li>
          <li>Water draining slower than usual</li>
          <li>Sewer smells inside or near the gully trap outside</li>
          <li>More than one fixture backing up at the same time</li>
        </ul>
        <p>Act on the first sign — it's always cheaper than waiting for a full blockage.</p>
      </>) },
    ]}
  />
);

export const CCTVDrainInspections = () => (
  <ServicePage
    slug="cctv-drain-inspections"
    title="CCTV Camera Inspections"
    hero="See inside your pipes"
    image={cctv}
    metaTitle="CCTV Drain Inspection Melbourne | J.O. Plumbing"
    metaDescription="HD CCTV drain camera surveys for property buyers, insurance claims and recurring blockages. Footage you keep and an honest verdict, not an upsell."
    intro="A CCTV inspection is one of those services where the value isn't the camera — it's the person interpreting what's on screen. The wrong plumber will use it as a sales tool to upsell relining you don't need. The right one uses it to save you thousands. Here's when an inspection genuinely pays off, what fair pricing looks like, and how to read the footage yourself."
    bullets={[
      "On-screen walkthrough as we go — you see exactly what we see",
      "Pre-purchase inspections for buyers (cheap insurance against a $15k surprise)",
      "Insurance-grade reports with timestamped images and pipe location",
      "We tell you when relining is overkill — most pipes don't need it",
    ]}
    body={[
      { heading: "When a CCTV inspection genuinely pays off", text: "Three scenarios: (1) you've had two or more blockages in 12 months, (2) you're buying a property over 30 years old in Melbourne's eastern suburbs (older clay sewer lines are everywhere), or (3) your insurer needs documentary evidence of pipe damage. Outside those, you usually don't need one." },
      { heading: "How to spot an upsell vs. a real problem", text: "Hairline surface marks aren't structural damage. Roots dangling through a join is. Ask the plumber to point to the specific defect, freeze the frame, and explain whether it affects flow or structure. If they can't, the recommendation isn't trustworthy." },
      { heading: "Pre-purchase drain inspections in Melbourne", text: "For under $500 you find out whether the home you're about to buy has a $15,000 collapsed sewer hiding under the driveway. We do these regularly for buyers across Camberwell, Hawthorn, Box Hill and Glen Waverley — the report is yours to share with your conveyancer." },
    ]}
    faqs={[
      { q: "How much does a CCTV drain inspection cost?", a: "Standalone inspections are $200–$500. Combined clear-and-inspect jobs run $370–$945. Aligned with the Victorian market average for 2026." },
      { q: "Do I get to keep the footage?", a: "Yes — full recording emailed to you, plus a written summary noting any defects, their location and severity. Suitable for insurance and conveyancing." },
      { q: "Is a pre-purchase drain inspection worth it?", a: "On any property older than 30 years, almost always. The cost is a fraction of one collapsed-sewer repair, and you can use the findings to negotiate price." },
    ]}
  />
);

export const DrainRelining = () => (
  <ServicePage
    slug="drain-relining"
    title="Drain Relining"
    hero="No-dig pipe repair"
    image={relining}
    video="VnK0vaUAgZg"
    metaTitle="Drain Relining Melbourne | No-Dig Repair | J.O. Plumbing"
    metaDescription="No-dig drain relining vs. excavation in Melbourne — honest comparison, real costs, 25-year warranty. Find out if relining is the right fix for your pipe."
    intro="Drain relining is one of the biggest decisions a homeowner can be asked to make under pressure — usually right after a CCTV camera has shown roots growing through their sewer. Before you sign anything, here's the honest comparison between relining and traditional excavation, what each costs in Melbourne in 2026, and the situations where relining is genuinely the wrong choice."
    bullets={[
      "Honest comparison: when relining beats excavation — and when it doesn't",
      "Up to 25-year manufacturer warranty on cured-in-place liner",
      "Typically half the cost of dig-and-replace, with no garden or driveway damage",
      "We'll quote both options if either could work — your choice, not ours",
    ]}
    body={[
      { heading: "Relining vs. excavation: the real numbers", text: "Excavation in Melbourne typically costs $6,000–$15,000+ once you factor in concrete cutting, landscaping reinstatement and council permits for council-owned sections. Relining is $2,500–$8,000 per section, no surface damage, finished in a day. The catch? Relining only works if the pipe alignment is intact — collapsed or badly displaced pipes still need digging." },
      { heading: "When relining is NOT the right answer", text: "If the pipe has fully collapsed, sagged into a 'belly' that holds water, or is misaligned at a join by more than ~25%, the liner will fail or pool. A trustworthy plumber will tell you that before quoting. If you've been quoted relining sight-unseen without a CCTV first, get a second opinion." },
      { heading: "What happens on the day", text: "We clean the pipe with a high-pressure jetter, measure the damaged section on CCTV, saturate a felt liner with epoxy resin, inflate it inside the pipe, and let it cure for 2–4 hours. Once cured, you have a smooth, jointless, root-resistant new pipe inside the old one — usually finished and back in service the same day." },
    ]}
    faqs={[
      { q: "How much does drain relining cost in Melbourne (2026)?", a: "Most residential jobs are $2,500–$8,000 per section depending on length, depth and diameter. Compared to $6,000–$15,000+ for excavation, relining is normally the cheaper, faster fix." },
      { q: "How long does a relined pipe actually last?", a: "Manufacturer warranty is up to 25 years and the cured-in-place liner is structurally stronger than the original clay or PVC. In practice, relined sections outlast the rest of the surrounding pipework." },
      { q: "Does relining shrink the pipe diameter?", a: "Slightly — usually 4–6mm — which has zero practical effect on flow for residential drains. The smoother internal surface actually improves flow over old, scaled clay pipe." },
      { q: "Will my garden, tiles or driveway be damaged?", a: "No. That's the whole point of relining — we work through existing access points like inspection openings or gully traps." },
    ]}
  />
);

export const BurstPipes = () => (
  <ServicePage
    slug="burst-pipes"
    title="Burst Pipes"
    hero="24/7 emergency response"
    image={burst}
    metaTitle="Burst Pipe Repair Melbourne | 24/7 | J.O. Plumbing"
    metaDescription="Burst pipe in Melbourne? Step-by-step what to do right now, fair after-hours pricing, and how we repair properly — not patch — so it doesn't fail again."
    intro="If you're reading this with water spraying somewhere it shouldn't be: turn off your water mains first (usually a tap near your front fence or meter). Then come back. Below is exactly what to do in the next 10 minutes, what fair emergency pricing looks like in Melbourne, and how to spot a plumber who's about to take advantage of your panic."
    bullets={[
      "Flat $275 after-hours call-out — no 'emergency surcharge' on parts or hourly rate",
      "Same-hour response across Melbourne's eastern suburbs for genuine emergencies",
      "Permanent repair, not a temporary clamp — with insurance-ready written report",
      "Step-by-step phone guidance while we're on our way to you",
    ]}
    body={[
      { heading: "What to do in the next 10 minutes", text: "1. Shut off your water at the mains — usually a quarter-turn tap at the front of the property near the meter. 2. If water has reached a powerpoint, switchboard or downlight, switch off power at the meter. 3. Open the lowest tap in the house to drain pressure out of the pipes. 4. Move valuables and lift rugs. 5. Take photos of the damage for insurance — before mopping up. Then call us." },
      { heading: "How to spot emergency-pricing rip-offs", text: "Common red flags: refusing to quote a call-out fee on the phone, charging double-time on parts (parts are parts — they don't cost more at 2am), and 'while we're here' add-ons that double the bill. Our weekend call-out is $185 and after-hours is $275, the hourly rate matches our standard daytime rate, and we quote in writing before we cut a pipe." },
      { heading: "Insurance claims: what your insurer needs", text: "Most home policies cover sudden burst-pipe damage but not the pipe itself. Your insurer will want: photos of the burst, a plumber's written cause-of-failure report, and itemised invoices for both repair and any damaged building elements. We provide all of this as standard." },
    ]}
    faqs={[
      { q: "How fast can you get to a burst pipe in Melbourne?", a: "For genuine emergencies in our eastern-suburbs service area, typically within the hour — day, night, weekend or public holiday." },
      { q: "Do you charge inflated emergency rates?", a: "No. Weekend call-out is a flat $185 and after-hours is $275 (vs $55 weekday). Hourly rate and parts are the same as a Tuesday afternoon job." },
      { q: "Will my home insurance cover the damage?", a: "Sudden burst-pipe damage is normally covered. Damage from a slow ongoing leak usually isn't. Our written report distinguishes between the two — important for your claim." },
      { q: "Can I just clamp the pipe myself until tomorrow?", a: "A pipe-repair clamp from Bunnings buys you time but not a permanent fix — and any further damage caused by a DIY repair failing can void your insurance claim." },
    ]}
    sections={[
      { heading: "What a burst pipe repair costs", content: (
        <p>Your price is fixed and confirmed in writing before any work starts. For typical ranges and what changes the price, read our <Link to="/blog/burst-pipe-repair-cost-melbourne">burst pipe repair cost guide</Link>.</p>
      ) },
    ]}
  />
);

export const LeakDetection = () => (
  <ServicePage
    slug="leak-detection"
    title="Leak Detection"
    h1="Leak Detection Melbourne — Find Hidden Leaks Without the Damage"
    hero="Find hidden leaks"
    image={leak}
    metaTitle="Leak Detection Melbourne | Hidden Leaks | J.O. Plumbing"
    metaDescription="Hidden leak in a wall, slab or shower? Non-invasive thermal & acoustic leak detection in Melbourne. Find it before it costs you a renovation."
    intro="We provide non-invasive water leak detection across Melbourne's eastern suburbs. A hidden leak rarely announces itself — usually you notice a damp skirting board, a strange sound in the wall when nothing is running, or a water bill that's quietly doubled. The challenge isn't fixing it; it's locating it without smashing every wall in the house. Here's how modern non-invasive detection works, what it costs, and the warning signs you shouldn't ignore."
    bullets={[
      "Thermal imaging cameras reveal warm water leaks behind walls and under tiles",
      "Acoustic ground microphones pinpoint slab leaks to within centimetres",
      "Pressure-loss testing on hot, cold and gas lines",
      "We locate first, then repair — same licensed team, no second call-out fee",
    ]}
    body={[
      { heading: "Five signs you have a hidden leak right now", text: "(1) Water meter ticking when every tap and toilet is off. (2) Unexplained damp patches on walls, ceilings or skirting boards. (3) A musty smell in one room that doesn't go away. (4) Hot-water unit running more often than it used to. (5) A sudden jump in your water bill with no change in usage. Any two of these together is worth a $0 phone call." },
      { heading: "Why DIY 'leak finding' doesn't work", text: "By the time you can see a damp patch, the actual leak is often 1–2 metres away — water travels along beams, pipes and slab joints before it surfaces. Cutting open the visible damp spot usually finds nothing and leaves you with a hole to patch. Acoustic and thermal equipment costs us tens of thousands and trains the operator over years; it pays for itself the first time it saves a wall." },
      { heading: "Slab leaks vs. wall leaks vs. roof leaks", text: "Slab leaks (under your concrete floor) are the trickiest and most expensive to ignore — they undermine the slab and ruin flooring. Wall leaks are usually pinhole pipe failures and are cheaper to repair than to find. Water marks on a ceiling can be plumbing OR roof — we'll rule out plumbing in the first 30 minutes so you know who to call next if it's the roof." },
    ]}
    faqs={[
      { q: "Do you have to break tiles or walls to find a leak?", a: "Not to find it — thermal imaging and acoustic detection are non-invasive. Repair access depends on where the leak ends up, and we'll always show you the smallest possible cut before opening anything." },
      { q: "How much does professional leak detection cost in Melbourne?", a: "Detection typically runs $330–$660 depending on the size of the property and whether it's a hot, cold, gas or under-slab leak. Repair is quoted separately once the leak is located." },
      { q: "Will my insurer pay for the detection?", a: "Many home policies cover the cost of finding a leak (not just repairing it) when a claim is involved. We provide an itemised report you can submit to your insurer." },
      { q: "How do plumbers find a hidden water leak?", a: "We use thermal imaging cameras to spot warm water behind walls and under tiles, acoustic listening gear to hear leaks under slabs, and pressure-loss testing on hot, cold and gas lines." },
      { q: "Can you find a leak under a concrete slab?", a: "Yes. Acoustic ground microphones pinpoint slab leaks to within centimetres, so repair access can be kept as small as possible." },
      { q: "How do I know if my shower is leaking?", a: "Look for damp or mouldy skirting boards or walls next to the shower, loose or drummy tiles, stained ceilings below an upstairs bathroom, or a musty smell that won't go away." },
    ]}
    sections={[
      { heading: "Signs of a hidden water leak", content: (<>
        <ul>
          <li>A water bill that's suddenly higher with no change in use</li>
          <li>The sound of running water when nothing is on</li>
          <li>Damp patches, peeling paint or mould on walls or ceilings</li>
          <li>Warm spots on the floor (often a hot water pipe leaking under the slab)</li>
          <li>Lush green patches on the lawn while the rest is dry</li>
        </ul>
        <p>More detail in our guides to <Link to="/blog/hidden-water-leak-signs">hidden water leak signs</Link> and the <Link to="/blog/leak-detection-warning-signs">5 warning signs of a hidden leak</Link>. For pricing, read our <Link to="/blog/leak-detection-cost-melbourne">leak detection cost guide</Link>.</p>
      </>) },
      { heading: "How non-invasive leak detection works", content: (<>
        <p>Modern leak detection is non-invasive. Thermal cameras show where warm water is escaping behind walls and under tiles, and acoustic listening gear picks up the sound of water escaping from pressurised pipes. That means we don't have to smash walls or dig up floors to find the source.</p>
        <p>We locate first, then repair — the same licensed team, with no second call-out fee.</p>
      </>) },
      { heading: "Shower and bathroom leak detection", content: (<>
        <p>Bathroom leaks often start as a damp skirting board or mould in the room next door. By the time you see it, the actual leak can be a metre or two away. Thermal imaging lets us trace it back through the wall or under the tiles without pulling the bathroom apart.</p>
      </>) },
      { heading: "Leaks under the slab", content: (<>
        <p>Slab leaks are the trickiest to find and the most expensive to ignore — they undermine the slab and ruin flooring. Warm spots on the floor and a water meter that ticks while everything is off are the classic signs. Acoustic ground microphones pinpoint slab leaks to within centimetres.</p>
      </>) },
    ]}
  />
);

export const GasRepairs = () => (
  <ServicePage
    slug="gas-repairs"
    title="Gas Repairs"
    hero="Licensed gas fitters"
    image={gas}
    metaTitle="Gas Repairs Melbourne | Leaks & Appliances | J.O. Plumbing"
    metaDescription="Smell gas? What to do right now. Licensed Victorian gas fitters for leaks, cooktops, ovens, heaters & hot water. Compliance certificate every job."
    intro="Gas is the one part of the home where 'have a go yourself' is genuinely dangerous — and where unlicensed work can void your insurance and risk lives. If you can smell gas right now, scroll down to the emergency steps. Otherwise, here's what licensed gas repair actually involves, what it should cost, and how to know whether the person quoting you is properly licensed in Victoria."
    bullets={[
      "Every job by a Victorian Building Authority (VBA) licensed gas fitter",
      "VBA compliance certificate issued for every repair — required for insurance",
      "Same-day appliance fault repair: cooktops, ovens, heaters, hot water",
      "24/7 response to suspected gas leaks across the eastern suburbs",
    ]}
    body={[
      { heading: "If you can smell gas — what to do right now", text: "1. Don't switch any electrical switch on or off (a spark can ignite gas). 2. Turn the gas off at the meter (lever turns 90° to the pipe). 3. Open windows and doors to ventilate. 4. Get everyone outside. 5. Call us — or in a major leak, call 000 and the gas emergency line (132 771)." },
      { heading: "How to verify a gas fitter is actually licensed", text: "In Victoria, every gas fitter must hold a current VBA licence and provide a compliance certificate (not a 'certificate of test') for every job. Ask for the licence number, then check it for free at vba.vic.gov.au. Anyone reluctant to give you their number is either unlicensed or sub-contracting to someone who is — both are problems." },
      { heading: "Common appliance faults and what they cost", text: "Pilot light won't stay lit (thermocouple replacement, $220–$380). Cooktop ignition not sparking (igniter or switch, $260–$450). Heater not firing (gas valve or fan motor, $320–$650). Hot-water unit lockout (sensor, valve or PCB, $280–$700). Pricing reflects Victorian market averages for 2026." },
    ]}
    faqs={[
      { q: "How much does a gas leak repair cost?", a: "Detection plus a minor repair is usually $220–$550. Larger pipework repairs are quoted in writing on site — we won't start until you've signed off." },
      { q: "What's a compliance certificate and do I need one?", a: "Yes. It's the legal document that proves the gas work was done by a licensed fitter to Australian standards. Your insurer will ask for it after any incident, and you'll need it when you sell the property." },
      { q: "Is the smell of gas always an emergency?", a: "Treat it as one until proven otherwise. A faint occasional whiff near a cooktop after cooking is usually nothing; a constant smell anywhere in the house, or a smell near the meter or a gas pipe, needs immediate attention." },
    ]}
  />
);

export const GasInstallations = () => (
  <ServicePage
    slug="gas-installations"
    title="Gas Installations"
    hero="New gas, done right"
    image={gas}
    metaTitle="Gas Installations Melbourne | J.O. Plumbing"
    metaDescription="Planning a new gas cooktop, hot water unit or outdoor BBQ? Real Melbourne pricing, what's involved, and why a compliant install protects your home."
    intro="A gas installation looks simple until you realise an uncertified job can void your home insurance, fail a building inspection when you sell, and — worst case — kill someone. Here's what a properly compliant install actually involves in Victoria, what each type of job should cost in 2026, and the questions to ask before you hand over a deposit."
    bullets={[
      "VBA compliance certificate supplied within 7 days — keep it forever",
      "New gas line runs from the meter — neat, weather-protected, code-compliant",
      "Cooktop, oven, heater and hot water unit installs (most done in one visit)",
      "Outdoor BBQ and pizza-oven gas points — done once, done right",
    ]}
    body={[
      { heading: "What 'compliant' actually means in Victoria", text: "Every gas install needs to be done by a VBA-licensed Type A gas fitter, pressure tested, and certified. The compliance certificate isn't a marketing extra — it's a legal document required by AS/NZS 5601. Without it, you're not insured, and any future plumber will refuse to work on the system until it's brought up to code." },
      { heading: "What different installs actually cost in Melbourne (2026)", text: "Replacing a like-for-like cooktop, BBQ or heater on an existing gas point: $160–$420. New gas point installed from the meter: $450–$1,200 depending on distance and access. Full hot water unit replacement: $1,800–$3,800 fitted, depending on size and brand. Outdoor gas BBQ run with weatherproof bayonet: $550–$1,400." },
      { heading: "Five questions to ask before booking any gas install", text: "(1) What's your VBA licence number? (2) Is the compliance certificate included in the price or extra? (3) Do you supply or do I supply the appliance? (4) Is the gas-fitting warranty separate from the appliance warranty? (5) Will you remove and dispose of the old unit? Vague answers to any of these are a yellow flag." },
    ]}
    faqs={[
      { q: "How much does a new gas appliance install cost?", a: "Cooktop, BBQ or heater connection on an existing gas point is typically $160–$420. New gas line runs and hot water unit replacements vary — fixed written quote on site, before any work starts." },
      { q: "Do I get a compliance certificate?", a: "Yes — every install includes a VBA compliance certificate, supplied to you within 7 days. Keep a copy with your home documents; you'll need it when you sell or claim insurance." },
      { q: "Can you connect an appliance I bought online?", a: "Almost always yes, provided it's certified for Australian gas. Bring us the model number first — we'll check it's approved before you buy." },
    ]}
  />
);

export const LeakingTapsToilets = () => (
  <ServicePage
    slug="leaking-taps-toilets"
    title="Leaking Taps & Toilets"
    hero="The everyday fixes"
    image={taps}
    metaTitle="Leaking Tap & Toilet Repairs Melbourne | J.O. Plumbing"
    metaDescription="A dripping tap wastes 20,000L a year; a running toilet doubles your water bill. Real Melbourne prices, repair vs. replace advice, fixed quote in writing."
    intro="The everyday leaks — a tap drip, a toilet that quietly hisses all night — feel too small to call a plumber for, which is exactly why they end up costing the most. A single dripping tap wastes around 20,000 litres a year, and a 'ghost-flushing' toilet can quietly add $200+ to your annual water bill. Here's the honest repair-vs-replace decision for each, with real 2026 Melbourne pricing."
    bullets={[
      "All major brands carried on the van — most jobs done in one visit",
      "Honest 'repair vs. replace' advice with both prices on the table",
      "Mixer cartridges, washers, ceramic discs, fill valves, flush valves, pan connectors",
      "Fixed written quote before we start — no 'while we're here' bill creep",
    ]}
    body={[
      { heading: "Repair or replace? An honest framework", text: "If the tap or toilet is under 8 years old and a known brand (Caroma, Methven, Phoenix, Dorf), repair almost always wins. Older than 12 years, or a no-name brand where parts are scarce, replacement is usually cheaper over the next 5 years than two repairs. We'll tell you which side of the line you're on." },
      { heading: "Why your toilet 'ghost flushes' at 3am", text: "A toilet that refills itself randomly is leaking water from the cistern into the bowl, almost always through a worn outlet washer or perished flapper. Cost to fix: usually $180–$370 including the part. Water saved in a year: typically more than the repair cost itself." },
      { heading: "Mixer taps: the most common repair we do", text: "Stiff handle, dripping spout, or cold water on the hot side — almost always a worn ceramic disc cartridge. We carry cartridges for every major brand sold in Australia, so most mixer repairs are a single visit, $180–$320 fitted. If the body is corroded, full tap replacement is $380–$850 depending on the fixture." },
    ]}
    faqs={[
      { q: "How much does a leaking tap cost to repair in Melbourne (2026)?", a: "Standard tap washer replacement is $130–$250. Mixer cartridge replacement is $180–$320. Full tap replacement varies by fixture and brand — $380–$850 typical." },
      { q: "Why does my toilet keep running between flushes?", a: "Almost always a faulty fill valve or outlet seal — both are quick parts replacements, $180–$370 fitted." },
      { q: "Is it cheaper to replace the whole toilet?", a: "Usually only if it's older than 12 years, the cistern is cracked, or the suite design means parts are no longer made. Like-for-like toilet replacement is typically $420–$945." },
      { q: "Should I just put up with a dripping tap?", a: "It costs more to ignore than to fix. A drip every second is roughly 20,000 litres a year — about $80–$120 in water charges plus the avoidable wear on the tap seat that turns a $150 repair into a $400 one." },
    ]}
  />
);
