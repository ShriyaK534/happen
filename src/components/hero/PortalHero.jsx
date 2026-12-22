import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowDown, RotateCcw } from "lucide-react";
import BannerCarousel from "./BannerCarousel";
import floralPortalImg from "../../assets/floral-portal.jpg";
import cloudscapeImg from "../../assets/cloudscape-realm.jpg";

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
  const floralBgRef = useRef(null);
  const parallaxTarget = useRef({ x: 0, y: 0 });
  const parallaxFrame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(parallaxFrame.current), []);

  const handleMouseMove = (e) => {
    if (isBeyond) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    parallaxTarget.current = { x: nx * -14, y: ny * -10 };

    // Move the background directly instead of re-rendering the hero on
    // every mouse move (much smoother, far less work for React).
    if (parallaxFrame.current) return;
    parallaxFrame.current = requestAnimationFrame(() => {
      parallaxFrame.current = 0;
      const bg = floralBgRef.current;
      if (!bg) return;
      const { x, y } = parallaxTarget.current;
      bg.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.04)`;
    });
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
            <h2 className="cloudscape-title">Plan Your Perfect Event</h2>
            <p className="cloudscape-sub">
              Pick a category to get started. Every event can be tailored to your taste and budget.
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
              <RotateCcw size={15} /> Back
            </button>
            <button
              type="button"
              className="btn-glass"
              onClick={scrollPastHero}
            >
              See What&apos;s Next <ArrowDown size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* STATE 1 — Enchanted Floral Archway Portal */}
      <div className="portal-layer floral-layer" aria-hidden={isBeyond}>
        <div
          ref={floralBgRef}
          className="floral-bg"
          style={{ backgroundImage: `url(${floralPortalImg})` }}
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
              Beautiful events, made simple. Explore curated gatherings or plan your own in minutes.
            </p>
            <div className="hero-inline-actions hero-stagger-2">
              <Link to="/events" className="btn-glass">
                Explore Events
              </Link>
              <Link to="/plan-event" className="btn-glass">
                Plan an Event
              </Link>
              <Link to="/auth" className="btn-glass">
                Log in
              </Link>
              <Link to="/auth?role=admin" className="btn-glass">
                Admin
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

          {/* Right Frosted-Glass Strip — three uploaded banners with next/prev */}
          <div className="hero-right-strip">
            <h2 className="glass-strip-title">Your Dream Event</h2>
            <BannerCarousel />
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
