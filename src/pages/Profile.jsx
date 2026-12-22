import { Link } from "react-router-dom";
import {
  User,
  CalendarCheck,
  Sparkles,
  Images,
  Bell,
  ArrowRight
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { useEventPlans, planBelongsToUser } from "../context/EventPlansContext";

/* Account landing — compact menu: profile info + three destination cards.
 * Inspiration Board and My Bookings live here since the navbar dropped them. */
export default function Profile() {
  const { user } = useAuth();
  const { plans } = useEventPlans();

  const pendingCount = user
    ? plans.filter(
        (p) =>
          planBelongsToUser(p, user) && (p.status || "pending") === "pending"
      ).length
    : 0;

  const roleLabel = user
    ? user.isAdmin === true || user.role === "admin" || user.role === "organizer"
      ? "Admin"
      : "Customer"
    : null;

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

          {/* Notifications — badge moved here from the navbar */}
          {user && (
            <Link to="/notifications" className="profile-notif-link">
              <Bell size={15} aria-hidden="true" />
              Notifications
              {pendingCount > 0 && (
                <span className="profile-notif-badge">{pendingCount}</span>
              )}
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          )}

          <div className="profile-feature-grid">
            {/* My Profile — account info card */}
            <div className="card profile-feature-card profile-info-card">
              <span
                className="profile-feature-icon"
                style={{ background: "var(--pastel-blush)" }}
              >
                <User size={20} />
              </span>
              <h2>My Profile</h2>
              {user ? (
                <ul className="profile-info-list">
                  <li>
                    <span>Name</span>
                    <strong>{user.name || "—"}</strong>
                  </li>
                  <li>
                    <span>Email</span>
                    <strong>{user.email || "—"}</strong>
                  </li>
                  <li>
                    <span>Role</span>
                    <strong>{roleLabel}</strong>
                  </li>
                </ul>
              ) : (
                <p>Sign in to see your account details.</p>
              )}
            </div>

            <Link to="/my-bookings" className="card profile-feature-card">
              <span
                className="profile-feature-icon"
                style={{ background: "var(--pastel-sky)" }}
              >
                <CalendarCheck size={20} />
              </span>
              <h2>My Event Bookings</h2>
              <p>
                Review your event reservations, booking history and reservation
                details.
              </p>
              <span className="profile-feature-link">
                Open My Bookings <ArrowRight size={15} />
              </span>
            </Link>

            <Link to="/dashboard" className="card profile-feature-card">
              <span
                className="profile-feature-icon"
                style={{ background: "var(--pastel-mint)" }}
              >
                <Sparkles size={20} />
              </span>
              <h2>My Decoration Bookings</h2>
              <p>
                Track decoration-only bookings and their approval status — from
                pending to confirmed.
              </p>
              <span className="profile-feature-link">
                Open Decoration Bookings <ArrowRight size={15} />
              </span>
            </Link>

            <Link to="/inspiration-board" className="card profile-feature-card">
              <span
                className="profile-feature-icon"
                style={{ background: "var(--pastel-lavender)" }}
              >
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
