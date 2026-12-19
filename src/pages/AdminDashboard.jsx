import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  LogOut,
  ArrowLeft,
  BellRing,
  Trash2,
  ChevronRight
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useEventPlans } from "../context/EventPlansContext";

const ROLE_LABEL = {
  admin: "Admin",
  organizer: "Admin",
  customer: "Customer",
  user: "Customer",
  guest: "Guest"
};

const STATUS_STYLES = {
  pending: { background: "var(--pastel-lavender)", color: "var(--plum-deep)" },
  accepted: { background: "var(--pastel-mint)", color: "#2F4A28" },
  rejected: { background: "var(--pastel-blush)", color: "#8F342A" }
};

export function StatusChip({ status }) {
  const s = status || "pending";
  return (
    <span
      style={{
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: "0.07em",
        textTransform: "uppercase",
        padding: "5px 11px",
        borderRadius: 999,
        whiteSpace: "nowrap",
        ...(STATUS_STYLES[s] || STATUS_STYLES.pending)
      }}
    >
      {s}
    </span>
  );
}

function formatTime(ts) {
  if (!ts) return "";
  try {
    return new Date(ts).toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short"
    });
  } catch {
    return "";
  }
}
export { formatTime };

function StatTile({ value, label, tone }) {
  return (
    <div
      className="card"
      style={{
        flex: "1 1 150px",
        padding: "18px 20px",
        background: tone || "var(--surface-white)"
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontSize: 34,
          lineHeight: 1,
          color: "var(--plum-deep)",
          marginBottom: 6
        }}
      >
        {value}
      </div>
      <div
        style={{
          fontSize: 12.5,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          color: "var(--ink-soft)"
        }}
      >
        {label}
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const { plans, clearPlans } = useEventPlans();

  const pending = plans.filter((p) => (p.status || "pending") === "pending").length;
  const accepted = plans.filter((p) => p.status === "accepted").length;
  const rejected = plans.filter((p) => p.status === "rejected").length;

  return (
    <div className="page-top-offset">
      <section className="section">
        <div className="container">
          <span className="section-label">✦ Admin Area</span>
          <h1 className="display-title" style={{ marginBottom: 14 }}>
            Admin Dashboard
          </h1>
          <p style={{ color: "var(--ink-muted)", maxWidth: 560, marginBottom: 24 }}>
            Welcome{user?.name ? `, ${user.name}` : ""}. Review, accept or
            reject every package a customer selects.
          </p>

          {/* ── Account ──────────────────────────────────────── */}
          <div className="card" style={{ maxWidth: 760, marginBottom: 24 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
              <span className="corner-arrow-btn" aria-hidden="true">
                <LayoutDashboard size={16} strokeWidth={1.7} />
              </span>
              <div>
                <strong style={{ display: "block" }}>Signed in as {user?.email}</strong>
                <span style={{ fontSize: 13.5, color: "var(--ink-soft)" }}>
                  Role: {ROLE_LABEL[user?.role] || "Admin"}
                </span>
              </div>
            </div>

            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link to="/" className="btn-plum">
                <ArrowLeft size={15} /> Back to Home
              </Link>
              <button type="button" className="btn-outline" onClick={() => logout()}>
                <LogOut size={15} /> Log out
              </button>
            </div>
          </div>

          {/* ── Stats ────────────────────────────────────────── */}
          <div style={{ display: "flex", gap: 14, maxWidth: 760, marginBottom: 28, flexWrap: "wrap" }}>
            <StatTile value={plans.length} label="Total Requests" tone="var(--pastel-sky)" />
            <StatTile value={pending} label="Pending" tone="var(--pastel-lavender)" />
            <StatTile value={accepted} label="Accepted" tone="var(--pastel-mint)" />
            <StatTile value={rejected} label="Rejected" tone="var(--pastel-blush)" />
          </div>

          {/* ── Package notifications ────────────────────────── */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
              maxWidth: 760,
              marginBottom: 14,
              flexWrap: "wrap"
            }}
          >
            <span className="section-label">
              ✦ Package Notifications {plans.length > 0 && `(${plans.length})`}
            </span>
            {plans.length > 0 && (
              <button
                type="button"
                className="btn-outline"
                style={{ padding: "8px 14px", fontSize: 13 }}
                onClick={clearPlans}
              >
                <Trash2 size={14} /> Clear all
              </button>
            )}
          </div>

          {plans.length === 0 ? (
            <div
              className="card"
              style={{ maxWidth: 760, padding: 30, textAlign: "center", color: "var(--ink-soft)" }}
            >
              <BellRing size={22} style={{ marginBottom: 10, opacity: 0.55 }} />
              <p style={{ fontSize: 14.5, lineHeight: 1.65 }}>
                No package requests yet. When a customer taps{" "}
                <strong>Book Package</strong> on an event, the selection will
                appear here.
              </p>
            </div>
          ) : (
            <div style={{ display: "grid", gap: 14, maxWidth: 760 }}>
              {plans.map((p) => (
                <Link
                  key={p.id}
                  to={`/admin/requests/${p.id}`}
                  className="card"
                  style={{
                    padding: "18px 20px",
                    display: "flex",
                    gap: 14,
                    alignItems: "center",
                    justifyContent: "space-between",
                    textDecoration: "none",
                    color: "inherit",
                    transition: "transform var(--transition), box-shadow var(--transition)"
                  }}
                >
                  <div style={{ display: "flex", gap: 14, alignItems: "flex-start", minWidth: 0 }}>
                    <span className="corner-arrow-btn" aria-hidden="true">
                      <BellRing size={16} strokeWidth={1.7} />
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <strong style={{ display: "block", marginBottom: 4 }}>
                        {p.eventTitle || p.event?.title || "Package request"}
                      </strong>
                      <span
                        style={{
                          display: "block",
                          fontSize: 13.5,
                          color: "var(--ink-soft)",
                          marginBottom: 2
                        }}
                      >
                        Selected by{" "}
                        <strong>
                          {p.customer?.name || p.customerName || "Guest"}
                        </strong>
                        {(p.customer?.email || p.customerEmail) &&
                          ` · ${p.customer?.email || p.customerEmail}`}
                      </span>
                      <span style={{ fontSize: 13, color: "var(--ink-soft)" }}>
                        {p.category || p.event?.category}
                        {p.priceLabel ? ` · ${p.priceLabel}` : ""} ·{" "}
                        {formatTime(p.createdAt)}
                      </span>
                    </div>
                  </div>

                  <span style={{ display: "inline-flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
                    <StatusChip status={p.status} />
                    <ChevronRight size={17} color="var(--ink-soft)" />
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
