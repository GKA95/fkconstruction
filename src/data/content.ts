export interface ServiceCategory {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  typicalScope: string[];
  imageKey: 'heroVilla' | 'heroCommercial' | 'blockworkRoofing' | 'foundationWorks' | 'interiorFinishes' | 'heroConcreteSite';
}

export interface TimelineStage {
  id: string;
  step: string;
  title: string;
  summary: string;
  details: string[];
  imageKey: 'foundationWorks' | 'heroConcreteSite' | 'blockworkRoofing' | 'interiorFinishes' | 'heroVilla';
}

export interface ApproachStep {
  number: string;
  title: string;
  description: string;
}

export interface CompanyValue {
  title: string;
  description: string;
}

export interface ResourceArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  summary: string;
  imageKey: 'heroVilla' | 'heroConcreteSite' | 'foundationWorks' | 'blockworkRoofing' | 'interiorFinishes' | 'heroCommercial';
  sections: { heading: string; body: string[] }[];
}

export interface FaqItem {
  id: string;
  category: 'Enquiries & Quotations' | 'Project Scope & Timelines' | 'Renovation' | 'Diaspora & Contact';
  question: string;
  answer: string;
}

export interface PageSeoMeta {
  title: string;
  description: string;
}

export const HERO_SLIDES = [
  {
    id: 'slide-1',
    headline: 'Building Today. Shaping Tomorrow.',
    subheadline:
      'Building and construction contracting based in Ashaiman, Greater Accra, focused on dependable workmanship and clear project communication.',
    imageKey: 'heroVilla' as const,
  },
  {
    id: 'slide-2',
    headline: 'Every Great Building Begins with a Strong Foundation.',
    subheadline:
      'From site preparation and reinforced concrete frames to sandcrete blockwork, discuss your residential or commercial build with clarity.',
    imageKey: 'heroConcreteSite' as const,
  },
  {
    id: 'slide-3',
    headline: 'Your Vision. Your Property. Your Future.',
    subheadline:
      'Whether building in Greater Accra or planning a property project from abroad, start with a structured quotation enquiry.',
    imageKey: 'heroCommercial' as const,
  },
] as const;

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'residential-construction',
    number: '01',
    title: 'Residential Construction',
    shortDesc:
      'Single-storey family homes, multi-storey residences, and apartment developments tailored to Ghanaian plots and climate.',
    fullDesc:
      'Proposed enquiry category for private homeowners and property developers seeking structured residential building works in Ashaiman, Greater Accra, and surrounding areas. Exact service availability and project scope are confirmed directly with F.K Construction Ltd during consultation.',
    typicalScope: [
      'Detached single-storey and two-storey family homes',
      'Compound houses and multi-unit apartment structures',
      'Boundary walls, gatehouses, and external paved compounds',
      'Drainage, septic tank, and borehole civil preparation',
    ],
    imageKey: 'heroVilla',
  },
  {
    id: 'commercial-construction',
    number: '02',
    title: 'Commercial Construction',
    shortDesc:
      'Office spaces, retail storefronts, mixed-use developments, and light industrial buildings designed for practical operation.',
    fullDesc:
      'Proposed enquiry category covering commercial structures, retail units, and multi-purpose business premises. Scope, engineering specifications, and compliance requirements are reviewed individually upon enquiry.',
    typicalScope: [
      'Retail shops, showrooms, and commercial plazas',
      'Multi-storey office and mixed-use buildings',
      'Warehousing and light operational facilities',
      'Commercial parking forecourts and access infrastructure',
    ],
    imageKey: 'heroCommercial',
  },
  {
    id: 'renovation-refurbishment',
    number: '03',
    title: 'Renovation and Refurbishment',
    shortDesc:
      'Structural upgrades, extensions, roof replacements, and interior modernization for existing residential or business properties.',
    fullDesc:
      'Proposed enquiry category for property owners looking to restore, expand, or modernize existing buildings. Site inspection helps determine structural readiness before work begins.',
    typicalScope: [
      'Building extensions and additional floor assessments',
      'Roof truss replacement and waterproofing upgrades',
      'Interior layout reconfiguration and masonry alterations',
      'Facade plastering, repainting, and exterior renewal',
    ],
    imageKey: 'blockworkRoofing',
  },
  {
    id: 'foundation-structural-works',
    number: '04',
    title: 'Foundation and Structural Works',
    shortDesc:
      'Excavation, strip and pad footings, reinforced concrete columns, beams, suspended slabs, and load-bearing blockwork.',
    fullDesc:
      'Proposed enquiry category centered on structural substructures and reinforced concrete superstructures suited to local soil conditions in Greater Accra.',
    typicalScope: [
      'Site clearing, setting out, and trench excavation',
      'Steel reinforcement bending and concrete footing pours',
      'Reinforced concrete columns, lintels, and ring beams',
      'First-floor and multi-level concrete decking formwork',
    ],
    imageKey: 'foundationWorks',
  },
  {
    id: 'building-finishes',
    number: '05',
    title: 'Building Finishes',
    shortDesc:
      'Internal and external plastering, skim coating, ceramic and porcelain tiling, ceiling works, doors, windows, and painting.',
    fullDesc:
      'Proposed enquiry category for completing unplastered structures or elevating interior and exterior building presentation with durable local and imported finishing materials.',
    typicalScope: [
      'Cement-sand plastering and smooth POP / skim coating',
      'Porcelain, ceramic, and natural stone floor and wall tiling',
      'Plasterboard, PVC, or recessed acoustic ceiling installation',
      'Interior and exterior weather-resistant painting systems',
    ],
    imageKey: 'interiorFinishes',
  },
  {
    id: 'construction-project-planning',
    number: '06',
    title: 'Construction Project Planning',
    shortDesc:
      'Early-stage site assessments, material quantity discussions, phased scheduling, and pre-construction coordination.',
    fullDesc:
      'Proposed enquiry category for clients who have architectural drawings or land in Ghana and want clarity on phasing, site readiness, and practical execution before breaking ground.',
    typicalScope: [
      'Preliminary drawing review and site walk-throughs',
      'Phased construction sequencing for staged budgets',
      'Material specification discussions and site logistics',
      'Pre-build readiness checklists and milestone alignment',
    ],
    imageKey: 'heroConcreteSite',
  },
];

export const CONSTRUCTION_TIMELINE: TimelineStage[] = [
  {
    id: 'site-preparation',
    step: '01',
    title: 'Site Preparation',
    summary: 'Clearing the plot, verifying boundaries, and establishing accurate building lines.',
    details: [
      'Vegetation clearing, topsoil removal, and site access arrangement',
      'Confirming plot pegs against site plans and setting out profile boards',
      'Arranging temporary site water, storage, and safety perimeter',
    ],
    imageKey: 'foundationWorks',
  },
  {
    id: 'foundation',
    step: '02',
    title: 'Foundation',
    summary: 'Excavation, blinding, steel reinforcement, and concrete footings below ground.',
    details: [
      'Excavating strip or pad trenches to suitable bearing depth',
      'Pouring lean concrete blinding and placing tied steel rebar cages',
      'Casting foundation footings, substructure blockwork, and hardcore filling',
    ],
    imageKey: 'foundationWorks',
  },
  {
    id: 'structural-works',
    step: '03',
    title: 'Structural Works',
    summary: 'Reinforced concrete columns, beams, and suspended floor slabs forming the skeleton.',
    details: [
      'Fabricating and erecting steel column starters and formwork',
      'Casting vertical reinforced concrete columns and upper ring beams',
      'Decking, rebar placement, and concrete pours for multi-storey slabs',
    ],
    imageKey: 'heroConcreteSite',
  },
  {
    id: 'blockwork',
    step: '04',
    title: 'Blockwork',
    summary: 'Sandcrete cement-block walls, window openings, and concrete lintels.',
    details: [
      'Laying cured 5-inch or 6-inch sandcrete blocks with plumb alignment',
      'Forming door and window openings with reinforced concrete lintels',
      'Chasing walls neatly for electrical conduits and plumbing pipes',
    ],
    imageKey: 'blockworkRoofing',
  },
  {
    id: 'roofing',
    step: '05',
    title: 'Roofing',
    summary: 'Roof trusses, fascia boards, waterproof underlay, and long-span roofing sheets.',
    details: [
      'Installing treated hardwood or galvanized steel roof trusses',
      'Fixing purlins, rainwater gutters, and protective fascia boards',
      'Laying aluminum, stone-coated, or Aluzinc roofing sheets securely',
    ],
    imageKey: 'blockworkRoofing',
  },
  {
    id: 'finishing',
    step: '06',
    title: 'Finishing',
    summary: 'Plastering, ceilings, tiling, glazing, plumbing fixtures, electrical fittings, and paint.',
    details: [
      'Internal and external wall plastering, screeding, and skim coating',
      'Installing aluminum windows, security doors, ceilings, and floor tiles',
      'Final electrical switches, sanitary ware, cabinetry, and decorative paint',
    ],
    imageKey: 'interiorFinishes',
  },
  {
    id: 'completion',
    step: '07',
    title: 'Completion',
    summary: 'External paving, snag inspection, site clean-up, and formal key handover.',
    details: [
      'Completing compound paving, boundary wall finishes, and drainage',
      'Joint walk-through inspection to address any finishing touch-ups',
      'Clearing construction debris and handing over completed property',
    ],
    imageKey: 'heroVilla',
  },
];

export const CUSTOMER_JOURNEY: ApproachStep[] = [
  {
    number: '01',
    title: 'Initial Consultation',
    description:
      'Share your building goals, plot location, architectural drawings (if available), and preferred timeline via telephone, WhatsApp, or our quotation form.',
  },
  {
    number: '02',
    title: 'Project Assessment',
    description:
      'Review site conditions, access, scope details, and structural requirements so expectations are grounded in practical site realities.',
  },
  {
    number: '03',
    title: 'Quotation',
    description:
      'Receive a structured project estimate aligned with the agreed scope, construction stage, and material quality preferences.',
  },
  {
    number: '04',
    title: 'Project Agreement',
    description:
      'Confirm written project terms, milestone schedules, communication channels, and payment phases before mobilization begins.',
  },
  {
    number: '05',
    title: 'Construction',
    description:
      'Execute works phase by phase with attention to structural soundness, site safety, and scheduled progress updates.',
  },
  {
    number: '06',
    title: 'Handover',
    description:
      'Conduct a thorough final inspection together, complete agreed snag items, and deliver the finished property ready for occupancy.',
  },
];

export const COMPANY_VALUES: CompanyValue[] = [
  {
    title: 'Professionalism',
    description:
      'Conducting enquiries, site planning, and client interactions with courtesy, respect, and disciplined organization.',
  },
  {
    title: 'Integrity',
    description:
      'Encouraging transparent discussions around project scope, materials, and realistic timelines without hidden assumptions.',
  },
  {
    title: 'Quality-Conscious Workmanship',
    description:
      'Focusing on sound structural practices, proper concrete curing, plumb masonry, and neat finishing details.',
  },
  {
    title: 'Clear Communication',
    description:
      'Keeping property owners—whether in Greater Accra or abroad—informed clearly at each stage of enquiry and execution.',
  },
  {
    title: 'Reliability',
    description:
      'Showing up consistently with steady coordination across trades, materials, and agreed construction milestones.',
  },
  {
    title: 'Customer Care',
    description:
      'Listening carefully to each client’s practical needs, household or business goals, and budget considerations.',
  },
];

export const RESOURCE_ARTICLES: ResourceArticle[] = [
  {
    slug: 'planning-to-build-a-house-in-ghana',
    title: 'Planning to Build a House in Ghana',
    category: 'Pre-Construction Planning',
    readTime: '6 min read',
    summary:
      'Essential steps from verifying land documentation and securing architectural drawings to checking municipal building permit expectations in Greater Accra.',
    imageKey: 'heroVilla',
    sections: [
      {
        heading: '1. Confirm Land Title and Site Conditions First',
        body: [
          'Before commissioning designs or purchasing materials, confirm that your land documentation and site plan are properly verified with the appropriate Lands Commission records. Boundary clarity avoids costly disputes once foundation trenches are excavated.',
          'Visually inspect the plot during both dry and rainy weather where possible. Low-lying or waterlogged plots in parts of Greater Accra may require deeper foundation footings, drainage planning, or raised plinth levels.',
        ],
      },
      {
        heading: '2. Prepare Complete Architectural and Structural Drawings',
        body: [
          'Clear architectural floor plans, elevations, electrical and plumbing layouts, and structural engineering drawings allow a contractor to assess quantities accurately. Building from rough sketches often leads to mid-project changes and avoidable rework.',
          'If you plan to expand upward later—such as building a ground floor now and adding a first floor in future—ensure the foundation and column sizes are engineered for two storeys from day one.',
        ],
      },
      {
        heading: '3. Align Permits and Utility Access Early',
        body: [
          'Check local Metropolitan or Municipal Assembly permit requirements before starting permanent works. Having approved drawings, soil or structural notes where required, and site access for material deliveries keeps construction moving smoothly.',
        ],
      },
    ],
  },
  {
    slug: 'understanding-construction-stages',
    title: 'Understanding Construction Stages',
    category: 'Construction Process',
    readTime: '5 min read',
    summary:
      'A clear breakdown of how a Ghanaian building progresses from substructure trenches and sandcrete blockwork to roofing and final handover.',
    imageKey: 'heroConcreteSite',
    sections: [
      {
        heading: 'Substructure vs. Superstructure',
        body: [
          'The substructure covers everything below the ground floor slab—site clearing, setting out, foundation excavation, concrete blinding, footing rebar, substructure blockwork, hardcore filling, and the oversite concrete floor slab.',
          'The superstructure rises above the floor slab: columns, sandcrete walls, lintels, suspended upper slabs, staircases, and roof framing. Separating these phases helps property owners budget and track progress realistically.',
        ],
      },
      {
        heading: 'First Fix and Second Fix Services',
        body: [
          'Before walls are plastered, electrical conduits and concealed plumbing pipes are installed inside chased walls ("first fix"). Testing pressure lines and conduit runs before plastering prevents breaking finished walls later.',
          'After plastering and ceiling boards are complete, switches, light fittings, taps, sanitary ware, and kitchen fixtures are installed ("second fix") alongside tiling and final coats of paint.',
        ],
      },
    ],
  },
  {
    slug: 'preparing-a-construction-budget',
    title: 'Preparing a Construction Budget',
    category: 'Budgeting & Phasing',
    readTime: '6 min read',
    summary:
      'How to structure a realistic construction budget in Ghana cedis, separate structural costs from finishes, and maintain a practical contingency reserve.',
    imageKey: 'foundationWorks',
    sections: [
      {
        heading: 'Separate Shell Costs from Finishing Choices',
        body: [
          'Two houses with identical floor plans can vary significantly in final spend depending on finishing selections. Imported porcelain tiles, bespoke kitchen joinery, and heavy glazing cost substantially more than standard durable finishes.',
          'When requesting a quotation, clarify whether you are pricing up to roofing/shell stage or full turnkey completion, and indicate your preferred finish tier.',
        ],
      },
      {
        heading: 'Plan in Clear Milestones and Keep a Contingency Buffer',
        body: [
          'Material prices in Ghana—including cement, steel reinforcement bars, quarry chippings, and timber—can shift over time. Structuring your project into funded phases (e.g., Foundation, Blockwork & Slab, Roofing, Finishes) helps protect cash flow.',
          'Setting aside a dedicated contingency reserve ensures minor site adjustments, drainage additions, or material fluctuations do not stall progress mid-stage.',
        ],
      },
    ],
  },
  {
    slug: 'questions-to-ask-before-hiring-a-contractor',
    title: 'Questions to Ask Before Hiring a Contractor',
    category: 'Contractor Selection',
    readTime: '5 min read',
    summary:
      'Practical questions every Ghanaian homeowner should ask about scope clarity, material specifications, site supervision, and payment milestones.',
    imageKey: 'blockworkRoofing',
    sections: [
      {
        heading: 'Scope, Materials, and Supervision Clarity',
        body: [
          'Ask exactly what is included and excluded in any quotation: does it cover labour only, or labour and materials? Are external works such as septic tanks, soakaways, and perimeter walls priced separately?',
          'Confirm who supervises daily work on site, how concrete mixing ratios and curing are managed, and what personal protective equipment workers use.',
        ],
      },
      {
        heading: 'Written Agreements and Milestone Payments',
        body: [
          'Always agree on a written scope summary, payment schedule tied to verifiable physical milestones, and clear channels for change requests before work starts. Written clarity protects both the property owner and the contractor.',
        ],
      },
    ],
  },
  {
    slug: 'building-in-ghana-while-living-abroad',
    title: 'Building in Ghana While Living Abroad',
    category: 'Diaspora Guidance',
    readTime: '6 min read',
    summary:
      'How Ghanaians in the diaspora can reduce stress by setting clear reporting expectations, verifying milestones, and planning phased site visits.',
    imageKey: 'heroCommercial',
    sections: [
      {
        heading: 'Establish Structured Communication Before Starting',
        body: [
          'Building from the UK, US, Europe, or elsewhere works best when expectations are documented upfront rather than relying on informal verbal assurances from distant acquaintances.',
          'Agree on how often progress photos or short site videos are shared, what constitutes completion of each stage, and who is authorized to approve layout or material changes.',
        ],
      },
      {
        heading: 'Fund by Completed Stage, Not Open-Ended Requests',
        body: [
          'Tie disbursements to clear physical phases—such as foundation completion, lintel level, roofing, and tiling. Having a trusted local representative or independent quantity check inspect milestones alongside visual updates provides extra peace of mind.',
        ],
      },
    ],
  },
  {
    slug: 'common-construction-mistakes',
    title: 'Common Construction Mistakes',
    category: 'Quality Awareness',
    readTime: '5 min read',
    summary:
      'Frequent site mistakes—from rushing concrete curing and weak block mortar to poor site drainage—and how careful planning prevents them.',
    imageKey: 'interiorFinishes',
    sections: [
      {
        heading: 'Rushing Concrete Curing and Formwork Removal',
        body: [
          'Fresh concrete needs moisture and time to gain structural strength. Removing slab props too early or neglecting to cure concrete slabs and sandcrete blocks in hot Ghanaian weather weakens durability and causes hairline cracking.',
        ],
      },
      {
        heading: 'Overlooking Waterproofing and Site Drainage',
        body: [
          'Damp rising through foundations or leaking flat roofs is far more expensive to fix after tiling and painting. Using proper damp-proof membranes, well-graded compound slopes, and tested plumbing lines before closing walls saves major repair costs later.',
        ],
      },
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Enquiries & Quotations',
    question: 'How do I request a construction quotation from F.K Construction Ltd?',
    answer:
      'You can submit your project details using the Request a Quotation page or call +233 24 488 1518 directly. Sharing your plot location, project type, current construction stage, and whether you already have drawings helps structure an accurate initial discussion.',
  },
  {
    id: 'faq-2',
    category: 'Enquiries & Quotations',
    question: 'Do I need architectural drawings before making an enquiry?',
    answer:
      'Not necessarily. While having architectural or structural drawings makes estimating much more precise, you can still reach out for an early consultation to discuss your plot, goals, and next planning steps.',
  },
  {
    id: 'faq-3',
    category: 'Enquiries & Quotations',
    question: 'Are the service categories and prices fixed online?',
    answer:
      'No fixed prices are published online because every Ghanaian building project differs in soil condition, structural design, location, and finishing choices. Quotations are discussed individually based on your project requirements.',
  },
  {
    id: 'faq-4',
    category: 'Project Scope & Timelines',
    question: 'Where is F.K Construction Ltd located, and which areas can I enquire about?',
    answer:
      'F.K Construction Ltd is based in Ashaiman, Greater Accra, Ghana (Postal address: P.O. Box 84, AS-Ashaiman, Ghana). Enquiries are welcomed for projects in Ashaiman, Tema, Accra, and wider Greater Accra, with other locations discussed upon enquiry.',
  },
  {
    id: 'faq-5',
    category: 'Project Scope & Timelines',
    question: 'How long does it take to build a house in Greater Accra?',
    answer:
      'Construction duration depends on building size, storeys, soil/foundation complexity, weather, and material funding schedule. Realistic timelines are discussed and agreed after reviewing your drawings and site scope.',
  },
  {
    id: 'faq-6',
    category: 'Renovation',
    question: 'Can I enquire about renovating or completing an existing uncompleted structure?',
    answer:
      'Yes. You can select "Renovation and Refurbishment" or specify your current construction stage (such as foundation, blockwork, or roofing completed) in the quotation form so the next steps can be assessed properly.',
  },
  {
    id: 'faq-7',
    category: 'Diaspora & Contact',
    question: 'I live abroad and want to build in Ghana. How should I start?',
    answer:
      'Use our Diaspora Enquiries page to outline your country of residence, Ghana plot location, property type, and preferred start window. You can also call or send a WhatsApp enquiry to +233 24 488 1518 to arrange an initial consultation.',
  },
  {
    id: 'faq-8',
    category: 'Diaspora & Contact',
    question: 'How can I verify or contact F.K Construction Ltd directly?',
    answer:
      'You can call +233 24 488 1518, send a WhatsApp enquiry to +233 24 488 1518 (provisional WhatsApp channel), write to P.O. Box 84, AS-Ashaiman, Ghana, or view the public listing on GhanaYello.',
  },
];

export const ROUTE_SEO: Record<string, PageSeoMeta> = {
  '/': {
    title: 'F.K Construction Ltd | Building Contractors in Ashaiman, Ghana',
    description:
      'F.K Construction Ltd is a building and construction contractor in Ashaiman, Greater Accra, Ghana. Request a quotation for residential, commercial, structural, or renovation works.',
  },
  '/about': {
    title: 'About Us | F.K Construction Ltd — Ashaiman, Ghana',
    description:
      'Learn about F.K Construction Ltd, a building and construction contractor based in Ashaiman, Greater Accra, Ghana, committed to professionalism, integrity, and quality workmanship.',
  },
  '/services': {
    title: 'Construction Services | F.K Construction Ltd Ghana',
    description:
      'Explore proposed construction enquiry categories including residential construction, commercial builds, renovations, foundation works, finishes, and project planning in Greater Accra.',
  },
  '/projects': {
    title: 'Projects & Gallery | F.K Construction Ltd Ghana',
    description:
      'View illustrative Ghanaian architectural and construction photography prepared for F.K Construction Ltd across residential, commercial, structural, and finishing categories.',
  },
  '/approach': {
    title: 'Our Approach & Construction Stages | F.K Construction Ltd',
    description:
      'Discover our proposed 6-step client journey and an educational 7-stage visual guide to building construction in Ghana.',
  },
  '/diaspora': {
    title: 'Diaspora Enquiries | Build in Ghana | F.K Construction Ltd',
    description:
      'Planning to build in Ghana while living abroad? Submit a structured diaspora building enquiry for Ashaiman and Greater Accra via F.K Construction Ltd.',
  },
  '/resources': {
    title: 'Construction Resources & Guides | F.K Construction Ltd',
    description:
      'Read practical guides on planning to build a house in Ghana, understanding construction stages, budgeting in GHS, hiring contractors, and building from abroad.',
  },
  '/faq': {
    title: 'Frequently Asked Questions | F.K Construction Ltd Ghana',
    description:
      'Find answers to common questions about construction quotations, timelines, renovations, diaspora building enquiries, and contacting F.K Construction Ltd.',
  },
  '/contact': {
    title: 'Contact Us | F.K Construction Ltd — Ashaiman, Greater Accra',
    description:
      'Contact F.K Construction Ltd in Ashaiman, Greater Accra, Ghana. Call +233 24 488 1518, send a WhatsApp enquiry, or write to P.O. Box 84, AS-Ashaiman.',
  },
  '/quote': {
    title: 'Request a Quotation | F.K Construction Ltd Ghana',
    description:
      'Submit your building scope, location, construction stage, and estimated budget in Ghana cedis to generate a structured quotation enquiry with F.K Construction Ltd.',
  },
  '/privacy': {
    title: 'Privacy Policy | F.K Construction Ltd',
    description:
      'Privacy and data handling notice for the F.K Construction Ltd website demonstration.',
  },
};
