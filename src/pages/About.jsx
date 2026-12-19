import { Link } from "react-router-dom";
import { Compass, Calculator, Sparkles } from "lucide-react";
import { EVENTS } from "../data/events";

const VALUES = [
  {
    icon: Compass,
    tone: "var(--pastel-blush)",
    title: "Curated Discoveries",
    desc: "Every category — Weddings, Birthdays, College Festivals, Corporate Events, Concerts and Private Celebrations — carries its own hand-picked collection of events."
  },
  {
    icon: Calculator,
    tone: "var(--pastel-sky)",
    title: "Transparent Planning",
    desc: "Build a live estimate with venue, guests, catering, décor, entertainment and services — then download the exact breakdown as a PDF."
  },
  {
    icon: Sparkles,
    tone: "var(--pastel-lavender)",
    title: "Serene Experiences",
    desc: "An editorial, immersive interface that treats event discovery like flipping through a beautiful magazine — never a spreadsheet."
  }
];

export default function About() {
  const categoryCount = new Set(EVENTS.map((e) => e.category)).size;

  return (
    <div className="page-top-offset">
      <div className="inner-hero-banner">
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <span className="section-label">✦ Happen</span>
          <h1 className="display-title" style={{ marginBottom: 14 }}>
            About Happen
          </h1>
          <p style={{ color: "rgba(255,255,255,0.86)", maxWidth: 620, fontSize: 16.5, lineHeight: 1.7 }}>
            Our mission is to make discovering and planning unforgettable moments effortless —
            blending editorial warmth with serene interactive tools.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="three-col-grid" style={{ gap: 24, marginBottom: 36 }}>
            {VALUES.map((v) => (
              <div key={v.title} className="card" style={{ background: v.tone, height: "100%" }}>
                <v.icon
                  size={26}
                  strokeWidth={1.7}
                  aria-hidden="true"
                  style={{ color: "var(--plum-deep)", marginBottom: 14 }}
                />
                <h2 className="section-title" style={{ fontSize: 28, marginBottom: 10 }}>
                  {v.title}
                </h2>
                <p style={{ color: "rgba(31,28,26,0.78)", fontSize: 15, lineHeight: 1.65 }}>{v.desc}</p>
              </div>
            ))}
          </div>

          <div
            className="card"
            style={{
              background: "var(--surface-soft)",
              display: "flex",
              flexWrap: "wrap",
              gap: 24,
              justifyContent: "space-around",
              textAlign: "center",
              marginBottom: 36
            }}
          >
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 46, color: "var(--plum-deep)" }}>
                {String(EVENTS.length).padStart(2, "0")}
              </div>
              <span className="section-label" style={{ color: "var(--ink-muted)" }}>
                Curated Events
              </span>
            </div>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 46, color: "var(--plum-deep)" }}>
                {String(categoryCount).padStart(2, "0")}
              </div>
              <span className="section-label" style={{ color: "var(--ink-muted)" }}>
                Event Categories
              </span>
            </div>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 46, color: "var(--plum-deep)" }}>
                18%
              </div>
              <span className="section-label" style={{ color: "var(--ink-muted)" }}>
                GST-Shown Estimates
              </span>
            </div>
          </div>

          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link to="/events" className="btn-plum">
              Explore Events
            </Link>
            <Link to="/plan-event" className="btn-outline">
              Plan an Event
            </Link>
            <Link to="/contact" className="btn-outline">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
