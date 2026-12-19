import { Link } from "react-router-dom";
import { Mail, MapPin, Compass } from "lucide-react";

export default function Contact() {
  return (
    <div className="page-top-offset">
      <div className="inner-hero-banner">
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <span className="section-label">✦ Happen</span>
          <h1 className="display-title" style={{ marginBottom: 12 }}>
            Contact Us
          </h1>
          <p style={{ color: "rgba(255,255,255,0.86)", maxWidth: 560 }}>
            Reach our demo team — we usually reply within one working day.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="est-info-grid" style={{ marginBottom: 32 }}>
            <div className="card" style={{ background: "var(--pastel-sky)", height: "100%" }}>
              <Mail
                size={26}
                strokeWidth={1.7}
                aria-hidden="true"
                style={{ color: "var(--plum-deep)", marginBottom: 14 }}
              />
              <h2 className="section-title" style={{ fontSize: 30, marginBottom: 8 }}>
                Email Us
              </h2>
              <p style={{ color: "rgba(31,28,26,0.78)", marginBottom: 18, fontSize: 15.5 }}>
                Event enquiries, planning questions, partnerships or feedback — write to us and it
                opens straight in your mail app.
              </p>
              <a href="mailto:hello@happenmoments.com" className="btn-plum">
                hello@happenmoments.com
              </a>
            </div>

            <div className="card" style={{ background: "var(--pastel-peach)", height: "100%" }}>
              <MapPin
                size={26}
                strokeWidth={1.7}
                aria-hidden="true"
                style={{ color: "var(--plum-deep)", marginBottom: 14 }}
              />
              <h2 className="section-title" style={{ fontSize: 30, marginBottom: 8 }}>
                Where We Operate
              </h2>
              <p style={{ color: "rgba(31,28,26,0.78)", marginBottom: 8, fontSize: 15.5 }}>
                <strong>Pune</strong> — Koregaon Park, Shivajinagar, Mahalaxmi Lawns
              </p>
              <p style={{ color: "rgba(31,28,26,0.78)", marginBottom: 18, fontSize: 15.5 }}>
                <strong>Mumbai</strong> — Bandra West, BKC
              </p>
              <p style={{ fontSize: 13.5, color: "var(--ink-muted)" }}>
                Venue showcases and events run across both cities.
              </p>
            </div>
          </div>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
            <Link to="/events" className="btn-outline">
              <Compass size={15} /> Explore Events
            </Link>
            <Link to="/plan-event" className="btn-outline">
              Plan an Event
            </Link>
            <Link to="/" className="btn-outline">
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
