import { Link } from "react-router-dom";
import { Images, Sparkles, ArrowRight } from "lucide-react";

import { useAuth } from "../context/AuthContext";

/* Account landing — intentionally compact: two feature cards only.
 * Inspiration Board keeps its existing route and behaviour. */
export default function Profile() {
  const { user } = useAuth();

  return (
    <div className="page-top-offset">
      <section className="section">
        <div className="container" style={{ maxWidth: 860 }}>
          <span className="section-label">✦ Account</span>
          <h1 className="display-title">Profile</h1>
          <p style={{ color: "var(--ink-muted)", marginBottom: 8 }}>
            {user ? (
              <>
                Signed in as <strong>{user.name || "HAPPEN guest"}</strong>
                {user.email ? ` · ${user.email}` : ""}
              </>
            ) : (
              "Sign in to book decorations and save your inspiration."
            )}
          </p>

          <div className="profile-feature-grid">
            <Link to="/inspiration-board" className="card profile-feature-card">
              <span className="profile-feature-icon" style={{ background: "var(--pastel-lavender)" }}>
                <Images size={20} />
              </span>
              <h2>Inspiration Board</h2>
              <p>
                Collect looks you love, build moodboards and share them with the
                HAPPEN team for feedback.
              </p>
              <span className="profile-feature-link">
                Open Inspiration Board <ArrowRight size={15} />
              </span>
            </Link>

            <Link to="/decoration-board" className="card profile-feature-card">
              <span className="profile-feature-icon" style={{ background: "var(--pastel-mint)" }}>
                <Sparkles size={20} />
              </span>
              <h2>Decoration Board</h2>
              <p>
                Browse 12 decoration categories across Low, Moderate and High
                budgets — and book décor on its own.
              </p>
              <span className="profile-feature-link">
                Open Decoration Board <ArrowRight size={15} />
              </span>
            </Link>
          </div>

          {!user && (
            <div style={{ marginTop: 22, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link to="/auth" className="btn-plum">
                Login / Sign up
              </Link>
              <Link to="/saved-events" className="btn-outline">
                Saved Events
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
