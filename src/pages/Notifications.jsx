import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { BellRing, ChevronDown, MapPin, Building2, Sparkles } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useEventPlans, planBelongsToUser } from "../context/EventPlansContext";
import { StatusChip, formatTime } from "./AdminDashboard";

function PreferenceRow({ label, value }) {
  if (!value) return null;
  return (
    <div style={{ display: "flex", gap: 10, padding: "7px 0", fontSize: 14 }}>
      <span
        style={{
          fontSize: 11.5,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          color: "var(--ink-soft)",
          minWidth: 96,
          paddingTop: 2
        }}
      >
        {label}
      </span>
      <span style={{ color: "var(--charcoal)", lineHeight: 1.55 }}>{value}</span>
    </div>
  );
}

export default function Notifications() {
  const { user } = useAuth();
  const { plans } = useEventPlans();
  const location = useLocation();
  const [openId, setOpenId] = useState(null);

  if (!user) {
    return <Navigate to="/auth" state={{ from: location.pathname }} replace />;
  }

  const mine = plans.filter((p) => planBelongsToUser(p, user));
  const pendingCount = mine.filter((p) => (p.status || "pending") === "pending").length;

  return (
    <div className="page-top-offset">
      <section className="section">
        <div className="container">
          <span className="section-label">✦ Your Account</span>
          <h1 className="display-title" style={{ marginBottom: 12 }}>
            Notifications
          </h1>
          <p style={{ color: "var(--ink-muted)", maxWidth: 580, marginBottom: 8 }}>
            Every package you select is sent to the admin for review. You will
            see the acceptance status here as soon as they decide.
            {pendingCount > 0 && (
              <>
                {" "}
                <strong style={{ color: "var(--plum-deep)" }}>
                  {pendingCount} awaiting response.
                </strong>
              </>
            )}
          </p>

          {mine.length === 0 ? (
            <div
              className="card"
              style={{ maxWidth: 720, padding: 32, textAlign: "center", color: "var(--ink-soft)", marginTop: 20 }}
            >
              <BellRing size={22} style={{ marginBottom: 10, opacity: 0.55 }} />
              <p style={{ fontSize: 14.5, lineHeight: 1.65, marginBottom: 18 }}>
                No package requests yet. Open an event and tap{" "}
                <strong>Book Package</strong> — the admin will respond here.
              </p>
              <Link to="/events" className="btn-plum">
                Explore Events
              </Link>
            </div>
          ) : (
            <div style={{ display: "grid", gap: 14, maxWidth: 760, marginTop: 20 }}>
              {mine.map((p) => {
                const status = p.status || "pending";
                const ev = p.event || {};
                const title = ev.title || p.eventTitle || "Package request";
                const isOpen = openId === p.id;

                return (
                  <div key={p.id} className="card" style={{ padding: "18px 20px" }}>
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : p.id)}
                      style={{
                        width: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 14,
                        background: "none",
                        border: "none",
                        padding: 0,
                        cursor: "pointer",
                        textAlign: "left",
                        font: "inherit",
                        color: "inherit"
                      }}
                      aria-expanded={isOpen}
                    >
                      <span style={{ display: "flex", gap: 14, alignItems: "flex-start", minWidth: 0 }}>
                        <span className="corner-arrow-btn" aria-hidden="true">
                          <BellRing size={16} strokeWidth={1.7} />
                        </span>
                        <span style={{ minWidth: 0 }}>
                          <strong style={{ display: "block", marginBottom: 4 }}>
                            {title}
                          </strong>
                          <span style={{ fontSize: 13.5, color: "var(--ink-soft)" }}>
                            {ev.category || p.category}
                            {(ev.priceLabel || p.priceLabel) &&
                              ` · ${ev.priceLabel || p.priceLabel}`}{" "}
                            · Sent {formatTime(p.createdAt)}
                          </span>
                          {status === "accepted" && (
                            <span
                              style={{
                                display: "block",
                                marginTop: 6,
                                fontSize: 13.5,
                                color: "#2F4A28"
                              }}
                            >
                              ✓ Your package has been accepted
                              {p.decidedAt ? ` on ${formatTime(p.decidedAt)}` : ""}.
                            </span>
                          )}
                          {status === "rejected" && (
                            <span
                              style={{
                                display: "block",
                                marginTop: 6,
                                fontSize: 13.5,
                                color: "#8F342A"
                              }}
                            >
                              ✕ Your package request was declined
                              {p.decidedAt ? ` on ${formatTime(p.decidedAt)}` : ""}.
                            </span>
                          )}
                          {status === "pending" && (
                            <span
                              style={{
                                display: "block",
                                marginTop: 6,
                                fontSize: 13.5,
                                color: "var(--plum-deep)"
                              }}
                            >
                              ⏳ Waiting for the admin&apos;s response…
                            </span>
                          )}
                        </span>
                      </span>

                      <span style={{ display: "inline-flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
                        <StatusChip status={status} />
                        <ChevronDown
                          size={17}
                          color="var(--ink-soft)"
                          style={{
                            transform: isOpen ? "rotate(180deg)" : "none",
                            transition: "transform var(--transition)"
                          }}
                        />
                      </span>
                    </button>

                    {isOpen && (
                      <div
                        style={{
                          marginTop: 16,
                          paddingTop: 16,
                          borderTop: "1px solid var(--hairline)"
                        }}
                      >
                        <span className="section-label" style={{ marginBottom: 10, display: "block" }}>
                          <Sparkles size={12} style={{ verticalAlign: "-2px", marginRight: 5 }} />
                          Your Selected Preferences
                        </span>
                        <PreferenceRow label="Event" value={title} />
                        <PreferenceRow label="Category" value={ev.category || p.category} />
                        <PreferenceRow label="Package" value={ev.priceLabel || p.priceLabel} />
                        <PreferenceRow label="Organizer" value={ev.organizer || p.organizer} />
                        <PreferenceRow label="Event Date" value={ev.displayDate} />
                        <PreferenceRow
                          label="Location"
                          value={
                            ev.location ? (
                              <span>
                                <MapPin size={13} style={{ verticalAlign: "-2px", marginRight: 5 }} />
                                {ev.location}
                              </span>
                            ) : null
                          }
                        />
                        <PreferenceRow
                          label="Venue"
                          value={
                            ev.venue?.name ? (
                              <span>
                                <Building2 size={13} style={{ verticalAlign: "-2px", marginRight: 5 }} />
                                {ev.venue.name}
                                {ev.venue.address ? ` — ${ev.venue.address}` : ""}
                              </span>
                            ) : null
                          }
                        />
                        <PreferenceRow label="Theme" value={ev.theme?.name} />
                        {ev.description && (
                          <p
                            style={{
                              fontSize: 14,
                              lineHeight: 1.65,
                              color: "rgba(31,28,26,0.78)",
                              marginTop: 10
                            }}
                          >
                            {ev.description}
                          </p>
                        )}

                        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 16 }}>
                          <Link to={`/events/${ev.id || p.eventId}`} className="btn-outline" style={{ fontSize: 13, padding: "9px 16px" }}>
                            View Event
                          </Link>
                          <Link to="/events" className="btn-outline" style={{ fontSize: 13, padding: "9px 16px" }}>
                            Explore More
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
