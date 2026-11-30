/*
 * Blaiklock Data Centre Supply Chain Check: content & scoring configuration
 * ------------------------------------------------------------------------
 * Same structure as config.js, plus:
 *   - `segments`: the company types offered at the start ("Which best describes
 *     your company?"). Each has `vars` that fill placeholders such as {products}
 *     in the questions, answers and advice, and a results card (intro, points, help).
 *   - `defaultVars`: placeholder wording used before a company type is chosen.
 *
 * Scoring: answers score 4 (strongest) to 1 (weakest), so each two-question
 * area is out of 8. The overall score is total points out of 40, shown out of 100.
 */
window.HEALTH_CHECK_CONFIG = {
  storageKey: "blaiklock-dc-check-v1",

  brand: {
    name: "Blaiklock",
    title: "Data Centre Supply Chain Check",
    eyebrow: "Free assessment for data centre suppliers",
    headline: "Is your supply chain ready for data centre delivery?",
    tagline: "10 questions. Around 3 minutes. Instant results.",
    lead: "Built for companies supplying data centre projects, from cabling and cooling to racks and power. Tell us what you supply and get a score across 5 key areas, with advice tailored to your products and the way data centres are built.",
    logo: "../assets/img/blaiklock-logo.png",
    logoFull: "../assets/img/blaiklock-logo-full.jpg",
    email: "info@blaiklock.uk.com",
    privacyUrl: "../privacy.html",
  },

  submission: {
    endpoint: "https://formspree.io/f/mzezlbpa",
    fallbackEmail: "info@blaiklock.uk.com",
  },

  segmentQuestion: {
    text: "Which best describes your company?",
    hint: "We'll tailor the questions and your results to what you supply.",
  },

  defaultVars: {
    products: "products",
    bigItems: "large plant or high-value equipment",
    regulated: "dangerous goods or UKCA and CE marking",
  },

  segments: [
    {
      id: "cabling",
      label: "Cabling & connectivity",
      detail: "Structured cabling, fibre, copper, cable management",
      audience: "cabling and connectivity suppliers",
      vars: {
        products: "cabling and connectivity products",
        bigItems: "full cable drums or high-value fibre",
        regulated: "UKCA and CE marking or cable fire-performance (CPR) classes",
      },
      intro: "Cabling is needed early and in large volumes, often across many part numbers and several data halls at once. Late or incomplete deliveries hold up every trade that follows.",
      points: [
        "Deliver in kits by data hall or phase, clearly labelled, so installers can start straight away instead of sorting mixed consignments on site.",
        "Copper cable is valuable and a known theft target. Use secure, tracked transport and avoid goods sitting unattended at site.",
        "Cable drums are heavy and awkward to unload. Confirm drum sizes and the site's handling equipment before booking.",
      ],
      help: "Blaiklock can consolidate shipments from multiple manufacturers, phase deliveries to match the install programme and book timed slots at site.",
    },
    {
      id: "cooling",
      label: "Cooling & HVAC",
      detail: "Chillers, CRAH and CRAC units, liquid cooling, CDUs, dry coolers",
      audience: "cooling equipment suppliers",
      vars: {
        products: "cooling equipment",
        bigItems: "chillers, dry coolers or CRAH units",
        regulated: "refrigerants, pre-charged units or UKCA and CE marking",
      },
      intro: "Cooling plant is among the largest, heaviest and longest-lead equipment on a data centre build, and it's often on the critical path to bringing halls online.",
      points: [
        "Chillers and dry coolers are often out of gauge. Plan route surveys, permits, escorts and crane lifts well before the units are ready.",
        "Refrigerants and pre-charged units can come with extra shipping rules and paperwork. Check the requirements with your forwarder when the order is placed.",
        "Units are often lifted straight onto plinths or roofs, so a missed crane slot can cost days. Tie shipment ETAs to the site's lift plan.",
      ],
      help: "Blaiklock can plan oversized and heavy moves end to end, including routing, permits and timed delivery to match the site's lift plan.",
    },
    {
      id: "racks",
      label: "Racks, cabinets & containment",
      detail: "Server racks, cabinets, aisle containment, cable trays",
      audience: "rack and cabinet suppliers",
      vars: {
        products: "racks and cabinets",
        bigItems: "pre-integrated racks or large containment systems",
        regulated: "UKCA and CE marking or country-of-origin rules",
      },
      intro: "Racks and containment are bulky but relatively light, so space and handling drive the cost, and large quantities need to arrive in the right order for each hall.",
      points: [
        "Freight is usually charged on space, not weight. Consolidating loads, and choosing between flat-packed and assembled units, can make a big difference to cost.",
        "Pre-integrated racks loaded with equipment are high value and fragile. Use shock and tilt indicators, air-ride vehicles and secure storage.",
        "Phase deliveries to match the fit-out sequence, so halls aren't blocked with stock that isn't needed yet.",
      ],
      help: "Blaiklock can consolidate loads to make the best use of space, and phase deliveries to match each hall's fit-out.",
    },
    {
      id: "power",
      label: "Power & electrical",
      detail: "UPS, batteries, generators, switchgear, PDUs, busbar",
      audience: "power equipment suppliers",
      vars: {
        products: "power equipment",
        bigItems: "generators, transformers or UPS systems",
        regulated: "lithium-ion batteries or UKCA and CE marking",
      },
      intro: "Power equipment includes some of the longest-lead, heaviest and most regulated items on a data centre project, and nothing can go live without it.",
      points: [
        "UPS batteries are usually lithium-ion and ship as dangerous goods. Packaging, labelling and declarations must be right or the shipment will be refused.",
        "Generators, transformers and switchgear are heavy and often out of gauge. Route surveys, permits and lifting plans need booking early.",
        "Lead times can run to many months. Book logistics against the project programme as soon as the order is placed.",
      ],
      help: "Blaiklock can handle dangerous goods shipments and plan heavy-lift moves, booked against your project programme from the start.",
    },
    {
      id: "it",
      label: "IT hardware & networking",
      detail: "Servers, storage, switches, optical transceivers",
      audience: "IT hardware suppliers",
      vars: {
        products: "IT hardware",
        bigItems: "loaded server racks or high-value networking equipment",
        regulated: "lithium batteries, export controls or UKCA and CE marking",
      },
      intro: "IT hardware is high value, compact and often urgent, so security, speed and customs accuracy matter more than cost per kilo.",
      points: [
        "High-value consignments are a theft target. Use secure, tracked transport with a clear chain of custody all the way to the data hall.",
        "Some networking and security equipment is subject to export controls. Check classifications before shipping across borders.",
        "Air freight is often needed to hit go-live dates. Agree in advance when you'd switch from sea to air.",
      ],
      help: "Blaiklock can arrange secure, tracked air and road freight for high-value hardware and handle the customs paperwork.",
    },
    {
      id: "fire",
      label: "Fire, security & monitoring",
      detail: "Fire suppression, detection, access control, CCTV, DCIM sensors",
      audience: "fire, security and monitoring suppliers",
      vars: {
        products: "fire, security and monitoring systems",
        bigItems: "suppression cylinders or control panels",
        regulated: "pressurised gas cylinders or UKCA and CE marking",
      },
      intro: "These systems usually go in late in the build, against fixed commissioning and handover dates, so there's very little room for delay.",
      points: [
        "Gas cylinders for suppression systems can be classed as dangerous goods. Check packaging and paperwork early.",
        "Many small, mixed consignments from different makers are easy to lose on a busy site. Consolidate and label them by zone or system.",
        "Commissioning dates are fixed. Track deliveries against the handover programme, not just the order date.",
      ],
      help: "Blaiklock can consolidate mixed consignments, handle dangerous goods paperwork and time deliveries to your commissioning dates.",
    },
    {
      id: "modular",
      label: "Modular & prefabricated",
      detail: "Modular data halls, power skids, e-houses, prefabricated plant rooms",
      audience: "modular and prefabricated suppliers",
      vars: {
        products: "modular units",
        bigItems: "modular data halls, skids or e-houses",
        regulated: "abnormal load permits, dangerous goods inside units or UKCA and CE marking",
      },
      intro: "Modular units are among the largest loads on any project. Every move needs careful planning, and a single delay can hold up an entire phase.",
      points: [
        "Modules are usually abnormal loads. Allow time for route surveys, movement notifications, escorts and police notice where needed.",
        "Sea transport is often by ro-ro or breakbulk, with port handling and storage to plan at both ends.",
        "Deliveries must match crane bookings and site readiness exactly. Agree a fallback storage location near site.",
      ],
      help: "Blaiklock can plan abnormal-load moves by sea and road, including port handling, permits and delivery timed to your crane slots.",
    },
    {
      id: "contractor",
      label: "Contractor or integrator",
      detail: "M&E contractors, fit-out specialists, main contractors",
      audience: "contractors and integrators",
      vars: {
        products: "project materials and equipment",
        bigItems: "plant, generators or modular units",
        regulated: "dangerous goods from your suppliers or UKCA and CE marking",
      },
      intro: "You're coordinating deliveries from many suppliers into one site, so a delay anywhere in the chain can hold up your trades and your programme.",
      points: [
        "Use a consolidation point near site so goods arrive in planned, labelled loads instead of dozens of separate vehicles.",
        "Give suppliers one delivery booking process, and track every inbound shipment against the programme.",
        "Agree who is responsible for customs, damage and delays with every supplier before orders ship.",
      ],
      help: "Blaiklock can manage inbound freight from multiple suppliers, consolidate it and deliver to site in planned, timed loads.",
    },
    {
      id: "other",
      label: "Other data centre supplier",
      detail: "Any other products or services for data centre projects",
      audience: "data centre suppliers",
      vars: {
        products: "products",
        bigItems: "large or high-value items",
        regulated: "dangerous goods or UKCA and CE marking",
      },
      intro: "Data centre projects run to tight, fixed programmes, so late, damaged or incomplete deliveries can hold up the whole build.",
      points: [
        "Track every shipment against the date it's needed on site, not just the date it leaves.",
        "Agree delivery slots and site access requirements before goods leave the factory.",
        "Have a plan for storage near site in case the site isn't ready to receive.",
      ],
      help: "Blaiklock can plan your deliveries around project programmes, from collection to a timed slot at site.",
    },
  ],

  // Score bands, lowest first. `status` controls colour: critical | serious | warning | good
  levels: [
    {
      key: "vulnerable", label: "Vulnerable", min: 0, status: "critical", icon: "!",
      headline: "Your deliveries are exposed to project delays.",
      description: "Data centre builds run to tight, fixed programmes, and right now late, damaged or held-up deliveries of your {products} could stall a site. The good news: the biggest gains are quick to unlock from here.",
    },
    {
      key: "reactive", label: "Reactive", min: 40, status: "serious", icon: "▲",
      headline: "You deliver, but problems are often handled after they reach site.",
      description: "You have good foundations, but issues tend to be spotted late and fixed by firefighting. Tying deliveries to site programmes and planning specialist moves earlier would make you a more dependable supplier.",
    },
    {
      key: "proactive", label: "Proactive", min: 60, status: "warning", icon: "●",
      headline: "You're a reliable supplier, with some gaps to close.",
      description: "Your logistics are in good shape and you anticipate most issues before they reach site. Closing the remaining gaps will help you win and keep data centre work.",
    },
    {
      key: "resilient", label: "Resilient", min: 80, status: "good", icon: "✓",
      headline: "Your supply chain is built for data centre delivery.",
      description: "You deliver on programme, handle specialist moves well and have options when things go wrong. The focus now is keeping it that way as projects grow in size and pace.",
    },
  ],

  pillars: [
    {
      id: "visibility",
      name: "Programme Visibility",
      icon: "◎",
      intro: "How well you can see where your {products} are, and whether they'll arrive in time for each project's programme.",
      questions: [
        {
          id: "q1",
          text: "If a delivery of your {products} was delayed today, how quickly would you know whether it puts a site's programme at risk?",
          options: [
            { label: "Immediately, we track every shipment against the project programme", score: 4 },
            { label: "Within a day, once our forwarder or supplier flags it", score: 3 },
            { label: "Only when the site or contractor chases us", score: 2 },
            { label: "Often only when the delivery misses its slot", score: 1 },
          ],
          improve: "Agree exception alerts with your logistics partner so any delay is flagged the same day, along with what it means for the site's required-on-site date.",
        },
        {
          id: "q2",
          text: "How closely are your shipment ETAs linked to each project's required-on-site dates?",
          options: [
            { label: "Fully, every order is tracked against its required-on-site date", score: 4 },
            { label: "Mostly, for our larger projects", score: 3 },
            { label: "Loosely, we check dates manually when asked", score: 2 },
            { label: "Not linked, our shipping and project teams work separately", score: 1 },
          ],
          improve: "Record a required-on-site date for every order and track shipments against it, so your project and logistics teams work from the same dates.",
        },
      ],
      advice: {
        vulnerable: {
          summary: "Delays are often discovered too late to protect the site programme.",
          actions: [
            "List every open order with its required-on-site date and current ETA.",
            "Ask your forwarder for milestone updates on every data centre shipment.",
            "Name one person to own delivery status for each project.",
          ],
        },
        reactive: {
          summary: "You can find out where things are, but it takes effort and often comes late.",
          actions: [
            "Move from chasing updates to receiving them automatically.",
            "Flag any shipment whose ETA is within a week of its required-on-site date.",
            "Share a simple delivery tracker with your customer's site team.",
          ],
        },
        proactive: {
          summary: "You have good visibility and usually spot risks in time.",
          actions: [
            "Link ETAs directly to each project programme so risks are flagged automatically.",
            "Give contractors access to delivery status to cut down on chasing.",
            "Review late deliveries after each project to find repeat causes.",
          ],
        },
        resilient: {
          summary: "Programme visibility is a strength and gives customers confidence.",
          actions: [
            "Use your delivery record in tenders as evidence of reliability.",
            "Explore predictive ETAs for long-haul and peak-season shipments.",
          ],
        },
      },
      blaiklockHelp: "Blaiklock provides proactive milestone updates and a dedicated contact who flags risks to your site dates early.",
    },

    {
      id: "site",
      name: "Site Delivery",
      icon: "⛟",
      intro: "How reliably your {products} arrive in the booked slot, and what happens when a site isn't ready.",
      questions: [
        {
          id: "q3",
          text: "How reliably do your deliveries arrive in their booked slot at data centre sites?",
          options: [
            { label: "Almost always, deliveries arrive in the booked window", score: 4 },
            { label: "Usually, with the occasional missed or rebooked slot", score: 3 },
            { label: "It varies, missed slots happen on most projects", score: 2 },
            { label: "Rarely, missed slots and turned-away vehicles are common", score: 1 },
          ],
          improve: "Confirm site access rules, vehicle size limits, unloading equipment and booking contacts before goods leave the factory, and send them to your haulier with every booking.",
        },
        {
          id: "q4",
          text: "When a site isn't ready to receive your {products}, what usually happens?",
          options: [
            { label: "We have storage near site and deliver on call-off", score: 4 },
            { label: "We can usually find short-term storage at short notice", score: 3 },
            { label: "Goods wait on a vehicle or go back to the warehouse at extra cost", score: 2 },
            { label: "We have no plan, so it causes delays and disputes", score: 1 },
          ],
          improve: "Arrange storage near your main project sites so goods can be called off when the site is ready, instead of waiting on a vehicle or going back to the warehouse.",
        },
      ],
      advice: {
        vulnerable: {
          summary: "Missed slots and sites that aren't ready are likely costing you time, money and goodwill.",
          actions: [
            "Create a site delivery checklist covering access, slot booking, vehicle limits, unloading and contacts.",
            "Find storage options near your main project sites.",
            "Track missed or rejected deliveries and their causes for the next three months.",
          ],
        },
        reactive: {
          summary: "Most deliveries land, but rebooked slots and waiting time still cause friction.",
          actions: [
            "Book slots as early as the site allows and confirm them the day before.",
            "Agree call-off storage for your larger projects.",
            "Use vehicles and equipment that match each site's requirements.",
          ],
        },
        proactive: {
          summary: "Site deliveries are well organised.",
          actions: [
            "Consolidate loads to cut the number of vehicles arriving at site.",
            "Agree service levels for slot reliability with your haulier.",
            "Share delivery plans with the site logistics manager every week.",
          ],
        },
        resilient: {
          summary: "Your site deliveries are reliable and well planned.",
          actions: [
            "Offer timed, phased deliveries as part of your proposals to customers.",
            "Review storage and consolidation costs against the time they save on site.",
          ],
        },
      },
      blaiklockHelp: "Blaiklock can book and manage timed deliveries to site, consolidate loads and arrange storage near site for call-off delivery.",
    },

    {
      id: "handling",
      name: "Specialist Handling",
      icon: "◆",
      intro: "How well oversized, heavy, fragile or high-value consignments of your {products} are planned and protected.",
      questions: [
        {
          id: "q5",
          text: "How confident are you that your {products} arrive on site undamaged, complete and ready to install?",
          options: [
            { label: "Very confident, packing, handling and monitoring are specified for every move", score: 4 },
            { label: "Mostly confident, with occasional damage or packing issues", score: 3 },
            { label: "Not very, damage or missing items cause rework on some projects", score: 2 },
            { label: "We regularly deal with damage claims or replacement orders", score: 1 },
          ],
          improve: "Specify packing, handling and monitoring for every move, use shock and tilt indicators on sensitive equipment, and photograph goods at each handover.",
        },
        {
          id: "q6",
          text: "How are your largest, heaviest or most valuable consignments planned, for example {bigItems}?",
          options: [
            { label: "Each move is planned in advance, with route surveys, permits and the right equipment", score: 4 },
            { label: "Planned in advance with our forwarder, but not always surveyed", score: 3 },
            { label: "Handled case by case once the order is ready", score: 2 },
            { label: "We find out what's needed when it's ready to ship", score: 1 },
          ],
          improve: "Plan large or high-value moves as soon as the order is placed, including route surveys, permits, lifting equipment and secure transport.",
        },
      ],
      advice: {
        vulnerable: {
          summary: "Damage, missing items and unplanned moves are a real risk to your projects.",
          actions: [
            "Agree packing and handling standards with your suppliers and hauliers.",
            "Plan your largest and most valuable consignments as soon as they're ordered.",
            "Check your goods-in-transit insurance covers the value you ship.",
          ],
        },
        reactive: {
          summary: "Most consignments arrive safely, but specialist moves are often planned late.",
          actions: [
            "Start route surveys and permit applications earlier for oversized loads.",
            "Add shock and tilt indicators to sensitive equipment.",
            "Use secure, tracked transport for high-value loads.",
          ],
        },
        proactive: {
          summary: "Specialist moves are well handled.",
          actions: [
            "Write a standard handling specification for each product type.",
            "Review damage claims to find the root causes.",
            "Agree lifting plans with sites before units leave the factory.",
          ],
        },
        resilient: {
          summary: "Specialist handling is a strength.",
          actions: [
            "Share your handling standards with customers as part of your quality offer.",
            "Review packaging for cost and sustainability without increasing risk.",
          ],
        },
      },
      blaiklockHelp: "Blaiklock can plan out-of-gauge, heavy and high-value moves end to end, including route surveys, permits and secure transport.",
    },

    {
      id: "customs",
      name: "Customs & Compliance",
      icon: "⚖",
      intro: "How smoothly your {products} clear customs, and how well regulated goods and certification are managed.",
      questions: [
        {
          id: "q7",
          text: "How confident are you that your imports and exports clear customs without delaying a project?",
          options: [
            { label: "Very confident, classifications, origin and documents are checked before shipping", score: 4 },
            { label: "Fairly confident, with the occasional query or hold", score: 3 },
            { label: "We rely on suppliers or forwarders and deal with holds as they happen", score: 2 },
            { label: "Customs holds regularly delay deliveries to site", score: 1 },
          ],
          improve: "Have your commodity codes, origin and valuation checked by a customs specialist, and check documents before goods leave the supplier.",
        },
        {
          id: "q8",
          text: "How well do you manage regulated goods and certification for your {products}, such as {regulated}?",
          options: [
            { label: "Fully, we have clear processes and trained people or partners", score: 4 },
            { label: "Mostly, but specialist shipments need extra time to sort out", score: 3 },
            { label: "Case by case, and we sometimes get caught out", score: 2 },
            { label: "We're not sure which of our goods need special handling or paperwork", score: 1 },
          ],
          improve: "List which of your {products} need special handling, paperwork or certification (for example {regulated}) and agree the process with a specialist forwarder.",
        },
      ],
      advice: {
        vulnerable: {
          summary: "Customs holds and compliance gaps could stop deliveries reaching site.",
          actions: [
            "Get a customs specialist to review your commodity codes and documents.",
            "Identify any products that ship as dangerous goods or need certification.",
            "Brief suppliers on exactly what paperwork you need from them.",
          ],
        },
        reactive: {
          summary: "Most shipments clear, but queries and holds still cause delays.",
          actions: [
            "Audit a sample of recent customs entries for accuracy.",
            "Agree a standard document pack with each supplier.",
            "Allow extra time for dangerous goods and certified products.",
          ],
        },
        proactive: {
          summary: "Compliance is in good shape.",
          actions: [
            "Check whether duty reliefs or preferential origin could reduce your costs.",
            "Review classifications once a year and whenever products change.",
            "Keep track of upcoming changes to UK and EU border rules.",
          ],
        },
        resilient: {
          summary: "Customs and compliance are well controlled.",
          actions: [
            "Consider whether authorised status (such as AEO) would speed up your clearances.",
            "Model the duty impact before changing suppliers or routes.",
          ],
        },
      },
      blaiklockHelp: "Blaiklock's customs team handles import and export clearance and can advise on dangerous goods and documentation for your {products}.",
    },

    {
      id: "contingency",
      name: "Lead Times & Contingency",
      icon: "⇄",
      intro: "How well you plan long-lead items, and how prepared you are if a supplier or route is disrupted.",
      questions: [
        {
          id: "q9",
          text: "If a key supplier or shipping route was disrupted, how would it affect your delivery dates to site?",
          options: [
            { label: "Very little, alternative suppliers, routes or modes are already agreed", score: 4 },
            { label: "Some delay, we know the alternatives but would need to arrange them", score: 3 },
            { label: "Significant delay, we'd rely on our logistics partner to find a solution", score: 2 },
            { label: "Major delay, we'd only start looking once it happened", score: 1 },
          ],
          improve: "For each critical product, agree at least one alternative route, mode or supplier now, so you can switch quickly if something goes wrong.",
        },
        {
          id: "q10",
          text: "How far ahead do you plan logistics for long-lead or high-demand components?",
          options: [
            { label: "From the moment the order is placed, booked against the build programme", score: 4 },
            { label: "A few months ahead, for major projects", score: 3 },
            { label: "Only once goods are close to being ready", score: 2 },
            { label: "We book transport when goods are ready to ship", score: 1 },
          ],
          improve: "Book logistics as soon as orders are placed, working back from each project's required-on-site dates rather than waiting until goods are ready.",
        },
      ],
      advice: {
        vulnerable: {
          summary: "A single disruption could put site dates at risk with little room to recover.",
          actions: [
            "List your critical products and the single supplier or route each one depends on.",
            "Get quotes for an alternative route or mode for the most important.",
            "Start logistics planning when orders are placed, not when goods are ready.",
          ],
        },
        reactive: {
          summary: "You'd find a way through disruption, but probably at a cost to time and budget.",
          actions: [
            "Write down your alternative routes and when you'd use them.",
            "Agree trigger points for switching to faster modes, such as air freight.",
            "Share forecasts with your forwarder to secure space ahead of peaks.",
          ],
        },
        proactive: {
          summary: "You plan ahead and have options.",
          actions: [
            "Test your backup routes so they're proven, not theoretical.",
            "Spread volume across carriers to keep your options open.",
            "Review your plans regularly against current events.",
          ],
        },
        resilient: {
          summary: "Your planning gives customers real confidence in your delivery dates.",
          actions: [
            "Run a scenario exercise, such as a major port closure, to stress-test your plan.",
            "Use your reliability record as a selling point in tenders.",
          ],
        },
      },
      blaiklockHelp: "Blaiklock can plan logistics against your project programmes, secure space ahead of peaks and arrange sea, air or road alternatives when you need them.",
    },
  ],

  deepDive: {
    question: "Your assessment is complete!",
    subtitle: "Would you like a deeper review?",
    yes: "Yes - I'd like Blaiklock to review my results",
    no: "No thanks - just show me my result",
    steps: [
      {
        id: "name", label: "Name", required: true,
        fields: [
          { name: "firstName", placeholder: "First Name", autocomplete: "given-name" },
          { name: "lastName", placeholder: "Last Name", autocomplete: "family-name" },
        ],
      },
      {
        id: "company", label: "Company", required: true,
        fields: [{ name: "company", autocomplete: "organization" }],
      },
      {
        id: "email", label: "Email", required: true,
        fields: [{ name: "email", type: "email", placeholder: "example@example.com", autocomplete: "email" }],
      },
      {
        id: "phone", label: "Phone Number", hint: "Optional",
        fields: [{ name: "phone", type: "tel", placeholder: "Please enter a valid phone number.", autocomplete: "tel" }],
      },
      {
        id: "focus", label: "Which area would you most like us to look at?", payloadLabel: "Area to look at",
        extraOption: "I'm not sure, I'd like Blaiklock to review the full result",
        optionsFromPillars: true,
      },
      {
        id: "region", label: "Where are your data centre projects?", payloadLabel: "Projects located",
        options: ["UK only", "UK & Europe", "International"],
      },
    ],
    marketingOptIn: "Sign me up to Blaiklock's monthly newsletter. You can unsubscribe at any time.",
    privacyNote: "We'll use your details to respond to your review request, and only send the newsletter if you've ticked the box.",
    privacyLinkText: "Read our privacy notice",
    thankYou: "Thanks{name}! A Blaiklock specialist will review your results and be in touch shortly.",
    ctaHeading: "Would you like a deeper review?",
    ctaText: "A Blaiklock specialist can go through your results with you, look at your actual shipments and data centre projects, and give you a practical plan to improve.",
    ctaButton: "Yes, review my results",
  },
};
