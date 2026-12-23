import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowDown, RotateCcw } from "lucide-react";
import BannerCarousel from "./BannerCarousel";
import cloudscapeImg from "../../assets/cloudscape-realm.jpg";

const FANNED_CARDS = [
  {
    title: "Corporate Events",
    desc: "Launches, team dinners, and offsites.",
    to: "/category/corporate"
  },
  {
    title: "Weddings",
    desc: "Venues, decor, and food for your big day.",
    to: "/category/weddings"
  },
  {
    title: "Birthdays",
    desc: "Small parties or big milestones, your way.",
    to: "/category/birthdays"
  },
  {
    title: "Concerts",
    desc: "Music nights, campus fests, and art markets.",
    to: "/category/concerts"
  },
  {
    title: "Plan an Event",
    desc: "Set your budget and see the cost as you go.",
    to: "/plan-event"
  }
];

export default function PortalHero() {
  const [isBeyond, setIsBeyond] = useState(false);

  const scrollPastHero = () => {
    const nextEl = document.getElementById("categories-showcase");
    nextEl?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className={`portal-stage portal-stage-light ${isBeyond ? "is-beyond" : ""}`}
      aria-label="HAPPEN Interactive Hero"
    >
      {/* STATE 2 — Cloudscape Realm (revealed after entering the portal) */}
      <div className="portal-layer cloudscape-layer" aria-hidden={!isBeyond}>
        <div
          className="cloudscape-bg"
          style={{ backgroundImage: `url(${cloudscapeImg})` }}
        />
        <div className="cloudscape-scrim" />

        <div className="cloudscape-content">
          <div className="cloudscape-header">
            <h2 className="cloudscape-title">Plan Your Perfect Event</h2>
            <p className="cloudscape-sub">
              Pick a category to get started. Every event can be tailored to your taste and budget.
            </p>
          </div>

          <div className="fan-cards-stage">
            {FANNED_CARDS.map((card, i) => (
              <Link key={card.title} to={card.to} className={`fan-card fan-card-${i}`}>
                <span className="corner-arrow-btn fan-card-arrow" aria-hidden="true">
                  <ArrowUpRight size={15} strokeWidth={1.7} />
                </span>
                <h3 className="fan-card-title">{card.title}</h3>
                <p className="fan-card-desc">{card.desc}</p>
              </Link>
            ))}
          </div>

          <div className="cloudscape-controls">
            <button type="button" className="btn-glass" onClick={() => setIsBeyond(false)}>
              <RotateCcw size={15} /> Back
            </button>
            <button type="button" className="btn-glass" onClick={scrollPastHero}>
              See What&apos;s Next <ArrowDown size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* STATE 1 — Light editorial hero */}
      <div className="portal-layer floral-layer hero-light-layer" aria-hidden={isBeyond}>
        <div className="hero-light-bg" aria-hidden="true" />

        <div className="floral-ui hero-light-ui">
          {/* Banner showcase on top */}
          <div className="hero-showcase">
            <h2 className="glass-strip-title">Your Dream Event</h2>
            <BannerCarousel />
          </div>

          {/* Headline + actions, with the Enter ring on the right */}
          <div className="hero-lower">
            <div className="hero-left-copy">
              <h1 className="hero-portal-title hero-title-single" aria-label="Step Into Wonder">
                <span aria-hidden="true">
                  Step<span className="hero-chevron">›</span>Into Wonder
                </span>
              </h1>
              <p className="hero-portal-sub">
                Beautiful events, made simple. Explore curated gatherings or plan your own in minutes.
              </p>
              <div className="hero-inline-actions">
                <Link to="/events" className="btn-glass">
                  Explore Events
                </Link>
                <Link to="/plan-event" className="btn-glass">
                  Plan an Event
                </Link>
                <Link to="/auth" className="btn-glass">
                  Log in
                </Link>
              </div>
            </div>

            <div className="hero-portal-gap">
              {/* Four-pointed sparkle tucked behind the Enter button so the
                  arrow sits on top of it and it stays hidden. */}
              <span className="hero-sparkle" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path
                    d="M12 0C12.9 6.8 17.2 11.1 24 12c-6.8.9-11.1 5.2-12 12-.9-6.8-5.2-11.1-12-12C6.8 11.1 11.1 6.8 12 0Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
              <button
                type="button"
                className="enter-ring-btn"
                onClick={() => setIsBeyond(true)}
                aria-label="Enter experience"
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
          </div>
        </div>

        <button type="button" className="hero-scroll-pill" onClick={scrollPastHero}>
          <span>Scroll Down</span>
          <ArrowDown size={14} />
        </button>
      </div>
    </section>
  );
}
