import quantFirmsUrl from '../../data/quant_firms.json?url';
import aiFirmsUrl from '../../data/ai/ai_firms.json?url';
import quantTiersUrl from '../../data/tiers.json?url';
import quantCareersUrl from '../../data/careers.json?url';
import aiCareersUrl from '../../data/ai/careers.json?url';
import aeroCareersUrl from '../../data/aero/careers.json?url';
import aeroFirmsUrl from '../../data/aero/aero_firms.json?url';
import semiFirmsUrl from '../../data/semi/semi_firms.json?url';
import semiCareersUrl from '../../data/semi/careers.json?url';
import quantumFirmsUrl from '../../data/quantum/quantum_firms.json?url';
import quantumCareersUrl from '../../data/quantum/careers.json?url';
import techFirmsUrl from '../../data/tech/tech_firms.json?url';
import techCareersUrl from '../../data/tech/careers.json?url';
import bioFirmsUrl from '../../data/bio/bio_firms.json?url';
import bioCareersUrl from '../../data/bio/careers.json?url';
import financeFirmsUrl from '../../data/finance/finance_firms.json?url';
import financeCareersUrl from '../../data/finance/careers.json?url';
import consultingFirmsUrl from '../../data/consulting/consulting_firms.json?url';
import consultingCareersUrl from '../../data/consulting/careers.json?url';
import autoFirmsUrl from '../../data/auto/auto_firms.json?url';
import autoCareersUrl from '../../data/auto/careers.json?url';
import energyFirmsUrl from '../../data/energy/energy_firms.json?url';
import energyCareersUrl from '../../data/energy/careers.json?url';
import medtechFirmsUrl from '../../data/medtech/medtech_firms.json?url';
import medtechCareersUrl from '../../data/medtech/careers.json?url';
import consumerFirmsUrl from '../../data/consumer/consumer_firms.json?url';
import consumerCareersUrl from '../../data/consumer/careers.json?url';
import industrialFirmsUrl from '../../data/industrial/industrial_firms.json?url';
import industrialCareersUrl from '../../data/industrial/careers.json?url';
import mediaFirmsUrl from '../../data/media/media_firms.json?url';
import mediaCareersUrl from '../../data/media/careers.json?url';

/** One category of firm; colours come from the validated six-hue palette, in fixed order. */
export interface Category {
  key: string;
  label: string;
  short: string;
  color: string;
  /** Which dataset the category belongs to. */
  sector: Sector;
}

/** The single datasets; the 'all' view combines them. */
export type Sector =
  | 'quant' | 'ai' | 'aero' | 'semi' | 'quantum' | 'tech' | 'bio' | 'finance' | 'consulting' | 'auto' | 'energy' | 'medtech'
  | 'consumer' | 'industrial' | 'media';

/** A dataset the app can show. The pipeline's matching config is scripts/verticals.py. */
export interface Vertical {
  key: Sector | 'all';
  /** The switcher's label and the header tag. */
  label: string;
  /** Plural noun for counts: "1,317 quant firms". */
  noun: string;
  /** Short name for filter group headings ("Quant", "AI", "Aero"). */
  short: string;
  /** One line on what's in it, for the About popover. */
  about: string;
  /** Example tags for the List's filter box. */
  tagExamples: string;
  firmsUrl: string;
  /** Folder under public/ with this vertical's logos and their index.json. */
  logos: string;
  tiersUrl: string | null;
  careersUrl: string | null;
  /** The money figure shown in lists and cards ('mixed': each firm's own). */
  size: 'aum' | 'funding' | 'mixed';
  categories: Category[];
  /** Shortlist storage key prefix, so each vertical keeps its own ('' for the combined view, which uses both). */
  storage: string;
  /** The single datasets this view loads: itself, or all of them for 'all'. */
  parts: Vertical[];
  /** The List's "Download CSV" file name, without ".csv" (default: the key and "-companies"). */
  file?: string;
}

const PALETTE = ['#338ced', '#e76624', '#00a888', '#d28e05', '#e24d8b', '#9887ef'];
/** The aerospace, semiconductor, quantum, tech, biotech, finance, consulting, automotive, energy, medtech, consumer,
 *  industrial and media sectors' colours in the combined view (see ALL). */
const AERO_COLOR = '#a8f0d0';
const SEMI_COLOR = '#e9a6ff';
const QUANTUM_COLOR = '#f2e030';
const TECH_COLOR = '#58d068';
const BIO_COLOR = '#aa8899';
const FINANCE_COLOR = '#b24d53';
const CONSULTING_COLOR = '#724ea8';
const AUTO_COLOR = '#d24ecc';
const ENERGY_COLOR = '#3c6d18';
const MEDTECH_COLOR = '#4040fc';
const CONSUMER_COLOR = '#6c9856';
const INDUSTRIAL_COLOR = '#dca600';
const MEDIA_COLOR = '#547884';

const QUANT: Vertical = {
  key: 'quant',
  file: 'quant-firms',
  label: 'Quant firms',
  noun: 'quant firms',
  short: 'Quant',
  about: 'hedge funds, prop trading and market makers, CTAs, systematic asset managers and crypto quant firms',
  tagExamples: 'options, hft, crypto',
  firmsUrl: quantFirmsUrl,
  logos: 'logos',
  tiersUrl: quantTiersUrl,
  careersUrl: quantCareersUrl,
  size: 'aum',
  storage: 'cg',
  // Fixed order (largest category first), validated on the dark surface. Multi-strat uses the palette's violet rather
  // than its green, which was too close to Quant AM's aqua on small pins. Colour is always paired with a text label.
  categories: [
    { key: 'quant_hedge_fund', label: 'Quant hedge fund', short: 'Quant HF', color: PALETTE[0], sector: 'quant' },
    { key: 'prop_trading', label: 'Prop trading & market making', short: 'Prop / MM', color: PALETTE[1], sector: 'quant' },
    { key: 'quant_asset_manager', label: 'Quant asset manager', short: 'Quant AM', color: PALETTE[2], sector: 'quant' },
    { key: 'cta', label: 'CTA / managed futures', short: 'CTA', color: PALETTE[3], sector: 'quant' },
    { key: 'crypto_quant', label: 'Crypto quant', short: 'Crypto', color: PALETTE[4], sector: 'quant' },
    { key: 'multi_strategy', label: 'Multi-strategy', short: 'Multi-strat', color: PALETTE[5], sector: 'quant' },
  ],
  parts: [],
};

const AI: Vertical = {
  key: 'ai',
  file: 'ai-companies',
  label: 'AI companies',
  noun: 'AI companies',
  short: 'AI',
  about: 'frontier labs, model builders, AI-native apps, AI infrastructure, AI chips and embodied AI',
  tagExamples: 'agents, llm, humanoid',
  firmsUrl: aiFirmsUrl,
  logos: 'logos-ai',
  tiersUrl: null,
  careersUrl: aiCareersUrl,
  size: 'funding',
  storage: 'cg-ai',
  categories: [
    { key: 'applied_ai', label: 'AI-native app', short: 'Apps', color: PALETTE[0], sector: 'ai' },
    { key: 'ai_infra', label: 'AI infrastructure', short: 'Infra', color: PALETTE[1], sector: 'ai' },
    { key: 'model_builder', label: 'Model builder', short: 'Models', color: PALETTE[2], sector: 'ai' },
    { key: 'ai_hardware', label: 'AI chips & hardware', short: 'Chips', color: PALETTE[3], sector: 'ai' },
    { key: 'embodied_ai', label: 'Embodied AI & robotics', short: 'Robotics', color: PALETTE[4], sector: 'ai' },
    { key: 'frontier_lab', label: 'Frontier lab', short: 'Frontier', color: PALETTE[5], sector: 'ai' },
  ],
  parts: [],
};
const AERO: Vertical = {
  key: 'aero',
  file: 'aerospace-defense-companies',
  label: 'Aerospace & defense',
  noun: 'aerospace and defense companies',
  short: 'Aero',
  about: 'launch providers, satellite and spacecraft companies, aircraft and eVTOL makers, defense primes, defense tech, and engines and aerospace systems',
  tagExamples: 'reusable, evtol, drones',
  firmsUrl: aeroFirmsUrl,
  logos: 'logos-aero',
  tiersUrl: null,
  careersUrl: aeroCareersUrl,
  size: 'funding',
  storage: 'cg-aero',
  categories: [
    { key: 'defense_prime', label: 'Defense prime', short: 'Primes', color: PALETTE[0], sector: 'aero' },
    { key: 'spacecraft', label: 'Satellites & spacecraft', short: 'Spacecraft', color: PALETTE[1], sector: 'aero' },
    { key: 'propulsion_systems', label: 'Engines & systems', short: 'Systems', color: PALETTE[2], sector: 'aero' },
    { key: 'aircraft', label: 'Aircraft & eVTOL', short: 'Aircraft', color: PALETTE[3], sector: 'aero' },
    { key: 'defense_tech', label: 'Defense tech', short: 'Def tech', color: PALETTE[4], sector: 'aero' },
    { key: 'launch', label: 'Launch', short: 'Launch', color: PALETTE[5], sector: 'aero' },
  ],
  parts: [],
};
const SEMI: Vertical = {
  key: 'semi',
  file: 'semiconductor-companies',
  label: 'Semiconductors',
  noun: 'semiconductor companies',
  short: 'Semis',
  about: 'chip designers, chip makers and memory, foundries and packaging, chip-making equipment, EDA and chip IP, and wafers and materials',
  tagExamples: 'gpu, euv, memory_dram',
  firmsUrl: semiFirmsUrl,
  logos: 'logos-semi',
  tiersUrl: null,
  careersUrl: semiCareersUrl,
  size: 'funding',
  storage: 'cg-semi',
  categories: [
    { key: 'fabless', label: 'Chip designer (fabless)', short: 'Fabless', color: PALETTE[0], sector: 'semi' },
    { key: 'equipment', label: 'Chip-making equipment', short: 'Equipment', color: PALETTE[1], sector: 'semi' },
    { key: 'idm', label: 'Chip maker & memory (IDM)', short: 'IDM', color: PALETTE[2], sector: 'semi' },
    { key: 'foundry_osat', label: 'Foundry & packaging', short: 'Foundry', color: PALETTE[3], sector: 'semi' },
    { key: 'materials', label: 'Wafers & materials', short: 'Materials', color: PALETTE[4], sector: 'semi' },
    { key: 'eda_ip', label: 'EDA & chip IP', short: 'EDA / IP', color: PALETTE[5], sector: 'semi' },
  ],
  parts: [],
};
const QUANTUM: Vertical = {
  key: 'quantum',
  file: 'quantum-companies',
  label: 'Quantum technology',
  noun: 'quantum technology companies',
  short: 'Quantum',
  about: 'quantum computers (superconducting, trapped-ion and neutral-atom, photonic and spin qubits), quantum software, quantum sensing and networking, and the cryogenics and control hardware they are built with',
  tagExamples: 'trapped_ion, photonic, qkd',
  firmsUrl: quantumFirmsUrl,
  logos: 'logos-quantum',
  tiersUrl: null,
  careersUrl: quantumCareersUrl,
  size: 'funding',
  storage: 'cg-quantum',
  categories: [
    { key: 'superconducting', label: 'Superconducting qubits', short: 'Supercond.', color: PALETTE[0], sector: 'quantum' },
    { key: 'photonic_spin', label: 'Photonic, spin & other qubits', short: 'Photonic / spin', color: PALETTE[1], sector: 'quantum' },
    { key: 'atoms_ions', label: 'Trapped ions & neutral atoms', short: 'Atoms / ions', color: PALETTE[2], sector: 'quantum' },
    { key: 'software', label: 'Quantum software', short: 'Software', color: PALETTE[3], sector: 'quantum' },
    { key: 'sensing_networking', label: 'Sensing & networking', short: 'Sensing / net', color: PALETTE[4], sector: 'quantum' },
    { key: 'enabling_tech', label: 'Cryogenics & control hardware', short: 'Enabling', color: PALETTE[5], sector: 'quantum' },
  ],
  parts: [],
};
const TECH: Vertical = {
  key: 'tech',
  file: 'tech-companies',
  label: 'Tech & software',
  noun: 'tech and software companies',
  short: 'Tech',
  about: 'big tech groups and hardware makers, business software, consumer internet and games, fintech, cloud and developer tools, and cybersecurity',
  tagExamples: 'payments, saas, games',
  firmsUrl: techFirmsUrl,
  logos: 'logos-tech',
  tiersUrl: null,
  careersUrl: techCareersUrl,
  size: 'funding',
  storage: 'cg-tech',
  categories: [
    { key: 'big_tech', label: 'Big tech & hardware', short: 'Big tech', color: PALETTE[0], sector: 'tech' },
    { key: 'enterprise_software', label: 'Business software', short: 'Software', color: PALETTE[1], sector: 'tech' },
    { key: 'consumer_internet', label: 'Consumer internet & games', short: 'Consumer', color: PALETTE[2], sector: 'tech' },
    { key: 'fintech', label: 'Fintech & payments', short: 'Fintech', color: PALETTE[3], sector: 'tech' },
    { key: 'dev_cloud', label: 'Cloud, data & developer tools', short: 'Cloud / dev', color: PALETTE[4], sector: 'tech' },
    { key: 'security', label: 'Cybersecurity', short: 'Security', color: PALETTE[5], sector: 'tech' },
  ],
  parts: [],
};
QUANT.parts = [QUANT];
AI.parts = [AI];
AERO.parts = [AERO];
SEMI.parts = [SEMI];
QUANTUM.parts = [QUANTUM];
const BIO: Vertical = {
  key: 'bio',
  file: 'biotech-pharma-companies',
  label: 'Biotech & pharma',
  noun: 'biotech and pharma companies',
  short: 'Bio',
  about: 'big pharma, biotechs, generic and specialty drug makers, contract developers, manufacturers and research organisations, life-science tools and diagnostics, and techbio',
  tagExamples: 'oncology, glp1, gene_therapy',
  firmsUrl: bioFirmsUrl,
  logos: 'logos-bio',
  tiersUrl: null,
  careersUrl: bioCareersUrl,
  size: 'funding',
  storage: 'cg-bio',
  categories: [
    { key: 'big_pharma', label: 'Big pharma', short: 'Pharma', color: PALETTE[0], sector: 'bio' },
    { key: 'biotech', label: 'Biotech', short: 'Biotech', color: PALETTE[1], sector: 'bio' },
    { key: 'generics_specialty', label: 'Generics & specialty pharma', short: 'Generics', color: PALETTE[2], sector: 'bio' },
    { key: 'cdmo_cro', label: 'CDMO & CRO', short: 'CDMO / CRO', color: PALETTE[3], sector: 'bio' },
    { key: 'tools_dx', label: 'Tools & diagnostics', short: 'Tools / Dx', color: PALETTE[4], sector: 'bio' },
    { key: 'techbio', label: 'Techbio', short: 'Techbio', color: PALETTE[5], sector: 'bio' },
  ],
  parts: [],
};
TECH.parts = [TECH];
BIO.parts = [BIO];
// Category colours in the fixed palette order, largest category expected first (to revisit once the data is in).
const FINANCE: Vertical = {
  key: 'finance',
  file: 'finance-companies',
  label: 'Banks & finance',
  noun: 'finance firms',
  short: 'Finance',
  about: 'investment banks and brokers, universal and commercial banks, asset and wealth managers, private equity and private credit firms, discretionary hedge funds, and exchanges and market infrastructure',
  tagExamples: 'm_and_a, etf, private_credit',
  firmsUrl: financeFirmsUrl,
  logos: 'logos-finance',
  tiersUrl: null,
  careersUrl: financeCareersUrl,
  size: 'funding',
  storage: 'cg-finance',
  categories: [
    { key: 'universal_bank', label: 'Universal & commercial banks', short: 'Banks', color: PALETTE[0], sector: 'finance' },
    { key: 'asset_manager', label: 'Asset & wealth managers', short: 'Asset / wealth', color: PALETTE[1], sector: 'finance' },
    { key: 'private_capital', label: 'Private equity & private credit', short: 'PE / credit', color: PALETTE[2], sector: 'finance' },
    { key: 'investment_bank', label: 'Investment banks & brokers', short: 'IB / brokers', color: PALETTE[3], sector: 'finance' },
    { key: 'hedge_fund', label: 'Hedge funds', short: 'Hedge funds', color: PALETTE[4], sector: 'finance' },
    { key: 'market_infra', label: 'Exchanges & market infrastructure', short: 'Exchanges', color: PALETTE[5], sector: 'finance' },
  ],
  parts: [],
};
FINANCE.parts = [FINANCE];
// Category colours in the fixed palette order, largest category expected first (to revisit once the data is in).
const CONSULTING: Vertical = {
  key: 'consulting',
  file: 'consulting-companies',
  label: 'Consulting & services',
  noun: 'consulting and professional-services firms',
  short: 'Consulting',
  about: 'management and strategy consultancies, the Big Four and other audit and advisory networks, technology consulting and IT services firms, economic and litigation consultancies, engineering and design consultancies, and HR, actuarial and benefits consultancies',
  tagExamples: 'it_services, audit, antitrust',
  firmsUrl: consultingFirmsUrl,
  logos: 'logos-consulting',
  tiersUrl: null,
  careersUrl: consultingCareersUrl,
  size: 'funding',
  storage: 'cg-consulting',
  categories: [
    { key: 'tech_consulting', label: 'Technology consulting & IT services', short: 'IT services', color: PALETTE[0], sector: 'consulting' },
    { key: 'strategy', label: 'Management & strategy consulting', short: 'Strategy', color: PALETTE[1], sector: 'consulting' },
    { key: 'engineering_design', label: 'Engineering & design consultancies', short: 'Engineering', color: PALETTE[2], sector: 'consulting' },
    { key: 'audit_advisory', label: 'Big Four & audit networks', short: 'Audit', color: PALETTE[3], sector: 'consulting' },
    { key: 'hr_actuarial', label: 'HR, actuarial & benefits consulting', short: 'HR / actuarial', color: PALETTE[4], sector: 'consulting' },
    { key: 'economic_litigation', label: 'Economic & litigation consulting', short: 'Economics', color: PALETTE[5], sector: 'consulting' },
  ],
  parts: [],
};
CONSULTING.parts = [CONSULTING];
const AUTO: Vertical = {
  key: 'auto',
  file: 'automotive-companies',
  label: 'Automotive & mobility',
  noun: 'automotive and mobility companies',
  short: 'Auto',
  about: 'automakers, EV and new-energy makers, parts and systems suppliers, batteries and charging, trucks and off-highway machinery, and autonomy and mobility',
  tagExamples: 'bev, lidar, trucks',
  firmsUrl: autoFirmsUrl,
  logos: 'logos-auto',
  tiersUrl: null,
  careersUrl: autoCareersUrl,
  size: 'funding',
  storage: 'cg-auto',
  categories: [
    { key: 'supplier', label: 'Parts & systems suppliers', short: 'Suppliers', color: PALETTE[0], sector: 'auto' },
    { key: 'automaker', label: 'Automakers', short: 'Automakers', color: PALETTE[1], sector: 'auto' },
    { key: 'ev_maker', label: 'EV & new-energy makers', short: 'EV makers', color: PALETTE[2], sector: 'auto' },
    { key: 'battery', label: 'Batteries & charging', short: 'Batteries', color: PALETTE[3], sector: 'auto' },
    { key: 'truck_offhighway', label: 'Trucks & off-highway', short: 'Trucks', color: PALETTE[4], sector: 'auto' },
    { key: 'autonomy_mobility', label: 'Autonomy & mobility', short: 'Autonomy', color: PALETTE[5], sector: 'auto' },
  ],
  parts: [],
};
AUTO.parts = [AUTO];
// Category colours in the fixed palette order, largest category expected first (to revisit once the data is in).
const ENERGY: Vertical = {
  key: 'energy',
  file: 'energy-climate-companies',
  label: 'Energy & climate',
  noun: 'energy and climate companies',
  short: 'Energy',
  about: 'oil, gas and integrated energy companies, utilities and power producers, renewables developers and manufacturers, nuclear and fusion companies, grid, storage and electrification makers, and climate tech and carbon companies',
  tagExamples: 'lng, offshore_wind, smr',
  firmsUrl: energyFirmsUrl,
  logos: 'logos-energy',
  tiersUrl: null,
  careersUrl: energyCareersUrl,
  size: 'funding',
  storage: 'cg-energy',
  categories: [
    { key: 'oil_gas', label: 'Oil, gas & integrated energy', short: 'Oil & gas', color: PALETTE[0], sector: 'energy' },
    { key: 'utility_power', label: 'Utilities & power', short: 'Utilities', color: PALETTE[1], sector: 'energy' },
    { key: 'renewables', label: 'Renewables developers & makers', short: 'Renewables', color: PALETTE[2], sector: 'energy' },
    { key: 'grid_storage', label: 'Grid, storage & electrification', short: 'Grid / storage', color: PALETTE[3], sector: 'energy' },
    { key: 'climate_tech', label: 'Climate tech & carbon', short: 'Climate tech', color: PALETTE[4], sector: 'energy' },
    { key: 'nuclear_fusion', label: 'Nuclear & fusion', short: 'Nuclear', color: PALETTE[5], sector: 'energy' },
  ],
  parts: [],
};
ENERGY.parts = [ENERGY];
const MEDTECH: Vertical = {
  key: 'medtech',
  file: 'medtech-companies',
  label: 'Medical devices & healthtech',
  noun: 'medical-device and healthtech companies',
  short: 'Medtech',
  about: 'large diversified device makers, cardio, surgical and orthopaedic device makers, imaging and diagnostic equipment makers, digital health and health IT companies, consumables and hospital supplies makers, and wearables, diabetes and neurotech companies',
  tagExamples: 'surgical_robotics, cgm, telehealth',
  firmsUrl: medtechFirmsUrl,
  logos: 'logos-medtech',
  tiersUrl: null,
  careersUrl: medtechCareersUrl,
  size: 'funding',
  storage: 'cg-medtech',
  categories: [
    { key: 'cardio_surgical', label: 'Cardio, surgical & orthopaedic devices', short: 'Surgical', color: PALETTE[0], sector: 'medtech' },
    { key: 'digital_health', label: 'Digital health & health IT', short: 'Digital health', color: PALETTE[1], sector: 'medtech' },
    { key: 'hospital_supplies', label: 'Consumables & hospital supplies', short: 'Supplies', color: PALETTE[2], sector: 'medtech' },
    { key: 'diagnostics_imaging', label: 'Imaging & diagnostic equipment', short: 'Imaging', color: PALETTE[3], sector: 'medtech' },
    { key: 'wearables_neuro', label: 'Wearables, diabetes & neurotech', short: 'Wearables / neuro', color: PALETTE[4], sector: 'medtech' },
    { key: 'device_major', label: 'Large diversified device makers', short: 'Device majors', color: PALETTE[5], sector: 'medtech' },
  ],
  parts: [],
};
MEDTECH.parts = [MEDTECH];
const CONSUMER: Vertical = {
  key: 'consumer',
  file: 'consumer-retail-companies',
  label: 'Consumer goods & retail',
  noun: 'consumer goods and retail companies',
  short: 'Consumer',
  about: 'food, drink and tobacco makers, household, personal-care and beauty brands, apparel, footwear and luxury groups, retailers and supermarkets, restaurant and hotel groups, and travel, leisure, toy and home-goods companies',
  tagExamples: 'supermarkets, luxury, snacks',
  firmsUrl: consumerFirmsUrl,
  logos: 'logos-consumer',
  tiersUrl: null,
  careersUrl: consumerCareersUrl,
  size: 'funding',
  storage: 'cg-consumer',
  categories: [
    { key: 'retail', label: 'Retailers & supermarkets', short: 'Retailers', color: PALETTE[0], sector: 'consumer' },
    { key: 'food_drink', label: 'Food, drink & tobacco makers', short: 'Food & drink', color: PALETTE[1], sector: 'consumer' },
    { key: 'fashion_luxury', label: 'Apparel, footwear & luxury', short: 'Fashion / luxury', color: PALETTE[2], sector: 'consumer' },
    { key: 'restaurants_hospitality', label: 'Restaurants & hospitality groups', short: 'Restaurants / hotels', color: PALETTE[3], sector: 'consumer' },
    { key: 'leisure_home', label: 'Travel, leisure, toys & home goods', short: 'Leisure / home', color: PALETTE[4], sector: 'consumer' },
    { key: 'personal_care', label: 'Household, personal care & beauty', short: 'Personal care', color: PALETTE[5], sector: 'consumer' },
  ],
  parts: [],
};
CONSUMER.parts = [CONSUMER];
const INDUSTRIAL: Vertical = {
  key: 'industrial',
  file: 'industrial-companies',
  label: 'Industrials, materials & logistics',
  noun: 'industrial, materials and logistics companies',
  short: 'Industrial',
  about: 'machinery and automation makers, chemicals and materials companies, metals and mining companies, construction and building-products companies, logistics companies, airlines and shipping lines, and diversified and electrical industrial groups',
  tagExamples: 'robots, steel, airline',
  firmsUrl: industrialFirmsUrl,
  logos: 'logos-industrial',
  tiersUrl: null,
  careersUrl: industrialCareersUrl,
  size: 'funding',
  storage: 'cg-industrial',
  categories: [
    { key: 'machinery_automation', label: 'Machinery & automation', short: 'Machinery', color: PALETTE[0], sector: 'industrial' },
    { key: 'chemicals_materials', label: 'Chemicals & materials', short: 'Chemicals', color: PALETTE[1], sector: 'industrial' },
    { key: 'construction_building', label: 'Construction & building products', short: 'Construction', color: PALETTE[2], sector: 'industrial' },
    { key: 'logistics_transport', label: 'Logistics, airlines & shipping', short: 'Logistics', color: PALETTE[3], sector: 'industrial' },
    { key: 'metals_mining', label: 'Metals & mining', short: 'Metals / mining', color: PALETTE[4], sector: 'industrial' },
    { key: 'conglomerate', label: 'Conglomerates & electrical groups', short: 'Conglomerates', color: PALETTE[5], sector: 'industrial' },
  ],
  parts: [],
};
INDUSTRIAL.parts = [INDUSTRIAL];
const MEDIA: Vertical = {
  key: 'media',
  file: 'telecom-media-companies',
  label: 'Telecom, media & entertainment',
  noun: 'telecom, media and entertainment companies',
  short: 'Telecom & media',
  about: 'mobile, fixed and cable operators, tower and satellite-service companies, broadcasters and film studios, news, book and information publishers, music, live-event and sports companies, and advertising groups',
  tagExamples: 'mobile_operator, books, film_studio',
  firmsUrl: mediaFirmsUrl,
  logos: 'logos-media',
  tiersUrl: null,
  careersUrl: mediaCareersUrl,
  size: 'funding',
  storage: 'cg-media',
  categories: [
    { key: 'telecom_operator', label: 'Telecom operators', short: 'Telecom', color: PALETTE[0], sector: 'media' },
    { key: 'broadcast_studios', label: 'Broadcasters & studios', short: 'TV / film', color: PALETTE[1], sector: 'media' },
    { key: 'publishing_information', label: 'News, books & information', short: 'Publishing', color: PALETTE[2], sector: 'media' },
    { key: 'advertising_marketing', label: 'Advertising & market research', short: 'Advertising', color: PALETTE[3], sector: 'media' },
    { key: 'music_live_sports', label: 'Music, live events & sports', short: 'Music / sports', color: PALETTE[4], sector: 'media' },
    { key: 'telecom_infra', label: 'Towers, fibre & satellite services', short: 'Towers / fibre', color: PALETTE[5], sector: 'media' },
  ],
  parts: [],
};
MEDIA.parts = [MEDIA];

/** Firm counts from the count files a new dataset carries (`<key>_count.json` beside its firm file, kept by
 *  scripts/merge_firms.py). A dataset whose count is 0 is left out of the switcher and the combined view until its
 *  first firms are merged; a dataset without a count file is always shown. Read at build time, so nothing is fetched. */
const COUNTS = import.meta.glob<{ firms: number }>(['../../data/*_count.json', '../../data/*/*_count.json'], {
  eager: true,
  import: 'default',
});
/** A test build made with VITE_SHOW_EMPTY_DATASETS=1 shows every dataset, empty or not, so the switcher and map key can
 *  be checked at their full length before the new datasets have firms. Normal builds never set it. */
const SHOW_EMPTY = import.meta.env.VITE_SHOW_EMPTY_DATASETS === '1';
const hasFirms = (v: Vertical) =>
  SHOW_EMPTY || !Object.entries(COUNTS).some(([path, c]) => path.endsWith(`/${v.key}_count.json`) && !(c.firms > 0));
/** The single datasets with firms to show, in their fixed order. */
const SHOWN = [QUANT, AI, AERO, SEMI, QUANTUM, TECH, BIO, FINANCE, CONSULTING, AUTO, ENERGY, MEDTECH, CONSUMER, INDUSTRIAL, MEDIA].filter(hasFirms);

/** A sector's colour in the combined view: its filter heading and its pins. */
export const SECTOR_COLOR: Record<Sector, string> = {
  quant: PALETTE[0], ai: PALETTE[1], aero: AERO_COLOR, semi: SEMI_COLOR, quantum: QUANTUM_COLOR, tech: TECH_COLOR, bio: BIO_COLOR,
  finance: FINANCE_COLOR, consulting: CONSULTING_COLOR, auto: AUTO_COLOR, energy: ENERGY_COLOR, medtech: MEDTECH_COLOR,
  consumer: CONSUMER_COLOR, industrial: INDUSTRIAL_COLOR, media: MEDIA_COLOR,
};

/** A sector's colour in words, for the map key. */
const SECTOR_HUE: Record<Sector, string> = {
  quant: 'blue', ai: 'orange', aero: 'mint', semi: 'lavender', quantum: 'yellow', tech: 'green', bio: 'mauve', finance: 'red',
  consulting: 'violet', auto: 'magenta', energy: 'olive', medtech: 'indigo', consumer: 'sage', industrial: 'amber', media: 'slate',
};

/** "a, b and c". */
const andList = (items: string[]) =>
  items.length < 2 ? (items[0] ?? '') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;

/** The combined view's map key: the ring's mix in words ("quant firms (blue), AI companies (orange) and …"). */
export const SECTOR_KEY = andList(SHOWN.map((v) => `${v.noun} (${SECTOR_HUE[v.key as Sector]})`));

/** The combined view's map-key ring: each dataset's share of the loaded firms, in the switcher's order, so the
 *  shares follow the data with no hand edits. */
export function sectorRing(firms: readonly { sector: Sector }[]): string | undefined {
  const n = new Map<Sector, number>();
  for (const f of firms) n.set(f.sector, (n.get(f.sector) ?? 0) + 1);
  let at = 0;
  const stops = SHOWN.filter((v) => n.get(v.key as Sector)).map((v) => {
    at += n.get(v.key as Sector)!;
    return `${SECTOR_COLOR[v.key as Sector]} 0 ${+((100 * at) / firms.length).toFixed(1)}%`;
  });
  return stops.length ? `conic-gradient(${stops.join(', ')})` : undefined;
}

/** One tag example per dataset for the combined view's filter box. */
const ALL_TAG: Record<Sector, string> = {
  quant: 'options', ai: 'llm', aero: 'evtol', semi: 'gpu', quantum: 'qkd', tech: 'payments', bio: 'oncology', finance: 'etf',
  consulting: 'audit', auto: 'bev', energy: 'smr', medtech: 'cgm', consumer: 'luxury', industrial: 'airline', media: 'mobile_operator',
};

/** Every dataset on one map. Dozens of category hues can't be told apart, so colour shows the sector and each category
 *  keeps its text label. Quant and AI take the palette's first two hues, its most separable pair; aerospace takes a
 *  pale mint, chosen because no palette hue stays apart from both under every colour-vision deficiency (worst-case
 *  CVD ΔE 24.7 in OKLab against the other two; the palette's aqua fell to 3.9 against blue under tritanopia).
 *  Semiconductors take a pale lavender for the same reason: worst-case ΔE 13.0 (protanopia) against all three, 23.3
 *  with normal vision; the palette's violet fell to 1.4 against blue under protanopia. Quantum takes a yellow: worst-case
 *  ΔE 9.2 (tritanopia, against the lavender) and 15.7 with normal vision (against the mint) across all five. Tech takes
 *  a green that keeps those worst cases across all six: 10.2 (protanopia, against the yellow) and 10.1 (deuteranopia,
 *  against the orange) at its own closest. Biotech takes a dusty mauve: worst-case ΔE 13.5 (protanopia, against the
 *  blue) and 15.6 with normal vision (against the orange) at its own closest. Finance takes a muted red: worst-case
 *  ΔE 12.0 (deuteranopia, against the mauve) and 13.5 with normal vision (against the orange) at its own closest, with
 *  3.5:1 contrast on the dark surface. Consulting takes a violet and automotive a magenta, searched against all eight
 *  (dataviz validate_palette.js, dark surface #0d1117): consulting's worst case is ΔE 8.9 (protanopia, against the
 *  magenta) and 17.6 with normal vision (against the blue), automotive's 8.2 (deuteranopia, against the blue) and 17.4
 *  with normal vision (against the mauve); both sit inside the validator's lightness band and chroma floor, at 3.0:1
 *  and 5.1:1 on the dark surface. Energy takes an olive and medtech an indigo, searched the same way against all ten
 *  and each other (every CVD simulation and normal vision, all pairs, since pins of any two sectors can touch): energy's
 *  worst case is ΔE 8.0 (protanopia, against the red; tritanopia 8.1 against the violet) and 23.0 with normal vision,
 *  medtech's 9.3 (protanopia, against the magenta) and 15.7 with normal vision (against the violet); both sit inside
 *  the lightness band and chroma floor, at 3.1:1 and 3.0:1 on the dark surface. Consumer
 *  takes a sage and industrial an amber, the best pair in the same search against all twelve that keeps 15 or more
 *  with normal vision: the sage's worst case is ΔE 7.3 (protanopia, against the orange; deuteranopia 7.4 against the
 *  red) and 15.1 with normal vision (against the olive), the amber's 6.5 (deuteranopia, against the green) and 15.0
 *  with normal vision (against the yellow), at 5.6:1 and 8.6:1 on the dark surface. Both sit in the validator's 6-8
 *  band, so the text labels beside the colours matter; the amber is lighter than its lightness band, as the yellow
 *  and green are. Telecom and media takes a slate: with fourteen hues held no candidate keeps 15 with normal vision,
 *  and this one is the furthest from all of them (13.7, against the sage; worst CVD case ΔE 6.4), at 4.0:1 on the
 *  dark surface. Only datasets with firms take part (see SHOWN). */
const ALL: Vertical = {
  key: 'all',
  file: 'companies',
  label: 'All companies',
  noun: 'companies',
  short: 'All',
  about: andList(SHOWN.map((v) => `${v.noun} (${v.about})`)),
  tagExamples: SHOWN.map((v) => ALL_TAG[v.key as Sector]).join(', '),
  firmsUrl: '',
  logos: '',
  tiersUrl: quantTiersUrl,
  careersUrl: null,
  size: 'mixed',
  storage: '',
  categories: SHOWN.flatMap((v) => v.categories.map((c) => ({ ...c, color: SECTOR_COLOR[v.key as Sector] }))),
  parts: SHOWN,
};

/** The views the switcher offers: everything, then each dataset that has firms. */
export const VERTICALS: Vertical[] = [ALL, ...SHOWN];

/** The view in the page's query string (?vertical=quant, ?vertical=ai, ?vertical=aero, ?vertical=semi,
 *  ?vertical=quantum, ?vertical=tech, ?vertical=bio, ?vertical=finance, ?vertical=consulting, ?vertical=auto,
 *  ?vertical=energy, ?vertical=medtech, ?vertical=consumer, ?vertical=industrial, ?vertical=media); all
 *  datasets by default (and for a dataset with no firms yet). Switching reloads the page. */
export const VERTICAL: Vertical = (() => {
  const want = typeof location === 'undefined' ? null : new URLSearchParams(location.search).get('vertical');
  return VERTICALS.find((v) => v.key === want) ?? ALL;
})();

/** A sector's name in the combined view's CSV. */
export const SECTOR_LABEL: Record<Sector, string> = {
  quant: 'Quant', ai: 'AI', aero: 'Aerospace', semi: 'Semiconductors', quantum: 'Quantum', tech: 'Tech', bio: 'Biotech & pharma',
  finance: 'Finance', consulting: 'Consulting & professional services', auto: 'Automotive & mobility',
  energy: 'Energy & climate', medtech: 'Medical devices & healthtech',
  consumer: 'Consumer goods & retail', industrial: 'Industrials, materials & logistics', media: 'Telecom, media & entertainment',
};

/** The page URL for another view (its own state starts fresh, so the hash is dropped). */
export const verticalHref = (key: Vertical['key']) => `${location.pathname}${key === 'all' ? '' : `?vertical=${key}`}`;
