import { Link } from "react-router-dom";
import { Check, Sparkles, ArrowRight } from "lucide-react";

/**
 * Shared layout for account / feature pages that are honest placeholders.
 * Shows what genuinely works today plus what is on the way — no fake controls.
 */
export default function FeatureNotice({
  label,
  title,
  intro,
  tone = "var(--pastel-butter)",
  worksNow = [],
  comingSoon = [],
  actions = []
}) {
  return (
    <div className="page-top-offset">
      <div className="inner-hero-banner">
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <span className="section-label">✦ {label}</span>
          <h1 className="display-title" style={{ marginBottom: 12 }}>
            {title}
          </h1>
          <p style={{ color: "rgba(255,255,255,0.86)", maxWidth: 560 }}>{intro}</p>
        </div>
      </div>

      <section className="section">
        <div className="container est-info-grid">
          <div className="card" style={{ background: tone, height: "100%" }}>
            <h2
              className="section-title"
              style={{ fontSize: 30, marginBottom: 16, display: "flex", alignItems: "center", gap: 10 }}
            >
              <Check size={21} strokeWidth={2} aria-hidden="true" />
              Works Right Now
            </h2>
            {worksNow.map((item) => (
              <div key={item} className="est-list-item">
                <span className="est-list-dot" aria-hidden="true" />
                <span>{item}</span>
              </div>
            ))}

            {actions.length > 0 && (
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 24 }}>
                {actions.map((a) => (
                  <Link
                    key={a.to}
                    to={a.to}
                    className={a.primary ? "btn-plum" : "btn-outline"}
                  >
                    {a.label}
                    {a.primary ? null : <ArrowRight size={15} />}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {comingSoon.length > 0 && (
            <div className="card" style={{ height: "100%" }}>
              <h2
                className="section-title"
                style={{ fontSize: 30, marginBottom: 16, display: "flex", alignItems: "center", gap: 10 }}
              >
                <Sparkles size={21} strokeWidth={1.8} aria-hidden="true" />
                Coming Soon
              </h2>
              {comingSoon.map((item) => (
                <div key={item} className="est-list-item">
                  <span
                    className="est-list-dot"
                    aria-hidden="true"
                    style={{ background: "var(--pastel-peach)" }}
                  />
                  <span>{item}</span>
                </div>
              ))}
              <p style={{ fontSize: 13.5, color: "var(--ink-muted)", marginTop: 18, lineHeight: 1.6 }}>
                HAPPEN is a frontend experience today — bookings, bookmarks, and the cost estimator
                all run locally in your browser with no account required.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
