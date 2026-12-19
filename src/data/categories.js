import { EVENTS } from "./events";

/**
 * Central config for the 5 event categories + their portal entry videos.
 * Swap `videoSrc` filenames here to change assets — nothing else hardcodes them.
 *
 * FFmpeg recipe for instant scrubbing (every frame a keyframe):
 *   ffmpeg -i in.mp4 -vf scale=1280:-2 -movflags faststart -vcodec libx264 -crf 24 -g 1 -an out.mp4
 */
export const CATEGORIES = [
  {
    slug: "weddings",
    label: "Weddings",
    videoSrc: "/videos/weddings-scrub.mp4",
    videoFallbackSrc: "/videos/wedding.mp4", // raw source until -scrub file is generated
    eyebrow: "✦ Timeless Vows",
    title: "Where Forever Begins",
    accentWord: "Forever",
    blurb: "Floral arches, twilight tablescapes, and seasonal tasting menus layered with warmth.",
    primaryCta: { label: "Browse Weddings", to: "/events?category=Weddings" },
    secondaryCta: { label: "Plan Your Wedding", to: "/plan-event" }
  },
  {
    slug: "college-fests",
    label: "College Festivals",
    videoSrc: "/videos/college-fests-scrub.mp4",
    videoFallbackSrc: "/videos/college-event.mp4",
    eyebrow: "✦ Campus Energy",
    title: "Own the Campus Night",
    accentWord: "Campus",
    blurb: "Campus nights, open mics, and student-led showcases worth showing up for.",
    primaryCta: { label: "Browse College Fests", to: "/events?category=College+Festivals" },
    secondaryCta: { label: "Plan a Fest", to: "/plan-event" }
  },
  {
    slug: "birthdays",
    label: "Birthdays",
    videoSrc: "/videos/birthdays-scrub.mp4",
    videoFallbackSrc: "/videos/birthday.mp4",
    eyebrow: "✦ Milestone Moments",
    title: "Another Trip Around the Sun",
    accentWord: "Sun",
    blurb: "Workshops, carnivals, and brunches styled for the people you celebrate.",
    primaryCta: { label: "Browse Birthdays", to: "/events?category=Birthdays" },
    secondaryCta: { label: "Plan a Birthday", to: "/plan-event" }
  },
  {
    slug: "corporate",
    label: "Corporate Events",
    videoSrc: "/videos/corporate-scrub.mp4",
    videoFallbackSrc: "/videos/corporate-event.mp4",
    eyebrow: "✦ Curated Summits",
    title: "Beyond the Boardroom",
    accentWord: "Boardroom",
    blurb: "Founders dinners, launches, and offsites built around real conversation.",
    primaryCta: { label: "Browse Corporate Events", to: "/events?category=Corporate+Events" },
    secondaryCta: { label: "Plan an Offsite", to: "/plan-event" }
  },
  {
    slug: "concerts",
    label: "Concerts",
    videoSrc: "/videos/concerts-scrub.mp4",
    videoFallbackSrc: "/videos/concert.mp4",
    eyebrow: "✦ Live Acoustics",
    title: "Feel Every Beat Live",
    accentWord: "Beat",
    blurb: "Open-air sets, acoustic sundowns, and lantern-lit folk nights.",
    primaryCta: { label: "Browse Concerts", to: "/events?category=Concerts" },
    secondaryCta: { label: "Plan a Concert", to: "/plan-event" }
  }
];

/** Preview cards for the portal reveal — first 3 events of the category. */
export function getCategoryPreviewCards(slug, limit = 3) {
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (!cat) return [];
  return EVENTS.filter((ev) => ev.category === cat.label)
    .slice(0, limit)
    .map((ev) => ({
      image: ev.image,
      label: ev.title,
      to: `/events/${ev.id}`
    }));
}

export function getCategoryBySlug(slug) {
  return CATEGORIES.find((c) => c.slug === slug) || null;
}

/** Map a category label ("Weddings") to its slug — used by existing ?category= links. */
export function getCategorySlug(label) {
  const cat = CATEGORIES.find((c) => c.label === label);
  return cat ? cat.slug : null;
}
