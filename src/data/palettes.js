/**
 * HAPPEN — Colour Studio preset palettes.
 * Curated by the HAPPEN design team. Used by the Inspiration Board
 * Colour Studio and by the "Turn Inspiration Into Event Plan" brief.
 */
export const PALETTE_PRESETS = [
  {
    id: "garden-romance",
    name: "Garden Romance",
    colors: ["#E9C9D1", "#A8BFA0", "#F6EFE6", "#C9A0A6", "#7E9273"]
  },
  {
    id: "royal-burgundy",
    name: "Royal Burgundy",
    colors: ["#6E1E2A", "#9A3B4A", "#D9B36A", "#2E1216", "#EAD9C0"]
  },
  {
    id: "pastel-dreams",
    name: "Pastel Dreams",
    colors: ["#F7D6E0", "#D9C9F3", "#C9E7F5", "#FBEFC8", "#FFFDF9"]
  },
  {
    id: "sunset-celebration",
    name: "Sunset Celebration",
    colors: ["#F2994A", "#EB5757", "#F6C48A", "#8C4A2F", "#FFF1E0"]
  },
  {
    id: "black-gold",
    name: "Black and Gold",
    colors: ["#14110E", "#C9A227", "#E8D8A9", "#3B3040", "#F5F3EE"]
  },
  {
    id: "lavender-elegance",
    name: "Lavender Elegance",
    colors: ["#B9A7E6", "#D4CEF5", "#EFEAFB", "#7C6BA8", "#FFFFFF"]
  },
  {
    id: "tropical-fiesta",
    name: "Tropical Fiesta",
    colors: ["#12A594", "#F94144", "#F3722C", "#F9C74F", "#577590"]
  },
  {
    id: "minimalist-ivory",
    name: "Minimalist Ivory",
    colors: ["#F7F4EE", "#E7E0D5", "#CFC6B8", "#A79B88", "#6B6154"]
  }
];

export const isHexColour = (value) =>
  typeof value === "string" && /^#[0-9A-Fa-f]{6}$/.test(value.trim());
