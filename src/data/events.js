export const EVENTS = [
  {
    id: "wedding-celebration",
    title: "Golden Hour Courtyard Wedding Showcase",
    category: "Weddings",
    date: "2026-12-27",
    displayDate: "Sun, Dec 27 · 5:00 PM – 10:00 PM",
    location: "Koregaon Park, Pune",
    price: 1200,
    priceLabel: "₹1,200",
    isFree: false,
    organizer: "Aurelia Events Collective",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=85",
    description: "Walk through three live-styled courtyard table installations, floral arches, and curated wedding tasting menus.",
    theme: {
      name: "Golden Hour Courtyard",
      concept: "An open-air editorial wedding setting styled around warm sunset hues, layered tablescapes, and seasonal blooms — designed to help couples preview their big day before committing to a single detail."
    },
    venue: {
      name: "The Ivory Courtyard",
      address: "Lane 7, Koregaon Park, Pune 411001",
      capacity: "250 seated · 400 floating",
      parking: "Complimentary valet for 80 cars"
    },
    facilities: [
      "Complimentary valet for 80 cars",
      "Step-free accessible ramps",
      "Air-conditioned lounge",
      "Bridal ready room",
      "Restrooms & cloakroom"
    ],
    decorations: "Three live-styled courtyard installations with floral arches, candlelit tapers, linen runners, and a sunset-lit aisle — styled fresh on the day of the event.",
    catering: {
      style: "Seasonal wedding tasting menu",
      highlights: [
        "Welcome mocktails & arrival bites",
        "Four-course tasting menu",
        "Dessert grazing table",
        "Veg, non-veg & jain counters"
      ]
    },
    entertainment: {
      desc: "An unhurried evening of live acoustic music, styling demos, and interactive walkthroughs.",
      activities: [
        "Acoustic string trio at sunset",
        "Live lighting & tablescape demo",
        "Photo-ready floral installation tour",
        "Q&A with design specialists"
      ]
    },
    services: [
      "On-site event host",
      "Valet parking",
      "Dedicated photo corners",
      "Vendor coordination desk"
    ],
    schedule: [
      { time: "5:00 PM – 5:45 PM", title: "Welcome Drinks & Courtyard Walk", desc: "Arrival mocktails and floral installation tour." },
      { time: "5:45 PM – 6:45 PM", title: "Lighting & Tablescape Demo", desc: "Layering linens, tapers, and seasonal blooms." },
      { time: "6:45 PM – 9:30 PM", title: "Seasonal Tasting Menu & Acoustics", desc: "Sample curated wedding starters, mains, and desserts." }
    ],
    tickets: [
      { id: "general", name: "General Admission", price: 1200, benefits: "Courtyard tour & welcome drink" },
      { id: "vip", name: "VIP Tasting Pass", price: 2400, benefits: "Includes 4-course tasting menu" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=700&q=80"
    ],
    estimator: {
      defaultGuests: 150,
      defaultVenue: "ivory-courtyard",
      defaultMenu: "veg",
      venueOptions: [
        { id: "ivory-courtyard", name: "The Ivory Courtyard", price: 35000, desc: "Open-air courtyard · up to 400 guests" },
        { id: "glass-pavilion", name: "Botanical Glass Pavilion", price: 48000, desc: "Enclosed glass pavilion · up to 450 guests" },
        { id: "sunset-terrace", name: "Sunset Terrace Estate", price: 62000, desc: "Skyline rooftop · up to 300 guests" }
      ],
      entertainment: [
        { id: "string-trio", label: "Live String Trio", price: 9500 },
        { id: "dj-dance", label: "DJ & Dance Floor", price: 6500 },
        { id: "photo-booth", label: "Styled Photo Booth", price: 4000 }
      ]
    }
  },
  {
    id: "college-festival",
    title: "Unleash Annual Campus Cultural Night",
    category: "College Festivals",
    date: "2027-01-16",
    displayDate: "Sat, Jan 16 · 5:30 PM – 9:30 PM",
    location: "Shivajinagar, Pune",
    price: 0,
    priceLabel: "Free Entry",
    isFree: true,
    organizer: "ASCOD Student Association",
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=85",
    description: "Celebrate student music, dance, fashion, and open-stage storytelling at Pune’s favorite winter campus festival.",
    theme: {
      name: "Winter Campus Warmth",
      concept: "A free, student-led winter festival that puts emerging campus talent on an open amphitheatre stage — part showcase, part reunion, all heart."
    },
    venue: {
      name: "Campus Main Amphitheatre",
      address: "Ganeshkhind Road, Shivajinagar, Pune 411016",
      capacity: "600 guests",
      parking: "Campus two-wheeler & car bays"
    },
    facilities: [
      "Campus two-wheeler & car bays",
      "Amphitheatre gallery seating",
      "Water refill stations",
      "First-aid booth",
      "Registration help desk"
    ],
    decorations: "Hand-painted stage banners, fairy-light canopies, paper lantern rows, and student-made photo walls across the amphitheatre.",
    catering: {
      style: "Campus food-pop-up counters",
      highlights: [
        "Welcome drink for pass holders",
        "Veg & non-veg snack counters",
        "Chai & coffee cart",
        "Dessert stall"
      ]
    },
    entertainment: {
      desc: "A packed evening of student performances across music, dance, and spoken word.",
      activities: [
        "Open stage & poetry hour",
        "Band & dance showcase",
        "Fashion walk",
        "Grand finale on main stage"
      ]
    },
    services: [
      "Volunteer ushers",
      "On-campus first aid",
      "Cloakroom",
      "Event photo team"
    ],
    schedule: [
      { time: "5:30 PM – 6:30 PM", title: "Open Stage & Poetry", desc: "Acoustic sets and storytelling." },
      { time: "6:30 PM – 8:00 PM", title: "Band & Dance Showcase", desc: "Live college ensembles." },
      { time: "8:00 PM – 9:30 PM", title: "Grand Finale", desc: "Closing celebration on the main stage." }
    ],
    tickets: [
      { id: "student", name: "Student Pass (Free)", price: 0, benefits: "Full evening entry with valid college ID" },
      { id: "guest", name: "Alumni & Guest Pass", price: 250, benefits: "Reserved gallery seating" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=700&q=80"
    ],
    estimator: {
      defaultGuests: 200,
      defaultVenue: "campus-amphitheatre",
      defaultMenu: "veg",
      venueOptions: [
        { id: "campus-amphitheatre", name: "Campus Main Amphitheatre", price: 12000, desc: "Open-air stage · up to 600 guests" },
        { id: "open-air-lawn", name: "Open Air Lawn", price: 18000, desc: "Garden lawns · up to 500 guests" },
        { id: "indoor-auditorium", name: "Indoor Auditorium", price: 25000, desc: "Covered hall · up to 400 guests" }
      ],
      entertainment: [
        { id: "dj-console", label: "DJ Console", price: 4500 },
        { id: "led-screen", label: "LED Screen Wall", price: 8000 },
        { id: "folk-troupe", label: "Folk Dance Troupe", price: 5500 }
      ]
    }
  },
  {
    id: "birthday-party",
    title: "Botanical Cake & Floral Table Workshop",
    category: "Birthdays",
    date: "2027-01-23",
    displayDate: "Sat, Jan 23 · 11:00 AM – 2:30 PM",
    location: "Indiranagar, Bengaluru",
    price: 1500,
    priceLabel: "₹1,500",
    isFree: false,
    organizer: "Petal & Crumb Atelier",
    image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=1000&q=85",
    description: "Style editorial birthday tablescapes with pressed flowers, buttercream cakes, and linen runners.",
    theme: {
      name: "Pressed Flowers & Buttercream",
      concept: "A slow, hands-on morning where birthday hosts style their own editorial tablescape — and take the cake home."
    },
    venue: {
      name: "Botanical Glass Pavilion",
      address: "12th Main, Indiranagar, Bengaluru 560038",
      capacity: "40 guests",
      parking: "Street parking along 12th Main"
    },
    facilities: [
      "Air-conditioned studio",
      "Filtered water & tea bar",
      "Nearby café parking",
      "Ground-floor accessible entrance"
    ],
    decorations: "Pressed-flower runners, pastel balloon garlands, hand-lettered banner, and a floral photo nook.",
    catering: {
      style: "Artisanal tea brunch",
      highlights: [
        "Buttercream cake & mini cakes",
        "Pastry & sandwich brunch",
        "Specialty tea & cold brew",
        "Vegan & eggless options"
      ]
    },
    entertainment: {
      desc: "A relaxed, celebratory morning built around creativity, cake, and a styled photo corner.",
      activities: [
        "Hands-on cake styling",
        "Floral crown mini-workshop",
        "Playlist & party games",
        "Styled photo corner"
      ]
    },
    services: [
      "Studio host",
      "Take-home cake box",
      "Printed styling guide",
      "Setup & cleanup"
    ],
    schedule: [
      { time: "11:00 AM – 11:30 AM", title: "Tea & Moodboard Intro", desc: "Color palettes and floral layering." },
      { time: "11:30 AM – 1:15 PM", title: "Cake Styling Session", desc: "Decorate your buttercream cake." },
      { time: "1:15 PM – 2:30 PM", title: "Brunch & Photos", desc: "Enjoy brunch and photo corner." }
    ],
    tickets: [
      { id: "general", name: "Workshop Seat", price: 1500, benefits: "Materials, tea brunch & mini cake" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=700&q=80"
    ],
    estimator: {
      defaultGuests: 40,
      defaultVenue: "glass-pavilion",
      defaultMenu: "veg",
      venueOptions: [
        { id: "glass-pavilion", name: "Botanical Glass Pavilion", price: 18000, desc: "Glass studio · up to 60 guests" },
        { id: "ivory-courtyard", name: "The Ivory Courtyard", price: 25000, desc: "Open-air courtyard · up to 400 guests" },
        { id: "sunset-terrace", name: "Sunset Terrace Estate", price: 32000, desc: "Skyline rooftop · up to 150 guests" }
      ],
      entertainment: [
        { id: "magic-show", label: "Magic Show", price: 5000 },
        { id: "cake-station", label: "DIY Cake Station", price: 3500 },
        { id: "balloon-artist", label: "Balloon Artist", price: 3000 }
      ]
    }
  },
  {
    id: "corporate-event",
    title: "Design & Leadership Founders Dinner",
    category: "Corporate Events",
    date: "2027-01-30",
    displayDate: "Sat, Jan 30 · 7:00 PM – 10:00 PM",
    location: "BKC, Mumbai",
    price: 0,
    priceLabel: "Free Entry",
    isFree: true,
    organizer: "Atelier Guild India",
    image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1000&q=85",
    description: "An invite-friendly evening gathering founders and creative directors for unhurried conversation over dinner.",
    theme: {
      name: "Long-Table Leadership",
      concept: "No booths, no pitches — a single long table, thoughtful food, and curated prompts that turn a room of strangers into a conversation worth having."
    },
    venue: {
      name: "The Ivory Courtyard — BKC Annex",
      address: "G Block, BKC, Mumbai 400051",
      capacity: "80 guests",
      parking: "Basement valet parking"
    },
    facilities: [
      "Basement valet parking",
      "Elevator & ramp access",
      "High-speed Wi-Fi",
      "Private dining room",
      "AV-ready lounge"
    ],
    decorations: "Editorial minimalism — long-table linen, low floral runners, branded place cards, and warm pin-spot lighting.",
    catering: {
      style: "Three-course plated dinner",
      highlights: [
        "Cocktail-hour refreshments",
        "Plated three-course menu",
        "Artisan coffee & dessert",
        "Veg & non-veg selections"
      ]
    },
    entertainment: {
      desc: "Conversation-first programming with just enough background texture to keep the evening flowing.",
      activities: [
        "Curated conversation prompts",
        "Off-the-record founder Q&A",
        "Acoustic background set",
        "Espresso closing mingling"
      ]
    },
    services: [
      "Event host / emcee",
      "Registration desk",
      "AV & projector setup",
      "Candid photography"
    ],
    schedule: [
      { time: "7:00 PM – 7:40 PM", title: "Cocktails & Welcome", desc: "Refreshments in the lounge." },
      { time: "7:40 PM – 9:30 PM", title: "Long-Table Dinner", desc: "Three-course plated dinner with prompts." }
    ],
    tickets: [
      { id: "rsvp", name: "RSVP Delegate Pass", price: 0, benefits: "Dinner seat (subject to confirmation)" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=700&q=80"
    ],
    estimator: {
      defaultGuests: 80,
      defaultVenue: "bkc-annex",
      defaultMenu: "mixed",
      venueOptions: [
        { id: "bkc-annex", name: "The Ivory Courtyard — BKC Annex", price: 40000, desc: "Private dining annex · up to 120 guests" },
        { id: "banquet-bkc", name: "Banquet Hall — BKC", price: 55000, desc: "Indoor banquet · up to 250 guests" },
        { id: "glass-pavilion", name: "Botanical Glass Pavilion", price: 48000, desc: "Glass pavilion · up to 450 guests" }
      ],
      entertainment: [
        { id: "av-setup", label: "AV & Projector Setup", price: 7000 },
        { id: "acoustic-duo", label: "Live Acoustic Duo", price: 8500 },
        { id: "photo-wall", label: "Branded Photo Wall", price: 4500 }
      ]
    }
  },
  {
    id: "music-concert",
    title: "Solstice Indie Music & Arts Festival",
    category: "Concerts",
    date: "2027-01-09",
    displayDate: "Sat, Jan 9 · 4:00 PM – 10:30 PM",
    location: "Mahalaxmi Lawns, Pune",
    price: 899,
    priceLabel: "₹899",
    isFree: false,
    organizer: "Echo & Pine Collective",
    image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1000&q=85",
    description: "Open-air indie performances, artisan coffee pop-ups, and twilight lantern installations across two stages.",
    theme: {
      name: "Twilight Garden Stages",
      concept: "Two garden stages, one lantern-lit market, and a lineup of homegrown indie acts — a winter evening built for wandering between sets."
    },
    venue: {
      name: "Mahalaxmi Lawns",
      address: "Nagar Road, Yerawada, Pune 411006",
      capacity: "1,000+ guests",
      parking: "On-site paid parking"
    },
    facilities: [
      "On-site paid parking",
      "First-aid booth",
      "Charging stations",
      "Accessible lawn path",
      "Free water stations"
    ],
    decorations: "Lantern-lit pathways, hand-painted stage signage, artisan market drapes, and twinkle-light canopies.",
    catering: {
      style: "Artisan food pop-ups",
      highlights: [
        "12+ curated food pop-ups",
        "Specialty coffee market",
        "Veg & non-veg counters",
        "Craft mocktail bar"
      ]
    },
    entertainment: {
      desc: "Back-to-back live sets balanced with markets, installations, and space to breathe between stages.",
      activities: [
        "Two live garden stages",
        "Indie band lineup",
        "Vinyl & flea market",
        "Twilight lantern finale"
      ]
    },
    services: [
      "Box office & wristbands",
      "Medical team",
      "Crowd marshals",
      "Merchandise stall"
    ],
    schedule: [
      { time: "4:00 PM – 5:30 PM", title: "Gates Open", desc: "Acoustic openers and vinyl market." },
      { time: "5:30 PM – 8:00 PM", title: "Main Stage Lineup", desc: "Back-to-back indie bands." },
      { time: "8:00 PM – 10:30 PM", title: "Headliner Finale", desc: "Closing twilight concert." }
    ],
    tickets: [
      { id: "student", name: "Student Pass", price: 499, benefits: "Full festival entry (valid ID)" },
      { id: "general", name: "General Admission", price: 899, benefits: "All-stage & art market access" },
      { id: "vip", name: "VIP Lounge", price: 1899, benefits: "Elevated deck & ₹500 food credit" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=700&q=80"
    ],
    estimator: {
      defaultGuests: 300,
      defaultVenue: "mahalaxmi-lawns",
      defaultMenu: "mixed",
      venueOptions: [
        { id: "mahalaxmi-lawns", name: "Mahalaxmi Lawns", price: 45000, desc: "Open-air lawns · up to 1000+ guests" },
        { id: "open-air-amphitheatre", name: "Open Air Amphitheatre", price: 38000, desc: "Tiered open stage · up to 700 guests" },
        { id: "sunset-terrace", name: "Sunset Terrace Estate", price: 62000, desc: "Skyline rooftop · up to 500 guests" }
      ],
      entertainment: [
        { id: "headline-band", label: "Headline Band Booking", price: 25000 },
        { id: "festival-dj", label: "Festival DJ Set", price: 9000 },
        { id: "firework-finale", label: "Firework Finale", price: 12000 }
      ]
    }
  },
  {
    id: "sunset-terrace-wedding",
    title: "Sunset Terrace Wedding Prelude",
    category: "Weddings",
    date: "2027-01-10",
    displayDate: "Sun, Jan 10 · 4:00 PM – 9:00 PM",
    location: "Bandra West, Mumbai",
    price: 1500,
    priceLabel: "₹1,500",
    isFree: false,
    organizer: "Aurelia Events Collective",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1000&q=85",
    description: "Preview a rooftop wedding against Bandra’s skyline — drapery mockups, sunset aisle styling, and a live terrace tasting.",
    theme: {
      name: "Skyline Vows at Sunset",
      concept: "A rooftop take on the courtyard showcase: flowing drapery, horizon-line aisle styling, and golden-hour photography spots built for proposal and wedding planning alike."
    },
    venue: {
      name: "Sunset Terrace Estate",
      address: "Pali Hill Road, Bandra West, Mumbai 400050",
      capacity: "300 seated · 500 floating",
      parking: "Street valet available"
    },
    facilities: [
      "Lift access to terrace",
      "Covered heating gazebos",
      "Valet parking",
      "Bridal suite",
      "Rain-plan indoor hall"
    ],
    decorations: "Wind-safe drapery, terracotta floral urns, sunset aisle runner, and candlelit long tables.",
    catering: {
      style: "Coastal terrace tasting",
      highlights: [
        "Sunset welcome spritzes",
        "Coastal small plates",
        "Live chaat counter",
        "Dessert terrace"
      ]
    },
    entertainment: {
      desc: "Golden-hour programming designed around the skyline — music, photo moments, and a terrace dance floor.",
      activities: [
        "Sunset saxophone set",
        "Skyline photo walk",
        "Sparkler send-off demo",
        "Terrace dance floor"
      ]
    },
    services: [
      "Event host",
      "Valet coordination",
      "Photo team",
      "Vendor desk"
    ],
    schedule: [
      { time: "4:00 PM – 5:00 PM", title: "Terrace Welcome & Skyline Walk", desc: "Arrival spritzes and drapery walkthrough." },
      { time: "5:00 PM – 6:30 PM", title: "Sunset Aisle Styling Demo", desc: "Live ceremony setup against the skyline." },
      { time: "6:30 PM – 9:00 PM", title: "Tasting Dinner & Saxophone", desc: "Coastal tasting menu with sunset sets." }
    ],
    tickets: [
      { id: "general", name: "General Admission", price: 1500, benefits: "Terrace tour & welcome spritz" },
      { id: "vip", name: "VIP Tasting Pass", price: 2800, benefits: "Reserved sunset seating & tasting menu" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=700&q=80"
    ],
    estimator: {
      defaultGuests: 120,
      defaultVenue: "sunset-terrace",
      defaultMenu: "mixed",
      venueOptions: [
        { id: "sunset-terrace", name: "Sunset Terrace Estate", price: 62000, desc: "Skyline rooftop · up to 500 guests" },
        { id: "bkc-annex", name: "The Ivory Courtyard — BKC Annex", price: 40000, desc: "Private annex · up to 120 guests" },
        { id: "banquet-andheri", name: "Banquet Hall — Andheri West", price: 52000, desc: "Indoor banquet · up to 350 guests" }
      ],
      entertainment: [
        { id: "saxophonist", label: "Sunset Saxophonist", price: 8500 },
        { id: "dj-dance", label: "DJ & Dance Floor", price: 6500 },
        { id: "sparkler-kit", label: "Sparkler Send-off Kit", price: 3500 }
      ]
    }
  },
  {
    id: "glass-pavilion-wedding",
    title: "Glass Pavilion Wedding Soirée",
    category: "Weddings",
    date: "2027-02-06",
    displayDate: "Sat, Feb 6 · 5:00 PM – 10:00 PM",
    location: "Indiranagar, Bengaluru",
    price: 1300,
    priceLabel: "₹1,300",
    isFree: false,
    organizer: "Aurelia Events Collective",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1000&q=85",
    description: "Walk through a glass-pavilion wedding styled with hanging greenery, candle chandeliers, and a botanical tasting menu.",
    theme: {
      name: "Glasshouse Botanicals",
      concept: "An all-season glasshouse wedding where hanging greenery, candle chandeliers, and sheer drapery turn weather into atmosphere."
    },
    venue: {
      name: "Botanical Glass Pavilion",
      address: "12th Main, Indiranagar, Bengaluru 560038",
      capacity: "200 seated · 350 floating",
      parking: "Street parking along 12th Main"
    },
    facilities: [
      "Air-conditioned glass hall",
      "Rain-safe all-season venue",
      "Metro-adjacent parking",
      "Bridal ready room",
      "Accessible entrance"
    ],
    decorations: "Hanging greenery chandeliers, candle clusters, botanical welcome arch, and sheer drapery.",
    catering: {
      style: "Botanical tasting menu",
      highlights: [
        "Garden herb mocktails",
        "Seasonal five-course tasting",
        "Live counter service",
        "Vegan dessert bar"
      ]
    },
    entertainment: {
      desc: "Glasshouse-acoustic programming that keeps the evening intimate and the dance floor optional.",
      activities: [
        "Cello & keys duo",
        "Interactive seating chart wall",
        "Candle-lighting ceremony demo",
        "Glasshouse first dance"
      ]
    },
    services: [
      "Event host",
      "Photo team",
      "Valet on request",
      "Styling consultation"
    ],
    schedule: [
      { time: "5:00 PM – 6:00 PM", title: "Greenery Walkthrough", desc: "Welcome drinks under the glasshouse." },
      { time: "6:00 PM – 7:30 PM", title: "Ceremony Styling Demo", desc: "Candle chandeliers & aisle layering." },
      { time: "7:30 PM – 10:00 PM", title: "Botanical Tasting & Duo", desc: "Five-course tasting with cello & keys." }
    ],
    tickets: [
      { id: "general", name: "General Admission", price: 1300, benefits: "Pavilion tour & welcome drink" },
      { id: "vip", name: "VIP Tasting Pass", price: 2600, benefits: "Five-course tasting & reserved seating" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=700&q=80"
    ],
    estimator: {
      defaultGuests: 150,
      defaultVenue: "glass-pavilion",
      defaultMenu: "veg",
      venueOptions: [
        { id: "glass-pavilion", name: "Botanical Glass Pavilion", price: 48000, desc: "Glass pavilion · up to 450 guests" },
        { id: "ivory-courtyard", name: "The Ivory Courtyard", price: 35000, desc: "Open-air courtyard · up to 400 guests" },
        { id: "banquet-indiranagar", name: "Banquet Hall — Indiranagar", price: 42000, desc: "Indoor banquet · up to 300 guests" }
      ],
      entertainment: [
        { id: "cello-keys", label: "Cello & Keys Duo", price: 9000 },
        { id: "photo-booth", label: "Styled Photo Booth", price: 4000 },
        { id: "cold-spark", label: "Cold Spark Fountains", price: 7500 }
      ]
    }
  },
  {
    id: "spring-campus-fiesta",
    title: "Spring Campus Cultural Fiesta",
    category: "College Festivals",
    date: "2027-02-13",
    displayDate: "Sat, Feb 13 · 5:00 PM – 9:00 PM",
    location: "Shivajinagar, Pune",
    price: 0,
    priceLabel: "Free Entry",
    isFree: true,
    organizer: "ASCOD Student Association",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=85",
    description: "Welcome spring with student bands, folk dance circles, and a twilight food market on the campus amphitheatre lawns.",
    theme: {
      name: "Spring on Stage",
      concept: "A bright, free-to-enter spring celebration where campus bands, folk circles, and a twilight food market share the lawns."
    },
    venue: {
      name: "Campus Main Amphitheatre",
      address: "Ganeshkhind Road, Shivajinagar, Pune 411016",
      capacity: "600 guests",
      parking: "Campus two-wheeler & car bays"
    },
    facilities: [
      "Campus two-wheeler & car bays",
      "Amphitheatre gallery seating",
      "Water refill stations",
      "First-aid booth",
      "Registration help desk"
    ],
    decorations: "Marigold torans, spring-themed stage props, fairy-light lawns, and hand-painted photo boards.",
    catering: {
      style: "Spring food market",
      highlights: [
        "Free welcome cooler",
        "Veg & non-veg food stalls",
        "Fresh juice counter",
        "Dessert carts"
      ]
    },
    entertainment: {
      desc: "An open-air lineup that moves from folk circles to headline student acts as the sun goes down.",
      activities: [
        "Student band lineup",
        "Folk dance circles",
        "Spring fashion walk",
        "Lantern finale"
      ]
    },
    services: [
      "Volunteer ushers",
      "First-aid desk",
      "Cloakroom",
      "Photo team"
    ],
    schedule: [
      { time: "5:00 PM – 6:00 PM", title: "Gates & Food Market", desc: "Welcome coolers and spring stalls." },
      { time: "6:00 PM – 8:00 PM", title: "Bands & Folk Circles", desc: "Student acts across the main stage." },
      { time: "8:00 PM – 9:00 PM", title: "Fashion Walk & Lantern Finale", desc: "Spring walk and closing lanterns." }
    ],
    tickets: [
      { id: "student", name: "Student Pass (Free)", price: 0, benefits: "Full evening entry with valid college ID" },
      { id: "guest", name: "Alumni & Guest Pass", price: 250, benefits: "Reserved gallery seating" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=700&q=80"
    ],
    estimator: {
      defaultGuests: 250,
      defaultVenue: "campus-amphitheatre",
      defaultMenu: "veg",
      venueOptions: [
        { id: "campus-amphitheatre", name: "Campus Main Amphitheatre", price: 12000, desc: "Open-air stage · up to 600 guests" },
        { id: "open-air-lawn", name: "Open Air Lawn", price: 18000, desc: "Garden lawns · up to 500 guests" },
        { id: "indoor-auditorium", name: "Indoor Auditorium", price: 25000, desc: "Covered hall · up to 400 guests" }
      ],
      entertainment: [
        { id: "dj-console", label: "DJ Console", price: 4500 },
        { id: "led-screen", label: "LED Screen Wall", price: 8000 },
        { id: "folk-troupe", label: "Folk Dance Troupe", price: 5500 }
      ]
    }
  },
  {
    id: "freshers-open-mic",
    title: "Freshers’ Open Mic Night",
    category: "College Festivals",
    date: "2027-02-26",
    displayDate: "Fri, Feb 26 · 6:00 PM – 9:30 PM",
    location: "Shivajinagar, Pune",
    price: 150,
    priceLabel: "₹150",
    isFree: false,
    organizer: "ASCOD Student Association",
    image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1000&q=85",
    description: "An intimate evening for new students — acoustic sets, stand-up, and spoken word under string lights.",
    theme: {
      name: "String Lights & New Faces",
      concept: "A low-key welcome night where freshers take the mic for the first time — acoustic sets, stand-up, and spoken word under string lights."
    },
    venue: {
      name: "Campus Amphitheatre — East Lawn",
      address: "Ganeshkhind Road, Shivajinagar, Pune 411016",
      capacity: "250 guests",
      parking: "Campus two-wheeler bays"
    },
    facilities: [
      "Two-wheeler parking",
      "Water stations",
      "First-aid volunteer",
      "Coat check"
    ],
    decorations: "String-light canopy, crate seating, chalkboard signage, and an open-mic corner stage.",
    catering: {
      style: "Campus café counter",
      highlights: [
        "Welcome chai & coffee",
        "Veg snacks & sliders",
        "Dessert brownies",
        "Student café pricing"
      ]
    },
    entertainment: {
      desc: "Sign-up-sheet energy — everyone gets a slot, nobody gets a pitch.",
      activities: [
        "Acoustic open mic",
        "Stand-up slots",
        "Spoken-word circle",
        "Closing DJ set"
      ]
    },
    services: [
      "Student volunteers",
      "Sign-up desk",
      "Photo team"
    ],
    schedule: [
      { time: "6:00 PM – 6:45 PM", title: "Sign-ups & Chai", desc: "Slots open as the café counter starts." },
      { time: "6:45 PM – 8:30 PM", title: "Open Mic Rounds", desc: "Acoustic, stand-up and spoken word." },
      { time: "8:30 PM – 9:30 PM", title: "Closing DJ Set", desc: "Requests and freshers’ mixer." }
    ],
    tickets: [
      { id: "guest", name: "Guest Pass", price: 150, benefits: "Evening entry with chai & snacks" },
      { id: "performer", name: "Performer Pass", price: 0, benefits: "Stage slot + entry for one friend" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=700&q=80"
    ],
    estimator: {
      defaultGuests: 150,
      defaultVenue: "east-lawn",
      defaultMenu: "veg",
      venueOptions: [
        { id: "east-lawn", name: "Campus Amphitheatre — East Lawn", price: 9000, desc: "String-light lawn · up to 250 guests" },
        { id: "campus-amphitheatre", name: "Campus Main Amphitheatre", price: 12000, desc: "Open-air stage · up to 600 guests" },
        { id: "indoor-auditorium", name: "Indoor Auditorium", price: 25000, desc: "Covered hall · up to 400 guests" }
      ],
      entertainment: [
        { id: "acoustic-guitarist", label: "Acoustic Guitarist", price: 4000 },
        { id: "dj-console", label: "DJ Console", price: 4500 },
        { id: "string-lights", label: "String Light Upgrade", price: 2500 }
      ]
    }
  },
  {
    id: "confetti-kids-carnival",
    title: "Confetti Kids’ Carnival",
    category: "Birthdays",
    date: "2027-02-21",
    displayDate: "Sun, Feb 21 · 11:00 AM – 2:00 PM",
    location: "Koregaon Park, Pune",
    price: 900,
    priceLabel: "₹900",
    isFree: false,
    organizer: "Petal & Crumb Atelier",
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1000&q=85",
    description: "A balloon-filled birthday carnival with magic shows, a DIY cake station, and games on the courtyard lawn.",
    theme: {
      name: "Confetti & Balloons",
      concept: "A bright, safe, sugar-rush afternoon — balloon arches, carnival games, and a cake moment the kids actually remember."
    },
    venue: {
      name: "The Ivory Courtyard",
      address: "Lane 7, Koregaon Park, Pune 411001",
      capacity: "120 kids + adults",
      parking: "Complimentary valet for 40 cars"
    },
    facilities: [
      "Shaded lawn area",
      "Kid-safe soft flooring",
      "Parent lounge",
      "Changing station",
      "Valet parking"
    ],
    decorations: "Balloon arch entrance, confetti tables, character cut-outs, and a piñata corner.",
    catering: {
      style: "Kids party menu",
      highlights: [
        "Juice & smoothie bar",
        "Mini pizzas & fries",
        "Candy floss cart",
        "Birthday cake ceremony"
      ]
    },
    entertainment: {
      desc: "Non-stop, kid-paced entertainment with breaks built in for cake and photos.",
      activities: [
        "Magic show",
        "Balloon artist",
        "Musical chairs & races",
        "DIY cake decorating"
      ]
    },
    services: [
      "Party host",
      "Safety marshals",
      "Photo booth",
      "Cleanup crew"
    ],
    schedule: [
      { time: "11:00 AM – 11:30 AM", title: "Arrival & Balloon Corner", desc: "Welcome badges and balloon animals." },
      { time: "11:30 AM – 12:45 PM", title: "Games, Magic & Cake Station", desc: "Carnival rounds and magic show." },
      { time: "12:45 PM – 2:00 PM", title: "Cake Ceremony & Photos", desc: "Birthday cake, confetti and photo booth." }
    ],
    tickets: [
      { id: "child", name: "Child Pass", price: 900, benefits: "Food, games & activities" },
      { id: "family", name: "Family Pack", price: 3200, benefits: "2 adults + 2 children entry" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=700&q=80"
    ],
    estimator: {
      defaultGuests: 50,
      defaultVenue: "ivory-courtyard",
      defaultMenu: "veg",
      venueOptions: [
        { id: "ivory-courtyard", name: "The Ivory Courtyard", price: 25000, desc: "Open-air courtyard · up to 400 guests" },
        { id: "glass-pavilion", name: "Botanical Glass Pavilion", price: 30000, desc: "Glass studio · up to 200 guests" },
        { id: "banquet-pune", name: "Banquet Hall — Baner", price: 35000, desc: "Indoor banquet · up to 250 guests" }
      ],
      entertainment: [
        { id: "magic-show", label: "Magic Show", price: 5000 },
        { id: "balloon-artist", label: "Balloon Artist", price: 3000 },
        { id: "cake-station", label: "DIY Cake Station", price: 3500 }
      ]
    }
  },
  {
    id: "milestone-birthday-brunch",
    title: "Golden Milestone Birthday Brunch",
    category: "Birthdays",
    date: "2027-03-07",
    displayDate: "Sun, Mar 7 · 11:00 AM – 2:00 PM",
    location: "Bandra West, Mumbai",
    price: 1800,
    priceLabel: "₹1,800",
    isFree: false,
    organizer: "Petal & Crumb Atelier",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1000&q=85",
    description: "Mark a milestone birthday with a golden-themed rooftop brunch — grazing tables, a saxophonist, and a candlelit cake moment.",
    theme: {
      name: "Golden Milestones",
      concept: "A grown-up birthday brunch in golden tones: grazing tables, a solo saxophonist, and a cake moment worth pausing the playlist for."
    },
    venue: {
      name: "Sunset Terrace Estate",
      address: "Pali Hill Road, Bandra West, Mumbai 400050",
      capacity: "80 seated · 120 floating",
      parking: "Street valet available"
    },
    facilities: [
      "Lift access",
      "Shaded terrace cover",
      "Valet parking",
      "Nursing room",
      "Indoor rain backup"
    ],
    decorations: "Golden balloon garlands, brass candle stands, a milestone photo wall, and grazing-table styling.",
    catering: {
      style: "Brunch grazing menu",
      highlights: [
        "Live waffle & pancake counter",
        "Charcuterie grazing table",
        "Mocktail & cooler bar",
        "Golden birthday cake"
      ]
    },
    entertainment: {
      desc: "Warm, unhurried brunch entertainment with a proper cake finale.",
      activities: [
        "Solo saxophonist",
        "Memory-wall video screening",
        "Brunch playlist",
        "Candlelight cake moment"
      ]
    },
    services: [
      "Event host",
      "Photo team",
      "Valet coordination",
      "Cake delivery setup"
    ],
    schedule: [
      { time: "11:00 AM – 11:45 AM", title: "Grazing & Saxophone Welcome", desc: "Arrival cooler and grazing table." },
      { time: "11:45 AM – 1:00 PM", title: "Brunch Service & Memory Wall", desc: "Live counters and video screening." },
      { time: "1:00 PM – 2:00 PM", title: "Golden Cake Moment", desc: "Candles, photos and closing toast." }
    ],
    tickets: [
      { id: "guest", name: "Guest Pass", price: 1800, benefits: "Brunch, cake & saxophone set" },
      { id: "host", name: "Host’s Pair Pass", price: 3200, benefits: "Seats for 2 with reserved table" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=700&q=80"
    ],
    estimator: {
      defaultGuests: 60,
      defaultVenue: "sunset-terrace",
      defaultMenu: "mixed",
      venueOptions: [
        { id: "sunset-terrace", name: "Sunset Terrace Estate", price: 62000, desc: "Skyline rooftop · up to 500 guests" },
        { id: "bkc-annex", name: "The Ivory Courtyard — BKC Annex", price: 40000, desc: "Private annex · up to 120 guests" },
        { id: "banquet-andheri", name: "Banquet Hall — Andheri West", price: 52000, desc: "Indoor banquet · up to 350 guests" }
      ],
      entertainment: [
        { id: "saxophonist", label: "Solo Saxophonist", price: 8500 },
        { id: "photo-booth", label: "Styled Photo Booth", price: 4000 },
        { id: "diy-cocktail", label: "DIY Cooler Table", price: 5500 }
      ]
    }
  },
  {
    id: "skyline-product-launch",
    title: "Skyline Product Launch Soirée",
    category: "Corporate Events",
    date: "2027-02-04",
    displayDate: "Thu, Feb 4 · 6:30 PM – 9:30 PM",
    location: "BKC, Mumbai",
    price: 0,
    priceLabel: "Free Entry",
    isFree: true,
    organizer: "Atelier Guild India",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1000&q=85",
    description: "An evening launch format with skyline views, demo stations, press corners, and a curated founder mixer.",
    theme: {
      name: "Launch Above the City",
      concept: "A product launch that behaves like a good dinner party — demo stations instead of stalls, a short keynote instead of slides, and a skyline to close on."
    },
    venue: {
      name: "The Ivory Courtyard — BKC Annex",
      address: "G Block, Bandra Kurla Complex, Mumbai 400051",
      capacity: "150 guests",
      parking: "Basement valet parking"
    },
    facilities: [
      "Press & media corner",
      "High-speed Wi-Fi",
      "Demo station power drops",
      "Green room",
      "Elevator access"
    ],
    decorations: "Branded step-and-repeat wall, product plinth lighting, skyline drapes, and a press-corner setup.",
    catering: {
      style: "Launch mixer bites",
      highlights: [
        "Signature welcome drink",
        "Canapé roaming service",
        "Live counter service",
        "Espresso bar"
      ]
    },
    entertainment: {
      desc: "A tight, demo-led evening programme with press moments and a sunset mixer.",
      activities: [
        "Product demo stations",
        "Founder keynote",
        "Sunset DJ set",
        "Press interview corner"
      ]
    },
    services: [
      "Registration desk",
      "AV & projection",
      "Press coordinator",
      "Photography & video"
    ],
    schedule: [
      { time: "6:30 PM – 7:15 PM", title: "Arrival & Demo Stations", desc: "Welcome drink and hands-on demos." },
      { time: "7:15 PM – 8:00 PM", title: "Founder Keynote", desc: "Short launch address and reveal." },
      { time: "8:00 PM – 9:30 PM", title: "Mixer, Press & Sunset DJ", desc: "Interviews, canapés and closing set." }
    ],
    tickets: [
      { id: "rsvp", name: "RSVP Delegate Pass", price: 0, benefits: "Full evening access (subject to confirmation)" },
      { id: "media", name: "Press & Media Pass", price: 0, benefits: "Press corner & interview slots" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=700&q=80"
    ],
    estimator: {
      defaultGuests: 120,
      defaultVenue: "bkc-annex",
      defaultMenu: "mixed",
      venueOptions: [
        { id: "bkc-annex", name: "The Ivory Courtyard — BKC Annex", price: 40000, desc: "Private annex · up to 120 guests" },
        { id: "banquet-andheri", name: "Banquet Hall — Andheri West", price: 52000, desc: "Indoor banquet · up to 350 guests" },
        { id: "sunset-terrace", name: "Sunset Terrace Estate", price: 62000, desc: "Skyline rooftop · up to 500 guests" }
      ],
      entertainment: [
        { id: "av-setup", label: "AV & Projection Setup", price: 7000 },
        { id: "sunset-dj", label: "Sunset DJ Set", price: 6500 },
        { id: "step-repeat", label: "Step & Repeat Photo Wall", price: 4500 }
      ]
    }
  },
  {
    id: "leadership-offsite",
    title: "Design Leadership Offsite Day",
    category: "Corporate Events",
    date: "2027-01-22",
    displayDate: "Fri, Jan 22 · 9:00 AM – 5:00 PM",
    location: "Koregaon Park, Pune",
    price: 2000,
    priceLabel: "₹2,000",
    isFree: false,
    organizer: "Atelier Guild India",
    image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1000&q=85",
    description: "A full-day offsite with workshop rooms, garden breakout zones, plated lunches, and facilitated strategy sessions.",
    theme: {
      name: "Workshops in the Garden",
      concept: "Strategy that doesn’t happen around a boardroom table — movable lounges, garden breakout pods, and facilitated sessions with real daylight."
    },
    venue: {
      name: "The Ivory Courtyard",
      address: "Lane 7, Koregaon Park, Pune 411001",
      capacity: "60 delegates",
      parking: "Complimentary valet for 40 cars"
    },
    facilities: [
      "Two workshop rooms",
      "Garden breakout zones",
      "Projector & whiteboards",
      "High-speed Wi-Fi",
      "Plated lunch hall"
    ],
    decorations: "Workshop-friendly styling — movable lounges, flipchart walls, garden breakout pods, and a branded welcome board.",
    catering: {
      style: "Day-long working menu",
      highlights: [
        "Welcome breakfast",
        "Mid-morning chai service",
        "Plated three-course lunch",
        "Evening high-tea"
      ]
    },
    entertainment: {
      desc: "Facilitated daytime programming with a proper evening wind-down.",
      activities: [
        "Facilitated strategy sessions",
        "Design sprint workshops",
        "Garden mixer hour",
        "Closing circle"
      ]
    },
    services: [
      "Facilitator support",
      "AV technician",
      "Stationery kits",
      "Photography"
    ],
    schedule: [
      { time: "9:00 AM – 10:30 AM", title: "Arrival Breakfast & Framing", desc: "Welcome chai and session framing." },
      { time: "10:30 AM – 1:00 PM", title: "Strategy Workshops", desc: "Facilitated breakout sessions." },
      { time: "1:00 PM – 5:00 PM", title: "Lunch, Sprints & Closing Circle", desc: "Plated lunch, design sprints and wrap-up." }
    ],
    tickets: [
      { id: "delegate", name: "Delegate Pass", price: 2000, benefits: "Full-day access, meals & kits" },
      { id: "team", name: "Team Pack (4)", price: 7000, benefits: "Four delegate passes with reserved tables" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=700&q=80"
    ],
    estimator: {
      defaultGuests: 40,
      defaultVenue: "ivory-courtyard",
      defaultMenu: "veg",
      venueOptions: [
        { id: "ivory-courtyard", name: "The Ivory Courtyard", price: 25000, desc: "Courtyard & workshop rooms · up to 60 delegates" },
        { id: "banquet-baner", name: "Banquet Hall — Baner", price: 35000, desc: "Indoor hall · up to 150 guests" },
        { id: "private-villa", name: "Private Villa — Baner", price: 45000, desc: "Exclusive villa · up to 80 guests" }
      ],
      entertainment: [
        { id: "keynote-av", label: "Keynote AV Setup", price: 7000 },
        { id: "team-photo-wall", label: "Team Photo Wall", price: 3500 },
        { id: "mixer-dj", label: "Evening Mixer DJ", price: 6500 }
      ]
    }
  },
  {
    id: "acoustic-sundown",
    title: "Acoustic Sundown Sessions",
    category: "Concerts",
    date: "2027-02-20",
    displayDate: "Sat, Feb 20 · 5:00 PM – 10:00 PM",
    location: "Mahalaxmi Lawns, Pune",
    price: 799,
    priceLabel: "₹799",
    isFree: false,
    organizer: "Echo & Pine Collective",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1000&q=85",
    description: "A stripped-back evening of acoustic sets on the lawn — hammock zones, string lights, and slow food pop-ups.",
    theme: {
      name: "Unplugged on the Lawn",
      concept: "The festival, slowed down — six acoustic sets, hammock zones, and food you eat with both hands, all under string lights."
    },
    venue: {
      name: "Mahalaxmi Lawns",
      address: "Nagar Road, Yerawada, Pune 411006",
      capacity: "700 guests",
      parking: "On-site paid parking"
    },
    facilities: [
      "On-site paid parking",
      "Hammock chill zone",
      "First-aid booth",
      "Free water stations",
      "Charging stations"
    ],
    decorations: "String-light canopies, hay-bale lounge circles, a rug-styled acoustic stage, and lantern pathways.",
    catering: {
      style: "Slow food pop-ups",
      highlights: [
        "Wood-fired pizza counter",
        "Artisan coffee cart",
        "Veg & non-veg grills",
        "Chai & dessert shack"
      ]
    },
    entertainment: {
      desc: "Unplugged sets that trade volume for intimacy, with a lantern close.",
      activities: [
        "Six acoustic sets",
        "Singer-songwriter circle",
        "Vinyl listening lounge",
        "Lantern close"
      ]
    },
    services: [
      "Box office & wristbands",
      "Medical team",
      "Crowd marshals"
    ],
    schedule: [
      { time: "5:00 PM – 6:30 PM", title: "Gates & Hammock Hour", desc: "Vinyl lounge and coffee cart open." },
      { time: "6:30 PM – 8:30 PM", title: "Acoustic Sets", desc: "Six unplugged acts on the rug stage." },
      { time: "8:30 PM – 10:00 PM", title: "Songwriter Circle & Lanterns", desc: "Request rounds and lantern close." }
    ],
    tickets: [
      { id: "general", name: "General Admission", price: 799, benefits: "All sets & market access" },
      { id: "lounge", name: "Hammock Lounge", price: 1499, benefits: "Reserved hammock zone & welcome drink" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=700&q=80"
    ],
    estimator: {
      defaultGuests: 250,
      defaultVenue: "mahalaxmi-lawns",
      defaultMenu: "mixed",
      venueOptions: [
        { id: "mahalaxmi-lawns", name: "Mahalaxmi Lawns", price: 45000, desc: "Open-air lawns · up to 1000+ guests" },
        { id: "open-air-amphitheatre", name: "Open Air Amphitheatre", price: 38000, desc: "Tiered open stage · up to 700 guests" },
        { id: "sunset-terrace", name: "Sunset Terrace Estate", price: 62000, desc: "Skyline rooftop · up to 500 guests" }
      ],
      entertainment: [
        { id: "acoustic-duo", label: "Headline Acoustic Duo", price: 12000 },
        { id: "festival-dj", label: "Festival DJ Set", price: 9000 },
        { id: "lantern-kit", label: "Lantern Release Kit", price: 5000 }
      ]
    }
  },
  {
    id: "lantern-folk-nights",
    title: "Lantern Folk Nights",
    category: "Concerts",
    date: "2027-03-13",
    displayDate: "Sat, Mar 13 · 6:00 PM – 11:00 PM",
    location: "Bandra West, Mumbai",
    price: 999,
    priceLabel: "₹999",
    isFree: false,
    organizer: "Echo & Pine Collective",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=85",
    description: "Folk acts from across the coast under a canopy of lanterns — two stages, a night market, and a midnight finale.",
    theme: {
      name: "Coastal Folk & Lanterns",
      concept: "Coastal folk traditions re-staged under a hand-strung lantern canopy, with a night market running between the two stages until midnight."
    },
    venue: {
      name: "Sunset Terrace Estate",
      address: "Pali Hill Road, Bandra West, Mumbai 400050",
      capacity: "500 guests",
      parking: "Street valet available"
    },
    facilities: [
      "Lift access",
      "Covered rain deck",
      "Valet parking",
      "First-aid desk",
      "Night market lanes"
    ],
    decorations: "Hand-strung lantern canopy, coastal folk props, market stall drapes, and an LED bonfire circle.",
    catering: {
      style: "Night market stalls",
      highlights: [
        "Coastal seafood counter",
        "Veg thali stall",
        "Kulfi & falooda cart",
        "Craft mocktail bar"
      ]
    },
    entertainment: {
      desc: "Two stages of coastal folk with a market in between and a midnight finale to close.",
      activities: [
        "Folk band lineup",
        "Coastal dance circle",
        "Night market & craft stalls",
        "Midnight finale set"
      ]
    },
    services: [
      "Box office & wristbands",
      "Valet coordination",
      "Medical desk",
      "Merchandise stall"
    ],
    schedule: [
      { time: "6:00 PM – 7:30 PM", title: "Market & Opening Acts", desc: "Night market opens with folk openers." },
      { time: "7:30 PM – 10:00 PM", title: "Main Stage Folk Lineup", desc: "Coastal acts across two stages." },
      { time: "10:00 PM – 11:00 PM", title: "Midnight Finale", desc: "Combined ensemble closing set." }
    ],
    tickets: [
      { id: "general", name: "General Admission", price: 999, benefits: "Both stages & night market" },
      { id: "deck", name: "Lantern Deck", price: 1899, benefits: "Elevated deck & welcome drink" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=700&q=80"
    ],
    estimator: {
      defaultGuests: 350,
      defaultVenue: "sunset-terrace",
      defaultMenu: "mixed",
      venueOptions: [
        { id: "sunset-terrace", name: "Sunset Terrace Estate", price: 62000, desc: "Skyline rooftop · up to 500 guests" },
        { id: "banquet-andheri", name: "Banquet Hall — Andheri West", price: 52000, desc: "Indoor banquet · up to 350 guests" },
        { id: "open-air-lawn", name: "Open Air Lawn — Juhu", price: 48000, desc: "Garden lawns · up to 600 guests" }
      ],
      entertainment: [
        { id: "folk-band", label: "Folk Band Booking", price: 18000 },
        { id: "dj-dance", label: "DJ & Dance Floor", price: 6500 },
        { id: "lantern-canopy", label: "Lantern Canopy Upgrade", price: 7000 }
      ]
    }
  },
  {
    id: "candlelit-rooftop-jazz",
    title: "Candlelit Rooftop Jazz & Supper Club",
    category: "Private Celebrations",
    date: "2026-12-28",
    displayDate: "Mon, Dec 28 · 7:30 PM – 11:00 PM",
    location: "Bandra West, Mumbai",
    price: 2400,
    priceLabel: "₹2,400",
    isFree: false,
    organizer: "Velvet & Vine Studio",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1000&q=85",
    description: "An intimate five-course seasonal tasting menu accompanied by a live acoustic quartet under warm bistro lighting.",
    theme: {
      name: "Bistro Lights & Blue Notes",
      concept: "High above Bandra’s quietest lane, this supper club blends unhurried conversation, candlelit dining, and acoustic jazz standards performed beside the tables."
    },
    venue: {
      name: "Sunset Terrace Estate",
      address: "Pali Hill Road, Bandra West, Mumbai 400050",
      capacity: "40 guests seated",
      parking: "Street valet available"
    },
    facilities: [
      "Lift access to rooftop",
      "Covered terrace heaters",
      "Dedicated bar",
      "Valet parking"
    ],
    decorations: "Tableside candles, bistro string lights, linen napery, and vintage brass accents.",
    catering: {
      style: "Five-course seasonal supper",
      highlights: [
        "Rooftop welcome drink",
        "Five seasonal courses",
        "Mocktail pairings",
        "Handwritten menu keepsake"
      ]
    },
    entertainment: {
      desc: "A four-piece acoustic quartet playing beside the tables — no stage, no rush.",
      activities: [
        "Live 4-piece jazz quartet",
        "Late-night acoustic finale",
        "Candlelit mingling hour"
      ]
    },
    services: [
      "Dedicated host",
      "Valet coordination",
      "Photography on request"
    ],
    schedule: [
      { time: "7:30 PM – 8:00 PM", title: "Rooftop Welcome", desc: "Arrival drinks as the quartet opens." },
      { time: "8:00 PM – 9:30 PM", title: "Tasting Courses 1–3", desc: "Warm starters and seasonal mains." },
      { time: "9:30 PM – 11:00 PM", title: "Desserts & Late Jazz", desc: "Coffee, desserts and acoustic finale." }
    ],
    tickets: [
      { id: "general", name: "Supper Club Seat", price: 2400, benefits: "5-course dinner & live jazz" },
      { id: "front", name: "Front Row Table", price: 3200, benefits: "Stage-side table & pairing coolers" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=700&q=80"
    ],
    estimator: {
      defaultGuests: 40,
      defaultVenue: "sunset-terrace",
      defaultMenu: "mixed",
      venueOptions: [
        { id: "sunset-terrace", name: "Sunset Terrace Estate", price: 62000, desc: "Skyline rooftop · up to 500 guests" },
        { id: "bkc-annex", name: "The Ivory Courtyard — BKC Annex", price: 40000, desc: "Private annex · up to 120 guests" },
        { id: "banquet-andheri", name: "Banquet Hall — Andheri West", price: 52000, desc: "Indoor banquet · up to 350 guests" }
      ],
      entertainment: [
        { id: "jazz-quartet", label: "Jazz Quartet", price: 15000 },
        { id: "saxophonist", label: "Saxophone Soloist", price: 8500 },
        { id: "candle-styling", label: "Candle Styling Upgrade", price: 3500 }
      ]
    }
  },
  {
    id: "anniversary-candlelight-dinner",
    title: "Anniversary Candlelight Dinner",
    category: "Private Celebrations",
    date: "2027-01-17",
    displayDate: "Sun, Jan 17 · 7:00 PM – 10:30 PM",
    location: "Koregaon Park, Pune",
    price: 2200,
    priceLabel: "₹2,200",
    isFree: false,
    organizer: "Velvet & Vine Studio",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=85",
    description: "A candlelit courtyard dinner with personal menu cards, a memory reel, and a string trio between courses.",
    theme: {
      name: "Candlelight & Memories",
      concept: "An anniversary dinner built around the couple’s own story — memory garlands, a screened reel, and a string trio that plays between courses."
    },
    venue: {
      name: "The Ivory Courtyard",
      address: "Lane 7, Koregaon Park, Pune 411001",
      capacity: "60 guests",
      parking: "Complimentary valet for 40 cars"
    },
    facilities: [
      "Valet parking",
      "Air-conditioned lounge",
      "Private dining pockets",
      "Accessible ramps"
    ],
    decorations: "Candlelit long tables, rose-petal aisle, memory-photo garland, and warm taper lighting.",
    catering: {
      style: "Anniversary plated dinner",
      highlights: [
        "Sparkling welcome",
        "Four-course plated dinner",
        "Shared dessert platter",
        "Veg & non-veg menus"
      ]
    },
    entertainment: {
      desc: "Quiet, personal programming — music that sits between the courses, not over them.",
      activities: [
        "String trio between courses",
        "Memory reel screening",
        "First-dance song moment",
        "Acoustic close"
      ]
    },
    services: [
      "Event host",
      "Photo team",
      "Valet coordination",
      "Personalised menu cards"
    ],
    schedule: [
      { time: "7:00 PM – 7:45 PM", title: "Welcome & Memory Walk", desc: "Photo garland and arrival sparkling." },
      { time: "7:45 PM – 9:15 PM", title: "Four-Course Dinner", desc: "Plated courses with trio interludes." },
      { time: "9:15 PM – 10:30 PM", title: "Memory Reel & First Dance", desc: "Screening, cake and acoustic close." }
    ],
    tickets: [
      { id: "couple", name: "Couple’s Table", price: 4200, benefits: "Table for 2 with tasting menu" },
      { id: "guest", name: "Guest Seat", price: 2200, benefits: "Four-course dinner & entertainment" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=700&q=80"
    ],
    estimator: {
      defaultGuests: 30,
      defaultVenue: "ivory-courtyard",
      defaultMenu: "veg",
      venueOptions: [
        { id: "ivory-courtyard", name: "The Ivory Courtyard", price: 25000, desc: "Open-air courtyard · up to 400 guests" },
        { id: "private-villa", name: "Private Villa — Baner", price: 45000, desc: "Exclusive villa · up to 80 guests" },
        { id: "glass-pavilion", name: "Botanical Glass Pavilion", price: 48000, desc: "Glass pavilion · up to 450 guests" }
      ],
      entertainment: [
        { id: "string-trio", label: "String Trio", price: 9500 },
        { id: "memory-reel", label: "Memory Reel Screening", price: 3500 },
        { id: "rose-petal", label: "Rose Petal Styling", price: 4000 }
      ]
    }
  },
  {
    id: "rooftop-engagement-soiree",
    title: "Rooftop Engagement Soirée",
    category: "Private Celebrations",
    date: "2027-02-27",
    displayDate: "Sat, Feb 27 · 6:00 PM – 10:00 PM",
    location: "BKC, Mumbai",
    price: 1900,
    priceLabel: "₹1,900",
    isFree: false,
    organizer: "Aurelia Events Collective",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85",
    description: "Celebrate the yes with a rooftop ring moment — floral mehndi corner, sparkle toasts, and a DJ under the skyline.",
    theme: {
      name: "The Ring & The Skyline",
      concept: "A rooftop engagement that paces the evening around one moment — the ring — with mehndi, sparkle toasts, and a skyline dance floor around it."
    },
    venue: {
      name: "The Ivory Courtyard — BKC Annex",
      address: "G Block, Bandra Kurla Complex, Mumbai 400051",
      capacity: "120 guests",
      parking: "Basement valet parking"
    },
    facilities: [
      "Rooftop access",
      "Elevator & ramp",
      "Valet parking",
      "Mehndi corner",
      "Indoor backup hall"
    ],
    decorations: "Floral ring plinth, skyline drapes, marigold mehndi corner, and a sparkle-lit cake table.",
    catering: {
      style: "Engagement high-tea to dinner",
      highlights: [
        "Sparkle welcome toast",
        "High-tea savories",
        "Live counter service",
        "Ring cake reveal"
      ]
    },
    entertainment: {
      desc: "A paced evening — mehndi corner first, the ring moment at dusk, dance floor after.",
      activities: [
        "Ring ceremony moment",
        "Mehndi corner",
        "DJ & dance floor",
        "Sparkler send-off"
      ]
    },
    services: [
      "Event host",
      "Photo team",
      "Mehndi artist",
      "Valet coordination"
    ],
    schedule: [
      { time: "6:00 PM – 7:15 PM", title: "Mehndi Corner & High Tea", desc: "Henna, savories and coolers." },
      { time: "7:15 PM – 8:00 PM", title: "Ring Ceremony at Dusk", desc: "The moment, styled against the skyline." },
      { time: "8:00 PM – 10:00 PM", title: "Dinner & Dance Floor", desc: "Live counters, DJ and sparkler close." }
    ],
    tickets: [
      { id: "guest", name: "Guest Pass", price: 1900, benefits: "Full evening & dinner" },
      { id: "family", name: "Family Pack (4)", price: 6800, benefits: "Four guest passes with reserved seating" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=700&q=80"
    ],
    estimator: {
      defaultGuests: 100,
      defaultVenue: "bkc-annex",
      defaultMenu: "mixed",
      venueOptions: [
        { id: "bkc-annex", name: "The Ivory Courtyard — BKC Annex", price: 40000, desc: "Private annex · up to 120 guests" },
        { id: "sunset-terrace", name: "Sunset Terrace Estate", price: 62000, desc: "Skyline rooftop · up to 500 guests" },
        { id: "banquet-andheri", name: "Banquet Hall — Andheri West", price: 52000, desc: "Indoor banquet · up to 350 guests" }
      ],
      entertainment: [
        { id: "dj-dance", label: "DJ & Dance Floor", price: 6500 },
        { id: "mehndi-artist", label: "Mehndi Artist", price: 4500 },
        { id: "sparkler-kit", label: "Sparkler Send-off Kit", price: 3500 }
      ]
    }
  }
];
