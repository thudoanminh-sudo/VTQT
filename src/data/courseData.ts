export type ChapterId = 'ch1' | 'ch2' | 'ch3' | 'ch4' | 'ch5' | 'ch6';

export interface ChapterMeta {
  id: ChapterId;
  number: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  slideSource: string;
}

export interface TermItem {
  id: string;
  chapterId: ChapterId;
  term: string;
  abbr?: string;
  vietnamese?: string;
  subtopic: string;
  ref: string;
  definition: string;
  keyPoint: string;
  example?: string;
  formula?: string;
}

export const COURSE_META = {
  courseName: 'International Transportation',
  classCode: 'Vận tải quốc tế (TA)-2-2-26(N08)',
  lecturer: 'MSc. Doan Minh Thu',
  university: 'Phenikaa University',
};

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'ch1',
    number: 1,
    title: 'Overview of International Transportation and Transportation Management',
    shortTitle: 'Overview & Management',
    subtitle:
      'Economic roles, BOP, DWT/TEU, FCL/LCL, Liner vs Tramp, actors, costing/W/M, Incoterms, KPIs & EDI/API',
    slideSource: 'Chapter 1 Lecture Slides',
  },
  {
    id: 'ch2',
    number: 2,
    title: 'International Maritime Transportation',
    shortTitle: 'Maritime Transportation',
    subtitle:
      'Economies of scale, chokepoints, Hague-Visby/Hamburg, SOLAS VGM, ISO 6346, B/L, charters, laytime & marine insurance',
    slideSource: 'Chapter 2 Lecture Slides',
  },
  {
    id: 'ch3',
    number: 3,
    title: 'International Air Transportation',
    shortTitle: 'Air Transportation',
    subtitle:
      'Total cost logic, belly vs freighter, CTK/ACTK, Montreal Convention 26 SDR/kg, DGR lithium rules, ULDs, AWB & 1:6000 pricing',
    slideSource: 'Chapter 3 Lecture Slides',
  },
  {
    id: 'ch4',
    number: 4,
    title: 'International Road Transportation',
    shortTitle: 'Road Transportation',
    subtitle:
      'CMR 8.33 SDR/kg, TIR/eTIR, ASEAN ACTS & GMS CBTA, VN 48t vs EU 40t limits, FTL/LTL (1 m³ = 333 kg) & smart border gates',
    slideSource: 'Chapter 4 Lecture Slides',
  },
  {
    id: 'ch5',
    number: 5,
    title: 'International Rail Transportation',
    shortTitle: 'Rail Transportation',
    subtitle:
      'COTIF/CIM (17 SDR/kg) vs OSJD/SMGS, CIM/SMGS note, VN Rail Law 95/2025, 1,000/1,435/1,520 mm gauges, wagons & ETT/MTT',
    slideSource: 'Chapter 5 Lecture Slides',
  },
  {
    id: 'ch6',
    number: 6,
    title: 'Multimodal Transportation',
    shortTitle: 'Multimodal Transportation',
    subtitle:
      'UNCTAD/ICC Rules, Decree 87/2009, Modified Network Liability, VO/NVO-MTO, FIATA FBL, Sea–Air/RFS/COFC & landbridges',
    slideSource: 'Chapter 6 Lecture Slides',
  },
];

export const COURSE_TERMS: TermItem[] = [
  // ==================== CHAPTER 1 ====================
  {
    id: 'ch1-transportation-economic',
    chapterId: 'ch1',
    term: 'Transportation (Economic Terms)',
    subtopic: '1.1 Definition & Roles',
    ref: 'Ch. 1 · Slides 5–7',
    definition:
      'The movement of goods and people that satisfies two conditions simultaneously: it is a material production activity and an independent economic activity.',
    keyPoint:
      'Changes spatial position without creating new physical products, consuming raw materials, or storing unsold capacity.',
    example: 'An empty container slot on a vessel sailing today cannot be stored and sold tomorrow.',
  },
  {
    id: 'ch1-three-elements',
    chapterId: 'ch1',
    term: 'Three Elements of Transportation Production',
    subtopic: '1.1 Definition & Roles',
    ref: 'Ch. 1 · Slide 6',
    definition:
      'Combines Labor power (drivers, pilots, captains, dockworkers, managers), Means of labor (ships, planes, trucks), and Object of labor (goods).',
    keyPoint: 'The product of transportation is the movement itself—goods change location, not physical form.',
  },
  {
    id: 'ch1-dwt-lwt',
    chapterId: 'ch1',
    term: 'Deadweight Tonnage vs. Lightweight Tonnage',
    abbr: 'DWT / LWT',
    subtopic: '1.1 Capacity Metrics',
    ref: 'Ch. 1 · Slide 12',
    definition:
      'DWT is the total weight a ship can safely carry (cargo, fuel, fresh water, ballast, stores, crew). LWT is the empty weight of the ship hull and machinery alone.',
    keyPoint: 'DWT measures carrying capacity; world merchant fleet reached 2.44 bn DWT (Jan 2025).',
    formula: 'Total Displacement − LWT = DWT',
  },
  {
    id: 'ch1-teu',
    chapterId: 'ch1',
    term: 'Twenty-Foot Equivalent Unit',
    abbr: 'TEU',
    subtopic: '1.1 Classification',
    ref: 'Ch. 1 · Slides 12, 24',
    definition:
      'Standard container capacity unit based on one 20-foot container (20 ft = 1 TEU, 40 ft = 2 TEU).',
    keyPoint: 'TEU measures capacity, not container type; Vietnam ports handled ~34M TEU in 2025.',
    formula: '20 ft = 1 TEU · 40 ft = 2 TEU',
  },
  {
    id: 'ch1-bop',
    chapterId: 'ch1',
    term: 'Balance of Payments (Transport Services)',
    abbr: 'BOP',
    subtopic: '1.1 Economic Role',
    ref: 'Ch. 1 · Slide 14',
    definition:
      'International transport sits in the services account of a nation’s Balance of Payments.',
    keyPoint:
      'Exporting CIF and importing FOB lets domestic exporters/importers control freight contracts and support the BOP services balance.',
    formula: 'BOP = Current Account + Capital Account + Financial Account (+ Errors)',
  },
  {
    id: 'ch1-fcl-lcl',
    chapterId: 'ch1',
    term: 'FCL vs. LCL Shipments',
    abbr: 'FCL / LCL',
    subtopic: '1.1 Classification',
    ref: 'Ch. 1 · Slides 22, 26',
    definition:
      'FCL (Full Container Load) books an entire container for one shipper; LCL (Less than Container Load) consolidates multiple shippers’ parcels into one shared container at a CFS.',
    keyPoint: 'FCL = faster & safer (pay whole box); LCL = cheaper for small loads (pay W/M space used).',
  },
  {
    id: 'ch1-unimodal-multimodal-intermodal',
    chapterId: 'ch1',
    term: 'Unimodal vs. Multimodal vs. Intermodal',
    subtopic: '1.1 Classification',
    ref: 'Ch. 1 · Slides 22, 27–28',
    definition:
      'Unimodal uses 1 mode & 1 carrier; Multimodal uses 2+ modes under ONE contract/document (MTO liable end-to-end); Intermodal uses 2+ modes under SEVERAL separate contracts.',
    keyPoint: 'Multimodal = single contract & single liability; Intermodal = separate contract per leg.',
  },
  {
    id: 'ch1-liner-tramp',
    chapterId: 'ch1',
    term: 'Liner vs. Tramp Shipping',
    vietnamese: 'Tàu chợ vs. Tàu chuyến',
    subtopic: '1.1 Classification',
    ref: 'Ch. 1 · Slide 23',
    definition:
      'Liner shipping runs on fixed routes with published timetables and tariff rates; Tramp shipping charters vessels per voyage with negotiated freight and no fixed schedule.',
    keyPoint: 'Liner sells space on a regular loop; Tramp hires out the whole ship for bulk voyages.',
  },
  {
    id: 'ch1-alliances',
    chapterId: 'ch1',
    term: 'Container Shipping Alliances',
    subtopic: '1.1 Classification',
    ref: 'Ch. 1 · Slide 25',
    definition:
      'Vessel- and slot-sharing agreements: Gemini Cooperation (Maersk + Hapag-Lloyd), Ocean Alliance (CMA CGM, COSCO/OOCL, Evergreen), and Premier Alliance (ONE, HMM, Yang Ming); MSC operates independently.',
    keyPoint: 'Alliances share vessel capacity and port schedules without merging ownership.',
  },
  {
    id: 'ch1-agent-principal',
    chapterId: 'ch1',
    term: 'Freight Forwarder: Agent vs. Principal',
    vietnamese: 'Đại lý vs. Người chuyên chở theo hợp đồng',
    subtopic: '1.1 Key Actors',
    ref: 'Ch. 1 · Slides 33, 35–36',
    definition:
      'As Agent, the forwarder arranges transport in the shipper’s name using the carrier’s Master B/L. As Principal (NVOCC), it issues its own House B/L and assumes full carrier liability.',
    keyPoint: 'Quick test: Issues own House B/L → Principal. Passes through carrier’s Master B/L → Agent.',
  },
  {
    id: 'ch1-cost-rate-landed',
    chapterId: 'ch1',
    term: 'Transport Cost vs. Freight Rate vs. Total Landed Cost',
    subtopic: '1.2 Costing & Pricing',
    ref: 'Ch. 1 · Slide 39',
    definition:
      'Transport cost is what the carrier spends; Freight rate is the price charged to the shipper; Total landed cost is everything the buyer pays to destination door.',
    keyPoint: 'Carrier manages cost, shipper compares rates, buyer evaluates total landed cost.',
    formula: 'Total Landed Cost = Goods + Freight + Insurance + Duties + Port & Inland Charges',
  },
  {
    id: 'ch1-fixed-variable',
    chapterId: 'ch1',
    term: 'Fixed vs. Variable Transport Costs',
    subtopic: '1.2 Costing & Pricing',
    ref: 'Ch. 1 · Slide 41',
    definition:
      'Fixed costs do not vary with trip volume in the short run (vessel hire, depreciation, offices); Variable costs rise per trip or tonne (fuel, port dues, cargo handling).',
    keyPoint: 'Sea, air, and rail are fixed-cost heavy; Road trucking is variable-cost heavy.',
  },
  {
    id: 'ch1-product-traits',
    chapterId: 'ch1',
    term: 'Four Product Traits Affecting Cost',
    subtopic: '1.2 Market Factors',
    ref: 'Ch. 1 · Slide 43',
    definition:
      'Density (weight per m³), Stowability (how neatly cargo fits space), Ease of handling (reefer/IMDG care), and Liability (value, fragility, theft risk).',
    keyPoint: 'Low-density goods fill container cubic space before weight limit, raising cost per tonne.',
  },
  {
    id: 'ch1-headhaul-backhaul',
    chapterId: 'ch1',
    term: 'Headhaul vs. Backhaul & Blank Sailings',
    subtopic: '1.2 Market Factors',
    ref: 'Ch. 1 · Slides 44–46',
    definition:
      'Headhaul moves full boxes on the dominant trade direction; Backhaul returns empty/discounted boxes. Blank sailings cancel scheduled calls to balance supply.',
    keyPoint: 'Backhaul rates (e.g., LA → Shanghai) can be 5–9× lower than headhaul due to empty repositioning.',
  },
  {
    id: 'ch1-wm-pricing',
    chapterId: 'ch1',
    term: 'W/M (Revenue Ton) Pricing',
    abbr: 'W/M (RT)',
    subtopic: '1.2 Pricing Methods',
    ref: 'Ch. 1 · Slide 48',
    definition:
      'LCL sea pricing method charging per Weight (metric tonnes) or Measurement (cubic meters), whichever yields the higher Revenue Tons.',
    keyPoint: 'Heavy cargo pays by tonnes; bulky/light cargo pays by m³.',
    formula: 'Chargeable RT = max(Weight in tonnes, Volume in m³)',
  },
  {
    id: 'ch1-incoterms-split',
    chapterId: 'ch1',
    term: 'Incoterms® 2020 (Freight & Risk Split)',
    subtopic: '1.2 Pricing Methods',
    ref: 'Ch. 1 · Slides 50, 66',
    definition:
      'E/F rules (EXW, FCA, FAS, FOB): Buyer pays main freight (B/L Collect). C/D rules (CFR, CIF, CPT, CIP, DAP, DPU, DDP): Seller pays main freight (B/L Prepaid).',
    keyPoint: 'Under C-rules, seller pays main freight to destination, but risk passes to buyer at origin.',
  },
  {
    id: 'ch1-six-steps',
    chapterId: 'ch1',
    term: 'Six Export Transaction Steps & Documents',
    abbr: 'VGM / SI / D/O / POD',
    subtopic: '1.3 Management & Control',
    ref: 'Ch. 1 · Slide 55',
    definition:
      '(1) Quote & book (Booking conf.) → (2) Stuff & weigh (Packing list, VGM) → (3) Export customs (VNACCS, C/O) → (4) Load & B/L (SI, B/L) → (5) Transit & arrival (Arrival notice, D/O) → (6) Deliver & settle (POD, Freight invoice).',
    keyPoint: 'Missing VGM or Shipping Instruction (SI) cut-off causes containers to be rolled to the next sailing.',
  },
  {
    id: 'ch1-otd-otif',
    chapterId: 'ch1',
    term: 'OTD vs. OTIF & Weighted Scoring',
    abbr: 'OTD / OTIF',
    subtopic: '1.3 KPIs & Carrier Selection',
    ref: 'Ch. 1 · Slides 56–60',
    definition:
      'OTD measures on-time delivery only; OTIF measures On-Time AND In-Full quantity. Weighted Scoring ranks carriers by multiplying criterion weights × scores.',
    keyPoint: 'OTIF is stricter than OTD because partial deliveries fail In-Full.',
    formula: 'Weighted Score = Σ (Weight × Score)',
  },
  {
    id: 'ch1-edi-api-ebl',
    chapterId: 'ch1',
    term: 'EDI, API & Electronic B/L (eBL)',
    abbr: 'EDI / API / eBL',
    subtopic: '1.3 Communication & Trends',
    ref: 'Ch. 1 · Slides 61–62, 67–69',
    definition:
      'EDI exchanges structured UN/EDIFACT batches (IFTMIN, IFTSTA); APIs deliver real-time tracking in seconds; eBL digitizes title documents (MLETR 2017, UK ETDA 2023).',
    keyPoint: 'Vietnam aims to lower logistics cost from 16–17% of GDP toward 12–15% by 2035.',
  },

  // ==================== CHAPTER 2: MARITIME TRANSPORTATION ====================
  {
    id: 'ch2-economies-of-scale',
    chapterId: 'ch2',
    term: 'Maritime Economies of Scale & Tonne-Nautical Mile',
    abbr: 'Cost/TEU · t·nm',
    subtopic: '2.1 Sea Economics',
    ref: 'Ch. 2 · Sea Transport',
    definition:
      'Larger vessels spread fixed crew, hull, and bunker costs across thousands more TEUs, sharply cutting unit cost per loaded TEU. Maritime transport work is measured in tonne-nautical miles.',
    keyPoint: 'Maritime carries >80% of world merchandise trade by volume because unit cost drops with ship size.',
    formula: 'Unit Cost = Total Voyage Cost ÷ Loaded TEU · Transport Work = Tonnes × Distance (nm)',
  },
  {
    id: 'ch2-chokepoints-clusters',
    chapterId: 'ch2',
    term: 'Maritime Chokepoints & Port Clusters',
    subtopic: '2.1 Geography & Hubs',
    ref: 'Ch. 2 · Geography',
    definition:
      'Narrow sea passages critical to global trade: Strait of Malacca, Strait of Hormuz, Suez Canal, Panama Canal, Danish Straits, and Turkish Straits. Maritime clusters pair deep-sea ports with industrial & logistics zones.',
    keyPoint: 'Vietnam’s Cai Mep–Thi Vai deep-sea cluster and planned Can Gio transshipment hub anchor direct Asia–US/EU mother vessels.',
  },
  {
    id: 'ch2-conventions-liability',
    chapterId: 'ch2',
    term: 'Hague-Visby vs. Hamburg vs. Rotterdam Rules',
    subtopic: '2.2 Maritime Conventions',
    ref: 'Ch. 2 · Carriage Law',
    definition:
      'Hague-Visby (1968) caps sea carrier liability at 666.67 SDR/package or 2 SDR/kg (whichever is higher) and preserves nautical-fault exemption. Hamburg Rules (1978) raise caps to 835 SDR/package or 2.5 SDR/kg and remove nautical-fault exemption. Rotterdam Rules (2008) extend door-to-door/e-transport (not yet in force).',
    keyPoint: 'Under Hague-Visby: 3 days notice for non-apparent damage and 1-year lawsuit time-bar.',
  },
  {
    id: 'ch2-imo-safety-env',
    chapterId: 'ch2',
    term: 'SOLAS VGM, MARPOL 0.50% & IMDG Code',
    abbr: 'SOLAS / MARPOL / IMDG',
    subtopic: '2.2 IMO Conventions',
    ref: 'Ch. 2 · Safety & Environment',
    definition:
      'SOLAS requires shippers to submit Verified Gross Mass (VGM) before loading. MARPOL Annex VI caps marine fuel sulphur at 0.50% globally (IMO 2020). IMDG Code governs 9 classes of dangerous goods by sea.',
    keyPoint: '"No VGM, no load" prevents container stack collapses and vessel instability.',
  },
  {
    id: 'ch2-iso-6346',
    chapterId: 'ch2',
    term: 'ISO 6346 Container Identification & Size-Type Code',
    abbr: 'ISO 6346 (45G1)',
    subtopic: '2.3 Container Standards',
    ref: 'Ch. 2 · Equipment',
    definition:
      'Unique 11-character box mark: 3-letter owner code + category (U/J/Z) + 6-digit serial + 1 check digit (e.g., CSQU 305438 3). Size-type code e.g. 45G1 denotes 40ft High Cube (9\'6") General Purpose dry box.',
    keyPoint: 'Category "U" stands for all freight containers; the final check digit validates data entry.',
  },
  {
    id: 'ch2-vessel-sizes',
    chapterId: 'ch2',
    term: 'Vessel Classes (Feeder, Panamax, ULCV, VLCC, Capesize)',
    subtopic: '2.3 Fleet',
    ref: 'Ch. 2 · Ships',
    definition:
      'Feeders (<3,000 TEU) link regional ports to hubs; Panamax/New Panamax fit Panama Canal locks; ULCVs (>18,000–24,000 TEU) ply mainline Asia–Europe loops; VLCCs carry ~2M barrels crude; Capesize bulkers (>150k DWT) haul iron ore/coal around capes.',
    keyPoint: 'Ships above Suezmax/Panamax limitations rely on deepwater ports like Cai Mep or Singapore.',
  },
  {
    id: 'ch2-vocc-nvocc',
    chapterId: 'ch2',
    term: 'VOCC vs. NVOCC',
    abbr: 'VOCC / NVOCC',
    subtopic: '2.4 Liner Operations',
    ref: 'Ch. 2 · Actors',
    definition:
      'VOCC (Vessel-Operating Common Carrier) owns/operates ships and issues Master B/Ls (MBL). NVOCC (Non-Vessel-Operating Common Carrier) buys slot capacity, consolidates cargo, and issues its own House B/Ls (HBL) as contractual carrier.',
    keyPoint: 'Under UCP 600 Art. 20, an HBL issued by a forwarder as carrier/agent of named carrier is acceptable if properly signed.',
  },
  {
    id: 'ch2-bl-three-functions',
    chapterId: 'ch2',
    term: 'Ocean Bill of Lading: Three Core Functions',
    abbr: 'B/L',
    vietnamese: 'Vận đơn đường biển',
    subtopic: '2.4 Documents',
    ref: 'Ch. 2 · B/L',
    definition:
      'Serves legally as: (1) Receipt of goods shipped on board, (2) Evidence of the contract of carriage, and (3) Negotiable document of title.',
    keyPoint: 'Negotiability allows cargo ownership to be bought, sold, or pledged to a bank while still at sea.',
  },
  {
    id: 'ch2-bl-variants',
    chapterId: 'ch2',
    term: 'Clean vs. Foul, Order vs. Straight, SWB vs. Surrendered vs. eBL',
    abbr: 'SWB / eBL',
    subtopic: '2.4 Documents',
    ref: 'Ch. 2 · B/L Types',
    definition:
      'Clean B/L has no defect remarks (mandatory under L/Cs); Foul/Claused notes damage. Order B/L transfers by endorsement; Straight/Sea Waybill (SWB) releases to named consignee without originals. Surrendered B/L cancels paper originals at origin.',
    keyPoint: 'eBL replicates all 3 B/L functions digitally under DCSA/MLETR standards.',
  },
  {
    id: 'ch2-charter-types',
    chapterId: 'ch2',
    term: 'Voyage (GENCON), Time (NYPE) & Bareboat (BARECON) Charters',
    abbr: 'VCP / TCP / BBP',
    subtopic: '2.5 Tramp Chartering',
    ref: 'Ch. 2 · Chartering',
    definition:
      'Voyage Charter (GENCON) hires the vessel for a specific trip (owner pays Capital, OpEx, Voyage). Time Charter (NYPE) hires ship + crew per day (charterer pays Voyage & Cargo, measured via TCE). Bareboat (BARECON) leases empty hull only.',
    keyPoint: 'TCE (Time Charter Equivalent) converts voyage freight net of voyage costs into $/day to compare earnings.',
  },
  {
    id: 'ch2-laytime-dd',
    chapterId: 'ch2',
    term: 'NOR, SOF, Laytime, Demurrage/Despatch & Container D&D',
    abbr: 'NOR / SOF / D&D',
    subtopic: '2.5 Chartering & Terminals',
    ref: 'Ch. 2 · Port Time',
    definition:
      'Master tenders NOR when arrived & ready; SOF logs port events to compute Laytime. Exceeding laytime triggers Charter Demurrage; finishing early earns Despatch (usually 50% rate). Container terminals charge tiered Demurrage (in port) & Detention (outside port) per tariff (e.g., PIL).',
    keyPoint: 'Shippers negotiate combined D&D free days to avoid steep tiered daily port penalties.',
  },
  {
    id: 'ch2-marine-insurance',
    chapterId: 'ch2',
    term: 'ATL/CTL, PA vs. GA (York-Antwerp), ICC (A/B/C), 110% CIF & Subrogation',
    abbr: 'ATL / CTL / GA / ICC',
    subtopic: '2.6 Marine Risk & Insurance',
    ref: 'Ch. 2 · Insurance',
    definition:
      'ATL = total physical loss; CTL = recovery cost > arrived value (Notice of Abandonment). PA = accidental partial loss; GA = intentional sacrifice shared proportionally (York-Antwerp Rules). Standard insured value is 110% CIF. Subrogation lets paid insurers sue liable carriers.',
    keyPoint: 'CIF pricing embeds insurance: CIF = CFR ÷ [1 − (1 + a) × R], where a = 0.10 (10% uplift).',
    formula: 'CIF = CFR ÷ [1 − (1 + 0.10) × R]',
  },

  // ==================== CHAPTER 3: AIR TRANSPORTATION ====================
  {
    id: 'ch3-speed-total-cost',
    chapterId: 'ch3',
    term: 'Air Door-to-Door Speed & Total Cost Logic',
    subtopic: '3.1 Air Freight Role',
    ref: 'Ch. 3 · Air Economics',
    definition:
      'Evaluated on true door-to-door transit time (not flight time alone, which ignores ground acceptance, security screening, and customs). Total cost analysis weighs higher air freight against saved inventory, spoilage, and factory downtime.',
    keyPoint: 'Air carries <1% of global cargo tonnage yet ~33–35% of global trade value.',
  },
  {
    id: 'ch3-belly-freighter',
    chapterId: 'ch3',
    term: 'Belly Cargo vs. All-Cargo Freighter',
    subtopic: '3.1 Aircraft Capacity',
    ref: 'Ch. 3 · Operations',
    definition:
      'Belly cargo rides in the lower deck of scheduled passenger aircraft (high frequency, lower marginal cost). Freighters dedicate main + lower decks for heavy, oversized, or restricted dangerous goods.',
    keyPoint: 'Main-deck Cargo Aircraft Only (CAO) freighters accept hazardous goods banned on passenger flights.',
  },
  {
    id: 'ch3-hub-point',
    chapterId: 'ch3',
    term: 'Hub-and-Spoke vs. Point-to-Point Network',
    subtopic: '3.1 Airline Networks',
    ref: 'Ch. 3 · Networks',
    definition:
      'Hub-and-spoke consolidates regional feeder traffic through mega-hubs (e.g., Hong Kong, Dubai, Singapore, Incheon) for high load factors; Point-to-point flies directly between origin and destination.',
    keyPoint: 'Hubs add handling time and transfer risk, whereas direct flights minimize transit touches.',
  },
  {
    id: 'ch3-ctk-actk',
    chapterId: 'ch3',
    term: 'CTK, ACTK & Freight Load Factor',
    abbr: 'CTK / ACTK / FLF',
    subtopic: '3.1 Performance Metrics',
    ref: 'Ch. 3 · KPIs',
    definition:
      'CTK (Cargo Tonne-Kilometres) measures paid cargo carried × distance; ACTK (Available Cargo Tonne-Kilometres) measures total offered capacity × distance. Freight Load Factor = CTK ÷ ACTK.',
    keyPoint: 'Airlines track FLF closely because empty belly/freighter capacity expires on takeoff.',
    formula: 'Freight Load Factor (%) = (CTK ÷ ACTK) × 100',
  },
  {
    id: 'ch3-montreal-26sdr',
    chapterId: 'ch3',
    term: 'Montreal Convention 1999 (26 SDR/kg & Time-Bars)',
    abbr: 'MC99 · 26 SDR/kg',
    subtopic: '3.2 Air Liability',
    ref: 'Ch. 3 · Air Law',
    definition:
      'Governs international air cargo liability, raised to 26 SDR per kilogram effective 28 December 2024 (up from 22 SDR/kg). Written complaint limits: 14 days for damage from receipt, 21 days for delay; 2-year lawsuit limit.',
    keyPoint: 'Shippers with high-value cargo can pay a valuation charge for a Special Declaration of Interest to exceed 26 SDR/kg.',
  },
  {
    id: 'ch3-lithium-dgr',
    chapterId: 'ch3',
    term: 'IATA DGR & Lithium Batteries (UN 3480/3090 vs. 3481/3091)',
    abbr: 'DGR / UN 38.3',
    subtopic: '3.2 Safety & Compliance',
    ref: 'Ch. 3 · Dangerous Goods',
    definition:
      'UN 3480 (Li-ion standalone) & UN 3090 (Li-metal standalone) face strict Cargo Aircraft Only & 30% state-of-charge limits. UN 3481/3091 (packed with/in equipment) allow passenger aircraft under packing instructions. All must pass UN 38.3 testing.',
    keyPoint: 'Undeclared lithium batteries pose severe thermal-runaway fire risks and heavy legal penalties.',
  },
  {
    id: 'ch3-ulds',
    chapterId: 'ch3',
    term: 'Unit Load Devices (LD3 / AKE & PMC Pallet)',
    abbr: 'ULD / AKE / PMC',
    subtopic: '3.3 Equipment',
    ref: 'Ch. 3 · ULDs',
    definition:
      'Standardized aircraft containers and pallets engineered for fuselage contours: LD3 (IATA code AKE) is the workhorse lower-deck contoured container; PMC (96" × 125") is the standard wide-body/freighter cargo pallet.',
    keyPoint: 'Using ULDs speeds ramp turnaround and enables lower pivot-weight ULD contract rates.',
  },
  {
    id: 'ch3-vn-cargo-terminals',
    chapterId: 'ch3',
    term: 'Vietnam Air Cargo Terminals (HAN & SGN)',
    abbr: 'NCTS / ALSC / SCSC / TCS',
    subtopic: '3.3 Ground Handling',
    ref: 'Ch. 3 · Vietnam Airports',
    definition:
      'At Noi Bai (HAN): NCTS & ALSC (plus ACS). At Tan Son Nhat (SGN): SCSC & TCS handle acceptance, X-ray screening, ULD build-up, cold-chain storage, and customs release.',
    keyPoint: 'Cargo cut-off is typically 4–6 hours before ETD for loose cargo and 2–3 hours for pre-built ULDs.',
  },
  {
    id: 'ch3-awb-rules',
    chapterId: 'ch3',
    term: 'Air Waybill (Non-Negotiable, 3 Originals, MAWB/HAWB & e-AWB)',
    abbr: 'AWB / MAWB / HAWB / e-AWB',
    subtopic: '3.4 Documents',
    ref: 'Ch. 3 · AWB',
    definition:
      'Strictly non-negotiable receipt and contract of carriage (NOT a document of title). Issued in 3 originals: Original 1 Green (Issuing Carrier), Original 2 Pink (Consignee), Original 3 Blue (Shipper). e-AWB eliminates paper originals.',
    keyPoint: 'Cargo is released directly to the named consignee at destination without surrendering Original 3.',
  },
  {
    id: 'ch3-cw-6000-5000',
    chapterId: 'ch3',
    term: 'Air Chargeable Weight (÷ 6,000 Air Freight vs. ÷ 5,000 Express)',
    abbr: 'CW (1:6000 / 1:5000)',
    subtopic: '3.5 Air Pricing',
    ref: 'Ch. 3 · Chargeable Weight',
    definition:
      'Chargeable Weight = max(Actual Gross Weight, Volumetric Weight), rounded up to the next 0.5 kg. Standard air freight divides L×W×H (cm) by 6,000 (166.67 kg/m³); express integrators (DHL/FedEx/UPS) divide per-piece dimensions by 5,000 (200 kg/m³).',
    keyPoint: 'Express integrators charge higher volumetric density (5,000 divisor) than traditional air freight (6,000).',
    formula: 'Vol. Weight (Air) = (L×W×H cm) ÷ 6,000 · Vol. Weight (Express) = (L×W×H cm) ÷ 5,000',
  },
  {
    id: 'ch3-weight-breaks',
    chapterId: 'ch3',
    term: 'IATA Weight-Break Tiers & Rate Classes (GCR, SCR, CCR)',
    abbr: 'M / N / +45 / +100 / +300 / +500',
    subtopic: '3.5 Air Pricing',
    ref: 'Ch. 3 · Tariffs',
    definition:
      'GCR (General Cargo Rate) uses Minimum (M), Normal (<45 kg, N), and quantity breaks (+45, +100, +300, +500, +1,000 kg). SCR discounts named commodities; CCR applies class surcharges/discounts (e.g., valuables, live animals).',
    keyPoint: 'Always test the "weight-break bump": declaring at the next tier minimum weight can reduce total freight.',
  },

  // ==================== CHAPTER 4: ROAD TRANSPORTATION ====================
  {
    id: 'ch4-cmr-convention',
    chapterId: 'ch4',
    term: 'CMR Convention (1956) & 8.33 SDR/kg Liability',
    abbr: 'CMR · 8.33 SDR/kg',
    subtopic: '4.1 International Road Law',
    ref: 'Ch. 4 · CMR',
    definition:
      'Signed in Geneva (1956), applies mandatorily to cross-border road carriage contracts for reward between two countries where at least one is a CMR Contracting State. Caps loss/damage at 8.33 SDR/kg gross weight; delay cap equals the carriage charges.',
    keyPoint: 'Notice periods: apparent loss at delivery; non-apparent within 7 days (excl. Sundays & holidays); delay 21 days; 1-year lawsuit limit.',
  },
  {
    id: 'ch4-tir-etir',
    chapterId: 'ch4',
    term: 'TIR Convention & Five Pillars of eTIR',
    abbr: 'TIR / eTIR',
    subtopic: '4.1 Customs Transit',
    ref: 'Ch. 4 · TIR',
    definition:
      'Allows customs-sealed road vehicles to cross multiple borders without intermediate physical inspection or duty deposits, resting on 5 pillars: (1) Secure vehicles/containers, (2) International guarantee chain, (3) TIR Carnet/eTIR data, (4) Mutual customs recognition, (5) Controlled access.',
    keyPoint: 'eTIR replaces paper Carnets with real-time customs-to-customs electronic guarantees.',
  },
  {
    id: 'ch4-asean-acts-cbta',
    chapterId: 'ch4',
    term: 'ASEAN AFAFGIT (ACTS) & GMS CBTA',
    abbr: 'ACTS / CBTA',
    subtopic: '4.2 Regional Frameworks',
    ref: 'Ch. 4 · ASEAN & GMS',
    definition:
      'ASEAN Framework Agreement on the Facilitation of Goods in Transit (AFAFGIT) Protocol 7 operates the ASEAN Customs Transit System (ACTS) for seamless multi-country transit. GMS CBTA enables cross-border trucking permits (e.g., 500 permits/country, 30-day stay) across Mekong nations + China.',
    keyPoint: 'ACTS links customs electronically with a single guarantee across participating ASEAN corridors.',
  },
  {
    id: 'ch4-vn-road-law-weight',
    chapterId: 'ch4',
    term: 'Vietnam Road Law 35/2024/QH15 & Weight Limits (48t vs. EU 40t)',
    abbr: '48 t vs. 40 t',
    subtopic: '4.2 National & EU Limits',
    ref: 'Ch. 4 · Regulations',
    definition:
      'Law 35/2024/QH15, Decree 158/2024/ND-CP & Circular 39/2024/TT-BGTVT set Vietnam’s maximum gross combination mass for 6-axle tractor-semitrailers at 48 tonnes (EU Directive limits standard combinations to 40 tonnes, or 44 tonnes in intermodal operations).',
    keyPoint: 'Decree 67/2023/ND-CP sets compulsory third-party motor liability at VND 150M/person and VND 100M/property.',
  },
  {
    id: 'ch4-smart-border-gate',
    chapterId: 'ch4',
    term: 'Lang Son / Huu Nghi Smart Border Gate',
    subtopic: '4.2 Vietnam–China Corridors',
    ref: 'Ch. 4 · Border Operations',
    definition:
      'Pilot automated customs & AGV/dedicated-lane cross-border clearance corridor at Huu Nghi–Youyiguan (Lang Son), enabling 24/7 container transfer and cutting wait times for agricultural & industrial trade.',
    keyPoint: 'Directly tackles border congestion where traditional transloading caused multi-day truck queues.',
  },
  {
    id: 'ch4-cmr-note-ecmr',
    chapterId: 'ch4',
    term: 'CMR Consignment Note (3 Originals) & e-CMR (2008)',
    abbr: 'CMR Note / e-CMR',
    subtopic: '4.3 Road Documents',
    ref: 'Ch. 4 · Documents',
    definition:
      'Issued in 3 originals: First (Red) for Sender, Second (Blue) accompanies goods to Consignee, Third (Green) retained by Carrier. Strictly NOT a document of title. The 2008 Additional Protocol legalizes electronic e-CMR.',
    keyPoint: 'Because the CMR Note is non-negotiable, cargo is delivered to the named consignee without surrendering originals.',
  },
  {
    id: 'ch4-ftl-ltl-333',
    chapterId: 'ch4',
    term: 'FTL vs. LTL & Road Volumetric Factor (1 m³ = 333 kg)',
    abbr: 'FTL / LTL · 1:333',
    subtopic: '4.4 Operations & Pricing',
    ref: 'Ch. 4 · Pricing',
    definition:
      'FTL dedicates an entire truck to one shipper; LTL consolidates palletized freight across multiple shippers. Road LTL pricing converts volume using 1 m³ = 333 kg (1,000 kg = 3 m³), billing whichever of actual vs volumetric weight is higher.',
    keyPoint: 'Compare volumetric benchmarks: Sea LCL = 1,000 kg/m³, Road LTL = 333 kg/m³, Air = 166.67 kg/m³.',
    formula: 'Road Volumetric Weight (kg) = Volume (m³) × 333',
  },
  {
    id: 'ch4-traffic-rights',
    chapterId: 'ch4',
    term: 'Road Traffic Rights: Bilateral, Transit, Cross-Trade & Cabotage',
    subtopic: '4.4 Market Access',
    ref: 'Ch. 4 · Permits',
    definition:
      'Bilateral = carrier hauls between its home country and partner; Transit = passing through a 3rd country; Cross-trade = carrier from Country A hauling between B and C; Cabotage = foreign carrier hauling domestic legs inside another country (usually restricted).',
    keyPoint: 'Cabotage is tightly protected globally to shield domestic trucking fleets.',
  },
  {
    id: 'ch4-through-vs-transload',
    chapterId: 'ch4',
    term: 'Through-Transport vs. Border Transloading & Form D / Form E',
    abbr: 'Form D / Form E',
    subtopic: '4.4 Border Operations',
    ref: 'Ch. 4 · ASEAN & China',
    definition:
      'Through-transport keeps cargo in the same truck/trailer across borders (requires bilateral/CBTA permits); Transloading swaps cargo from a domestic truck to a foreign truck at the border yard. C/O Form D (ATIGA ASEAN) and Form E (ACFTA ASEAN–China) secure preferential tariffs.',
    keyPoint: 'Transloading eliminates foreign permit hurdles and cabotage risk, at the expense of extra handling.',
  },

  // ==================== CHAPTER 5: RAIL TRANSPORTATION ====================
  {
    id: 'ch5-cotif-cim',
    chapterId: 'ch5',
    term: 'COTIF / CIM Convention (OTIF · 17 SDR/kg)',
    abbr: 'COTIF / CIM · 17 SDR/kg',
    subtopic: '5.1 International Rail Law',
    ref: 'Ch. 5 · CIM',
    definition:
      'Managed by OTIF across ~50 European, North African & Middle Eastern states. CIM caps rail carrier liability at 17 SDR per kg of gross mass lost/damaged and 4× carriage charges for delay. Critically, CIM is accepted as a customs transit document.',
    keyPoint: '17 SDR/kg is double road CMR (8.33 SDR/kg) and 8.5× sea Hague-Visby (2 SDR/kg).',
  },
  {
    id: 'ch5-osjd-smgs',
    chapterId: 'ch5',
    term: 'OSJD / SMGS Agreement (Vietnam, China, Russia)',
    abbr: 'OSJD / SMGS',
    subtopic: '5.1 International Rail Law',
    ref: 'Ch. 5 · SMGS',
    definition:
      'Governs international rail freight across Eastern Europe, Russia, Central Asia, China, and Vietnam. Compensation is based on invoice/declared value (no fixed SDR/kg cap), is NOT accepted as a customs transit document, and uses Russian or Chinese working languages.',
    keyPoint: 'SMGS consignment note uses 6 numbered sheets (original accompanies goods to destination).',
  },
  {
    id: 'ch5-cim-smgs-common',
    chapterId: 'ch5',
    term: 'Unified CIM/SMGS Consignment Note (CIT + OSJD)',
    abbr: 'CIM/SMGS',
    subtopic: '5.1 Rail Integration',
    ref: 'Ch. 5 · Eurasia Corridors',
    definition:
      'Developed jointly by CIT and OSJD so a single standardized document serves seamlessly across both CIM (Europe) and SMGS (Eurasia/China/Vietnam) jurisdictions without re-consigning at the legal border.',
    keyPoint: 'Essential for China–Europe and Vietnam–China–Europe block trains.',
  },
  {
    id: 'ch5-vn-rail-law',
    chapterId: 'ch5',
    term: 'Vietnam Railway Law 95/2025/QH15 (Effective 1 Jan 2026)',
    abbr: 'Law 95/2025/QH15',
    subtopic: '5.2 Vietnam Rail Policy',
    ref: 'Ch. 5 · Legislation',
    definition:
      'Updated Vietnam Railway Law entering into force on 1 January 2026, opening private/PPP rail investment and supporting new standard-gauge corridors such as Lao Cai–Hanoi–Hai Phong.',
    keyPoint: 'Modernizes Vietnam’s rail governance to lift rail’s tiny freight share (~0.2% of tonnage).',
  },
  {
    id: 'ch5-track-gauges',
    chapterId: 'ch5',
    term: 'Rail Track Gauges (1,000 mm vs. 1,435 mm vs. 1,520 mm)',
    abbr: '1,000 / 1,435 / 1,520 mm',
    subtopic: '5.2 Infrastructure',
    ref: 'Ch. 5 · Gauges',
    definition:
      'Metre gauge (1,000 mm) makes up ~85% of Vietnam’s legacy network; Standard gauge (1,435 mm) serves China, EU & new VN corridors; Broad gauge (1,520 mm) serves Russia & Kazakhstan. Dual-gauge (1,000/1,435 mm) runs Hanoi–Dong Dang to Yen Vien without transshipment.',
    keyPoint: 'Lao Cai–Hekou lacks dual gauge on the Chinese border side, requiring a break-of-gauge transfer.',
  },
  {
    id: 'ch5-rail-wagons',
    chapterId: 'ch5',
    term: 'Rail Wagon Types (Flat, Covered, Gondola, Tank, Hopper, Reefer)',
    subtopic: '5.3 Rolling Stock',
    ref: 'Ch. 5 · Wagons',
    definition:
      'Flat wagons carry ISO containers/steel; Covered boxcars protect weather-sensitive bagged goods; Open gondolas haul coal/scrap; Tank wagons move liquids/chemicals; Hoppers bottom-discharge grain/ore; Reefers control temperature.',
    keyPoint: 'Container flatcars enable rapid crane transshipment at gauge-break border stations.',
  },
  {
    id: 'ch5-smgs-art31-ett',
    chapterId: 'ch5',
    term: 'SMGS Art. 31 Payment Split & ETT / MTT Tariffs (CHF)',
    abbr: 'Art. 31 · ETT / MTT (CHF)',
    subtopic: '5.4 Rail Pricing & Docs',
    ref: 'Ch. 5 · Tariffs',
    definition:
      'Under SMGS Art. 31, the sender pays origin/departure railway charges, the consignee pays destination railway charges, and transit legs are paid by either via transit payers. ETT (Uniform Transit Tariff) and MTT (International Transit Tariff) are quoted in Swiss Francs (CHF).',
    keyPoint: 'Distinct service tiers: Block train (dedicated trainload), Full wagonload (FCL/bulk), and Small consignment (LCL).',
  },

  // ==================== CHAPTER 6: MULTIMODAL TRANSPORTATION ====================
  {
    id: 'ch6-legal-framework',
    chapterId: 'ch6',
    term: 'UN 1980 Convention vs. UNCTAD/ICC Rules 1992 & VN Decree 87/2009',
    abbr: 'UNCTAD/ICC · Decree 87',
    subtopic: '6.1 Legal Framework',
    ref: 'Ch. 6 · Multimodal Law',
    definition:
      'The 1980 UN Multimodal Convention never entered into force. Commercial practice relies on contractual UNCTAD/ICC Rules for Multimodal Transport Documents (1992) and national law—in Vietnam, Decree 87/2009/ND-CP (amended by Decree 144/2018/ND-CP).',
    keyPoint: 'Four defining elements: ≥2 modes, 1 contract, 1 MTO acting as principal, and 1 MT document with 1 through rate.',
  },
  {
    id: 'ch6-mt-terminology',
    chapterId: 'ch6',
    term: 'Multimodal vs. Intermodal vs. Combined vs. Segmented vs. Transshipment',
    subtopic: '6.1 Definitions',
    ref: 'Ch. 6 · Classification',
    definition:
      'Multimodal = ≥2 modes under 1 contract/MTO; Intermodal = standardized loading unit (container/swap body) transferred between modes without handling goods inside; Combined = EU policy term emphasizing rail/IWT trunk + short road legs; Segmented = separate contracts per leg; Transshipment = ship-to-ship same mode.',
    keyPoint: 'Only Multimodal puts a single MTO legally in charge from door to door.',
  },
  {
    id: 'ch6-modified-network-liability',
    chapterId: 'ch6',
    term: 'Modified Network Liability (666.67/2 SDR vs. 8.33 SDR/kg)',
    abbr: '2 SDR/kg · 8.33 SDR/kg',
    subtopic: '6.2 Liability Regime',
    ref: 'Ch. 6 · Liability',
    definition:
      'Under UNCTAD/ICC Rules & VN Decree 87: if the leg of loss is known, that leg’s mandatory convention applies. If unknown ("concealed"), base limit is 666.67 SDR/pkg or 2 SDR/kg—OR 8.33 SDR/kg if the multimodal contract includes NO sea or inland waterway leg.',
    keyPoint: '90 days missing = presumed lost; 6 days written notice for non-apparent damage; 9-month lawsuit time-bar.',
  },
  {
    id: 'ch6-mto-licensing',
    chapterId: 'ch6',
    term: 'VO-MTO vs. NVO-MTO & Vietnam MTO Licensing (80,000 SDR)',
    abbr: 'VO-MTO / NVO-MTO',
    subtopic: '6.2 Operators',
    ref: 'Ch. 6 · MTO Licensing',
    definition:
      'VO-MTO owns main transport assets (e.g., Maersk, COSCO); NVO-MTO operates without owning ships/planes (e.g., DHL, Kuehne+Nagel). In Vietnam, an international MTO licence is issued by the Ministry of Construction, valid 5 years, requiring ≥80,000 SDR in assets or equivalent guarantee.',
    keyPoint: 'An MTO always contracts as a Principal, never merely as an agent.',
  },
  {
    id: 'ch6-fiata-fbl-ucp600',
    chapterId: 'ch6',
    term: 'FIATA FBL, FWB, MULTIDOC & UCP 600 Art. 19',
    abbr: 'FBL / FWB / MULTIDOC',
    subtopic: '6.3 Multimodal Documents',
    ref: 'Ch. 6 · Documents',
    definition:
      'FIATA FBL is a negotiable multimodal Bill of Lading accepted by L/C banks under UCP 600 Art. 19 (covering ≥2 modes); FIATA FWB is a non-negotiable multimodal waybill; BIMCO MULTIDOC 2016 is a negotiable MT B/L.',
    keyPoint: 'UCP 600 Art. 19 governs multimodal transport documents across all transport modes.',
  },
  {
    id: 'ch6-models-rfs-cofc',
    chapterId: 'ch6',
    term: 'Multimodal Models: Sea–Air, Road–Air (RFS) & Rail–Road (TOFC/COFC)',
    abbr: 'RFS / TOFC / COFC',
    subtopic: '6.4 Operational Models',
    ref: 'Ch. 6 · Corridors',
    definition:
      'Sea–Air routes via Dubai/Singapore cut time ~50% vs sea and cost ~40–50% less than air. Road Feeder Service (RFS) runs bonded trucks under an airline flight number & AWB. Rail–Road uses TOFC (trailer-on-flatcar), COFC (container-on-flatcar), Swap Bodies, and Rolling Highway.',
    keyPoint: 'A 100-TEU inland waterway barge replaces roughly 50 trucks on Rail–Road–IWT–Sea corridors.',
  },
  {
    id: 'ch6-bridges-through-rate',
    chapterId: 'ch6',
    term: 'Landbridge, Mini-Bridge, Micro-Bridge & Through Rate Formula',
    subtopic: '6.4 Bridges & Pricing',
    ref: 'Ch. 6 · Bridges & Costing',
    definition:
      'Landbridge uses rail across a continent between 2 ocean legs (e.g., Asia–US West–rail–US East–Europe); Mini-bridge ends at an opposite coastal port; Micro-bridge ends at an inland city (e.g., Chicago).',
    keyPoint: 'MTOs bundle every leg and node charge into one single all-in Through Rate quote.',
    formula: 'Through Rate = Σ Leg Freight + Σ Node Costs + Docs + Surcharges + Overhead + Margin',
  },
];
