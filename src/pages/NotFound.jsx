import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="page-top-offset">
      <div className="inner-hero-banner">
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <span className="section-label">✦ Happen</span>
          <h1 className="display-title" style={{ marginBottom: 12 }}>
            404 — Page Not Found
          </h1>
          <p style={{ color: "rgba(255,255,255,0.86)", maxWidth: 520 }}>
            The page you&apos;re looking for doesn&apos;t exist — but the moments do. Pick up from
            one of these instead.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container" style={{ maxWidth: 760 }}>
          <div className="card" style={{ textAlign: "center", padding: "clamp(28px, 5vw, 48px)" }}>
            <div
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(64px, 10vw, 110px)",
                lineHeight: 1,
                color: "var(--plum)",
                marginBottom: 8
              }}
              aria-hidden="true"
            >
              404
            </div>
            <p style={{ color: "var(--ink-muted)", marginBottom: 26, maxWidth: 460, margin: "0 auto 26px" }}>
              Head back to the homepage, browse every category, or open the event planner to start
              building a celebration.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
              <Link to="/" className="btn-plum">
                Back to Home
              </Link>
              <Link to="/events" className="btn-outline">
                Explore Events
              </Link>
              <Link to="/plan-event" className="btn-outline">
                Plan an Event
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
