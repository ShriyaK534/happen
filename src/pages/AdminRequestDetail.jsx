import { useParams, Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  X,
  User,
  MapPin,
  CalendarDays,
  Sparkles,
  Building2,
  BellRing
} from "lucide-react";
import { useEventPlans } from "../context/EventPlansContext";
import { StatusChip, formatTime } from "./AdminDashboard";

function DetailRow({ label, value }) {
  if (!value) return null;
  return (
    <div style={{ padding: "11px 0", borderBottom: "1px solid rgba(31,28,26,0.08)" }}>
      <div
        style={{
          fontSize: 11.5,
          letterSpacing: "0.07em",
          textTransform: "uppercase",
          color: "var(--ink-soft)",
          marginBottom: 3
        }}
      >
        {label}
      </div>
      <div style={{ fontSize: 14.5, color: "var(--charcoal)", lineHeight: 1.55 }}>
        {value}
      </div>
    </div>
  );
}

function SectionCard({ icon: Icon, title, tone, children }) {
  return (
    <div className="card" style={{ background: tone, padding: "clamp(20px, 3vw, 28px)" }}>
      <h2
        style={{
          fontFamily: "var(--font-display)",
          fontSize: 24,
          fontWeight: 400,
          display: "flex",
          alignItems: "center",
          gap: 10,
          marginBottom: 14
        }}
      >
        <Icon size={19} strokeWidth={1.7} aria-hidden="true" />
        {title}
      </h2>
      {children}
    </div>
  );
}

export default function AdminRequestDetail() {
  const { planId } = useParams();
  const { plans, decidePlan } = useEventPlans();
  const navigate = useNavigate();

  const plan = plans.find((p) => p.id === planId);

  if (!plan) {
    return (
      <div className="page-top-offset">
        <section className="section">
          <div className="container" style={{ textAlign: "center" }}>
            <h1 className="section-title">Request not found</h1>
            <p style={{ color: "var(--ink-muted)", marginTop: 10 }}>
              This package request may have been cleared.
            </p>
            <Link to="/admin" className="btn-plum" style={{ marginTop: 18 }}>
              Back to Dashboard
            </Link>
          </div>
        </section>
      </div>
    );
  }

  const customer = plan.customer || {
    name: plan.customerName || "Guest",
    email: plan.customerEmail || "",
    role: "guest"
  };
  const ev = plan.event || {};
  const title = ev.title || plan.eventTitle || "Package request";
  const category = ev.category || plan.category || "";
  const organizer = ev.organizer || plan.organizer || "";
  const priceLabel = ev.priceLabel || plan.priceLabel || "";
  const status = plan.status || "pending";

  return (
    <div className="page-top-offset">
      <section className="section">
        <div className="container">
          <Link to="/admin" className="back-link">
            <ArrowLeft size={15} /> Back to Dashboard
          </Link>

          {/* ── Header ─────────────────────────────────────────── */}
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: 16,
              flexWrap: "wrap",
              margin: "18px 0 24px"
            }}
          >
            <div>
              <span className="section-label">✦ Package Request</span>
              <h1
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(28px, 3.4vw, 42px)",
                  fontWeight: 400,
                  lineHeight: 1.1,
                  marginTop: 8
                }}
              >
                {title}
              </h1>
              <p style={{ color: "var(--ink-muted)", fontSize: 14.5, marginTop: 8 }}>
                {category}
                {priceLabel ? ` · ${priceLabel}` : ""} · Submitted{" "}
                {formatTime(plan.createdAt)}
                {plan.decidedAt ? ` · Decided ${formatTime(plan.decidedAt)}` : ""}
              </p>
            </div>
            <StatusChip status={status} />
          </div>

          {/* ── Details grid ──────────────────────────────────── */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 18,
              marginBottom: 24
            }}
          >
            {/* Customer preference details */}
            <SectionCard icon={User} title="Customer Details" tone="var(--pastel-lavender)">
              <DetailRow label="Name" value={customer.name} />
              <DetailRow label="Email" value={customer.email || "Not signed in (guest)"} />
              <DetailRow
                label="Account Type"
                value={
                  customer.role && customer.role !== "guest"
                    ? customer.role === "admin" || customer.role === "organizer"
                      ? "Admin"
                      : "Customer"
                    : "Guest"
                }
              />
              <DetailRow label="Customer ID" value={customer.id || "—"} />
              <DetailRow label="Requested At" value={formatTime(plan.createdAt)} />
              <div style={{ paddingTop: 14 }}>
                <span
                  style={{
                    fontSize: 13,
                    color: "var(--plum-deep)",
                    background: "rgba(255,255,255,0.7)",
                    border: "1px solid rgba(31,28,26,0.08)",
                    padding: "8px 12px",
                    borderRadius: 12,
                    display: "inline-block",
                    lineHeight: 1.5
                  }}
                >
                  <BellRing size={13} style={{ verticalAlign: "-2px", marginRight: 6 }} />
                  Customer selected this package and is waiting for your response.
                </span>
              </div>
            </SectionCard>

            {/* Selected package / event */}
            <SectionCard icon={Sparkles} title="Selected Package" tone="var(--pastel-peach)">
              <DetailRow label="Event" value={title} />
              <DetailRow label="Category" value={category} />
              <DetailRow label="Package Price" value={priceLabel} />
              <DetailRow label="Organizer" value={organizer} />
              <DetailRow label="Event Date" value={ev.displayDate} />
              <DetailRow label="Location" value={ev.location} />
            </SectionCard>

            {/* Venue & theme */}
            <SectionCard icon={Building2} title="Venue & Theme" tone="var(--pastel-sky)">
              <DetailRow label="Venue" value={ev.venue?.name} />
              <DetailRow label="Address" value={ev.venue?.address} />
              <DetailRow
                label="Capacity"
                value={
                  ev.venue?.capacity
                    ? `${ev.venue.capacity} guests${ev.venue.parking ? ` · Parking: ${ev.venue.parking}` : ""}`
                    : ""
                }
              />
              <DetailRow label="Theme" value={ev.theme?.name} />
              <DetailRow label="Concept" value={ev.theme?.concept} />
              {!ev.venue?.name && !ev.theme?.name && (
                <p style={{ fontSize: 13.5, color: "var(--ink-soft)" }}>
                  No venue or theme details were captured for this request.
                </p>
              )}
            </SectionCard>

            {/* Description */}
            {ev.description && (
              <SectionCard icon={MapPin} title="About the Event" tone="var(--pastel-mint)">
                <p style={{ fontSize: 14.5, lineHeight: 1.7, color: "rgba(31,28,26,0.8)" }}>
                  {ev.description}
                </p>
                <div style={{ marginTop: 14, display: "flex", gap: 12, flexWrap: "wrap" }}>
                  <Link to={`/events/${ev.id || plan.eventId}`} className="btn-outline" style={{ fontSize: 13, padding: "9px 16px" }}>
                    <CalendarDays size={14} /> Open Event Page
                  </Link>
                </div>
              </SectionCard>
            )}
          </div>

          {/* ── Decision ──────────────────────────────────────── */}
          <div
            className="card"
            style={{
              maxWidth: 760,
              padding: "clamp(20px, 3vw, 28px)",
              background: "var(--surface-white)"
            }}
          >
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 24,
                fontWeight: 400,
                marginBottom: 6
              }}
            >
              Your Decision
            </h2>
            <p style={{ fontSize: 14, color: "var(--ink-muted)", marginBottom: 18 }}>
              Accepting or rejecting notifies the customer immediately — they
              will see the status in their notifications.
            </p>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
              <button
                type="button"
                className="btn-plum"
                onClick={() => decidePlan(plan.id, "accepted")}
                disabled={status === "accepted"}
                style={{
                  opacity: status === "accepted" ? 0.55 : 1,
                  background: status === "accepted" ? "#3F5A34" : undefined
                }}
              >
                <Check size={15} /> {status === "accepted" ? "Accepted ✓" : "Accept Package"}
              </button>
              <button
                type="button"
                className="btn-outline"
                onClick={() => decidePlan(plan.id, "rejected")}
                disabled={status === "rejected"}
                style={{
                  opacity: status === "rejected" ? 0.55 : 1,
                  borderColor: status === "rejected" ? "#8F342A" : undefined,
                  color: status === "rejected" ? "#8F342A" : undefined
                }}
              >
                <X size={15} /> {status === "rejected" ? "Rejected ✕" : "Reject Package"}
              </button>

              {status !== "pending" && (
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => decidePlan(plan.id, "pending")}
                  style={{ fontSize: 13, padding: "10px 16px" }}
                >
                  Reset to pending
                </button>
              )}
            </div>

            {status !== "pending" && (
              <p style={{ fontSize: 13.5, color: "var(--ink-soft)", marginTop: 14 }}>
                Status: <strong style={{ textTransform: "capitalize" }}>{status}</strong>{" "}
                · {formatTime(plan.decidedAt)}
              </p>
            )}
          </div>

          <div style={{ marginTop: 22 }}>
            <button type="button" className="btn-outline" onClick={() => navigate("/admin")}>
              <ArrowLeft size={15} /> Back to all requests
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
