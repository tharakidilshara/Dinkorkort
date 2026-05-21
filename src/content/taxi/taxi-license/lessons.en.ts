import type { TheoryLesson } from "@/content/taxi/types";

export const taxiLicenseLessonsEn: TheoryLesson[] = [
  {
    id: "legitimation",
    title: "Taxi driver licence — basics",
    blocks: [
      {
        type: "paragraph",
        text: "To work as a taxi driver you must hold a taxi driver licence. Taxi drivers operate passenger cars in professional transport.",
      },
      {
        type: "list",
        items: [
          "Paratransit / assisted travel",
          "School transport",
          "Contract customers",
          "Courier deliveries",
          "Medical travel",
        ],
      },
      {
        type: "paragraph",
        text: "The rules exist so passengers can travel safely. A taxi driver needs both theoretical and practical skills. Before applying you must pass both parts of the knowledge test and the driving test.",
      },
      { type: "heading", text: "Application" },
      {
        type: "paragraph",
        text: "When both knowledge test parts and the driving test are passed, apply for your taxi driver licence at Transportstyrelsen. You must also submit a medical certificate.",
      },
      { type: "heading", text: "Medical certificate" },
      {
        type: "paragraph",
        text: "A medical certificate is required with the application. You must prove your identity to the doctor. The certificate must be issued within two months before you apply.",
      },
      { type: "heading", text: "Renewal and loss" },
      {
        type: "paragraph",
        text: "Taxi driver licences must be renewed every ten years. The validity period is shown on the front of the licence. It must also be renewed if details change, for example if you change your name.",
      },
      { type: "heading", text: "Name on the licence" },
      {
        type: "paragraph",
        text: "The driver's name is no longer printed on licences issued or renewed from 1 November 2022. If you already hold a valid licence, you do not need to do anything until your scheduled renewal.",
      },
    ],
  },
  {
    id: "fordon-kontroll",
    title: "Vehicles, registration and police checks",
    blocks: [
      { type: "heading", text: "Vehicles in taxi traffic" },
      {
        type: "paragraph",
        text: "The permit holder must register vehicles used in taxi traffic with Transportstyrelsen via the e-service. Only vehicles approved for taxi traffic may be registered. Yellow registration plates and the taximeter reporting centre can be ordered at the same time.",
      },
      { type: "heading", text: "Documents at a police check" },
      {
        type: "list",
        items: [
          "Rest-hours logbook",
          "Latest taximeter inspection report",
          "Taxi driver licence",
          "Driving licence",
          "Receipt or waybill for the latest trip",
          "Trip report for the last 48 hours",
        ],
      },
      { type: "heading", text: "Licence categories (relevant for taxi)" },
      {
        type: "paragraph",
        text: "Letters in field 9 on your driving licence show which categories you hold. Category B and the taxi driver licence are central for taxi work.",
      },
      {
        type: "table",
        headers: ["Category", "Minimum age", "Allows you to drive"],
        rows: [
          [
            "B",
            "18 (21 for three-wheeled MC over 15 kW)",
            "Car or light truck max 3.5 t; trailer rules apply; also covers moped class I/II, tractors and certain motor tools.",
          ],
          [
            "Taxi driver licence",
            "21 or category B for two years",
            "Professional passenger car transport (taxi) — requires passed tests and suitability assessment.",
          ],
        ],
      },
    ],
  },
  {
    id: "taxameter",
    title: "Taximeter equipment",
    blocks: [
      {
        type: "paragraph",
        text: "Vehicles in taxi traffic must have an approved taximeter or special taxi equipment. The taximeter must be used on every job. Equipment and mounting must be inspected and sealed.",
      },
      {
        type: "paragraph",
        text: "Taximeter equipment must be inspected within one year of installation or the last inspection. SWEDAC sets rules on requirements and checks.",
      },
      { type: "heading", text: "Using the taximeter while driving" },
      {
        type: "image",
        image: {
          src: "/taxi-theory/taxameter/status.svg",
          alt: "Taximeter modes: VACANT, ENGAGED and STOPPED",
          caption: "VACANT when not on a job, ENGAGED during a trip, STOPPED after the trip ends.",
        },
      },
      {
        type: "list",
        items: [
          "Register every job and shift so receipts, waybills and trip reports can be produced.",
          "Fixed price: register the price when the trip starts.",
          "During a trip: ENGAGED (older meters: TARIFF).",
          "After a trip: STOPPED (older meters: CASH).",
          "When not on a job: VACANT — not allowed during an active trip.",
          "After each trip: print a receipt for the customer; offer a waybill when invoicing.",
        ],
      },
    ],
  },
  {
    id: "fordonskannedom",
    title: "Vehicle knowledge and safety systems",
    blocks: [
      { type: "heading", text: "ABS brakes" },
      {
        type: "paragraph",
        text: "ABS prevents wheel lock-up under hard braking by releasing brake pressure so tyres keep rolling and maintain grip.",
      },
      { type: "heading", text: "Stability and traction control" },
      {
        type: "paragraph",
        text: "Stability control brakes individual wheels to reduce skidding. Traction control limits power or brakes wheels to prevent spin.",
      },
      { type: "heading", text: "Lighting" },
      {
        type: "imageGrid",
        images: [
          {
            src: "/taxi-theory/lights/parkeringsljus.svg",
            alt: "Car with parking lights on",
            caption: "Parking lights",
          },
          {
            src: "/taxi-theory/lights/halvljus.svg",
            alt: "Car with dipped beam and parking lights",
            caption: "Dipped beam + parking lights",
          },
        ],
      },
      { type: "heading", text: "Engine bay" },
      {
        type: "list",
        items: [
          "Washer fluid, brake fluid, engine oil and coolant",
          "Brake servo and steering servo checks",
        ],
      },
      { type: "heading", text: "Dashboard warning lamps" },
      {
        type: "image",
        image: {
          src: "/taxi-theory/dashboard/varningslampor.svg",
          alt: "Examples of dashboard warning lamps",
          caption: "Common symbols: brake/oil, ABS/ESP, airbag (SRS), tyre pressure (TPMS), engine temperature and low oil.",
        },
      },
      {
        type: "list",
        items: [
          "ABS/ESP: flashes when active, steady light = fault",
          "Airbag (SRS): lamp on = airbag will not deploy",
          "TPMS: low tyre pressure warning",
          "Engine temperature or low oil — stop and fix",
        ],
      },
    ],
  },
  {
    id: "dack-last",
    title: "Tyres and load securing",
    blocks: [
      { type: "heading", text: "Winter tyres" },
      {
        type: "paragraph",
        text: "Winter tyres 1 Dec–31 Mar when winter road conditions apply. Studded tyres 1 Oct–15 Apr, or other times if winter conditions exist or are expected.",
      },
      { type: "heading", text: "Tread depth and tyre wear" },
      {
        type: "list",
        items: [
          "Summer conditions: at least 1.6 mm",
          "Winter, light vehicles: at least 3 mm",
          "Winter, heavy vehicles: at least 5 mm",
        ],
      },
      {
        type: "imageGrid",
        images: [
          {
            src: "/taxi-theory/tires/tire-low-pressure.svg",
            alt: "Tyre worn from low pressure",
            caption: "A — low pressure",
          },
          {
            src: "/taxi-theory/tires/tire-normal.svg",
            alt: "Normal tyre wear",
            caption: "B — normal",
          },
          {
            src: "/taxi-theory/tires/tire-high-pressure.svg",
            alt: "Tyre worn from high pressure",
            caption: "C — high pressure",
          },
        ],
      },
      { type: "heading", text: "Load securing" },
      {
        type: "paragraph",
        text: "Loads must be secured against sliding, tipping, shifting and rolling. Forward restraint at least 80% of load weight; sideways and rearward at least 50%.",
      },
      { type: "heading", text: "Marking protruding loads" },
      {
        type: "list",
        items: [
          "Over 1 m at the rear: flag by day, red lamp and reflector at night",
          "Over 1 m at the front or poorly visible: flag by day, white lamp and reflector at night",
        ],
      },
    ],
  },
  {
    id: "miljo",
    title: "Environment and eco driving",
    blocks: [
      { type: "heading", text: "Greenhouse effect" },
      {
        type: "paragraph",
        text: "CO₂ from human activity is the main driver of global warming. Road traffic accounts for about 30% of CO₂ emissions in Sweden.",
      },
      { type: "heading", text: "Catalytic converter" },
      {
        type: "paragraph",
        text: "The catalyst converts harmful gases into nitrogen, CO₂ and water vapour. It needs about 5–7 minutes of driving to work fully.",
      },
      { type: "heading", text: "Eco driving tips" },
      {
        type: "list",
        items: [
          "Plan trips, keep steady speed, avoid unnecessary stops",
          "Accelerate smoothly, shift up early",
          "Engine brake early; use an engine heater in cold weather",
          "Correct tyre pressure; remove roof boxes when not needed",
          "Regular servicing reduces fuel use and emissions",
        ],
      },
      { type: "heading", text: "Environmental zones" },
      {
        type: "paragraph",
        text: "Municipalities may introduce environmental zones class 1–3. Class 2 for light vehicles typically requires Euro 5/6 petrol or Euro 6 diesel. Exemptions exist for paratransit and certain permit holders.",
      },
    ],
  },
  {
    id: "vajningsregler",
    title: "Give-way rules",
    blocks: [
      {
        type: "paragraph",
        text: "Priority to the right applies when nothing else is indicated. Signs and signals always override general rules.",
      },
      {
        type: "image",
        image: {
          src: "/taxi-theory/signs/korsning.svg",
          alt: "Junction where priority to the right applies",
          caption: "At junctions without signs, yield to traffic from the right.",
        },
      },
      { type: "heading", text: "Yield and stop signs" },
      {
        type: "imageGrid",
        images: [
          {
            src: "/taxi-theory/signs/vajningsplikt.svg",
            alt: "Yield sign",
            caption: "Yield",
          },
          {
            src: "/taxi-theory/signs/stopp.svg",
            alt: "Stop sign",
            caption: "Stop — full stop",
          },
          {
            src: "/taxi-theory/signs/huvudled.svg",
            alt: "Main road sign",
            caption: "Main road — you have priority",
          },
        ],
      },
      { type: "heading", text: "Pedestrian and cycle crossings" },
      {
        type: "imageGrid",
        images: [
          {
            src: "/taxi-theory/signs/overgangsstalle.svg",
            alt: "Pedestrian crossing sign",
            caption: "Pedestrian crossing",
          },
          {
            src: "/taxi-theory/signs/cykeloverfart.svg",
            alt: "Cycle crossing sign",
            caption: "Cycle crossing",
          },
        ],
      },
      { type: "heading", text: "Oncoming traffic and bus rule" },
      {
        type: "image",
        image: {
          src: "/taxi-theory/signs/motande-vajningsplikt.svg",
          alt: "Yield to oncoming traffic",
          caption: "You must yield to oncoming traffic when this sign is shown.",
        },
      },
      {
        type: "list",
        items: [
          "At 50 km/h or below: yield to a bus leaving a stop",
          "Above 50 km/h: you may pass the bus",
          "Exiting rule: yield to all traffic when leaving a car park, property, etc.",
        ],
      },
      { type: "heading", text: "Traffic signals" },
      {
        type: "image",
        image: {
          src: "/taxi-theory/signs/trafiksignal-gron.svg",
          alt: "Green light with turning traffic",
          caption: "On green: yield to pedestrians and cyclists when turning. On left turn — yield to oncoming traffic.",
        },
      },
      { type: "heading", text: "Lanes and motorways" },
      {
        type: "list",
        items: [
          "Default: right lane. Left lane for left turns",
          "Motorway/motor traffic road: no level crossings, min. 40 km/h",
          "Mopeds, tractors, cycles and horse-drawn vehicles not allowed",
        ],
      },
    ],
  },
  {
    id: "skolskjuts-vila",
    title: "School transport and rest periods",
    blocks: [
      { type: "heading", text: "School transport" },
      {
        type: "paragraph",
        text: "School routes must be planned for traffic safety. Vehicles need school transport signs. Left-side doors must not open for passengers; seat belts are required.",
      },
      {
        type: "imageGrid",
        images: [
          {
            src: "/taxi-theory/school/skylt-dubbel.svg",
            alt: "Double-sided school transport sign",
            caption: "Double-sided — lamp on for the whole trip",
          },
          {
            src: "/taxi-theory/school/skylt-enkel.svg",
            alt: "Single school transport sign",
            caption: "Single sign front and rear",
          },
        ],
      },
      {
        type: "list",
        items: [
          "Indicators on 100 m before and after boarding/alighting",
          "Double-sided sign: lamp on for the whole trip",
        ],
      },
      { type: "heading", text: "Rest periods in taxi traffic" },
      {
        type: "paragraph",
        text: "Rest rules apply to taxi traffic. The Working Time Act applies when you work for an employer.",
      },
      { type: "heading", text: "Daily rest" },
      {
        type: "paragraph",
        text: "At least 11 hours' rest in the 24 hours before transport. May be split if one period is at least 8 hours.",
      },
      { type: "heading", text: "Personal logbook" },
      {
        type: "list",
        items: [
          "Logbook from your employer with your name and address",
          "Record rest before each shift; carry the book on every trip",
          "Show on request to police or vehicle inspector",
          "Keep records for the last 7 working days",
        ],
      },
      { type: "heading", text: "Tachograph" },
      {
        type: "paragraph",
        text: "An approved tachograph may replace the personal logbook. You must still record rest periods correctly when switching between vehicles with and without a tachograph.",
      },
    ],
  },
];
