import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight, Bookmark } from "lucide-react";
import PortalHero from "../components/hero/PortalHero";
import EventCard from "../components/events/EventCard";
import BrandMark from "../components/common/BrandMark";
import Reveal from "../components/common/Reveal";
import { useScrollReveal, useCountUp } from "../hooks/useMotion";
import { EVENTS } from "../data/events";
import floralCtaImg from "../assets/floral-cta-bg.jpg";

const PASTEL_EXPERIENCES = [
  {
    kicker: "01 · Curated Gatherings",
    title: "Explore Events",
    desc: "Browse curated weddings, concerts, campus festivals, workshops, and intimate dinners happening near you.",
    tone: "tile-blush",
    to: "/events"
  },
  {
    kicker: "02 · Timeless Vows",
    title: "Weddings",
    desc: "Floral arches, twilight tablescapes, and seasonal tasting menus layered with warmth.",
    tone: "tile-lime",
    to: "/events?category=Weddings"
  },
  {
    kicker: "03 · Curated Summits",
    title: "Corporate Events",
    desc: "Founders dinners, product launches, and leadership offsites tailored for you.",
    tone: "tile-sky",
    to: "/events?category=Corporate+Events"
  },
  {
    kicker: "04 · Bespoke Service",
    title: "Plan an Event",
    desc: "Dedicated planning flow with live catering, decor tiers, and transparent GST estimates.",
    tone: "tile-lavender",
    to: "/plan-event"
  },
  {
    kicker: "05 · Live Acoustics",
    title: "Concerts",
    desc: "Twilight concerts, indie music stages, and open-air art markets worth remembering.",
    tone: "tile-butter",
    to: "/events?category=Concerts"
  },
  {
    kicker: "06 · Milestone Toasts",
    title: "Birthdays",
    desc: "Botanical cake styling, pressed flowers, and cozy glass-pavilion brunch celebrations.",
    tone: "tile-lilac",
    to: "/events?category=Birthdays"
  }
];

const CTA_PARTICLES = [
  { left: "12%", top: "74%", size: 5, dur: "11s", delay: "0s", dx: "22px", dx2: "-12px" },
  { left: "30%", top: "82%", size: 6, dur: "9.5s", delay: "1.4s", dx: "-16px", dx2: "18px" },
  { left: "48%", top: "68%", size: 4, dur: "12s", delay: "2.6s", dx: "18px", dx2: "-20px" },
  { left: "66%", top: "76%", size: 7, dur: "10.5s", delay: "0.9s", dx: "-22px", dx2: "14px" },
  { left: "80%", top: "62%", size: 5, dur: "11.2s", delay: "3.3s", dx: "14px", dx2: "-16px" },
  { left: "90%", top: "80%", size: 4, dur: "10s", delay: "1.9s", dx: "-18px", dx2: "12px" }
];

function handleTileSheen(e) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
}

function PlumStats() {
  const { ref, visible } = useScrollReveal({ threshold: 0.25 });
  const eventsCount = useCountUp(EVENTS.length, visible, 900);
  const typesCount = useCountUp(9, visible, 1100);

  return (
    <div ref={ref} className="plum-tools-row">
      <div className={`plum-stat-tile reveal reveal-scale ${visible ? "is-visible" : ""}`} style={{ "--reveal-delay": "0ms" }}>
        <div className="plum-stat-value">{String(eventsCount).padStart(2, "0")}+</div>
        <div className="plum-stat-label">Curated Events</div>
      </div>
      <div className={`plum-stat-tile reveal reveal-scale ${visible ? "is-visible" : ""}`} style={{ "--reveal-delay": "110ms" }}>
        <div className="plum-stat-value">{String(typesCount).padStart(2, "0")}</div>
        <div className="plum-stat-label">Event Types</div>
      </div>
      <div className={`plum-stat-tile reveal reveal-scale ${visible ? "is-visible" : ""}`} style={{ "--reveal-delay": "220ms" }}>
        <div className="plum-stat-value">Live</div>
        <div className="plum-stat-label">Budget Engine</div>
      </div>
    </div>
  );
}

export default function Home() {
  const ribbonReveal = useScrollReveal({ threshold: 0.15 });

  return (
    <div>
      {/* Dual-State Interactive Portal Hero */}
      <PortalHero />

      {/* Slide 6 Inspired — Staggered Pastel Feature Grid */}
      <section id="categories-showcase" className="pastel-bento-section">
        <div className="container">
          <Reveal variant="up" className="section-header-row">
            <div>
              <span className="section-label">✦ Curated Moments</span>
              <h2 className="section-title">Experiences shaped like art.</h2>
            </div>
            <Link to="/plan-event" className="btn-outline">
              Start Planning <ArrowRight size={15} />
            </Link>
          </Reveal>

          <div className="pastel-bento-grid">
            {PASTEL_EXPERIENCES.map((item, idx) => (
              <Reveal key={item.title} variant="scale" delay={idx * 75}>
                <Link
                  to={item.to}
                  className={`pastel-tile ${item.tone}`}
                  onMouseMove={handleTileSheen}
                >
                  <span className="corner-arrow-btn" aria-hidden="true">
                    <ArrowUpRight size={16} strokeWidth={1.7} />
                  </span>
                  <span className="pastel-tile-kicker">{item.kicker}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="featured-section">
        <div className="container">
          <Reveal variant="up" className="section-header-row">
            <div>
              <span className="section-label">✦ Featured Events</span>
              <h2 className="section-title">The moments everyone is talking about.</h2>
            </div>
            <Link to="/events" className="btn-outline">
              View All Events <ArrowRight size={15} />
            </Link>
          </Reveal>

          <div className="events-grid">
            {EVENTS.slice(0, 3).map((ev, idx) => (
              <Reveal key={ev.id} variant="up" delay={idx * 95}>
                <EventCard event={ev} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Slide 10 Inspired — Dusty Plum Dual-Path Showcase & Pastel Swatch Ribbon */}
      <section className="plum-showcase">
        <div className="container">
          <div className="plum-showcase-grid">
            <Reveal variant="left">
              <span className="section-label" style={{ color: "var(--pastel-mint)" }}>
                ✦ Two Paths · One Studio
              </span>
              <h2 className="plum-display">
                Discover or
                <br />
                Design Yours
              </h2>
              <p className="plum-copy">
                Step straight into curated festivals, dinners, and workshops—or build your own celebration from scratch with instant venue, catering, decor, and budget breakdowns.
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Link to="/events" className="btn-glass">
                  Explore Events <ArrowUpRight size={15} />
                </Link>
                <Link
                  to="/plan-event"
                  className="btn-glass"
                  style={{ background: "rgba(255,255,255,0.92)", color: "var(--plum-deep)", borderColor: "#FFFFFF" }}
                >
                  Open Event Planner
                </Link>
              </div>
            </Reveal>

            <PlumStats />
          </div>
        </div>

        {/* Iconic pastel swatch strip with staggered wave reveal */}
        <div
          ref={ribbonReveal.ref}
          className={`swatch-ribbon ${ribbonReveal.visible ? "is-visible" : ""}`}
          aria-hidden="true"
        >
          <div className="swatch-blush" />
          <div className="swatch-stack">
            <div className="swatch-lime" />
            <div className="swatch-sky" />
            <div className="swatch-lavender" />
          </div>
          <div className="swatch-butter" />
          <div className="swatch-white" />
        </div>
      </section>

      {/* Slide 11 Inspired — Closing Enchanted Wildflower CTA */}
      <section className="floral-cta">
        <div
          className="floral-cta-bg"
          style={{ backgroundImage: `url(${floralCtaImg})` }}
        />
        <div className="floral-cta-scrim" />

        <div className="particles-layer" aria-hidden="true">
          {CTA_PARTICLES.map((p, i) => (
            <span
              key={i}
              className="firefly"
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

        <div className="container floral-cta-inner">
          <Reveal variant="up">
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10, opacity: 0.92 }}>
              <BrandMark size={22} />
              <span style={{ fontFamily: "var(--font-display)", fontSize: 18, letterSpacing: "0.14em" }}>
                HAPPEN
              </span>
            </div>
          </Reveal>

          <Reveal variant="blur" delay={120}>
            <h2 className="floral-cta-headline">
              MAKE YOUR
              <br />
              <span className="accent-mint">MOMENT</span>
              <br />
              HAPPEN
            </h2>
          </Reveal>

          <Reveal variant="up" delay={240}>
            <div className="floral-cta-bar">
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    background: "var(--pastel-blush)",
                    color: "var(--ink)",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}
                >
                  <BrandMark size={20} />
                </span>
                <div style={{ fontSize: 13.5, lineHeight: 1.35 }}>
                  <div style={{ color: "rgba(255,255,255,0.68)" }}>Curated by</div>
                  <div style={{ color: "#FFFFFF" }}>HAPPEN Collective</div>
                </div>
              </div>

              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Link to="/plan-event" className="btn-glass">
                  Plan Your Event <ArrowUpRight size={15} />
                </Link>
                <Link to="/saved-events" className="btn-glass">
                  <Bookmark size={14} /> Save for later
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
