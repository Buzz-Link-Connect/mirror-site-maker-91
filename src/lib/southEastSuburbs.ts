// South-east Melbourne suburb pages.
//
// Content rule for these pages: only business facts are used — licensed and
// insured, written fixed-price quote before work starts, same-day service for
// standard jobs, 24/7 emergency service, the site phone number and the
// call-out fee table. No landmarks, local claims, reviews or statistics.
import { SITE } from "./site";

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

export type SeSuburbMeta = {
  name: string;
  // Shown on the original 8 pages only. Pages without it mention no council area.
  council?: "City of Casey" | "Cardinia Shire";
  description: string; // meta description, under 155 chars, unique
  intro: string; // hero paragraph
  about: string; // paragraph under "Plumbing in {suburb}"
  focus: { heading: string; body: string };
  faqs: { q: string; a: string }[]; // exactly 3
};

export const SE_CALL_OUT_FEES = `${SITE.callOutWeekdayDisplay} standard, ${SITE.callOutWeekendDisplay} weekend and ${SITE.callOutAfterHoursDisplay} after-hours and emergency`;

const P = SITE.phoneDisplay;

export const SE_SUBURB_META: Record<string, SeSuburbMeta> = {
  Berwick: {
    name: "Berwick",
    council: "City of Casey",
    description:
      "Plumber in Berwick for blocked drains, leaks, gas and burst pipes. Licensed and insured, written fixed-price quote first, 24/7 emergencies.",
    intro:
      "Looking for a plumber in Berwick? J.O. Plumbing is licensed and insured, puts a fixed price in writing before any work starts, and picks up the phone for emergencies around the clock.",
    about:
      "Whether it's a sink that won't drain, a toilet that keeps running or a pipe that has let go, a job in Berwick runs the same way: we look at the problem, write down a fixed price, and only start once you've agreed to it.",
    focus: {
      heading: "Blocked drain in Berwick? Start here",
      body: "A slow sink, a gurgling toilet or water sitting around an outside drain usually means a blockage is building. We clear blocked drains, and a CCTV drain inspection can find what is causing the problem. If the pipe itself is damaged, drain relining is one of the repair options we can quote.",
    },
    faqs: [
      {
        q: "Can you come out to a blocked drain in Berwick today?",
        a: `We offer same-day service for standard jobs in Berwick, and a typical blocked drain is a standard job. If sewage is backing up or water is flooding, call ${P} — emergencies are answered 24 hours a day, 7 days a week.`,
      },
      {
        q: "Will I know the price before work starts at my Berwick home?",
        a: "Yes. You get a written fixed-price quote before any work starts, so you can decide whether to go ahead knowing exactly what the job costs.",
      },
      {
        q: "What is the call-out fee for a plumber in Berwick?",
        a: `Our call-out fees are ${SE_CALL_OUT_FEES}. The full table is on our pricing page.`,
      },
    ],
  },
  Cranbourne: {
    name: "Cranbourne",
    council: "City of Casey",
    description:
      "Cranbourne plumber for burst pipes and plumbing emergencies, 24/7. Licensed, insured, and a written fixed-price quote before work starts.",
    intro:
      "When a pipe bursts in Cranbourne you need someone to answer. J.O. Plumbing runs a 24/7 emergency service, and every plumber we send is licensed and insured.",
    about:
      "Not every job is urgent. For standard plumbing work in Cranbourne we offer same-day service, and for both urgent and routine jobs you see a written fixed-price quote before we pick up a tool.",
    focus: {
      heading: "Burst pipe in Cranbourne: what to do first",
      body: `Turn the water off at the meter, keep clear of any water near power points, and call ${P}. Our emergency service runs 24 hours a day. Once the plumber has seen the damage you get a written fixed-price quote for the repair before it begins.`,
    },
    faqs: [
      {
        q: "Do you attend burst pipes in Cranbourne in the middle of the night?",
        a: `Yes. Our emergency service runs 24/7, so you can call ${P} at any hour for a burst pipe in Cranbourne.`,
      },
      {
        q: "How much is an after-hours call-out to Cranbourne?",
        a: `The after-hours and emergency call-out fee is ${SITE.callOutAfterHoursDisplay}. Standard call-outs are ${SITE.callOutWeekdayDisplay} and weekend call-outs are ${SITE.callOutWeekendDisplay}. The repair itself is quoted separately, in writing, before work starts.`,
      },
      {
        q: "Are the plumbers you send to Cranbourne licensed?",
        a: "Yes. J.O. Plumbing is licensed and insured, and that applies to every job we take in Cranbourne.",
      },
    ],
  },
  Clyde: {
    name: "Clyde",
    council: "City of Casey",
    description:
      "Plumber in Clyde for leaking taps, running toilets and everyday repairs. Same-day service for standard jobs and a fixed price in writing.",
    intro:
      "Dripping tap, running toilet or a cistern that won't stop filling? For everyday plumbing repairs in Clyde, J.O. Plumbing offers same-day service on standard jobs and a fixed price in writing.",
    about:
      "Small leaks are easy to put off. Our plumbers are licensed and insured, and for a job in Clyde you get a written fixed-price quote before any work starts — whether it's one tap or a list of repairs around the house.",
    focus: {
      heading: "Leaking taps and toilets in Clyde",
      body: "A tap that drips or a toilet that runs between flushes is a standard job, and we offer same-day service for standard jobs. Tell us what is leaking when you call so we can come prepared, and we'll confirm the fixed price in writing on site before starting.",
    },
    faqs: [
      {
        q: "Is a leaking tap in Clyde too small a job to call a plumber for?",
        a: "No. Leaking taps and toilets are one of our regular services. It's a standard job, so same-day service is available, and you get a written fixed-price quote before work starts.",
      },
      {
        q: "What does it cost to have a plumber come to Clyde on a weekend?",
        a: `The weekend call-out fee is ${SITE.callOutWeekendDisplay}. A standard call-out is ${SITE.callOutWeekdayDisplay}, and after-hours and emergency call-outs are ${SITE.callOutAfterHoursDisplay}.`,
      },
      {
        q: "Can I get several small repairs done in one visit in Clyde?",
        a: "Yes. Let us know everything that needs fixing and it will all be covered in the written fixed-price quote you receive before any work starts.",
      },
    ],
  },
  "Clyde North": {
    name: "Clyde North",
    council: "City of Casey",
    description:
      "Clyde North plumber for leak detection, blocked drains and gas work. Licensed and insured, written fixed-price quotes, 24/7 emergency service.",
    intro:
      "J.O. Plumbing takes plumbing jobs in Clyde North, from tracking down a hidden leak to fixing a blocked drain. We're licensed and insured, and nothing starts without a written fixed-price quote.",
    about:
      "If you suspect a leak but can't see where the water is coming from, leak detection is one of the services we offer in Clyde North. Standard jobs can be booked same-day, and emergencies are answered 24/7.",
    focus: {
      heading: "Think you have a hidden leak in Clyde North?",
      body: "A water bill that has jumped, a damp patch or the sound of running water when every tap is off are all worth checking. We offer leak detection to find where the water is escaping, then give you a written fixed-price quote for the repair before any work goes ahead.",
    },
    faqs: [
      {
        q: "Do you offer leak detection in Clyde North?",
        a: "Yes. Leak detection is one of our services, and it is available for homes in Clyde North. You receive a written fixed-price quote before any work starts.",
      },
      {
        q: "A leak has turned into flooding at my Clyde North home — who do I call?",
        a: `Call ${P}. Our emergency service runs 24 hours a day, 7 days a week.`,
      },
      {
        q: "Is the call-out fee different for Clyde North?",
        a: `No. The same call-out fees apply: ${SE_CALL_OUT_FEES}.`,
      },
    ],
  },
  Officer: {
    name: "Officer",
    council: "Cardinia Shire",
    description:
      "Plumber in Officer for gas installations, repairs and general plumbing. Licensed and insured, with a written fixed-price quote before we start.",
    intro:
      "Putting in a gas cooktop, a new hot water unit or an outdoor gas point in Officer? J.O. Plumbing is licensed and insured, and you'll have the fixed price in writing before the job begins.",
    about:
      "Alongside gas installations we handle the everyday plumbing too — drains, leaks, taps and toilets. Standard jobs in Officer can be booked same-day, and our emergency line is open 24/7.",
    focus: {
      heading: "Planning a gas installation in Officer",
      body: "Tell us which appliance you're installing and where it needs to go. We'll look at the job and give you a written fixed-price quote before any work starts, so the cost is settled up front. The work is carried out by a licensed and insured plumber.",
    },
    faqs: [
      {
        q: "Can you install a gas appliance at my home in Officer?",
        a: "Yes. Gas installations are one of our services. J.O. Plumbing is licensed and insured, and you get a written fixed-price quote before the installation starts.",
      },
      {
        q: "How do I book a plumber in Officer?",
        a: `Call ${P} or use the callback form on this page. For standard jobs we offer same-day service.`,
      },
      {
        q: "What will I pay for the call-out in Officer?",
        a: `Call-out fees are ${SE_CALL_OUT_FEES}. The price of the job itself is quoted in writing before work starts.`,
      },
    ],
  },
  "Hampton Park": {
    name: "Hampton Park",
    council: "City of Casey",
    description:
      "Hampton Park plumber for gas repairs, burst pipes and blocked drains. 24/7 emergency service, licensed and insured, fixed price in writing.",
    intro:
      "From a gas appliance that has stopped working to a drain that won't clear, J.O. Plumbing looks after plumbing and gas repairs in Hampton Park. We're licensed and insured, and available 24/7 for emergencies.",
    about:
      "You shouldn't have to guess what a repair will cost. For every job in Hampton Park we give a written fixed-price quote before work starts, and standard jobs can be attended same-day.",
    focus: {
      heading: "Gas problems in Hampton Park",
      body: `If you can smell gas, treat it as an emergency: leave the appliance off and call ${P} — our emergency service runs 24/7. For a gas appliance that simply isn't working properly, book a gas repair and we'll quote a fixed price in writing before starting.`,
    },
    faqs: [
      {
        q: "I can smell gas at my Hampton Park home after hours — can someone come?",
        a: `Yes. Call ${P}. Our emergency service operates 24 hours a day, 7 days a week.`,
      },
      {
        q: "Do you repair gas appliances in Hampton Park?",
        a: "Yes. Gas repairs are one of our services, carried out by a licensed and insured plumber, with a written fixed-price quote before work starts.",
      },
      {
        q: "What are the call-out fees for Hampton Park?",
        a: `They are ${SE_CALL_OUT_FEES}.`,
      },
    ],
  },
  "Narre Warren": {
    name: "Narre Warren",
    council: "City of Casey",
    description:
      "Plumber in Narre Warren for drain relining, CCTV drain inspections and blocked drains. Licensed, insured, written fixed-price quote up front.",
    intro:
      "A drain that keeps blocking needs more than another quick clear. In Narre Warren, J.O. Plumbing offers CCTV drain inspections and drain relining, with a fixed price in writing before any work starts.",
    about:
      "We also take the routine jobs in Narre Warren — leaking taps, toilets, gas work and burst pipes. Our plumbers are licensed and insured, standard jobs can be done same-day, and emergencies are covered 24/7.",
    focus: {
      heading: "Recurring blockages in Narre Warren",
      body: "When the same drain blocks again and again, the next step is to look inside the pipe. A CCTV drain inspection does that. If the pipe turns out to be damaged, drain relining is a repair that doesn't involve digging it up, and we'll set out the fixed price in writing first.",
    },
    faqs: [
      {
        q: "My drain in Narre Warren keeps blocking. What can be done?",
        a: "Book a CCTV drain inspection so the cause can be found. Depending on what it shows, the fix may be a clear-out or a repair such as drain relining. Either way you get a written fixed-price quote before work starts.",
      },
      {
        q: "Do you do drain relining in Narre Warren?",
        a: "Yes. Drain relining is one of our services and is available in Narre Warren. The price is fixed and given to you in writing before the job begins.",
      },
      {
        q: "How soon can a plumber get to Narre Warren?",
        a: `For standard jobs we offer same-day service. For emergencies, call ${P} at any time — the emergency service runs 24/7.`,
      },
    ],
  },
  Pakenham: {
    name: "Pakenham",
    council: "Cardinia Shire",
    description:
      "Pakenham plumber with clear call-out fees and written fixed-price quotes. Licensed and insured, same-day standard jobs, 24/7 emergencies.",
    intro:
      "Need a plumber in Pakenham and want to know the cost before you commit? J.O. Plumbing publishes its call-out fees and gives every customer a written fixed-price quote before work starts.",
    about:
      "We're licensed and insured, and we cover the full range of plumbing work in Pakenham: blocked drains, burst pipes, leak detection, gas repairs and installations, and leaking taps and toilets.",
    focus: {
      heading: "How pricing works for a Pakenham job",
      body: `There are two parts. The call-out fee is set: ${SE_CALL_OUT_FEES}. The job itself is quoted on site as a fixed price, in writing, before any work starts — so you can say yes or no with the full cost in front of you.`,
    },
    faqs: [
      {
        q: "Do I get a quote before the plumber starts work in Pakenham?",
        a: "Yes, always. You receive a written fixed-price quote before any work starts.",
      },
      {
        q: "Is there a different call-out fee for evenings and weekends in Pakenham?",
        a: `Yes. A standard call-out is ${SITE.callOutWeekdayDisplay}, a weekend call-out is ${SITE.callOutWeekendDisplay}, and an after-hours or emergency call-out is ${SITE.callOutAfterHoursDisplay}.`,
      },
      {
        q: "Can I get a plumber in Pakenham for an emergency on a public holiday or overnight?",
        a: `Our emergency service runs 24 hours a day, 7 days a week. Call ${P}.`,
      },
    ],
  },
  Springvale: {
    name: "Springvale",
    description:
      "Springvale plumber on call 24/7 for plumbing emergencies. Licensed and insured, same-day standard jobs, written fixed-price quote first.",
    intro:
      "Water coming through the ceiling or a toilet overflowing in Springvale? J.O. Plumbing answers emergency calls 24 hours a day, 7 days a week, and every job is done by a licensed and insured plumber.",
    about:
      "Plenty of plumbing work in Springvale can wait until a normal booking, and for those standard jobs we offer same-day service. Urgent or not, the plumber writes down a fixed price and you approve it before anything is touched.",
    focus: {
      heading: "Is it an emergency? Calling a plumber in Springvale",
      body: `If water is escaping and you can't stop it, sewage is coming back up, or you can smell gas, don't wait for business hours — call ${P}. Tell us what is happening and what you have already turned off. When the plumber arrives you still get a written fixed-price quote before the repair begins.`,
    },
    faqs: [
      {
        q: "Is there an emergency plumber for Springvale on weekends and overnight?",
        a: `Yes. Our emergency service runs 24/7, including weekends and overnight. Call ${P}.`,
      },
      {
        q: "What does an emergency call-out to Springvale cost?",
        a: `The after-hours and emergency call-out fee is ${SITE.callOutAfterHoursDisplay}. The repair is priced separately as a written fixed-price quote, which you see before work starts.`,
      },
      {
        q: "My Springvale plumbing problem isn't urgent. Can I still get someone today?",
        a: `For standard jobs we offer same-day service. A standard call-out is ${SITE.callOutWeekdayDisplay} and a weekend call-out is ${SITE.callOutWeekendDisplay}.`,
      },
    ],
  },
  Beaconsfield: {
    name: "Beaconsfield",
    description:
      "Plumber in Beaconsfield for CCTV drain inspections, blocked drains and repairs. Licensed, insured, fixed price in writing before work starts.",
    intro:
      "Not sure what is going on inside a drain at your Beaconsfield home? J.O. Plumbing carries out CCTV drain inspections, clears blocked drains and handles general plumbing repairs, all by licensed and insured plumbers.",
    about:
      "We would rather show you the problem than guess at it. For any job in Beaconsfield, drains or otherwise, the price is fixed and put in writing before work starts, and standard jobs can be booked for the same day.",
    focus: {
      heading: "CCTV drain inspections in Beaconsfield",
      body: "A camera inspection lets the plumber look along the inside of the pipe instead of guessing from the surface. It is worth booking when a drain is slow, smells or has blocked more than once. After the inspection we explain what was seen and give you a written fixed-price quote for whatever needs doing next.",
    },
    faqs: [
      {
        q: "When should I book a CCTV drain inspection in Beaconsfield?",
        a: "Book one when a drain keeps blocking, drains slowly or smells and the cause isn't obvious. CCTV drain inspections are one of our services and are available in Beaconsfield.",
      },
      {
        q: "Do I have to commit to a repair after a drain inspection in Beaconsfield?",
        a: "No. Any repair is set out as a written fixed-price quote before work starts, so the decision to go ahead is yours.",
      },
      {
        q: "What are the call-out fees for a plumber in Beaconsfield?",
        a: `They are ${SE_CALL_OUT_FEES}. The full table is on our pricing page.`,
      },
    ],
  },
  "Koo Wee Rup": {
    name: "Koo Wee Rup",
    description:
      "Koo Wee Rup plumber for blocked drains, taps, toilets, leaks and gas. Same-day service for standard jobs, fixed price in writing, 24/7 emergencies.",
    intro:
      "J.O. Plumbing books plumbing jobs in Koo Wee Rup, from a blocked drain or a leaking toilet to gas repairs and installations. We are licensed and insured and offer same-day service for standard jobs.",
    about:
      "Booking is simple: tell us what is wrong, we arrange a time, and the plumber gives you a fixed price in writing on site. Work in Koo Wee Rup only starts once you have said yes to that price.",
    focus: {
      heading: "Booking a plumber in Koo Wee Rup",
      body: `Call ${P} or send the callback form on this page and describe the job — which fixture, what it is doing and how long it has been happening. That helps the plumber come prepared. Standard jobs are offered same-day, and if the problem turns urgent our emergency line is answered 24/7.`,
    },
    faqs: [
      {
        q: "Do you take plumbing jobs in Koo Wee Rup?",
        a: "Yes. Koo Wee Rup is one of the south-east Melbourne suburbs we take jobs in, with the same call-out fees and written fixed-price quotes as everywhere else we work.",
      },
      {
        q: "What should I tell you when I book a plumber for Koo Wee Rup?",
        a: `Let us know which fixture or pipe is affected and what you have noticed. Call ${P} or use the callback form. You receive a written fixed-price quote before any work starts.`,
      },
      {
        q: "Does a plumber cost more to call out to Koo Wee Rup?",
        a: `No. The call-out fees are the same: ${SE_CALL_OUT_FEES}.`,
      },
    ],
  },
  Emerald: {
    name: "Emerald",
    description:
      "Plumber in Emerald for gas repairs, gas installations and household plumbing. Licensed and insured, with the fixed price in writing up front.",
    intro:
      "Gas heater playing up, or a new gas appliance waiting to be connected in Emerald? J.O. Plumbing does gas repairs and gas installations as well as household plumbing, and every plumber is licensed and insured.",
    about:
      "Drains, burst pipes, leak detection, taps and toilets are all part of what we do in Emerald too. Each job gets a written fixed-price quote before work starts, standard jobs can be attended same-day, and emergencies are answered 24/7.",
    focus: {
      heading: "Gas repair or new installation in Emerald",
      body: `If an existing appliance has stopped working properly, book a gas repair and stop using it in the meantime. If you are adding or replacing an appliance, that is a gas installation. Either way a licensed and insured plumber looks at the job and writes down a fixed price before starting. If you can smell gas, call ${P} straight away — the emergency service runs 24/7.`,
    },
    faqs: [
      {
        q: "Who can repair a gas appliance at my Emerald home?",
        a: "Gas repairs are one of our services and are carried out by a licensed and insured plumber. You get a written fixed-price quote before the repair starts.",
      },
      {
        q: "Can you connect a new gas appliance in Emerald?",
        a: "Yes. Gas installations are one of our services in Emerald. Tell us what is being installed, and the fixed price is confirmed in writing before the work begins.",
      },
      {
        q: "What is the call-out fee for gas work in Emerald?",
        a: `Call-out fees are ${SE_CALL_OUT_FEES}. The job itself is quoted separately, in writing, before work starts.`,
      },
    ],
  },
  Bunyip: {
    name: "Bunyip",
    description:
      "Bunyip plumber for burst pipes, leak detection and leaking fixtures. 24/7 emergency service, licensed and insured, written fixed-price quotes.",
    intro:
      "Water where it shouldn't be? In Bunyip, J.O. Plumbing repairs burst pipes, finds hidden leaks and fixes leaking taps and toilets. We are licensed and insured, with a 24/7 emergency service for the leaks that can't wait.",
    about:
      "A slow leak and a burst pipe are different jobs, and we treat them that way. A leak that is contained is a standard job with same-day service available; a pipe that has let go is an emergency. In both cases a job in Bunyip is quoted as a fixed price, in writing, before work starts.",
    focus: {
      heading: "Burst pipe or slow leak in Bunyip?",
      body: `If water is flowing and you can't stop it, turn the water off at the meter if it is safe to do so and call ${P} — we answer 24 hours a day. If it is a damp patch or a drip you can't trace, book leak detection so the source can be found. Once the plumber knows what needs repairing, you get the fixed price in writing first.`,
    },
    faqs: [
      {
        q: "A pipe has burst at my Bunyip property — what should I do?",
        a: `Turn the water off at the meter if you can do it safely, keep away from water near power points and call ${P}. Our emergency service runs 24/7.`,
      },
      {
        q: "Can you find a leak I can't see at my Bunyip home?",
        a: "Yes. Leak detection is one of our services and is available in Bunyip. Any repair is quoted as a written fixed price before work starts.",
      },
      {
        q: "How much is the call-out for a leak in Bunyip?",
        a: `A standard call-out is ${SITE.callOutWeekdayDisplay}, a weekend call-out is ${SITE.callOutWeekendDisplay}, and an after-hours or emergency call-out is ${SITE.callOutAfterHoursDisplay}.`,
      },
    ],
  },
};

export const seSuburbBySlug = (slug: string | undefined) =>
  SE_SUBURBS.find((s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-") === slug);

export const seSuburbTitle = (suburb: string) => `Plumber ${suburb} | ${SITE.shortName}`;
