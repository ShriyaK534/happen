/**
 * HAPPEN — curated Inspiration catalogue.
 *
 * This is the ONLY sample content in the Inspiration Board module. Every
 * image is a properly-licensed photograph stored locally in
 * src/assets/inspiration/ with attribution recorded in
 * src/data/inspirationCredits.json.
 *
 * Images are resolved through import.meta.glob so a catalogue entry can
 * never render an empty placeholder: entries whose file is missing from
 * disk are dropped at build time.
 */
import credits from "./inspirationCredits.json";

const imageModules = import.meta.glob("../assets/inspiration/*.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default"
});

const creditBySlug = new Map(
  Array.isArray(credits) ? credits.map((entry) => [entry.slug, entry]) : []
);

export const INSPIRATION_CATEGORIES = [
  "Weddings",
  "Birthdays",
  "Engagements",
  "Anniversaries",
  "Corporate Events",
  "College Events",
  "Baby Shows",
  "Farewell Parties",
  "Festivals",
  "Private Parties"
];

export const DECORATION_STYLES = [
  "Floral",
  "Luxury",
  "Minimalist",
  "Bohemian",
  "Traditional",
  "Modern",
  "Rustic",
  "Tropical",
  "Vintage",
  "Outdoor"
];

export const COLOUR_THEMES = [
  "Blush & Ivory",
  "Burgundy & Gold",
  "Pastel Rainbow",
  "Sunset Warmth",
  "Black & Gold",
  "Lavender & Cream",
  "Tropical Brights",
  "Neutral Linen",
  "Emerald & Champagne",
  "Jewel Tones"
];

export const SETTING_OPTIONS = ["Indoor", "Outdoor", "Both"];

const RAW = [
  /* ── Weddings ─────────────────────────────────────────────── */
  {
    id: "wedding-mandap",
    file: "wedding-mandap.jpg",
    title: "Floral Mandap at Golden Hour",
    category: "Weddings",
    description:
      "A four-pillar mandap wrapped in marigold and rose garlands with flowing drapery — warm, ceremonial and photograph beautifully at sunset.",
    style: "Traditional",
    theme: "Burgundy & Gold",
    setting: "Outdoor",
    palette: ["#6E1E2A", "#D9B36A", "#F3E6D3", "#C2703F", "#FFF7EA"],
    elements: ["Marigold garlands", "Silk drapery", "Brass urli bowls", "Round floor seating", "Warm fairy lights"],
    saves: 412,
    popularity: 96,
    createdAt: "2026-11-28T10:00:00.000Z"
  },
  {
    id: "wedding-table",
    file: "wedding-table.jpg",
    title: "Candlelit Reception Table",
    category: "Weddings",
    description:
      "Long banquet table with layered linen, taper candles in brass holders and a low floral runner — elegant without blocking across-table conversation.",
    style: "Luxury",
    theme: "Blush & Ivory",
    setting: "Indoor",
    palette: ["#F6EFE6", "#E9C9D1", "#C9A0A6", "#B9975B", "#5B4636"],
    elements: ["Brass taper holders", "Low floral runner", "Layered charger plates", "Menu cards", "Linen napkins"],
    saves: 388,
    popularity: 93,
    createdAt: "2026-11-20T10:00:00.000Z"
  },
  {
    id: "wedding-aisle",
    file: "wedding-aisle.jpg",
    title: "Garden Aisle with Petal Trail",
    category: "Weddings",
    description:
      "An open-air aisle lined with clustered florals and a scattered petal trail, framed by greenery arches at the altar.",
    style: "Outdoor",
    theme: "Blush & Ivory",
    setting: "Outdoor",
    palette: ["#FFFDF9", "#E9C9D1", "#A8BFA0", "#C9A0A6", "#8C7A5B"],
    elements: ["Petal trail", "Greenery arches", "Cross-back chairs", "Aisle markers", "Petite bud vases"],
    saves: 356,
    popularity: 91,
    createdAt: "2026-11-12T10:00:00.000Z"
  },
  {
    id: "garden-romance",
    file: "garden-romance.jpg",
    title: "Garden Romance Ceremony",
    category: "Weddings",
    description:
      "Lush garden setting with climbing greenery, mixed pastel blooms and soft draped fabric — the signature 'Garden Romance' look.",
    style: "Floral",
    theme: "Blush & Ivory",
    setting: "Outdoor",
    palette: ["#E9C9D1", "#A8BFA0", "#F6EFE6", "#C9A0A6", "#7E9273"],
    elements: ["Climbing greenery", "Mixed pastel blooms", "Draped fabric", "Wire-frame seating", "Moss accents"],
    saves: 401,
    popularity: 95,
    createdAt: "2026-11-05T10:00:00.000Z"
  },
  {
    id: "garden-bistro",
    file: "garden-bistro.jpg",
    title: "Al Fresco Dinner Tablescape",
    category: "Weddings",
    description:
      "Open-air dining under trees with wildflower centrepieces, rattan details and mismatched vintage glassware.",
    style: "Rustic",
    theme: "Neutral Linen",
    setting: "Outdoor",
    palette: ["#F3EDE2", "#CFC6B8", "#A8BFA0", "#D9C6A5", "#6B6154"],
    elements: ["Wildflower centrepieces", "Rattan charger", "Vintage glassware", "Bistro lighting", "Wooden signage"],
    saves: 274,
    popularity: 84,
    createdAt: "2026-10-18T10:00:00.000Z"
  },
  {
    id: "sunset-aisle",
    file: "sunset-aisle.jpg",
    title: "Sunset Vow Setting",
    category: "Weddings",
    description:
      "A sunset-facing ceremony frame with amber light, dried pampas and terracotta accents for warm-weather weddings.",
    style: "Bohemian",
    theme: "Sunset Warmth",
    setting: "Outdoor",
    palette: ["#F2994A", "#EB5757", "#F6C48A", "#8C4A2F", "#FFF1E0"],
    elements: ["Pampas plumes", "Terracotta vessels", "Dried palm fans", "Floor cushions", "Amber glassware"],
    saves: 342,
    popularity: 90,
    createdAt: "2026-10-30T10:00:00.000Z"
  },
  {
    id: "lavender-arch",
    file: "lavender-arch.jpg",
    title: "Lavender & Cream Arch",
    category: "Weddings",
    description:
      "A soft lavender-and-cream floral arch with trailing ribbons — calm, romantic and endlessly photographable.",
    style: "Floral",
    theme: "Lavender & Cream",
    setting: "Both",
    palette: ["#B9A7E6", "#D4CEF5", "#EFEAFB", "#FFFFFF", "#7C6BA8"],
    elements: ["Lavender sprigs", "Cream roses", "Trailing ribbon", "Sheer draping", "Crystal accents"],
    saves: 298,
    popularity: 87,
    createdAt: "2026-11-02T10:00:00.000Z"
  },
  {
    id: "ivory-minimal",
    file: "ivory-minimal.jpg",
    title: "Minimalist Ivory Arrangement",
    category: "Weddings",
    description:
      "Sculptural white blooms in a clean ceramic vessel — proof that restraint reads as luxury.",
    style: "Minimalist",
    theme: "Neutral Linen",
    setting: "Indoor",
    palette: ["#F7F4EE", "#FFFFFF", "#E7E0D5", "#CFC6B8", "#A79B88"],
    elements: ["Single-stem blooms", "Ceramic vessel", "Negative space", "Matte stationery", "Taper candles"],
    saves: 265,
    popularity: 83,
    createdAt: "2026-10-24T10:00:00.000Z"
  },
  {
    id: "burgundy-drapes",
    file: "burgundy-drapes.jpg",
    title: "Burgundy Draped Backdrop",
    category: "Weddings",
    description:
      "Deep burgundy drapery with red roses and gold accents — a dramatic stage backdrop for evening receptions.",
    style: "Luxury",
    theme: "Burgundy & Gold",
    setting: "Indoor",
    palette: ["#6E1E2A", "#9A3B4A", "#D9B36A", "#2E1216", "#EAD9C0"],
    elements: ["Velvet drapery", "Rose clusters", "Gilded frames", "Crystal chandeliers", "Gold charger plates"],
    saves: 377,
    popularity: 92,
    createdAt: "2026-11-16T10:00:00.000Z"
  },

  /* ── Birthdays ────────────────────────────────────────────── */
  {
    id: "birthday-pastel",
    file: "birthday-pastel.jpg",
    title: "Pastel Balloon Soirée",
    category: "Birthdays",
    description:
      "Peach, mint and lilac balloons with organic garlands and a dessert table backdrop — soft, playful and photo-ready.",
    style: "Modern",
    theme: "Pastel Rainbow",
    setting: "Indoor",
    palette: ["#F7D6E0", "#D9C9F3", "#C9E7F5", "#FBEFC8", "#FFFDF9"],
    elements: ["Organic balloon garland", "Acrylic cake stand", "Tassel backdrop", "Custom topper", "Confetti poppers"],
    saves: 364,
    popularity: 92,
    createdAt: "2026-11-24T10:00:00.000Z"
  },
  {
    id: "birthday-night",
    file: "birthday-night.jpg",
    title: "Night Glow Party Lights",
    category: "Birthdays",
    description:
      "Warm bulb strings and neon signage over a dark lounge — an after-dark birthday that feels like a boutique club.",
    style: "Modern",
    theme: "Jewel Tones",
    setting: "Indoor",
    palette: ["#2B1B3D", "#F2994A", "#EB5757", "#F5F3EE", "#14110E"],
    elements: ["Bulb string canopy", "Neon name sign", "LED dance floor", "Lounge sofas", "Glow accessories"],
    saves: 318,
    popularity: 88,
    createdAt: "2026-11-08T10:00:00.000Z"
  },
  {
    id: "birthday-cake",
    file: "birthday-cake.jpg",
    title: "Layered Celebration Cake",
    category: "Birthdays",
    description:
      "A tall layered cake with cascading florals and gold leaf — the centrepiece of a first-class dessert table.",
    style: "Luxury",
    theme: "Blush & Ivory",
    setting: "Indoor",
    palette: ["#FFFDF9", "#E9C9D1", "#D9B36A", "#C9A0A6", "#6B6154"],
    elements: ["Tiered cake", "Floral cascade", "Gold leaf detail", "Cake knife set", "Number candles"],
    saves: 349,
    popularity: 90,
    createdAt: "2026-10-27T10:00:00.000Z"
  },
  {
    id: "luxury-dessert",
    file: "luxury-dessert.jpg",
    title: "Designer Dessert Table",
    category: "Birthdays",
    description:
      "Tiered dessert styling with pastries, macarons and gilded stands on a symmetrical table — instant 'wow' on entry.",
    style: "Luxury",
    theme: "Blush & Ivory",
    setting: "Indoor",
    palette: ["#F6EFE6", "#E9C9D1", "#D9B36A", "#F3D9C0", "#5B4636"],
    elements: ["Gilded stands", "Macaron tower", "Tiered trays", "Floral risers", "Linen skirt"],
    saves: 331,
    popularity: 89,
    createdAt: "2026-10-14T10:00:00.000Z"
  },
  {
    id: "pastel-dessert",
    file: "pastel-dessert.jpg",
    title: "Pastel Macaron Display",
    category: "Birthdays",
    description:
      "Colour-blocked macarons and petit fours arranged by shade — doubles as edible décor for pastel-themed parties.",
    style: "Modern",
    theme: "Pastel Rainbow",
    setting: "Indoor",
    palette: ["#F7D6E0", "#D9C9F3", "#C9E7F5", "#FBEFC8", "#FFFDF9"],
    elements: ["Colour-blocked tray", "Glass cloches", "Petit fours", "Acrylic risers", "Custom labels"],
    saves: 244,
    popularity: 80,
    createdAt: "2026-10-08T10:00:00.000Z"
  },

  /* ── Engagements ──────────────────────────────────────────── */
  {
    id: "engagement-floral",
    file: "engagement-floral.jpg",
    title: "Ring Table Florals",
    category: "Engagements",
    description:
      "A blush-and-cream floral moment for the ring ceremony table, with petal confetti and candlelight.",
    style: "Floral",
    theme: "Blush & Ivory",
    setting: "Indoor",
    palette: ["#F7D6E0", "#E9C9D1", "#C9A0A6", "#FFFDF9", "#B9975B"],
    elements: ["Rose bowl centrepiece", "Petal confetti", "Votive candles", "Ring platter", "Silk ribbon"],
    saves: 302,
    popularity: 87,
    createdAt: "2026-11-18T10:00:00.000Z"
  },
  {
    id: "engagement-ring",
    file: "engagement-ring.jpg",
    title: "Ring Moment Styling",
    category: "Engagements",
    description:
      "Close-up worthy styling for the proposal table — velvet ring box, single blooms and soft diffused light.",
    style: "Minimalist",
    theme: "Blush & Ivory",
    setting: "Indoor",
    palette: ["#FFFDF9", "#E9C9D1", "#D9B36A", "#C9A0A6", "#5B4636"],
    elements: ["Velvet ring box", "Single-stem blooms", "Diffused lighting", "Calligraphy card", "Silk runner"],
    saves: 289,
    popularity: 86,
    createdAt: "2026-11-01T10:00:00.000Z"
  },
  {
    id: "burgundy-roses",
    file: "burgundy-roses.jpg",
    title: "Burgundy Rose Display",
    category: "Engagements",
    description:
      "Deep red roses packed tight with gold leaf detail — a bold, romantic statement for a formal engagement.",
    style: "Luxury",
    theme: "Burgundy & Gold",
    setting: "Indoor",
    palette: ["#6E1E2A", "#9A3B4A", "#D9B36A", "#2E1216", "#EAD9C0"],
    elements: ["Tight rose compote", "Gold leaf accents", "Velvet ribbon", "Candelabra", "Mirrored tray"],
    saves: 327,
    popularity: 89,
    createdAt: "2026-10-21T10:00:00.000Z"
  },
  {
    id: "lavender-bunches",
    file: "lavender-bunches.jpg",
    title: "Lavender Bunches & Ribbon",
    category: "Engagements",
    description:
      "Hand-tied lavender bunches with satin ribbon — fragrant, budget-friendly styling for an intimate engagement.",
    style: "Bohemian",
    theme: "Lavender & Cream",
    setting: "Both",
    palette: ["#B9A7E6", "#D4CEF5", "#EFEAFB", "#FFFFFF", "#7C6BA8"],
    elements: ["Hand-tied bunches", "Satin ribbon", "Kraft stationery", "Wooden crates", "Lace runners"],
    saves: 231,
    popularity: 79,
    createdAt: "2026-10-11T10:00:00.000Z"
  },

  /* ── Anniversaries ────────────────────────────────────────── */
  {
    id: "anniversary-dinner",
    file: "anniversary-dinner.jpg",
    title: "Candlelight Dinner for Two",
    category: "Anniversaries",
    description:
      "Low candlelight, dark linen and a single floral accent — an intimate anniversary dinner setup.",
    style: "Vintage",
    theme: "Neutral Linen",
    setting: "Indoor",
    palette: ["#2E1216", "#F2E4C9", "#C9A0A6", "#B9975B", "#5B4636"],
    elements: ["Taper candles", "Dark linen", "Crystal glassware", "Petite posy", "Handwritten place card"],
    saves: 296,
    popularity: 86,
    createdAt: "2026-11-10T10:00:00.000Z"
  },
  {
    id: "anniversary-flowers",
    file: "anniversary-flowers.jpg",
    title: "Classic Red Rose Bouquet",
    category: "Anniversaries",
    description:
      "A full red rose arrangement with eucalyptus — the timeless anniversary gesture, styled for the table.",
    style: "Floral",
    theme: "Burgundy & Gold",
    setting: "Both",
    palette: ["#9A3B4A", "#6E1E2A", "#A8BFA0", "#EAD9C0", "#FFFDF9"],
    elements: ["Red roses", "Eucalyptus", "Kraft wrap", "Glass vase", "Greeting card"],
    saves: 312,
    popularity: 88,
    createdAt: "2026-10-16T10:00:00.000Z"
  },
  {
    id: "ivory-neutral",
    file: "ivory-neutral.jpg",
    title: "Neutral Linen Tablescape",
    category: "Anniversaries",
    description:
      "Oatmeal linen, stoneware and dried grasses in soft daylight — quiet, grown-up styling for a milestone anniversary.",
    style: "Minimalist",
    theme: "Neutral Linen",
    setting: "Both",
    palette: ["#F3EDE2", "#E7E0D5", "#CFC6B8", "#A79B88", "#6B6154"],
    elements: ["Oatmeal linen", "Stoneware plates", "Dried grasses", "Matte cutlery", "Neutral place cards"],
    saves: 219,
    popularity: 78,
    createdAt: "2026-09-29T10:00:00.000Z"
  },
  {
    id: "sunset-reception",
    file: "sunset-reception.jpg",
    title: "Evening Garden Reception",
    category: "Anniversaries",
    description:
      "String-light canopy over a garden reception as dusk falls — warm, relaxed and endlessly flattering.",
    style: "Outdoor",
    theme: "Sunset Warmth",
    setting: "Outdoor",
    palette: ["#F2994A", "#F6C48A", "#8C4A2F", "#FFF1E0", "#A8BFA0"],
    elements: ["String-light canopy", "Long communal tables", "Lanterns", "Greenery runners", "Bar cart"],
    saves: 338,
    popularity: 90,
    createdAt: "2026-10-04T10:00:00.000Z"
  },

  /* ── Corporate Events ─────────────────────────────────────── */
  {
    id: "corporate-stage",
    file: "corporate-stage.jpg",
    title: "Conference Stage Lighting",
    category: "Corporate Events",
    description:
      "A clean stage with wash lighting, branded backdrop and lectern — professional framing for keynotes and launches.",
    style: "Modern",
    theme: "Jewel Tones",
    setting: "Indoor",
    palette: ["#14110E", "#577590", "#F5F3EE", "#C9A227", "#2B1B3D"],
    elements: ["Wash lighting", "Branded backdrop", "Lectern", "LED side screens", "Runway carpet"],
    saves: 268,
    popularity: 84,
    createdAt: "2026-11-06T10:00:00.000Z"
  },
  {
    id: "corporate-dinner",
    file: "corporate-dinner.jpg",
    title: "Gala Dinner Ballroom",
    category: "Corporate Events",
    description:
      "Banquet rounds, uplighting and a raised head table — the standard for award nights and annual galas.",
    style: "Luxury",
    theme: "Black & Gold",
    setting: "Indoor",
    palette: ["#14110E", "#C9A227", "#E8D8A9", "#F5F3EE", "#3B3040"],
    elements: ["Banquet rounds", "Gold uplighting", "Head table drape", "Ice sculptures", "Stage backdrop"],
    saves: 287,
    popularity: 86,
    createdAt: "2026-10-26T10:00:00.000Z"
  },
  {
    id: "black-gold",
    file: "black-gold.jpg",
    title: "Black & Gold Glamour",
    category: "Corporate Events",
    description:
      "Matte black surfaces with metallic gold detailing and candle glow — sharp, premium and camera-friendly.",
    style: "Luxury",
    theme: "Black & Gold",
    setting: "Both",
    palette: ["#14110E", "#C9A227", "#E8D8A9", "#3B3040", "#F5F3EE"],
    elements: ["Gold cutlery", "Black menu cards", "Mercury glass votives", "Metallic balloons", "Sequin linen"],
    saves: 341,
    popularity: 90,
    createdAt: "2026-11-14T10:00:00.000Z"
  },

  /* ── College Events ───────────────────────────────────────── */
  {
    id: "college-fest",
    file: "college-fest.jpg",
    title: "Festival Main Stage",
    category: "College Events",
    description:
      "A high-energy fest stage with truss lighting and bold colour wash — built for bands, dance crews and crowd shots.",
    style: "Modern",
    theme: "Tropical Brights",
    setting: "Both",
    palette: ["#12A594", "#F94144", "#F3722C", "#F9C74F", "#577590"],
    elements: ["Truss lighting", "Colour wash", "Speaker stacks", "Backdrop banner", "Crowd barriers"],
    saves: 254,
    popularity: 82,
    createdAt: "2026-11-03T10:00:00.000Z"
  },
  {
    id: "college-campus",
    file: "college-campus.jpg",
    title: "Campus Celebration Corner",
    category: "College Events",
    description:
      "A daytime campus hangout with festoon lights, bean bags and photo-booth props for freshers and farewells.",
    style: "Bohemian",
    theme: "Tropical Brights",
    setting: "Outdoor",
    palette: ["#F9C74F", "#12A594", "#F3722C", "#FFFDF9", "#577590"],
    elements: ["Festoon lights", "Bean bags", "Photo booth props", "Graffiti board", "Food trucks"],
    saves: 207,
    popularity: 77,
    createdAt: "2026-10-09T10:00:00.000Z"
  },

  /* ── Baby Shows ───────────────────────────────────────────── */
  {
    id: "baby-shower",
    file: "baby-shower.jpg",
    title: "Baby Show Reveal Décor",
    category: "Baby Shows",
    description:
      "A soft reveal setup with balloon columns, a dessert table and a framed announcement moment for the big reveal.",
    style: "Modern",
    theme: "Pastel Rainbow",
    setting: "Indoor",
    palette: ["#C9E7F5", "#F7D6E0", "#FBEFC8", "#FFFDF9", "#D4CEF5"],
    elements: ["Balloon columns", "Reveal board", "Dessert table", "Guest wish tree", "Plush centrepieces"],
    saves: 298,
    popularity: 87,
    createdAt: "2026-11-22T10:00:00.000Z"
  },
  {
    id: "baby-pastels",
    file: "baby-pastels.jpg",
    title: "Soft Pastel Balloon Wall",
    category: "Baby Shows",
    description:
      "A matte pastel balloon wall with organic clustering — the cleanest possible photo backdrop for a baby show.",
    style: "Modern",
    theme: "Pastel Rainbow",
    setting: "Indoor",
    palette: ["#F7D6E0", "#C9E7F5", "#D9C9F3", "#FBEFC8", "#FFFFFF"],
    elements: ["Balloon wall", "Organic clustering", "Acrylic signs", "Plush props", "Confetti floor"],
    saves: 276,
    popularity: 85,
    createdAt: "2026-11-15T10:00:00.000Z"
  },
  {
    id: "pastel-balloons",
    file: "pastel-balloons.jpg",
    title: "Pastel Balloon Arch",
    category: "Baby Shows",
    description:
      "A doorway balloon arch in muted pastels with greenery inserts — welcoming, reusable and quick to install.",
    style: "Modern",
    theme: "Pastel Rainbow",
    setting: "Both",
    palette: ["#F7D6E0", "#D9C9F3", "#C9E7F5", "#A8BFA0", "#FFFDF9"],
    elements: ["Arch frame", "Greenery inserts", "Matte balloons", "Tassel tails", "Welcome sign"],
    saves: 262,
    popularity: 83,
    createdAt: "2026-10-19T10:00:00.000Z"
  },

  /* ── Farewell Parties ─────────────────────────────────────── */
  {
    id: "farewell-party",
    file: "farewell-party.jpg",
    title: "Farewell Hall Décor",
    category: "Farewell Parties",
    description:
      "A decorated hall with draped fabric, warm bulbs and a memory wall — ready for speeches and group photos.",
    style: "Vintage",
    theme: "Sunset Warmth",
    setting: "Indoor",
    palette: ["#F6C48A", "#8C4A2F", "#F5F3EE", "#C9A0A6", "#5B4636"],
    elements: ["Draped fabric", "Memory wall", "Warm bulbs", "Photo easels", "Farewell banner"],
    saves: 243,
    popularity: 81,
    createdAt: "2026-10-31T10:00:00.000Z"
  },
  {
    id: "farewell-candles",
    file: "farewell-candles.jpg",
    title: "Fairy Light Farewell Corner",
    category: "Farewell Parties",
    description:
      "Curtains of fairy lights behind a cosy seating nook — the emotional, photo-perfect corner of any farewell night.",
    style: "Bohemian",
    theme: "Lavender & Cream",
    setting: "Indoor",
    palette: ["#B9A7E6", "#EFEAFB", "#F5F3EE", "#D9B36A", "#2B1B3D"],
    elements: ["Fairy light curtain", "Floor cushions", "Memory jar", "String photo clips", "Candle lanterns"],
    saves: 287,
    popularity: 86,
    createdAt: "2026-11-11T10:00:00.000Z"
  },

  /* ── Festivals ────────────────────────────────────────────── */
  {
    id: "festival-diwali",
    file: "festival-diwali.jpg",
    title: "Diya & Rangoli Welcome",
    category: "Festivals",
    description:
      "Rows of lit diyas around a hand-drawn rangoli with marigold strings — a traditional festive entrance.",
    style: "Traditional",
    theme: "Burgundy & Gold",
    setting: "Both",
    palette: ["#C2703F", "#D9B36A", "#9A3B4A", "#F2994A", "#2E1216"],
    elements: ["Clay diyas", "Rangoli powder", "Marigold strings", "Brass thali", "Torans"],
    saves: 356,
    popularity: 91,
    createdAt: "2026-11-26T10:00:00.000Z"
  },
  {
    id: "festival-colors",
    file: "festival-colors.jpg",
    title: "Colour Play Celebration",
    category: "Festivals",
    description:
      "Vivid colour bursts and joyful energy — the styling cue for Holi-style and community colour festivals.",
    style: "Tropical",
    theme: "Tropical Brights",
    setting: "Outdoor",
    palette: ["#F94144", "#F3722C", "#F9C74F", "#12A594", "#577590"],
    elements: ["Colour stations", "Water guns", "White dress code", "DJ deck", "Protective goggles"],
    saves: 271,
    popularity: 84,
    createdAt: "2026-10-13T10:00:00.000Z"
  },
  {
    id: "tropical-fiesta",
    file: "tropical-fiesta.jpg",
    title: "Tropical Fiesta Set-up",
    category: "Festivals",
    description:
      "Papaya, palm and punchy blooms with striped textiles — a sun-soaked fiesta theme for outdoor bashes.",
    style: "Tropical",
    theme: "Tropical Brights",
    setting: "Outdoor",
    palette: ["#12A594", "#F94144", "#F3722C", "#F9C74F", "#FFFDF9"],
    elements: ["Palm fronds", "Striped textiles", "Tropical blooms", "Fruit centrepieces", "Paper lanterns"],
    saves: 259,
    popularity: 83,
    createdAt: "2026-10-06T10:00:00.000Z"
  },

  /* ── Private Parties ──────────────────────────────────────── */
  {
    id: "private-lounge",
    file: "private-lounge.jpg",
    title: "Intimate Lounge Lighting",
    category: "Private Parties",
    description:
      "Moody lounge interiors with amber lamps and low seating — designed for conversation, cocktails and late nights.",
    style: "Modern",
    theme: "Jewel Tones",
    setting: "Indoor",
    palette: ["#2B1B3D", "#F2994A", "#C9A227", "#3B3040", "#F5F3EE"],
    elements: ["Amber lamps", "Low sofas", "Cocktail tables", "Velvet drapes", "Vinyl corner"],
    saves: 305,
    popularity: 88,
    createdAt: "2026-11-19T10:00:00.000Z"
  },
  {
    id: "private-rooftop",
    file: "private-rooftop.jpg",
    title: "Rooftop Evening Party",
    category: "Private Parties",
    description:
      "A rooftop deck with festoon lights, skyline views and a standing cocktail layout for birthday nights up high.",
    style: "Outdoor",
    theme: "Sunset Warmth",
    setting: "Outdoor",
    palette: ["#577590", "#F2994A", "#F5F3EE", "#C9A227", "#2B1B3D"],
    elements: ["Festoon lights", "Cocktail tables", "Lounge pods", "Bar counter", "Heaters"],
    saves: 329,
    popularity: 89,
    createdAt: "2026-11-04T10:00:00.000Z"
  },
  {
    id: "tropical-palm",
    file: "tropical-palm.jpg",
    title: "Palm Leaf Statement Wall",
    category: "Private Parties",
    description:
      "Layered palm leaves with bold blooms — a lush green backdrop that turns any private party into a jungle lounge.",
    style: "Tropical",
    theme: "Emerald & Champagne",
    setting: "Both",
    palette: ["#1B5E4B", "#A8BFA0", "#F9C74F", "#F3722C", "#F5F3EE"],
    elements: ["Layered palms", "Monstera leaves", "Bold blooms", "Bamboo furniture", "Rattan lamps"],
    saves: 238,
    popularity: 80,
    createdAt: "2026-09-27T10:00:00.000Z"
  }
];

const resolveImage = (file) => imageModules[`../assets/inspiration/${file}`];

export const INSPIRATIONS = RAW.map((item) => {
  const imageUrl = resolveImage(item.file);
  if (!imageUrl) return null;

  const credit = creditBySlug.get(item.file.replace(/\.(jpg|jpeg|png|webp)$/, ""));

  return {
    ...item,
    imageUrl,
    credit: credit
      ? {
          title: credit.title || item.title,
          creator: credit.creator || "",
          license: credit.license || "",
          source: credit.source || ""
        }
      : null
  };
}).filter(Boolean);

/** Category -> number of published inspirations (for the filter chips). */
export const categoryCounts = INSPIRATIONS.reduce((acc, item) => {
  acc[item.category] = (acc[item.category] || 0) + 1;
  return acc;
}, {});

export const getInspirationById = (id) =>
  INSPIRATIONS.find((item) => item.id === id) || null;

/** Other inspirations from the same category (detail modal, max 3). */
export const getRelatedInspirations = (item, limit = 3) => {
  if (!item) return [];
  return INSPIRATIONS.filter((other) => other.id !== item.id && other.category === item.category).slice(
    0,
    limit
  );
};
