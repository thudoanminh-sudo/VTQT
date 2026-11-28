export type ChapterId = 'ch1' | 'ch2' | 'ch3' | 'ch4' | 'ch5' | 'ch6';

export interface McqQuizItem {
  id: string;
  type: 'mcq';
  chapterId: ChapterId;
  ref: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface MatchingPair {
  id: string;
  left: string;
  right: string;
}

export interface MatchingQuizItem {
  id: string;
  type: 'matching';
  chapterId: ChapterId;
  ref: string;
  prompt: string;
  pairs: MatchingPair[];
  explanation: string;
}

export interface FillQuizItem {
  id: string;
  type: 'fill';
  chapterId: ChapterId;
  ref: string;
  promptBefore: string;
  promptAfter: string;
  placeholder?: string;
  acceptedAnswers: string[];
  displayAnswer: string;
  explanation: string;
}

export type ServerQuizItem = McqQuizItem | MatchingQuizItem | FillQuizItem;

export const CHAPTER_QUIZ_LABELS: Record<ChapterId, string> = {
  ch1: 'Chapter 1 Quiz · Overview & Management',
  ch2: 'Chapter 2 Quiz · Maritime Transportation',
  ch3: 'Chapter 3 Quiz · Air Transportation',
  ch4: 'Chapter 4 Quiz · Road Transportation',
  ch5: 'Chapter 5 Quiz · Rail Transportation',
  ch6: 'Chapter 6 Quiz · Multimodal Transportation',
};

export function normalizeFillAnswer(raw: string): string {
  return raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .toLowerCase()
    .replace(/,/g, '')
    .replace(/[-_/()]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export const SERVER_QUIZ_BANK: ServerQuizItem[] = [
  // ===================================================================
  // CHAPTER 1: OVERVIEW OF INTERNATIONAL TRANSPORTATION & MANAGEMENT
  // ===================================================================
  {
    id: 'ch1-mcq-1',
    type: 'mcq',
    chapterId: 'ch1',
    ref: 'Ch. 1 · Slide 36',
    question:
      'A freight forwarder issues its own House Bill of Lading (House B/L) to the shipper. In this shipment, the forwarder acts as:',
    options: ['An Agent', 'A Principal (NVOCC)', 'A Consignee', 'A Customs Broker'],
    correctIndex: 1,
    explanation:
      'Issuing its own House B/L makes the forwarder a Principal (contractual carrier / NVOCC) bearing carrier liability end-to-end.',
  },
  {
    id: 'ch1-mcq-2',
    type: 'mcq',
    chapterId: 'ch1',
    ref: 'Ch. 1 · Slide 41',
    question: 'Why do ocean liner carriers sometimes cut spot rates when a vessel is sailing half-empty?',
    options: [
      'Sea transport is variable-cost heavy, so empty slots cost nothing',
      'Sea transport is fixed-cost heavy and unsold slots cannot be stored for tomorrow',
      'Bunker fuel becomes free when ships are underloaded',
      'Port authorities waive all canal dues for half-empty vessels',
    ],
    correctIndex: 1,
    explanation:
      'Capital, crew, and hull costs are fixed in the short run and transport capacity cannot be inventoried.',
  },
  {
    id: 'ch1-mcq-3',
    type: 'mcq',
    chapterId: 'ch1',
    ref: 'Ch. 1 · Slide 48',
    question:
      'An LCL sea shipment weighs 2 tonnes and occupies 5 m³. Under W/M (Revenue Ton) pricing at USD 80/RT, what is the freight?',
    options: ['USD 160 (2 RT)', 'USD 280 (3.5 RT)', 'USD 400 (5 RT)', 'USD 560 (7 RT)'],
    correctIndex: 2,
    explanation:
      'W/M bills on tonnes or m³, whichever is greater: max(2 t, 5 m³) = 5 RT × USD 80 = USD 400.',
  },
  {
    id: 'ch1-mcq-4',
    type: 'mcq',
    chapterId: 'ch1',
    ref: 'Ch. 1 · Slide 50',
    question: 'Under Incoterms® 2020 C-rules (e.g., CIF or CIP), who pays main freight and where does risk pass?',
    options: [
      'Buyer pays main freight; risk passes at destination',
      'Seller pays main freight; risk passes at origin when goods are loaded/handed over',
      'Seller pays main freight and retains transit risk until final warehouse unloading',
      'Carrier absorbs all transit risk under C-rules',
    ],
    correctIndex: 1,
    explanation:
      'Under C-rules, the seller arranges and pays main freight (B/L Prepaid), while risk passes to the buyer at origin.',
  },
  {
    id: 'ch1-match-1',
    type: 'matching',
    chapterId: 'ch1',
    ref: 'Ch. 1 · Core Concepts',
    prompt: 'Match each Chapter 1 term on the left with its exact description on the right.',
    pairs: [
      {
        id: 'm1',
        left: 'DWT (Deadweight Tonnage)',
        right: 'Total weight of cargo, fuel, water, stores & crew a ship can carry',
      },
      {
        id: 'm2',
        left: 'Liner Shipping',
        right: 'Fixed routes, published schedules, and tariff rates per box/RT',
      },
      {
        id: 'm3',
        left: 'OTIF KPI',
        right: 'Measures whether orders arrive both on time AND in full quantity',
      },
      {
        id: 'm4',
        left: 'Backhaul Lane',
        right: 'Return trade lane with empty container surplus and steep rate discounts',
      },
    ],
    explanation:
      'DWT measures total carrying weight; Liner runs fixed schedules; OTIF checks On-Time In-Full; Backhaul repositions empty boxes.',
  },
  {
    id: 'ch1-fill-1',
    type: 'fill',
    chapterId: 'ch1',
    ref: 'Ch. 1 · Slide 12',
    promptBefore: 'One standard 40-foot shipping container equals',
    promptAfter: 'TEU.',
    placeholder: 'Enter number',
    acceptedAnswers: ['2', 'two'],
    displayAnswer: '2',
    explanation: 'TEU stands for Twenty-Foot Equivalent Unit (20 ft = 1 TEU, 40 ft = 2 TEU).',
  },
  {
    id: 'ch1-fill-2',
    type: 'fill',
    chapterId: 'ch1',
    ref: 'Ch. 1 · Slide 27',
    promptBefore: 'Using two or more modes of transport under ONE single contract with one liable MTO is called',
    promptAfter: 'transportation.',
    placeholder: '1 word',
    acceptedAnswers: ['multimodal', 'multimodal transport', 'multi modal'],
    displayAnswer: 'Multimodal',
    explanation: 'Multimodal uses ≥2 modes under one single contract; Intermodal uses separate contracts per leg.',
  },
  {
    id: 'ch1-fill-3',
    type: 'fill',
    chapterId: 'ch1',
    ref: 'Ch. 1 · Slide 39',
    promptBefore: 'The sum of goods price, freight, insurance, duties, and port/inland fees to the buyer’s door is the total',
    promptAfter: 'cost.',
    placeholder: '1 word',
    acceptedAnswers: ['landed', 'landed cost'],
    displayAnswer: 'landed',
    explanation: 'Buyers make sourcing decisions on Total Landed Cost, not freight rate alone.',
  },
  {
    id: 'ch1-fill-4',
    type: 'fill',
    chapterId: 'ch1',
    ref: 'Ch. 1 · Slide 61',
    promptBefore: 'Unlike batch EDI files, an',
    promptAfter: 'lets a TMS query a container’s live status in real time within seconds.',
    placeholder: '3-letter acronym',
    acceptedAnswers: ['api', 'apis'],
    displayAnswer: 'API',
    explanation: 'APIs provide instant real-time track-and-trace integration between carriers and shippers.',
  },

  // ===================================================================
  // CHAPTER 2: INTERNATIONAL MARITIME TRANSPORTATION
  // ===================================================================
  {
    id: 'ch2-mcq-1',
    type: 'mcq',
    chapterId: 'ch2',
    ref: 'Ch. 2 · Sea Documents',
    question: 'Which of the following is NOT one of the three core legal functions of an ocean Bill of Lading?',
    options: [
      'Receipt of goods shipped on board',
      'Evidence of the contract of carriage',
      'Negotiable document of title to the goods',
      'Certificate of Origin for preferential import tariffs',
    ],
    correctIndex: 3,
    explanation:
      'An ocean B/L acts as receipt, evidence of contract, and negotiable document of title—C/O is issued separately for tariff preferences.',
  },
  {
    id: 'ch2-mcq-2',
    type: 'mcq',
    chapterId: 'ch2',
    ref: 'Ch. 2 · Chartering',
    question: 'Under a Time Charter (e.g., NYPE), which cost category is paid by the CHARTERER rather than the shipowner?',
    options: [
      'Vessel capital financing and hull depreciation',
      'Master and crew monthly wages',
      'Voyage costs (bunker fuel, port dues, canal tolls) & cargo handling',
      'Dry-docking hull insurance',
    ],
    correctIndex: 2,
    explanation:
      'Under a Time Charter, the shipowner covers Capital & Operating costs while the charterer pays Voyage & Cargo-handling costs.',
  },
  {
    id: 'ch2-mcq-3',
    type: 'mcq',
    chapterId: 'ch2',
    ref: 'Ch. 2 · Port Time',
    question:
      'Allowed laytime is 4 days, demurrage is USD 12,000/day, and loading takes 5.5 days. What is owed?',
    options: [
      'Shipowner pays USD 9,000 despatch to charterer',
      'Charterer pays USD 18,000 demurrage to shipowner',
      'Charterer pays USD 9,000 demurrage to shipowner',
      'No payment because fractions of a day are excluded',
    ],
    correctIndex: 1,
    explanation: '1.5 excess days × USD 12,000/day = USD 18,000 demurrage payable by the charterer.',
  },
  {
    id: 'ch2-mcq-4',
    type: 'mcq',
    chapterId: 'ch2',
    ref: 'Ch. 2 · Marine Insurance',
    question: 'Under York-Antwerp Rules, water damage from intentionally flooding a hold to extinguish a shipboard fire is:',
    options: [
      'Particular Average borne solely by the flooded hold’s cargo owner',
      'General Average shared proportionally by the shipowner and all saved cargo interests',
      'Always excluded from every insurance policy',
      'Bareboat charter hire',
    ],
    correctIndex: 1,
    explanation:
      'Intentional, reasonable sacrifice made in common peril to save ship and cargo is General Average.',
  },
  {
    id: 'ch2-match-1',
    type: 'matching',
    chapterId: 'ch2',
    ref: 'Ch. 2 · Maritime Conventions & Standards',
    prompt: 'Match each maritime convention or standard with its key rule from Chapter 2.',
    pairs: [
      {
        id: 'm1',
        left: 'Hague-Visby Rules',
        right: 'Sea carrier limit of 666.67 SDR/package or 2 SDR/kg (3-day concealed notice)',
      },
      {
        id: 'm2',
        left: 'SOLAS VGM',
        right: 'Mandatory shipper Verified Gross Mass declaration before container loading',
      },
      {
        id: 'm3',
        left: 'MARPOL Annex VI',
        right: 'Caps marine bunker fuel sulphur content at 0.50% globally',
      },
      {
        id: 'm4',
        left: 'Sea Waybill (SWB)',
        right: 'Non-negotiable sea receipt releasing cargo without surrendering paper originals',
      },
    ],
    explanation:
      'Hague-Visby sets 666.67/2 SDR caps; SOLAS enforces VGM; MARPOL enforces 0.50% sulphur; SWB allows fast non-negotiable release.',
  },
  {
    id: 'ch2-fill-1',
    type: 'fill',
    chapterId: 'ch2',
    ref: 'Ch. 2 · B/L Types',
    promptBefore: 'A Bill of Lading with NO remarks noting defective cargo or damaged packaging is called a',
    promptAfter: 'Bill of Lading.',
    placeholder: '1 word',
    acceptedAnswers: ['clean', 'clean b/l', 'clean bl'],
    displayAnswer: 'Clean',
    explanation: 'Documentary Letters of Credit under UCP 600 require a Clean B/L.',
  },
  {
    id: 'ch2-fill-2',
    type: 'fill',
    chapterId: 'ch2',
    ref: 'Ch. 2 · Maritime Law',
    promptBefore: 'Under the Hague-Visby Rules, the carrier’s weight-based liability cap is',
    promptAfter: 'SDR per kilogram (or 666.67 SDR per package).',
    placeholder: 'Number',
    acceptedAnswers: ['2', '2 sdr', '2 sdr/kg', 'two'],
    displayAnswer: '2',
    explanation: 'Hague-Visby limits sea carrier liability to 666.67 SDR/package or 2 SDR/kg, whichever is higher.',
  },
  {
    id: 'ch2-fill-3',
    type: 'fill',
    chapterId: 'ch2',
    ref: 'Ch. 2 · Chartering',
    promptBefore: 'To start the laytime clock upon arriving at port, the ship’s Master tenders a Notice of',
    promptAfter: '(NOR).',
    placeholder: '1 word',
    acceptedAnswers: ['readiness'],
    displayAnswer: 'Readiness',
    explanation: 'A valid Notice of Readiness (NOR) signals that the vessel has arrived and is ready to load/discharge.',
  },
  {
    id: 'ch2-fill-4',
    type: 'fill',
    chapterId: 'ch2',
    ref: 'Ch. 2 · Insurance Valuation',
    promptBefore: 'Under standard marine insurance practice and UCP 600, cargo is typically insured for',
    promptAfter: '% of CIF value.',
    placeholder: 'Percentage number',
    acceptedAnswers: ['110', '110%'],
    displayAnswer: '110',
    explanation: 'CIF + 10% (110% CIF) covers the cargo cost plus expected trade profit/expenses.',
  },

  // ===================================================================
  // CHAPTER 3: INTERNATIONAL AIR TRANSPORTATION
  // ===================================================================
  {
    id: 'ch3-mcq-1',
    type: 'mcq',
    chapterId: 'ch3',
    ref: 'Ch. 3 · Chargeable Weight',
    question:
      'An air freight carton measures 120 cm × 100 cm × 100 cm and weighs 150 kg. Using the standard 6,000 divisor, what is its Chargeable Weight?',
    options: ['150 kg', '180 kg', '200 kg', '240 kg'],
    correctIndex: 2,
    explanation:
      'Volumetric weight = (120 × 100 × 100) ÷ 6,000 = 200 kg. Since 200 kg > 150 kg actual weight, Chargeable Weight = 200 kg.',
  },
  {
    id: 'ch3-mcq-2',
    type: 'mcq',
    chapterId: 'ch3',
    ref: 'Ch. 3 · Air Documents',
    question: 'How does an airline release cargo covered by a Master Air Waybill (MAWB) at destination?',
    options: [
      'Only after the consignee surrenders all three endorsed original AWBs',
      'Directly to the named consignee upon ID verification and settlement of charges/customs',
      'Only after converting the AWB into an ocean B/L',
      'Through public port auction',
    ],
    correctIndex: 1,
    explanation:
      'An AWB is strictly non-negotiable and NOT a document of title, so cargo is delivered directly to the named consignee.',
  },
  {
    id: 'ch3-mcq-3',
    type: 'mcq',
    chapterId: 'ch3',
    ref: 'Ch. 3 · Weight Breaks',
    question:
      'An airline quotes USD 3.00/kg for +100 kg and USD 2.50/kg for +300 kg. For a 270 kg shipment, which billing option costs less?',
    options: [
      '270 kg at USD 3.00/kg (USD 810)',
      'Declaring at the 300 kg weight-break minimum at USD 2.50/kg (USD 750)',
      'Both equal USD 810',
      'Splitting into three 90 kg consignments',
    ],
    correctIndex: 1,
    explanation:
      'Declaring at the +300 kg breakpoint (300 × $2.50 = $750) saves $60 vs 270 × $3.00 = $810.',
  },
  {
    id: 'ch3-mcq-4',
    type: 'mcq',
    chapterId: 'ch3',
    ref: 'Ch. 3 · Dangerous Goods',
    question: 'Which UN code covers standalone Lithium-ion batteries subject to Cargo Aircraft Only & 30% state-of-charge limits?',
    options: ['UN 3480', 'UN 3481', 'UN 1950', 'UN 1203'],
    correctIndex: 0,
    explanation:
      'UN 3480 is standalone lithium-ion batteries (strictest CAO/30% SoC rules); UN 3481 is lithium-ion packed with/in equipment.',
  },
  {
    id: 'ch3-match-1',
    type: 'matching',
    chapterId: 'ch3',
    ref: 'Ch. 3 · Air Operations & Metrics',
    prompt: 'Match each air cargo term with its exact definition.',
    pairs: [
      {
        id: 'm1',
        left: 'Freight Load Factor',
        right: 'Ratio of paid Cargo Tonne-Kilometres (CTK) to Available Capacity (ACTK)',
      },
      {
        id: 'm2',
        left: 'LD3 (AKE)',
        right: 'Contoured lower-deck aircraft container fitting wide-body bellies',
      },
      {
        id: 'm3',
        left: 'Belly Cargo',
        right: 'Freight carried beneath the passenger cabin on scheduled passenger flights',
      },
      {
        id: 'm4',
        left: 'Original 2 (Pink) AWB',
        right: 'AWB copy that travels with the cargo for the consignee',
      },
    ],
    explanation:
      'FLF = CTK ÷ ACTK; LD3/AKE is a contoured lower-deck ULD; Belly cargo rides passenger lower decks; Pink Original 2 goes to consignee.',
  },
  {
    id: 'ch3-fill-1',
    type: 'fill',
    chapterId: 'ch3',
    ref: 'Ch. 3 · Montreal Convention',
    promptBefore: 'Effective 28 December 2024, the Montreal Convention 1999 caps airline cargo liability at',
    promptAfter: 'SDR per kilogram.',
    placeholder: 'Number',
    acceptedAnswers: ['26', '26 sdr', '26 sdr/kg'],
    displayAnswer: '26',
    explanation: 'ICAO raised the Montreal Convention 1999 air cargo liability limit from 22 to 26 SDR/kg.',
  },
  {
    id: 'ch3-fill-2',
    type: 'fill',
    chapterId: 'ch3',
    ref: 'Ch. 3 · Air Pricing',
    promptBefore: 'For standard air freight, volumetric weight (kg) equals L × W × H (in cm) divided by',
    promptAfter: '(whereas express integrators divide by 5,000).',
    placeholder: 'Divisor number',
    acceptedAnswers: ['6000', '6 000'],
    displayAnswer: '6,000',
    explanation: 'Standard IATA air freight uses the 6,000 cm³/kg divisor (= 166.67 kg/m³).',
  },
  {
    id: 'ch3-fill-3',
    type: 'fill',
    chapterId: 'ch3',
    ref: 'Ch. 3 · Claims Notice',
    promptBefore: 'Under the Montreal Convention, written complaint for cargo DAMAGE must be filed within',
    promptAfter: 'days from receipt (and 21 days for delay).',
    placeholder: 'Days',
    acceptedAnswers: ['14', '14 days', 'fourteen'],
    displayAnswer: '14',
    explanation: 'Montreal Convention sets 14 days for damage claims and 21 days for delay claims.',
  },
  {
    id: 'ch3-fill-4',
    type: 'fill',
    chapterId: 'ch3',
    ref: 'Ch. 3 · Equipment',
    promptBefore: 'Standardized aircraft pallets (like PMC) and contoured containers (like LD3) are collectively called',
    promptAfter: '(3-letter acronym).',
    placeholder: '3-letter acronym',
    acceptedAnswers: ['uld', 'ulds'],
    displayAnswer: 'ULD',
    explanation: 'Unit Load Devices (ULDs) lock securely into aircraft cargo holds to speed up ground handling.',
  },

  // ===================================================================
  // CHAPTER 4: INTERNATIONAL ROAD TRANSPORTATION
  // ===================================================================
  {
    id: 'ch4-mcq-1',
    type: 'mcq',
    chapterId: 'ch4',
    ref: 'Ch. 4 · CMR Convention',
    question: 'When does the CMR Convention (1956) apply mandatorily to an international road shipment?',
    options: [
      'Only when both countries are inside the EU Schengen zone',
      'When a road contract for reward moves goods between two countries and at least one is a CMR Contracting State',
      'Only for domestic trucking under 100 km',
      'Only when cargo travels by TIR Carnet',
    ],
    correctIndex: 1,
    explanation:
      'CMR applies to any international road carriage for reward between two states when either origin or destination is a CMR Party.',
  },
  {
    id: 'ch4-mcq-2',
    type: 'mcq',
    chapterId: 'ch4',
    ref: 'Ch. 4 · Road Traffic Rights',
    question:
      'A Malaysian-registered truck carries electronics from Bangkok (Thailand) to Hanoi (Vietnam). Which traffic right is this?',
    options: ['Bilateral traffic', 'Transit traffic', 'Cross-trade (3rd-country haulage)', 'Cabotage'],
    correctIndex: 2,
    explanation:
      'Cross-trade occurs when a carrier registered in Country A transports cargo between Country B and Country C.',
  },
  {
    id: 'ch4-mcq-3',
    type: 'mcq',
    chapterId: 'ch4',
    ref: 'Ch. 4 · Customs Transit',
    question: 'Which statement accurately describes the CMR Consignment Note?',
    options: [
      'It is a negotiable document of title transferable by endorsement like an ocean B/L',
      'It is issued in 3 originals (Red, Blue, Green) and is NOT a document of title',
      'It must always be stamped by IMO before departure',
      'It only covers inland barge legs',
    ],
    correctIndex: 1,
    explanation:
      'The CMR note (or e-CMR) evidences the road carriage contract and receipt in 3 originals, but is strictly non-negotiable.',
  },
  {
    id: 'ch4-mcq-4',
    type: 'mcq',
    chapterId: 'ch4',
    ref: 'Ch. 4 · Road LTL Pricing',
    question: 'An LTL road consignment weighs 900 kg and occupies 4 m³. Using 1 m³ = 333 kg, what is the chargeable weight?',
    options: ['900 kg', '1,000 kg', '1,332 kg', '4,000 kg'],
    correctIndex: 2,
    explanation: 'Volumetric weight = 4 m³ × 333 kg/m³ = 1,332 kg, which exceeds the 900 kg actual weight.',
  },
  {
    id: 'ch4-match-1',
    type: 'matching',
    chapterId: 'ch4',
    ref: 'Ch. 4 · Regional Systems & Regulations',
    prompt: 'Match each road transport system or regulation with its exact description.',
    pairs: [
      {
        id: 'm1',
        left: 'ACTS (AFAFGIT Protocol 7)',
        right: 'ASEAN electronic customs transit system linking member borders under one guarantee',
      },
      {
        id: 'm2',
        left: 'TIR / eTIR',
        right: 'International customs-sealed road transit resting on 5 pillars & guarantee chain',
      },
      {
        id: 'm3',
        left: 'Huu Nghi Smart Border Gate',
        right: 'Lang Son pilot corridor using automated/AGV lanes for 24/7 VN–China clearance',
      },
      {
        id: 'm4',
        left: 'Cabotage',
        right: 'Domestic point-to-point haulage inside a foreign country (strictly restricted)',
      },
    ],
    explanation:
      'ACTS serves ASEAN customs transit; TIR/eTIR uses sealed transit guarantees; Huu Nghi pilots VN–China smart gates; Cabotage is domestic foreign haulage.',
  },
  {
    id: 'ch4-fill-1',
    type: 'fill',
    chapterId: 'ch4',
    ref: 'Ch. 4 · CMR Liability',
    promptBefore: 'Under the CMR Convention, road carrier compensation for lost/damaged cargo is capped at',
    promptAfter: 'SDR per kilogram of gross weight.',
    placeholder: 'Decimal number',
    acceptedAnswers: ['8.33', '8.33 sdr', '8.33 sdr/kg'],
    displayAnswer: '8.33',
    explanation: 'CMR sets a liability limit of 8.33 SDR/kg gross weight (and carriage charges max for delay).',
  },
  {
    id: 'ch4-fill-2',
    type: 'fill',
    chapterId: 'ch4',
    ref: 'Ch. 4 · Weight Regulations',
    promptBefore: 'Under Vietnam Circular 39/2024/TT-BGTVT, the maximum gross weight for a 6-axle tractor-semitrailer is',
    promptAfter: 'tonnes (compared with 40 tonnes standard in the EU).',
    placeholder: 'Number',
    acceptedAnswers: ['48', '48 t', '48t', '48 tonnes', '48 tons'],
    displayAnswer: '48',
    explanation: 'Vietnam permits up to 48 tonnes for 6-axle combinations (EU standard cap is 40 tonnes, 44 tonnes intermodal).',
  },
  {
    id: 'ch4-fill-3',
    type: 'fill',
    chapterId: 'ch4',
    ref: 'Ch. 4 · Road Pricing',
    promptBefore: 'In road LTL pricing, 1 cubic meter (1 m³) is converted to',
    promptAfter: 'kilograms of volumetric weight.',
    placeholder: 'Number',
    acceptedAnswers: ['333', '333 kg'],
    displayAnswer: '333',
    explanation: 'Road LTL typically uses 1 m³ = 333 kg (1,000 kg = 3 m³).',
  },
  {
    id: 'ch4-fill-4',
    type: 'fill',
    chapterId: 'ch4',
    ref: 'Ch. 4 · CMR Notice',
    promptBefore: 'Under CMR, written reservations for non-apparent (concealed) damage must reach the carrier within',
    promptAfter: 'days of delivery (excluding Sundays and public holidays).',
    placeholder: 'Days',
    acceptedAnswers: ['7', '7 days', 'seven'],
    displayAnswer: '7',
    explanation: 'CMR gives 7 days (excluding Sundays & public holidays) for non-apparent damage and 21 days for delay.',
  },

  // ===================================================================
  // CHAPTER 5: INTERNATIONAL RAIL TRANSPORTATION
  // ===================================================================
  {
    id: 'ch5-mcq-1',
    type: 'mcq',
    chapterId: 'ch5',
    ref: 'Ch. 5 · CIM vs SMGS',
    question: 'Which pair accurately contrasts CIM (OTIF) and SMGS (OSJD) international rail regimes?',
    options: [
      'CIM covers Vietnam & China; SMGS covers Western Europe only',
      'CIM caps liability at 17 SDR/kg & serves as a customs transit doc; SMGS uses invoice value & is NOT a customs transit doc',
      'Both CIM and SMGS cap liability at 2 SDR/kg',
      'SMGS uses English & French while CIM uses Russian & Chinese',
    ],
    correctIndex: 1,
    explanation:
      'CIM (OTIF) caps liability at 17 SDR/kg and counts as a customs transit document; SMGS (OSJD) covers VN/China/Russia with invoice-value claims and is not a customs transit doc.',
  },
  {
    id: 'ch5-mcq-2',
    type: 'mcq',
    chapterId: 'ch5',
    ref: 'Ch. 5 · Vietnam–China Corridors',
    question: 'Why can standard-gauge freight trains from China reach Yen Vien (Hanoi) directly via Dong Dang without border transshipment?',
    options: [
      'Because Vietnam’s entire national network is 1,520 mm broad gauge',
      'Because the Hanoi–Dong Dang line is dual-gauge (1,000 mm / 1,435 mm), unlike Lao Cai–Hekou',
      'Because trains run on highway tires across Lang Son',
      'Because Dong Dang uses air-cushion tracks',
    ],
    correctIndex: 1,
    explanation:
      'The Hanoi–Dong Dang route features dual-gauge track to Yen Vien, whereas Lao Cai–Hekou requires a gauge break.',
  },
  {
    id: 'ch5-mcq-3',
    type: 'mcq',
    chapterId: 'ch5',
    ref: 'Ch. 5 · SMGS Tariffs & Payment',
    question: 'Under SMGS Article 31, who normally pays rail freight charges on origin vs. destination national networks?',
    options: [
      'Consignee always pays 100% of every leg',
      'Sender pays departure railway charges; Consignee pays destination railway charges',
      'OTIF pays both ends from Geneva',
      'Only customs brokers may pay rail freight',
    ],
    correctIndex: 1,
    explanation:
      'Under SMGS Art. 31, sender pays origin network charges, consignee pays destination charges, and transit legs are settled via designated transit payers (ETT/MTT in CHF).',
  },
  {
    id: 'ch5-mcq-4',
    type: 'mcq',
    chapterId: 'ch5',
    ref: 'Ch. 5 · Rolling Stock',
    question: 'Which rail wagon type is engineered to carry 20ft and 40ft ISO shipping containers via twist-locks?',
    options: ['Hopper wagon', 'Tank wagon', 'Flat wagon', 'Open gondola'],
    correctIndex: 2,
    explanation: 'Container flat wagons (flatcars) lock standardized ISO containers onto rail chassis.',
  },
  {
    id: 'ch5-match-1',
    type: 'matching',
    chapterId: 'ch5',
    ref: 'Ch. 5 · Track Gauges & Organizations',
    prompt: 'Match each rail gauge or regime with its correct specification.',
    pairs: [
      {
        id: 'm1',
        left: '1,000 mm (Metre Gauge)',
        right: 'Accounts for ~85% of Vietnam’s legacy domestic rail network',
      },
      {
        id: 'm2',
        left: '1,435 mm (Standard Gauge)',
        right: 'Used across China, EU, and Vietnam’s new Lao Cai–Hanoi–Hai Phong line',
      },
      {
        id: 'm3',
        left: '1,520 mm (Broad Gauge)',
        right: 'Used across Russia, Kazakhstan, and CIS rail networks',
      },
      {
        id: 'm4',
        left: 'CIM/SMGS Common Note',
        right: 'Joint CIT + OSJD document avoiding re-consignment between Eurasia & Europe',
      },
    ],
    explanation:
      '1,000 mm = VN legacy metre gauge; 1,435 mm = China/EU standard; 1,520 mm = Russia/Kazakhstan broad; CIM/SMGS bridges both legal zones.',
  },
  {
    id: 'ch5-fill-1',
    type: 'fill',
    chapterId: 'ch5',
    ref: 'Ch. 5 · COTIF/CIM Liability',
    promptBefore: 'Under the European COTIF/CIM rail convention, carrier liability for cargo loss or damage is capped at',
    promptAfter: 'SDR per kilogram (and 4× carriage charges for delay).',
    placeholder: 'Number',
    acceptedAnswers: ['17', '17 sdr', '17 sdr/kg', 'seventeen'],
    displayAnswer: '17',
    explanation: 'COTIF/CIM sets a rail carrier liability limit of 17 SDR/kg.',
  },
  {
    id: 'ch5-fill-2',
    type: 'fill',
    chapterId: 'ch5',
    ref: 'Ch. 5 · OSJD Agreement',
    promptBefore: 'International rail shipments between Vietnam, China, and Russia operate under the',
    promptAfter: 'agreement (managed by OSJD, using a 6-sheet consignment note).',
    placeholder: '4-letter acronym',
    acceptedAnswers: ['smgs'],
    displayAnswer: 'SMGS',
    explanation: 'SMGS (Agreement on International Goods Transport by Rail) governs OSJD member states including Vietnam and China.',
  },
  {
    id: 'ch5-fill-3',
    type: 'fill',
    chapterId: 'ch5',
    ref: 'Ch. 5 · Rail Tariffs',
    promptBefore: 'Both the ETT (Uniform Transit Tariff) and MTT (International Transit Tariff) express rail transit tariffs in',
    promptAfter: '(3-letter currency code for Swiss Francs).',
    placeholder: '3-letter currency',
    acceptedAnswers: ['chf', 'swiss francs', 'swiss franc'],
    displayAnswer: 'CHF',
    explanation: 'SMGS transit tariffs ETT and MTT are calculated in Swiss Francs (CHF).',
  },
  {
    id: 'ch5-fill-4',
    type: 'fill',
    chapterId: 'ch5',
    ref: 'Ch. 5 · Vietnam Legislation',
    promptBefore: 'Vietnam’s updated Railway Law No.',
    promptAfter: '/2025/QH15 takes effect on 1 January 2026 to modernize rail investment and standard-gauge links.',
    placeholder: 'Law number',
    acceptedAnswers: ['95', '95/2025/qh15'],
    displayAnswer: '95',
    explanation: 'Vietnam Railway Law 95/2025/QH15 enters into force on 1 January 2026.',
  },

  // ===================================================================
  // CHAPTER 6: MULTIMODAL TRANSPORTATION
  // ===================================================================
  {
    id: 'ch6-mcq-1',
    type: 'mcq',
    chapterId: 'ch6',
    ref: 'Ch. 6 · Legal Framework',
    question:
      'Since the 1980 UN Multimodal Convention never entered into force, what international framework governs most commercial MT documents today?',
    options: [
      'SOLAS Chapter XII',
      'UNCTAD/ICC Rules for Multimodal Transport Documents (1992) + national laws like VN Decree 87/2009',
      'The Warsaw Air Treaty of 1929',
      'A verbal agreement at the port gate',
    ],
    correctIndex: 1,
    explanation:
      'UNCTAD/ICC Rules (1992) provide the global contractual baseline, mirrored in Vietnam by Decree 87/2009/ND-CP (amended 144/2018).',
  },
  {
    id: 'ch6-mcq-2',
    type: 'mcq',
    chapterId: 'ch6',
    ref: 'Ch. 6 · Modified Network Liability',
    question:
      'Under Modified Network Liability (UNCTAD/ICC Rules), if concealed cargo loss occurs on an unknown leg and the contract includes NO sea or inland waterway leg, what limit applies?',
    options: [
      '2 SDR per kg',
      '8.33 SDR per kg',
      '17 SDR per kg',
      '26 SDR per kg',
    ],
    correctIndex: 1,
    explanation:
      'Base fallback is 666.67 SDR/pkg or 2 SDR/kg if sea/IWT is included, rising to 8.33 SDR/kg when there is NO sea or inland waterway leg.',
  },
  {
    id: 'ch6-mcq-3',
    type: 'mcq',
    chapterId: 'ch6',
    ref: 'Ch. 6 · Multimodal Documents',
    question: 'Which ICC UCP 600 article specifically sets banking rules for a Multimodal Transport Document covering ≥2 modes?',
    options: ['Article 14', 'Article 19', 'Article 28', 'Article 39'],
    correctIndex: 1,
    explanation:
      'UCP 600 Article 19 governs Transport Documents Covering at Least Two Different Modes of Transport (e.g., FIATA FBL).',
  },
  {
    id: 'ch6-mcq-4',
    type: 'mcq',
    chapterId: 'ch6',
    ref: 'Ch. 6 · Bridges & Models',
    question: 'Cargo shipped from Hai Phong to Los Angeles by sea and then railed inland to Chicago on one through-document illustrates a:',
    options: ['Mini-bridge', 'Micro-bridge', 'Transshipment at sea', 'Road Feeder Service (RFS)'],
    correctIndex: 1,
    explanation:
      'Micro-bridge connects an overseas port via ocean + inland rail directly to an interior destination city (like Chicago).',
  },
  {
    id: 'ch6-match-1',
    type: 'matching',
    chapterId: 'ch6',
    ref: 'Ch. 6 · Models & Documents',
    prompt: 'Match each multimodal term or model with its exact meaning.',
    pairs: [
      {
        id: 'm1',
        left: 'FIATA FBL',
        right: 'Negotiable multimodal Bill of Lading accepted by L/C banks under UCP 600 Art. 19',
      },
      {
        id: 'm2',
        left: 'RFS (Road Feeder Service)',
        right: 'Bonded airport-to-airport truck leg operated under an airline flight number & AWB',
      },
      {
        id: 'm3',
        left: 'COFC',
        right: 'Rail–road model lifting ISO containers onto rail flatcars without truck chassis',
      },
      {
        id: 'm4',
        left: 'Sea–Air (e.g., via Dubai)',
        right: 'Hybrid corridor cutting transit time ~50% vs sea and costing ~40–50% less than air',
      },
    ],
    explanation:
      'FIATA FBL is negotiable; RFS runs bonded trucks on airline flight numbers; COFC places containers on flatcars; Sea–Air balances time and cost.',
  },
  {
    id: 'ch6-fill-1',
    type: 'fill',
    chapterId: 'ch6',
    ref: 'Ch. 6 · MTO Licensing',
    promptBefore: 'Under Vietnam Decree 87/2009 (amended 144/2018), an international MTO must maintain assets or guarantees of at least',
    promptAfter: 'SDR (licensed by the Ministry of Construction for 5 years).',
    placeholder: 'Number',
    acceptedAnswers: ['80000', '80 000', '80000 sdr'],
    displayAnswer: '80,000',
    explanation: 'Vietnam requires international MTOs to hold ≥80,000 SDR in assets or equivalent bank/insurance guarantee.',
  },
  {
    id: 'ch6-fill-2',
    type: 'fill',
    chapterId: 'ch6',
    ref: 'Ch. 6 · Claims Time-Bars',
    promptBefore: 'Under UNCTAD/ICC Rules & VN Decree 87, goods not delivered within',
    promptAfter: 'days after the agreed delivery date may be treated as lost (and lawsuits face a 9-month time-bar).',
    placeholder: 'Days',
    acceptedAnswers: ['90', '90 days', 'ninety'],
    displayAnswer: '90',
    explanation: '90 consecutive days past the agreed date establishes presumption of total loss; written non-apparent notice is 6 days.',
  },
  {
    id: 'ch6-fill-3',
    type: 'fill',
    chapterId: 'ch6',
    ref: 'Ch. 6 · Modal Shift Capacity',
    promptBefore: 'In a Rail–Road–IWT–Sea corridor, one 100-TEU inland waterway barge replaces approximately',
    promptAfter: 'heavy road trucks.',
    placeholder: 'Number',
    acceptedAnswers: ['50', '50 trucks', 'fifty'],
    displayAnswer: '50',
    explanation: 'Because one truck typically hauls 1×40ft (2 TEU), a 100-TEU barge replaces roughly 50 trucks.',
  },
  {
    id: 'ch6-fill-4',
    type: 'fill',
    chapterId: 'ch6',
    ref: 'Ch. 6 · MTO Legal Role',
    promptBefore: 'To qualify as multimodal transport, the MTO must contract in its own name as a',
    promptAfter: '(not merely acting as a forwarding agent).',
    placeholder: '1 word',
    acceptedAnswers: ['principal'],
    displayAnswer: 'Principal',
    explanation: 'An MTO assumes end-to-end carrier responsibility as a Principal under one single MT contract.',
  },
];
