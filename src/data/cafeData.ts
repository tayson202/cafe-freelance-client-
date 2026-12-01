export type MenuCategory =
  | "ALL OFFERINGS"
  | "SINGLE ORIGIN POUR-OVER"
  | "ESPRESSO ALCHEMY"
  | "PAIRING PASTRIES"
  | "RESERVE ELIXIRS";

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, "ALL OFFERINGS">;
  badge: string;
  price: number;
  priceFormatted: string;
  description: string;
  extendedStory: string;
  image: string;
  origin: string;
  roastProfile: string;
  extractionMethod: string;
  tastingNotes: string[];
  metrics: {
    dose: string;
    yield: string;
    temp: string;
    score: string;
  };
}

export interface MethodologyStep {
  number: string;
  title: string;
  summary: string;
  detail: string;
  phaseTag: string;
  temp: string;
  ratio: string;
  duration: string;
  yieldPct: string;
  tds: string;
  image: string;
  quote: string;
  curvePoints: string;
}

export interface ArchivePlate {
  id: string;
  plateNumber: string;
  title: string;
  subtitle: string;
  caption: string;
  image: string;
  span: "large-wide" | "large-tall" | "small";
  aspect: string;
  lens: string;
  year: string;
}

export interface SanctuaryPillar {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: "BookOpen" | "Flame" | "Sparkles";
}

export interface NavItem {
  id: string;
  label: string;
  chapter: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "story", label: "THE STORY", chapter: "01" },
  { id: "menu", label: "SIGNATURE MENU", chapter: "02" },
  { id: "space", label: "THE SPACE", chapter: "03" },
  { id: "craft", label: "BREWING CRAFT", chapter: "04" },
  { id: "archive", label: "ARCHIVE", chapter: "05" },
  { id: "reservation", label: "PRIVATE TASTING", chapter: "06" },
];

export const TELEMETRY_ITEMS = [
  "LIMITED TO 12 GUESTS / SESSION",
  "ETHIOPIAN GUJI RESERVE ON POUR",
  "93.4°C THERMAL PRECISION",
  "18.5G DOSE · 42G YIELD · 29S",
  "WATERWAY TWO · 5TH SETTLEMENT, NEW CAIRO",
];

export const MENU_CATEGORIES: MenuCategory[] = [
  "ALL OFFERINGS",
  "SINGLE ORIGIN POUR-OVER",
  "ESPRESSO ALCHEMY",
  "PAIRING PASTRIES",
  "RESERVE ELIXIRS",
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "smoked-caramel-geisha",
    name: "Smoked Caramel & Geisha Latte",
    category: "ESPRESSO ALCHEMY",
    badge: "SIGNATURE",
    price: 420,
    priceFormatted: "EGP 420",
    description:
      "Velvet oat emulsion layered over Panama Boquete Geisha espresso, finished with smoked fleur de sel caramel shard.",
    extendedStory:
      "Pulled at a gentle 6.5-bar declining profile to preserve delicate bergamot florals, then folded into micro-textured toasted oat milk infused with cold-smoked sea salt caramel.",
    image: "/images/menu-latte.jpg",
    origin: "Boquete, Panama · 1,950m",
    roastProfile: "Nordic Light-Medium",
    extractionMethod: "Lever Espresso · 6.5 Bar",
    tastingNotes: ["Jasmine", "Smoked Butter", "Bergamot"],
    metrics: {
      dose: "19.0g",
      yield: "42.0g",
      temp: "92.5°C",
      score: "94.5 pts",
    },
  },
  {
    id: "kyoto-slow-drip",
    name: "Kyoto Slow Drip Noir Reserve",
    category: "RESERVE ELIXIRS",
    badge: "RESERVE LOT",
    price: 540,
    priceFormatted: "EGP 540",
    description:
      "Sixteen-hour borosilicate ice extraction of anaerobically fermented Ethiopian Guji beans, bottled in dark crystal.",
    extendedStory:
      "One drop every four seconds through hand-calibrated glass spirals. Aged forty-eight hours in dark cellar conditions to unlock cacao nib depth and liqueur-like clarity.",
    image: "/images/menu-kyoto.jpg",
    origin: "Guji Highland, Ethiopia · 2,200m",
    roastProfile: "Filter Omni-Roast",
    extractionMethod: "16h Oji Cold-Drip Tower",
    tastingNotes: ["Black Fig", "Dark Cacao", "Cedar"],
    metrics: {
      dose: "65.0g",
      yield: "520ml",
      temp: "3.0°C",
      score: "96.0 pts",
    },
  },
  {
    id: "tonka-saffron-tart",
    name: "Tonka & Saffron Crème Tart",
    category: "PAIRING PASTRIES",
    badge: "PASTRY ARTISTRY",
    price: 380,
    priceFormatted: "EGP 380",
    description:
      "Valrhona dark cacao sablé filled with roasted tonka bean ganache, Kashmiri saffron custard, and 24k gold leaf.",
    extendedStory:
      "Crafted each morning at 05:30 in our New Cairo pastry vault. Designed specifically to mirror the bitter-sweet polyphenols of high-altitude washed Arabica.",
    image: "/images/menu-tart.jpg",
    origin: "Madagascar & Kashmir",
    roastProfile: "70% Guanaja Cacao",
    extractionMethod: "Stone-Ground Ganache",
    tastingNotes: ["Roasted Tonka", "Saffron", "Dark Cacao"],
    metrics: {
      dose: "110g",
      yield: "1 Tart",
      temp: "14.0°C",
      score: "Maison Spec",
    },
  },
  {
    id: "cardamom-truffle-affogato",
    name: "Cardamom Truffle Affogato",
    category: "ESPRESSO ALCHEMY",
    badge: "EVENING RITUAL",
    price: 490,
    priceFormatted: "EGP 490",
    description:
      "Artisanal green-cardamom ivory gelato drowned tableside in single-origin ristretto and shaved black truffle.",
    extendedStory:
      "A sensory collision of warm and cold: our syrupy 1:1.4 ristretto melts hand-churned Madagascar vanilla & cardamom cream while releasing earthy truffle aromatics.",
    image: "/images/menu-affogato.jpg",
    origin: "Yirgacheffe & Perigord",
    roastProfile: "Medium-Dark Velvet",
    extractionMethod: "Double Ristretto · 9 Bar",
    tastingNotes: ["Green Cardamom", "Black Truffle", "Molten Sugar"],
    metrics: {
      dose: "20.0g",
      yield: "28.0g",
      temp: "93.8°C",
      score: "93.8 pts",
    },
  },
  {
    id: "gesha-v60-monolith",
    name: "Hacienda Esmeralda V60",
    category: "SINGLE ORIGIN POUR-OVER",
    badge: "MICRO-LOT #409",
    price: 590,
    priceFormatted: "EGP 590",
    description:
      "Hand-poured through custom Japanese ceramic V60 using mineralized spring water for crystalline floral clarity.",
    extendedStory:
      "Harvested at 2,050 meters on volcanic slopes and dried on raised beds for twenty-four days. Brewed tableside in three measured concentric pulses.",
    image: "/images/craft-bloom.jpg",
    origin: "Chiriquí, Panama · 2,050m",
    roastProfile: "Ultra-Light Filter",
    extractionMethod: "3-Pulse Spiral V60",
    tastingNotes: ["White Peach", "Orange Blossom", "Honeycomb"],
    metrics: {
      dose: "15.0g",
      yield: "250ml",
      temp: "93.0°C",
      score: "97.2 pts",
    },
  },
  {
    id: "amber-obsidian-cortado",
    name: "Obsidian Salt Cortado",
    category: "ESPRESSO ALCHEMY",
    badge: "NOIR CLASSIC",
    price: 320,
    priceFormatted: "EGP 320",
    description:
      "Equal parts double-origin espresso and textured cream, crowned with Icelandic black lava sea salt.",
    extendedStory:
      "Served in thick-walled hand-thrown Kuro stoneware that retains thermal equilibrium from first sip to last drop.",
    image: "/images/hero-espresso.jpg",
    origin: "Huila, Colombia · 1,850m",
    roastProfile: "Balanced Amber Roast",
    extractionMethod: "9-Bar Flat Extraction",
    tastingNotes: ["Toasted Hazelnut", "Salted Caramel", "Plum"],
    metrics: {
      dose: "18.5g",
      yield: "37.0g",
      temp: "93.2°C",
      score: "92.8 pts",
    },
  },
  {
    id: "roasted-chestnut-millefeuille",
    name: "Smoked Chestnut Mille-Feuille",
    category: "PAIRING PASTRIES",
    badge: "SEASONAL EDITION",
    price: 390,
    priceFormatted: "EGP 390",
    description:
      "Caramelized inverted puff pastry layered with roasted chestnut mousseline and cold-brew espresso glaze.",
    extendedStory:
      "Seventy-two layers of cultured butter laminated to glass-crisp perfection, crafted for pairing with high-clarity filter infusions.",
    image: "/images/menu-tart.jpg",
    origin: "New Cairo Pastry Lab",
    roastProfile: "Caramelized Feuilletage",
    extractionMethod: "48h Lamination",
    tastingNotes: ["Smoked Chestnut", "Espresso Glaze", "Burnt Sugar"],
    metrics: {
      dose: "125g",
      yield: "1 Piece",
      temp: "16.0°C",
      score: "Noir Spec",
    },
  },
  {
    id: "cascara-hibiscus-negroni",
    name: "Zero-Proof Cascara Elixir",
    category: "RESERVE ELIXIRS",
    badge: "BOTANICAL INFUSION",
    price: 440,
    priceFormatted: "EGP 440",
    description:
      "Sun-dried coffee cherry cascara steeped with Egyptian hibiscus, blood orange peel, and charred rosemary smoke.",
    extendedStory:
      "Served over a hand-carved crystal block inside a cedar-smoked cloche. Bright acidity with an aperitif botanical finish.",
    image: "/images/archive-botanical.jpg",
    origin: "Tarrazú & Aswan Botanicals",
    roastProfile: "Botanical Infusion",
    extractionMethod: "Sous-Vide 12h",
    tastingNotes: ["Dried Cherry", "Egyptian Hibiscus", "Charred Rosemary"],
    metrics: {
      dose: "22.0g",
      yield: "160ml",
      temp: "4.0°C",
      score: "94.0 pts",
    },
  },
];

export const SANCTUARY_PILLARS: SanctuaryPillar[] = [
  {
    id: "reading-room",
    title: "Tactile Reading Room",
    subtitle: "ACOUSTIC QUIETUDE",
    description:
      "An archival library curating rare editions on gastronomy, Japanese ceramic monographs, and brutalist design.",
    iconName: "BookOpen",
  },
  {
    id: "copper-bar",
    title: "Copper Extraction Bar",
    subtitle: "THERMAL PRECISION",
    description:
      "A bespoke 7-meter hand-hammered copper bar in New Cairo calibrated for unhurried sensory immersion.",
    iconName: "Flame",
  },
  {
    id: "glassware",
    title: "Calibrated Glassware",
    subtitle: "AROMATIC GEOMETRY",
    description:
      "Every varietal is matched with hand-blown borosilicate vessels sculpted to funnel volatile aromatics directly to the palate.",
    iconName: "Sparkles",
  },
];

export const METHODOLOGY_STEPS: MethodologyStep[] = [
  {
    number: "01",
    title: "Water Mineralization",
    summary: "Custom Magnesium-Rich Equilibrium",
    detail:
      "Every drop begins as ultra-pure reverse osmosis water remineralized in-house with 45ppm magnesium and 25ppm calcium bicarbonate to unlock floral clarity without harshness.",
    phaseTag: "EXTRACTION MONITOR • PHASE 01",
    temp: "20.5°C",
    ratio: "70 PPM TDS",
    duration: "Pre-Brew",
    yieldPct: "pH 7.05",
    tds: "45 Mg / 25 Ca",
    image: "/images/archive-kettle.jpg",
    quote: "Water comprises 98.5% of the cup; treating it lightly compromises terroir.",
    curvePoints: "M 0 70 Q 80 65, 160 58 T 320 50",
  },
  {
    number: "02",
    title: "Micrometric Burr Calibration",
    summary: "98mm Monolithic Titanium Geometry",
    detail:
      "Single-dose beans are weighed to 0.01g accuracy and milled at 380 RPM through cryo-treated 98mm flat titanium burrs for a unimodal particle distribution.",
    phaseTag: "EXTRACTION MONITOR • PHASE 02",
    temp: "24.0°C",
    ratio: "650 µm Peak",
    duration: "14s Milling",
    yieldPct: "94% Unimodal",
    tds: "0.01g Tolerance",
    image: "/images/archive-tamp.jpg",
    quote: "Uniform particle geometry turns bitterness into luminous sweetness.",
    curvePoints: "M 0 80 C 90 78, 120 20, 175 18 C 230 16, 260 75, 320 78",
  },
  {
    number: "03",
    title: "Spiral Bloom Agitation",
    summary: "Concentric Thermal Saturation",
    detail:
      "A 45-second bloom at 3x coffee weight releases trapped roast CO2 before three laminar gooseneck pours maintain steady 93.0°C slurry turbulence.",
    phaseTag: "EXTRACTION MONITOR • PHASE 03",
    temp: "93.0°C",
    ratio: "1 : 16.5",
    duration: "2m 45s",
    yieldPct: "20.8% EY",
    tds: "1.38% TDS",
    image: "/images/craft-bloom.jpg",
    quote: "Consistency is the ultimate luxury.",
    curvePoints: "M 0 84 C 55 82, 85 28, 150 22 C 215 16, 255 34, 320 30",
  },
  {
    number: "04",
    title: "Borosilicate Carafe Decant",
    summary: "Aeration & Sensory Equilibrium",
    detail:
      "The finished infusion is swirled in pre-warmed double-walled borosilicate glass, dropping from 74°C to 58°C where delicate stone-fruit aromatics peak.",
    phaseTag: "EXTRACTION MONITOR • PHASE 04",
    temp: "58.0°C",
    ratio: "250ml Final",
    duration: "45s Rest",
    yieldPct: "Peak Aroma",
    tds: "1.38% TDS",
    image: "/images/archive-steam.jpg",
    quote: "Patience cools the fire so the bouquet can speak.",
    curvePoints: "M 0 28 Q 110 32, 200 44 T 320 58",
  },
];

export const ARCHIVE_PLATES: ArchivePlate[] = [
  {
    id: "plate-01",
    plateNumber: "PLATE N° 01",
    title: "Brass Tamper & Apothecary Balance",
    subtitle: "CALIBRATION & WEIGHT",
    caption:
      "Hand-turned solid brass tools resting on Nero Marquina marble between morning espresso calibrations.",
    image: "/images/archive-tamp.jpg",
    span: "large-wide",
    aspect: "16/10",
    lens: "50mm Summilux · f/1.4",
    year: "New Cairo, Winter 2025",
  },
  {
    id: "plate-02",
    plateNumber: "PLATE N° 02",
    title: "Coffea Arabica Blossom & Cherry",
    subtitle: "BOTANICAL PROVENANCE",
    caption:
      "Jasmine-scented blossoms harvested alongside peak-ripeness heirloom cherries at 2,200 meters.",
    image: "/images/archive-botanical.jpg",
    span: "large-tall",
    aspect: "4/5",
    lens: "90mm Macro · f/2.8",
    year: "Guji, Harvest 2025",
  },
  {
    id: "plate-03",
    plateNumber: "PLATE N° 03",
    title: "Thermal Vapor Study",
    subtitle: "AROMATIC VOLATILES",
    caption: "First morning pour catching low golden light across the dark oak tasting counter.",
    image: "/images/archive-steam.jpg",
    span: "small",
    aspect: "4/3",
    lens: "35mm · f/2.0",
    year: "New Cairo, 2026",
  },
  {
    id: "plate-04",
    plateNumber: "PLATE N° 04",
    title: "The Gooseneck Alchemy",
    subtitle: "LAMINAR FLOW",
    caption: "Burnished copper kettle poised mid-spiral during the third extraction pulse.",
    image: "/images/archive-kettle.jpg",
    span: "small",
    aspect: "4/3",
    lens: "50mm · f/1.8",
    year: "New Cairo, 2026",
  },
  {
    id: "plate-05",
    plateNumber: "PLATE N° 05",
    title: "The Giesen Drum & Yirgacheffe Lot",
    subtitle: "ROASTERY ARCHIVE",
    caption:
      "Head Roaster examining freshly cooled Ethiopian Yirgacheffe heirloom beans beside our cast-iron drum.",
    image: "/images/archive-vessels.jpg",
    span: "small",
    aspect: "4/3",
    lens: "85mm · f/2.0",
    year: "New Cairo, 2026",
  },
];

export const PRESS_QUOTES = [
  {
    publication: "Monocle",
    quote: "“One of the most serene temples to extraction and architectural restraint in Cairo.”",
  },
  {
    publication: "Architectural Digest",
    quote: "“A masterclass in charred timber, hand-hammered copper, and chiaroscuro calm.”",
  },
  {
    publication: "Vogue Arabia",
    quote: "“Where morning espresso becomes an unhurried, five-sense New Cairo ritual.”",
  },
  {
    publication: "Financial Times",
    quote: "“Reinventing café luxury through scientific rigor and poetic provenance.”",
  },
];

export const EXPERIENCE_OPTIONS = [
  "The 5-Course Omakase Flight (EGP 1,450 / guest)",
  "Single-Origin Pour-Over Salon (EGP 720 / guest)",
  "Private Copper Bar Immersion (EGP 1,950 / guest)",
  "Evening Espresso & Patisserie Pairing (EGP 980 / guest)",
];

export const TIME_SLOTS = [
  "10:00 AM — Morning Ritual",
  "12:30 PM — Midday Extraction",
  "03:30 PM — Afternoon Salon",
  "06:00 PM — Dusk Omakase",
  "09:00 PM — Nocturne Reserve",
];
