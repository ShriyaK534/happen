import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowDown, Play, RotateCcw, X, ArrowRight } from "lucide-react";
import { EVENTS } from "../../data/events";
import floralPortalImg from "../../assets/floral-portal.jpg";
import cloudscapeImg from "../../assets/cloudscape-realm.jpg";
import cardCoastalImg from "../../assets/card-coastal-arch.jpg";
import cardDesertImg from "../../assets/card-desert-arch.jpg";
import cardCorridorImg from "../../assets/card-pastel-corridor.jpg";

const PREVIEW_DECKS = [
  [
    {
      id: "reel-1",
      type: "reel",
      label: "Watch Reel",
      image: cardCoastalImg,
      reelTitle: "Golden Hour Courtyard Showcase",
      reelSubtitle: "Koregaon Park, Pune · Curated Floral Tablescapes & Tasting Menus",
      reelTo: "/events/wedding-celebration"
    },
    {
      id: "stat-1",
      type: "stat",
      stat: "32",
      label: "Venue Partners",
      image: cardDesertImg,
      to: "/plan-event"
    },
    {
      id: "reel-2",
      type: "reel",
      label: "Explore Flow",
      image: cardCorridorImg,
      reelTitle: "Design Your Moment From Scratch",
      reelSubtitle: "Interactive venue, catering, decor & live GST budget planning in minutes.",
      reelTo: "/plan-event"
    }
  ],
  [
    {
      id: "reel-3",
      type: "reel",
      label: "Campus Night",
      image: cardCorridorImg,
      reelTitle: "Unleash Annual Campus Cultural Night",
      reelSubtitle: "Shivajinagar, Pune · Open Stage, Bands & Twilight Amphitheatre",
      reelTo: "/events/college-festival"
    },
    {
      id: "stat-2",
      type: "stat",
      stat: String(EVENTS.length).padStart(2, "0"),
      label: "Curated Events",
      image: cardCoastalImg,
      to: "/events"
    },
    {
      id: "reel-4",
      type: "reel",
      label: "Indie Fest",
      image: cardDesertImg,
      reelTitle: "Solstice Indie Music & Arts Festival",
      reelSubtitle: "Mahalaxmi Lawns, Pune · Two Stages & Artisan Coffee Market",
      reelTo: "/events/music-concert"
    }
  ],
  [
    {
      id: "reel-5",
      type: "reel",
      label: "Plan Wedding",
      image: cardDesertImg,
      reelTitle: "Bespoke Courtyard Celebrations",
      reelSubtitle: "From floral arches to curated multi-course menus tailored to your guests.",
      reelTo: "/plan-event"
    },
    {
      id: "stat-3",
      type: "stat",
      stat: "03",
      label: "Major Cities",
      image: cardCorridorImg,
      to: "/events"
    },
    {
      id: "reel-6",
      type: "reel",
      label: "Cake Atelier",
      image: cardCoastalImg,
      reelTitle: "Botanical Cake & Floral Workshop",
      reelSubtitle: "Indiranagar, Bengaluru · Intimate Tablescapes & Pressed Florals",
      reelTo: "/events/birthday-party"
    }
  ],
  [
    {
      id: "reel-7",
      type: "reel",
      label: "Founders Dinner",
      image: cardCoastalImg,
      reelTitle: "Design & Leadership Founders Dinner",
      reelSubtitle: "BKC, Mumbai · Three-Course Long-Table Conversation",
      reelTo: "/events/corporate-event"
    },
    {
      id: "stat-4",
      type: "stat",
      stat: "18%",
      label: "Live GST Calc",
      image: cardCorridorImg,
      to: "/plan-event"
    },
    {
      id: "reel-8",
      type: "reel",
      label: "Watch Reel",
      image: cardDesertImg,
      reelTitle: "Welcome to HAPPEN",
      reelSubtitle: "Life is full of moments. Let's make them happen—together.",
      reelTo: "/events"
    }
  ]
];

const PORTAL_PARTICLES = [
  { left: "14%", top: "68%", size: 6, dur: "10s", delay: "0s", dx: "18px", dx2: "-14px", cool: false },
  { left: "26%", top: "76%", size: 4, dur: "12s", delay: "1.6s", dx: "-16px", dx2: "20px", cool: false },
  { left: "38%", top: "62%", size: 5, dur: "9s", delay: "0.8s", dx: "24px", dx2: "-12px", cool: true },
  { left: "46%", top: "54%", size: 7, dur: "11s", delay: "2.4s", dx: "-18px", dx2: "16px", cool: true },
  { left: "54%", top: "48%", size: 4, dur: "8.5s", delay: "3.1s", dx: "14px", dx2: "-18px", cool: false },
  { left: "62%", top: "72%", size: 6, dur: "10.5s", delay: "1.1s", dx: "-22px", dx2: "12px", cool: false },
  { left: "71%", top: "64%", size: 5, dur: "9.8s", delay: "3.8s", dx: "16px", dx2: "-20px", cool: false },
  { left: "82%", top: "78%", size: 6, dur: "11.5s", delay: "0.4s", dx: "-14px", dx2: "18px", cool: false },
  { left: "44%", top: "80%", size: 5, dur: "10.2s", delay: "4.4s", dx: "20px", dx2: "-10px", cool: true },
  { left: "58%", top: "36%", size: 4, dur: "13s", delay: "2.0s", dx: "-15px", dx2: "15px", cool: true },
  { left: "34%", top: "38%", size: 5, dur: "11.8s", delay: "5.0s", dx: "22px", dx2: "-16px", cool: false },
  { left: "76%", top: "32%", size: 4, dur: "12.4s", delay: "2.8s", dx: "-18px", dx2: "12px", cool: false }
];

const FANNED_CARDS = [
  {
    title: "Corporate Events",
    desc: "Founders dinners, product launches, and leadership offsites.",
    to: "/category/corporate"
  },
  {
    title: "Weddings",
    desc: "Layer botanical arches, candlelit tables, and seasonal menus.",
    to: "/category/weddings"
  },
  {
    title: "Birthdays",
    desc: "Milestone parties and intimate celebrations, styled your way.",
    to: "/category/birthdays"
  },
  {
    title: "Concerts",
    desc: "Twilight concerts, campus nights, and open-air art markets.",
    to: "/category/concerts"
  },
  {
    title: "Plan an Event",
    desc: "Customize every tier with instant live cost breakdowns.",
    to: "/plan-event"
  }
];

export default function PortalHero() {
  const [isBeyond, setIsBeyond] = useState(false);
  const [deckIndex] = useState(0);
  const [activeReel, setActiveReel] = useState(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const dialogRef = useRef(null);

  const activeDeck = PREVIEW_DECKS[deckIndex];

  const handleMouseMove = (e) => {
    if (isBeyond) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * -14, y: ny * -10 });
  };

  const openReel = (card) => {
    setActiveReel(card);
    if (dialogRef.current && !dialogRef.current.open) {
      dialogRef.current.showModal();
    }
  };

  const closeReel = () => {
    if (dialogRef.current && dialogRef.current.open) {
      dialogRef.current.close();
    }
    setActiveReel(null);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onCancel = () => setActiveReel(null);
    dialog.addEventListener("close", onCancel);
    return () => dialog.removeEventListener("close", onCancel);
  }, []);

  const handleDialogBackdropClick = (e) => {
    if (e.target === dialogRef.current) {
      closeReel();
    }
  };

  const scrollPastHero = () => {
    const nextEl = document.getElementById("categories-showcase");
    nextEl?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className={`portal-stage ${isBeyond ? "is-beyond" : ""}`}
      aria-label="HAPPEN Interactive Hero"
      onMouseMove={handleMouseMove}
    >
      {/* STATE 2 — Cloudscape Realm (revealed as you zoom through the floral arch!) */}
      <div className="portal-layer cloudscape-layer" aria-hidden={!isBeyond}>
        <div
          className="cloudscape-bg"
          style={{ backgroundImage: `url(${cloudscapeImg})` }}
        />
        <div className="cloudscape-scrim" />

        <div className="cloudscape-content">
          <div className="cloudscape-header">
            <h2 className="cloudscape-title">Create Beyond Reality</h2>
            <p className="cloudscape-sub">
              Exclusive gatherings and bespoke celebrations curated for people seeking rare, unforgettable moments.
            </p>
          </div>

          <div className="fan-cards-stage">
            {FANNED_CARDS.map((card, i) => (
              <Link
                key={card.title}
                to={card.to}
                className={`fan-card fan-card-${i}`}
              >
                <span className="corner-arrow-btn fan-card-arrow" aria-hidden="true">
                  <ArrowUpRight size={15} strokeWidth={1.7} />
                </span>
                <h3 className="fan-card-title">{card.title}</h3>
                <p className="fan-card-desc">{card.desc}</p>
              </Link>
            ))}
          </div>

          <div className="cloudscape-controls">
            <button
              type="button"
              className="btn-glass"
              onClick={() => setIsBeyond(false)}
            >
              <RotateCcw size={15} /> Back to Portal
            </button>
            <button
              type="button"
              className="btn-glass"
              onClick={scrollPastHero}
            >
              Scroll to Explore <ArrowDown size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* STATE 1 — Enchanted Floral Archway Portal */}
      <div className="portal-layer floral-layer" aria-hidden={isBeyond}>
        <div
          className="floral-bg"
          style={{
            backgroundImage: `url(${floralPortalImg})`,
            transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0) scale(1.04)`
          }}
        />
        <div className="floral-scrim" />

        {/* Ambient floating luminous motes inside the enchanted archway */}
        <div className="particles-layer" aria-hidden="true">
          {PORTAL_PARTICLES.map((p, i) => (
            <span
              key={i}
              className={`firefly ${p.cool ? "cool" : ""}`}
              style={{
                left: p.left,
                top: p.top,
                width: p.size,
                height: p.size,
                "--ff-dur": p.dur,
                "--ff-delay": p.delay,
                "--ff-dx": p.dx,
                "--ff-dx2": p.dx2
              }}
            />
          ))}
        </div>

        <div className="floral-ui">
          {/* Left Editorial Headline */}
          <div className="hero-left-copy">
            <h1 className="hero-portal-title">
              <span className="hero-title-mask">
                <span className="hero-title-line delay-1">
                  Step <span className="hero-chevron" aria-hidden="true">›</span> Into
                </span>
              </span>
              <span className="hero-title-mask">
                <span className="hero-title-line delay-2">Wonder</span>
              </span>
            </h1>
            <p className="hero-portal-sub hero-stagger-1">
              Life is full of moments. Let&apos;s make them happen—curated gatherings and bespoke celebrations crafted beyond imagination.
            </p>
            <div className="hero-inline-actions hero-stagger-2">
              <Link to="/events" className="btn-glass">
                Explore Events
              </Link>
              <Link to="/plan-event" className="btn-glass">
                Plan an Event
              </Link>
              <Link to="/auth" className="btn-glass">
                Login
              </Link>
              <Link to="/auth?role=admin" className="btn-glass">
                Admin Login
              </Link>
            </div>
          </div>

          {/* Center Opening & Circular Rotating CTA */}
          <div className="hero-portal-gap">
            <span className="ambient-orb" aria-hidden="true" />
            <button
              type="button"
              className="enter-ring-btn hero-stagger-ring"
              onClick={() => setIsBeyond(true)}
              aria-label="Enter Experience — zoom through portal to Create Beyond Reality"
            >
              <svg className="enter-ring-svg" viewBox="0 0 120 120" aria-hidden="true">
                <defs>
                  <path
                    id="enterRingTextPath"
                    d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                  />
                </defs>
                <text
                  fill="#1F1C1A"
                  fontSize="7.8"
                  letterSpacing="1.6"
                  fontFamily="Imprima, sans-serif"
                >
                  <textPath href="#enterRingTextPath" textLength="266" lengthAdjust="spacing">
                    • ENTER EXPERIENCE • ENTER EXPERIENCE
                  </textPath>
                </text>
              </svg>
              <span className="enter-ring-center">
                <ArrowUpRight size={18} strokeWidth={1.8} />
              </span>
            </button>
          </div>

          {/* Right Frosted-Glass Preview Strip */}
          <div className="hero-right-strip">
            <h2 className="glass-strip-title">Get Your Dream Event</h2>
            <div className="glass-cards-row">
              {activeDeck.map((card, idx) =>
                card.type === "stat" ? (
                  <Link
                    key={`${deckIndex}-${card.id}`}
                    to={card.to}
                    className="glass-preview-card deck-enter"
                    style={{ "--deck-delay": `${idx * 70}ms` }}
                  >
                    <img src={card.image} alt={card.label} />
                    <div className="glass-card-footer">
                      <span className="glass-stat-num">{card.stat}</span>
                      <span className="glass-card-label">{card.label}</span>
                    </div>
                  </Link>
                ) : (
                  <button
                    key={`${deckIndex}-${card.id}`}
                    type="button"
                    className="glass-preview-card deck-enter"
                    style={{ "--deck-delay": `${idx * 70}ms` }}
                    onClick={() => openReel(card)}
                  >
                    <img src={card.image} alt={card.label} />
                    <div className="glass-card-footer">
                      <span className="glass-play-btn" aria-hidden="true">
                        <Play size={13} fill="currentColor" style={{ marginLeft: 2 }} />
                      </span>
                      <span className="glass-card-label">{card.label}</span>
                    </div>
                  </button>
                )
              )}
            </div>
          </div>
        </div>

        <button type="button" className="hero-scroll-pill" onClick={scrollPastHero}>
          <span>Scroll Down</span>
          <ArrowDown size={14} />
        </button>
      </div>

      {/* Native Accessible Modal Dialog for Watch Reel previews */}
      <dialog
        ref={dialogRef}
        className="reel-dialog"
        aria-labelledby="reel-modal-title"
        onClick={handleDialogBackdropClick}
      >
        {activeReel && (
          <div className="reel-dialog-body">
            <button
              type="button"
              className="reel-close-btn"
              onClick={closeReel}
              aria-label="Close preview"
            >
              <X size={18} />
            </button>
            <div className="reel-dialog-img">
              <img src={activeReel.image} alt={activeReel.reelTitle} />
            </div>
            <span className="section-label" style={{ color: "var(--pastel-mint)" }}>
              ✦ HAPPEN Showcase Preview
            </span>
            <h3
              id="reel-modal-title"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(28px, 3.6vw, 40px)",
                fontWeight: 400,
                lineHeight: 1.1,
                marginBottom: 10
              }}
            >
              {activeReel.reelTitle}
            </h3>
            <p style={{ color: "rgba(255,255,255,0.78)", marginBottom: 24 }}>
              {activeReel.reelSubtitle}
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link to={activeReel.reelTo} className="btn-glass" onClick={closeReel}>
                Open Experience <ArrowRight size={15} />
              </Link>
              <button
                type="button"
                className="btn-glass"
                style={{ background: "transparent" }}
                onClick={() => {
                  closeReel();
                  setIsBeyond(true);
                }}
              >
                Enter Cloudscape Portal
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
