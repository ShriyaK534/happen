import christmasLow from "../assets/decoration/christmas-low.jpg";
import christmasModerate from "../assets/decoration/christmas-moderate.jpg";
import christmasHigh from "../assets/decoration/christmas-high.jpg";
import thanksgivingLow from "../assets/decoration/thanksgiving-low.jpg";
import thanksgivingModerate from "../assets/decoration/thanksgiving-moderate.jpg";
import thanksgivingHigh from "../assets/decoration/thanksgiving-high.jpg";
import anniversaryLow from "../assets/decoration/anniversary-low.jpg";
import anniversaryModerate from "../assets/decoration/anniversary-moderate.jpg";
import anniversaryHigh from "../assets/decoration/anniversary-high.jpg";
import christianWeddingLow from "../assets/decoration/christian-wedding-low.jpg";
import christianWeddingModerate from "../assets/decoration/christian-wedding-moderate.jpg";
import christianWeddingHigh from "../assets/decoration/christian-wedding-high.jpg";
import collegeFestLow from "../assets/decoration/college-fest-low.jpg";
import collegeFestModerate from "../assets/decoration/college-fest-moderate.jpg";
import collegeFestHigh from "../assets/decoration/college-fest-high.jpg";
import corporateLow from "../assets/decoration/corporate-low.jpg";
import corporateModerate from "../assets/decoration/corporate-moderate.jpg";
import corporateHigh from "../assets/decoration/corporate-high.jpg";
import birthdayLow from "../assets/decoration/birthday-low.jpg";
import birthdayModerate from "../assets/decoration/birthday-moderate.jpg";
import birthdayHigh from "../assets/decoration/birthday-high.jpg";
import haldiLow from "../assets/decoration/haldi-low.jpg";
import haldiModerate from "../assets/decoration/haldi-moderate.jpg";
import haldiHigh from "../assets/decoration/haldi-high.jpg";
import mehndiLow from "../assets/decoration/mehndi-low.jpg";
import mehndiModerate from "../assets/decoration/mehndi-moderate.jpg";
import mehndiHigh from "../assets/decoration/mehndi-high.jpg";
import indianWeddingLow from "../assets/decoration/indian-wedding-low.jpg";
import indianWeddingModerate from "../assets/decoration/indian-wedding-moderate.jpg";
import indianWeddingHigh from "../assets/decoration/indian-wedding-high.jpg";
import babyShowerLow from "../assets/decoration/baby-shower-low.jpg";
import babyShowerModerate from "../assets/decoration/baby-shower-moderate.jpg";
import babyShowerHigh from "../assets/decoration/baby-shower-high.jpg";
import engagementLow from "../assets/decoration/engagement-low.jpg";
import engagementModerate from "../assets/decoration/engagement-moderate.jpg";
import engagementHigh from "../assets/decoration/engagement-high.jpg";

/* ═══════════════════════════════════════════════════════════════════
 * HAPPEN — Decoration Board catalogue (DECORATION ONLY, not event packages)
 *
 * This file is the single, editable source of truth for the
 * Decoration Board: categories, images, budget tiers, estimated
 * prices and inclusions. Admins/owners can change any value here
 * without touching page components.
 *
 * Estimated prices are configurable placeholders — final pricing is
 * always confirmed by the HAPPEN team when a booking is approved.
 * ═══════════════════════════════════════════════════════════════════ */

export const BUDGET_LEVELS = [
  { id: "low", label: "Low" },
  { id: "moderate", label: "Moderate" },
  { id: "high", label: "High" }
];

export const budgetLabel = (level) =>
  BUDGET_LEVELS.find((b) => b.id === level)?.label || level;

/* ── Shared spec templates per budget tier (editable) ─────────────── */
const TIER_SPECS = {
  low: [
    { label: "Setup time", value: "3–4 hours" },
    { label: "Decor crew", value: "2–3 decorators" },
    { label: "On-site", value: "Single-day setup" },
    { label: "Teardown", value: "Next-day pickup" }
  ],
  moderate: [
    { label: "Setup time", value: "5–6 hours" },
    { label: "Decor crew", value: "4–6 decorators" },
    { label: "On-site", value: "Setup + same-day styling" },
    { label: "Teardown", value: "Same-day teardown" }
  ],
  high: [
    { label: "Setup time", value: "Full day (8+ hours)" },
    { label: "Decor crew", value: "8–12 decorators" },
    { label: "On-site", value: "Multi-day install" },
    { label: "Teardown", value: "Managed teardown & cleanup" }
  ]
};

/* ── 12 categories ────────────────────────────────────────────────── */
export const DECORATION_CATEGORIES = [
  {
    id: "christmas",
    name: "Christmas",
    tagline: "Festive trees, garlands and warm-light styling for the season.",
    bestFor: "Homes, offices & festive parties",
    includes: {
      low: [
        "Frosted Christmas tree (4–5 ft) with warm fairy lights",
        "Red & gold ornament set",
        "Entrance garland or mantle dressing",
        "Stocking & candle centrepiece"
      ],
      moderate: [
        "7 ft dressed tree with themed ornaments",
        "Full room garland & wreath set",
        "Hot-cocoa / dessert table styling",
        "Wrapped gift-box props & fairy-light canopy"
      ],
      high: [
        "Two statement trees (7–9 ft), professionally themed",
        "Complete room transformation — drapes, garlands, wreaths",
        "Santa corner / photo-op installation",
        "Dessert & cocoa station dressing",
        "Premium lighting design, setup & teardown"
      ]
    }
  },
  {
    id: "thanksgiving",
    name: "Thanksgiving",
    tagline: "Harvest tables, pumpkins and candlelit autumn warmth.",
    bestFor: "Family dinners & autumn gatherings",
    includes: {
      low: [
        "Harvest table runner with foliage",
        "Mini pumpkin & gourd centrepieces",
        "Warm candle cluster",
        "Place-card styling"
      ],
      moderate: [
        "Full tablescape — linen, foliage runner, pumpkins",
        "Bounty centrepiece & taper candles",
        "Door wreath & entrance styling",
        "Banner & printed menu cards"
      ],
      high: [
        "Complete harvest-themed room styling",
        "Grand Thanksgiving table installation",
        "Dried-floral & wheat installations",
        "Rustic backdrop & photo corner",
        "Lighting design, setup & teardown"
      ]
    }
  },
  {
    id: "anniversary",
    name: "Anniversary",
    tagline: "Romantic florals, fairy lights and milestone styling.",
    bestFor: "Couples' milestones at home or venues",
    includes: {
      low: [
        "Rose-petal table & bed setting",
        "Balloon pair + banner",
        "Candle cluster",
        "Photo-string line"
      ],
      moderate: [
        "Floral balloon arch backdrop",
        "Private dinner table styling",
        "Fairy-light curtain & petal floor",
        "Customised banner & photo props"
      ],
      high: [
        "Full venue transformation — drapes, florals, lights",
        "Backdrop with name/years installation",
        "Candlelit dinner setup for guests",
        "Sparkler & photo-op arrangement",
        "End-to-end setup and teardown"
      ]
    }
  },
  {
    id: "christian-wedding",
    name: "Christian Wedding",
    tagline: "Church aisles, altar florals and white-themed elegance.",
    bestFor: "Church ceremonies & receptions",
    includes: {
      low: [
        "Church aisle runner with petal line",
        "Two floral altar arrangements",
        "Pew bows & ribbon set",
        "Welcome board"
      ],
      moderate: [
        "Full aisle floral styling with pew accents",
        "Altar arch & cross dressing",
        "Welcome board & seating cards",
        "Reception table centrepieces"
      ],
      high: [
        "Complete church-to-reception décor package",
        "Grand floral arch & suspended installations",
        "Bridal staging & drapery",
        "Reception hall transformation",
        "Full team, setup & teardown"
      ]
    }
  },
  {
    id: "college-fest",
    name: "College Fest",
    tagline: "Stage backdrops, photo zones and campus-scale energy.",
    bestFor: "Colleges, clubs & student fests",
    includes: {
      low: [
        "Entrance banner & balloon cluster",
        "Stage backdrop flex",
        "Registration desk styling",
        "Basic stage props"
      ],
      moderate: [
        "Themed stage backdrop with props",
        "Fairy-light & bunting zones",
        "Photo-booth corner",
        "Stall & signage styling"
      ],
      high: [
        "Full campus-zone transformation",
        "Premium stage design with 3D props",
        "Multiple themed photo booths",
        "Branded signage & string-light design",
        "Large crew, setup & teardown"
      ]
    }
  },
  {
    id: "corporate",
    name: "Corporate Event",
    tagline: "Branded stages, lounges and polished conference styling.",
    bestFor: "Conferences, launches & offsites",
    includes: {
      low: [
        "Reception desk branding",
        "Table stationery & card holders",
        "Minimal greenery runners",
        "Direction signage"
      ],
      moderate: [
        "Stage backdrop with logo placement",
        "Panel & speaker table dressing",
        "Registration & lounge styling",
        "Branded photo wall"
      ],
      high: [
        "Full conference room transformation",
        "Premium stage & backdrop build",
        "Lounge, green-room & networking zones",
        "Step-and-repeat photo wall",
        "Complete setup, crew & teardown"
      ]
    }
  },
  {
    id: "birthday",
    name: "Birthday",
    tagline: "Balloon art, themed cake tables and photo-ready corners.",
    bestFor: "Kids' parties & milestone birthdays",
    includes: {
      low: [
        "Balloon bunches & banner",
        "Cake-table styling",
        "Happy Birthday backdrop",
        "Confetti & handheld props"
      ],
      moderate: [
        "Balloon arch & fringe curtain",
        "Themed cake & dessert table",
        "Photo-booth corner with props",
        "Table centrepieces"
      ],
      high: [
        "Full venue theming (indoor or outdoor)",
        "Custom balloon installation & ceiling décor",
        "Dessert gallery styling",
        "Grand photo-op set",
        "Lighting, setup & teardown"
      ]
    }
  },
  {
    id: "haldi",
    name: "Haldi",
    tagline: "Marigold curtains, yellow drapes and joyful seating.",
    bestFor: "Pre-wedding haldi ceremonies",
    includes: {
      low: [
        "Marigold toran & drapes",
        "Yellow-themed seating cover",
        "Turmeric pot props",
        "Simple floral accents"
      ],
      moderate: [
        "Marigold curtain backdrop",
        "Floor seating with bolsters & rugs",
        "Floral swing (jhula) dressing",
        "Welcome signage & props"
      ],
      high: [
        "Complete courtyard transformation",
        "Marigold & tuberose installations",
        "Haldi stage with swing & seating",
        "Yellow-and-white floral ceiling",
        "Full team, setup & teardown"
      ]
    }
  },
  {
    id: "mehndi",
    name: "Mehndi",
    tagline: "Mirror work, colourful canopies and boho seating.",
    bestFor: "Mehndi evenings, indoor & outdoor",
    includes: {
      low: [
        "Colourful drape corner",
        "Floor seating with cushions",
        "Mirror & bangle props",
        "String-light accents"
      ],
      moderate: [
        "Mehndi canopy with mirror work",
        "Bangle & parasol décor props",
        "Multi-colour seating arrangement",
        "Photo corner"
      ],
      high: [
        "Full mandap-style mehndi setup",
        "Handcrafted mirror & textile installations",
        "Swing & bridal seating stage",
        "Multi-zone styling with lighting",
        "Complete setup & teardown"
      ]
    }
  },
  {
    id: "indian-wedding",
    name: "Indian Wedding",
    tagline: "Mandaps, fresh florals and grand traditional staging.",
    bestFor: "Weddings, receptions & sangeet",
    includes: {
      low: [
        "Marigold & drape entrance",
        "Stage with floral accents",
        "Table centrepieces",
        "Welcome board"
      ],
      moderate: [
        "Full mandap dressing with fresh flowers",
        "Reception stage & seating styling",
        "Entrance passage décor",
        "Guest table centrepieces"
      ],
      high: [
        "Grand mandap & stage design (fresh floral)",
        "Complete venue transformation — entrance to hall",
        "Hanging florals & chandelier installations",
        "Photo-op zones & seating styling",
        "Large crew, multi-day setup & teardown"
      ]
    }
  },
  {
    id: "baby-shower",
    name: "Baby Shower",
    tagline: "Pastel balloons, cloud décor and mommy-to-be corners.",
    bestFor: "Baby showers & naming ceremonies",
    includes: {
      low: [
        "Pastel balloon bunches & banner",
        "Cake-table styling",
        "Oh Baby sign",
        "Photo props"
      ],
      moderate: [
        "Balloon garland backdrop",
        "Dessert & gift table styling",
        "Mommy-to-be seating corner",
        "Photo booth with props"
      ],
      high: [
        "Full pastel theming of the venue",
        "Custom balloon installation & ceiling clouds",
        "Dessert gallery & high-tea styling",
        "Grand photo-op set",
        "Lighting, setup & teardown"
      ]
    }
  },
  {
    id: "engagement",
    name: "Engagement",
    tagline: "Ring-ceremony stages, florals and couple portraits.",
    bestFor: "Ring ceremonies & roka functions",
    includes: {
      low: [
        "Rose-petal ring-corner styling",
        "Balloon pair & banner",
        "Small floral centrepieces",
        "Candle accents"
      ],
      moderate: [
        "Floral ring-stage backdrop",
        "Ring ceremony table styling",
        "Fairy-light & drape corner",
        "Photo booth with props"
      ],
      high: [
        "Complete venue transformation",
        "Signature floral ring stage",
        "Couple seating & family styling zones",
        "Photo-op installations",
        "Full crew, setup & teardown"
      ]
    }
  }
];

/* ── 36 decoration options (12 categories × 3 budget levels) ─────────
 * estimatedPrice = configurable starting estimate (INR).
 * Final price is always confirmed by HAPPEN at approval time.        */
export const DECORATION_OPTIONS = [
  /* Christmas */
  { id: "christmas-low", categoryId: "christmas", budgetLevel: "low", estimatedPrice: 18000, image: christmasLow,
    description: "A warm, essential Christmas setup — dressed tree, fairy lights and classic red-and-gold accents." },
  { id: "christmas-moderate", categoryId: "christmas", budgetLevel: "moderate", estimatedPrice: 42000, image: christmasModerate,
    description: "An elevated festive room with a statement tree, full garland set and styled cocoa corner." },
  { id: "christmas-high", categoryId: "christmas", budgetLevel: "high", estimatedPrice: 85000, image: christmasHigh,
    description: "A complete Christmas transformation — twin trees, photo-op installations and premium lighting." },
  /* Thanksgiving */
  { id: "thanksgiving-low", categoryId: "thanksgiving", budgetLevel: "low", estimatedPrice: 15000, image: thanksgivingLow,
    description: "A cosy harvest table with pumpkins, foliage and candlelight for an intimate dinner." },
  { id: "thanksgiving-moderate", categoryId: "thanksgiving", budgetLevel: "moderate", estimatedPrice: 35000, image: thanksgivingModerate,
    description: "Full Thanksgiving tablescape with wreath, banner and bounty centrepieces throughout the room." },
  { id: "thanksgiving-high", categoryId: "thanksgiving", budgetLevel: "high", estimatedPrice: 70000, image: thanksgivingHigh,
    description: "A grand harvest-themed transformation with dried florals, rustic backdrop and photo corner." },
  /* Anniversary */
  { id: "anniversary-low", categoryId: "anniversary", budgetLevel: "low", estimatedPrice: 12000, image: anniversaryLow,
    description: "Petals, candles and a banner — a romantic table and room setting for two." },
  { id: "anniversary-moderate", categoryId: "anniversary", budgetLevel: "moderate", estimatedPrice: 30000, image: anniversaryModerate,
    description: "Floral balloon backdrop, fairy-light curtain and a styled private dinner setup." },
  { id: "anniversary-high", categoryId: "anniversary", budgetLevel: "high", estimatedPrice: 65000, image: anniversaryHigh,
    description: "Venue-wide romantic styling with a milestone backdrop, guest dinner setup and sparkler moment." },
  /* Christian Wedding */
  { id: "christian-wedding-low", categoryId: "christian-wedding", budgetLevel: "low", estimatedPrice: 35000, image: christianWeddingLow,
    description: "Church aisle with petal line, altar florals, pew accents and a welcome board." },
  { id: "christian-wedding-moderate", categoryId: "christian-wedding", budgetLevel: "moderate", estimatedPrice: 80000, image: christianWeddingModerate,
    description: "Full aisle and altar styling with arch dressing, reception centrepieces and printed stationery." },
  { id: "christian-wedding-high", categoryId: "christian-wedding", budgetLevel: "high", estimatedPrice: 160000, image: christianWeddingHigh,
    description: "Church-to-reception package with grand floral installations, drapery and a full décor crew." },
  /* College Fest */
  { id: "college-fest-low", categoryId: "college-fest", budgetLevel: "low", estimatedPrice: 20000, image: collegeFestLow,
    description: "Entrance banner, stage backdrop and registration styling to get the fest looking the part." },
  { id: "college-fest-moderate", categoryId: "college-fest", budgetLevel: "moderate", estimatedPrice: 48000, image: collegeFestModerate,
    description: "Themed stage props, bunting zones, photo booth and styled stalls across the venue." },
  { id: "college-fest-high", categoryId: "college-fest", budgetLevel: "high", estimatedPrice: 95000, image: collegeFestHigh,
    description: "Campus-scale theming with a premium stage build, multiple photo booths and signage." },
  /* Corporate */
  { id: "corporate-low", categoryId: "corporate", budgetLevel: "low", estimatedPrice: 25000, image: corporateLow,
    description: "Clean branded essentials — desk branding, stationery, greenery runners and signage." },
  { id: "corporate-moderate", categoryId: "corporate", budgetLevel: "moderate", estimatedPrice: 60000, image: corporateModerate,
    description: "Stage backdrop with logo, registration lounge and a branded photo wall." },
  { id: "corporate-high", categoryId: "corporate", budgetLevel: "high", estimatedPrice: 120000, image: corporateHigh,
    description: "Full conference transformation — premium stage build, networking zones and step-and-repeat wall." },
  /* Birthday */
  { id: "birthday-low", categoryId: "birthday", budgetLevel: "low", estimatedPrice: 12000, image: birthdayLow,
    description: "Balloons, banner and a dressed cake table for a cheerful, budget-friendly celebration." },
  { id: "birthday-moderate", categoryId: "birthday", budgetLevel: "moderate", estimatedPrice: 28000, image: birthdayModerate,
    description: "Balloon arch, dessert table and a photo-booth corner themed to the guest of honour." },
  { id: "birthday-high", categoryId: "birthday", budgetLevel: "high", estimatedPrice: 60000, image: birthdayHigh,
    description: "Complete venue theming with custom balloon installations, dessert gallery and photo-op set." },
  /* Haldi */
  { id: "haldi-low", categoryId: "haldi", budgetLevel: "low", estimatedPrice: 15000, image: haldiLow,
    description: "Marigold toran, yellow drapes and simple seating for a bright, traditional haldi." },
  { id: "haldi-moderate", categoryId: "haldi", budgetLevel: "moderate", estimatedPrice: 38000, image: haldiModerate,
    description: "Marigold curtain backdrop, floor seating with bolsters and a dressed floral swing." },
  { id: "haldi-high", categoryId: "haldi", budgetLevel: "high", estimatedPrice: 75000, image: haldiHigh,
    description: "Courtyard-wide haldi transformation with tuberose installations and a floral ceiling." },
  /* Mehndi */
  { id: "mehndi-low", categoryId: "mehndi", budgetLevel: "low", estimatedPrice: 15000, image: mehndiLow,
    description: "A colourful drape corner with cushion seating, mirror props and string lights." },
  { id: "mehndi-moderate", categoryId: "mehndi", budgetLevel: "moderate", estimatedPrice: 38000, image: mehndiModerate,
    description: "Mirror-work canopy, bangle décor and a multi-colour seating arrangement with photo corner." },
  { id: "mehndi-high", categoryId: "mehndi", budgetLevel: "high", estimatedPrice: 75000, image: mehndiHigh,
    description: "Full mandap-style mehndi setup with handcrafted textile installations and bridal swing stage." },
  /* Indian Wedding */
  { id: "indian-wedding-low", categoryId: "indian-wedding", budgetLevel: "low", estimatedPrice: 40000, image: indianWeddingLow,
    description: "Entrance drapes, floral stage accents and centrepieces for an elegant traditional setup." },
  { id: "indian-wedding-moderate", categoryId: "indian-wedding", budgetLevel: "moderate", estimatedPrice: 95000, image: indianWeddingModerate,
    description: "Fresh-flower mandap, reception stage styling and decorated guest tables." },
  { id: "indian-wedding-high", categoryId: "indian-wedding", budgetLevel: "high", estimatedPrice: 200000, image: indianWeddingHigh,
    description: "Grand venue-wide design — mandap, hanging florals, photo zones and a large install crew." },
  /* Baby Shower */
  { id: "baby-shower-low", categoryId: "baby-shower", budgetLevel: "low", estimatedPrice: 12000, image: babyShowerLow,
    description: "Pastel balloons, an Oh Baby sign and a styled cake table for a sweet celebration." },
  { id: "baby-shower-moderate", categoryId: "baby-shower", budgetLevel: "moderate", estimatedPrice: 30000, image: babyShowerModerate,
    description: "Balloon garland backdrop, gift table and a mommy-to-be seating corner with photo booth." },
  { id: "baby-shower-high", categoryId: "baby-shower", budgetLevel: "high", estimatedPrice: 65000, image: babyShowerHigh,
    description: "Full pastel theming with ceiling clouds, dessert gallery and a grand photo-op set." },
  /* Engagement */
  { id: "engagement-low", categoryId: "engagement", budgetLevel: "low", estimatedPrice: 18000, image: engagementLow,
    description: "A rose-petal ring corner with candles, balloons and small floral centrepieces." },
  { id: "engagement-moderate", categoryId: "engagement", budgetLevel: "moderate", estimatedPrice: 45000, image: engagementModerate,
    description: "Floral ring-stage backdrop, styled ceremony table and a fairy-light photo corner." },
  { id: "engagement-high", categoryId: "engagement", budgetLevel: "high", estimatedPrice: 90000, image: engagementHigh,
    description: "Complete venue transformation with a signature ring stage and couple portrait zones." }
];

/* ── Helpers ──────────────────────────────────────────────────────── */
export const getCategory = (categoryId) =>
  DECORATION_CATEGORIES.find((c) => c.id === categoryId);

export const getDecoration = (decorationId) =>
  DECORATION_OPTIONS.find((d) => d.id === decorationId);

export function getDecorationCardData(option) {
  const category = getCategory(option.categoryId);
  return {
    ...option,
    category: category?.name || option.categoryId,
    budgetLabel: budgetLabel(option.budgetLevel),
    tagline: category?.tagline || "",
    bestFor: category?.bestFor || "",
    includes: category?.includes?.[option.budgetLevel] || [],
    specs: [
      ...(TIER_SPECS[option.budgetLevel] || []),
      { label: "Best for", value: category?.bestFor || "—" }
    ]
  };
}
