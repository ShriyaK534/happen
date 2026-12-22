import { useEffect, useMemo, useState } from "react";
import { Search, Inbox, X, Check, Ban, Eye, CalendarDays, MapPin, Users, Phone, Mail } from "lucide-react";

import AdminShell from "../components/admin/AdminShell";
import { RowSkeleton, EmptyState } from "../components/admin/AdminUI";
import ConfirmDialog from "../components/admin/ConfirmDialog";
import { StatusChip, formatTime } from "../components/admin/StatusChip";
import { formatINR } from "../utils/formatCurrency";
import { getDecoration } from "../data/decorationOptions";
import { useAuth } from "../context/AuthContext";
import {
  subscribeAllDecorationBookings,
  setDecorationBookingStatus
} from "../services/decorationBookingService";

const STATUS_FILTERS = [
  { id: "all", label: "All" },
  { id: "pending", label: "Pending" },
  { id: "approved", label: "Approved" },
  { id: "rejected", label: "Rejected" }
];

/* Admin section: review, approve or reject decoration bookings.
 * Decisions are admin-only — enforced by Firestore rules as well. */
export default function AdminDecorationBookings() {
  const { user } = useAuth();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  const [viewing, setViewing] = useState(null);
  const [confirm, setConfirm] = useState(null); // { booking, nextStatus }
  const [acting, setActing] = useState(false);
  const [actionError, setActionError] = useState("");

  useEffect(() => {
    const unsubscribe = subscribeAllDecorationBookings(
      (items) => {
        setBookings(items);
        setLoading(false);
      },
      (err) => {
        setError(err);
        setLoading(false);
      }
    );
    return unsubscribe;
  }, []);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return bookings.filter((b) => {
      if (status !== "all" && (b.status || "pending") !== status) return false;
      if (!term) return true;
      return (
        (b.customerName || "").toLowerCase().includes(term) ||
        (b.customerEmail || "").toLowerCase().includes(term) ||
        (b.decorationName || "").toLowerCase().includes(term) ||
        (b.category || "").toLowerCase().includes(term) ||
        (b.eventLocation || "").toLowerCase().includes(term)
      );
    });
  }, [bookings, search, status]);

  const pendingCount = bookings.filter((b) => (b.status || "pending") === "pending").length;

  const decide = async () => {
    if (!confirm || acting || !user) return;
    try {
      setActing(true);
      setActionError("");
      await setDecorationBookingStatus(confirm.booking.id, confirm.nextStatus, {
        id: user.id,
        name: user.name || user.email || "Admin"
      });
      setConfirm(null);
      setViewing((v) => (v && v.id === confirm.booking.id ? null : v));
    } catch (err) {
      setActionError(err.message || "Could not save the decision.");
    } finally {
      setActing(false);
    }
  };

  const resetFilters = () => {
    setSearch("");
    setStatus("all");
  };

  const hasFilters = search.trim() !== "" || status !== "all";

  return (
    <AdminShell
      title="Decoration Bookings"
      subtitle={`${bookings.length} total · ${pendingCount} pending`}
    >
      <div className="admin-page-head">
        <div>
          <span className="section-label">✦ Decoration Only</span>
          <h1 className="display-title">Decoration Bookings</h1>
          <p>
            Review decoration-only requests — customer, category, budget, date
            and requirements — then approve or decline. Every decision is
            timestamped and customers see the updated status.
          </p>
        </div>
      </div>

      {/* ── Filters ───────────────────────────────────────────── */}
      <div className="card admin-filters">
        <label className="admin-search">
          <Search size={16} aria-hidden="true" />
          <input
            type="search"
            className="input"
            placeholder="Search by customer, decoration, category or location…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search decoration bookings"
          />
        </label>

        <div className="admin-filter-row">
          <span className="admin-filter-label">Status</span>
          <div className="admin-chip-row" role="group" aria-label="Filter by status">
            {STATUS_FILTERS.map((option) => (
              <button
                key={option.id}
                type="button"
                className={`chip ${status === option.id ? "active" : ""}`}
                onClick={() => setStatus(option.id)}
              >
                {option.label}
              </button>
            ))}
          </div>
          {hasFilters && (
            <button type="button" className="btn-outline" onClick={resetFilters}>
              <X size={14} /> Clear filters
            </button>
          )}
        </div>
      </div>

      {/* ── Results ───────────────────────────────────────────── */}
      <div className="admin-section-head">
        <span className="section-label">
          ✦ {filtered.length} Result{filtered.length === 1 ? "" : "s"}
        </span>
      </div>

      {loading ? (
        <RowSkeleton rows={6} />
      ) : error ? (
        <EmptyState icon={Inbox} title="Could not load decoration bookings">
          {error.message || "Check your connection and try again."}
        </EmptyState>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={Inbox}
          title={hasFilters ? "No bookings match your filters" : "No decoration bookings yet"}
          action={
            hasFilters ? (
              <button type="button" className="btn-plum" onClick={resetFilters}>
                Clear filters
              </button>
            ) : null
          }
        >
          {hasFilters
            ? "Try a different search term or status."
            : "New decoration bookings appear here in real time."}
        </EmptyState>
      ) : (
        <div className="card admin-table-card">
          <div className="admin-table-scroll">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Decoration</th>
                  <th>Event</th>
                  <th>Submitted</th>
                  <th>Status</th>
                  <th aria-label="Actions" />
                </tr>
              </thead>
              <tbody>
                {filtered.map((b) => {
                  const bStatus = b.status || "pending";
                  return (
                    <tr key={b.id}>
                      <td data-label="Customer">
                        <strong>{b.customerName || "Guest"}</strong>
                        <span className="admin-cell-sub">{b.customerEmail || "—"}</span>
                        <span className="admin-cell-sub">{b.customerPhone || ""}</span>
                      </td>
                      <td data-label="Decoration">
                        <span className="deco-admin-cell">
                          <img src={b.decorationImage || getDecorationImage(b.decorationId)} alt="" aria-hidden="true" />
                          <span>
                            <strong>{b.decorationName || "Decoration"}</strong>
                            <span className="admin-cell-sub">
                              {b.category || "—"} · {budgetOf(b.budgetLevel)}
                            </span>
                          </span>
                        </span>
                      </td>
                      <td data-label="Event">
                        <strong>{b.eventDate || "—"}</strong>
                        <span className="admin-cell-sub">{b.eventLocation || "—"}</span>
                        <span className="admin-cell-sub">
                          {b.guestCount ? `${b.guestCount} guests` : ""}
                        </span>
                      </td>
                      <td data-label="Submitted">{formatTime(b.createdAt)}</td>
                      <td data-label="Status">
                        <StatusChip status={bStatus} size="sm" />
                      </td>
                      <td className="admin-table-action">
                        <span className="deco-admin-actions">
                          <button
                            type="button"
                            className="admin-open-btn"
                            onClick={() => setViewing(b)}
                            aria-label={`View booking from ${b.customerName || "customer"}`}
                          >
                            <Eye size={14} /> View
                          </button>
                          {bStatus === "pending" && (
                            <>
                              <button
                                type="button"
                                className="btn-plum deco-decide-btn"
                                onClick={() => setConfirm({ booking: b, nextStatus: "approved" })}
                              >
                                <Check size={14} /> Approve
                              </button>
                              <button
                                type="button"
                                className="btn-outline deco-decide-btn"
                                onClick={() => setConfirm({ booking: b, nextStatus: "rejected" })}
                              >
                                <Ban size={14} /> Reject
                              </button>
                            </>
                          )}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── Detail view ───────────────────────────────────────── */}
      {viewing && (
        <div className="deco-modal-backdrop" onClick={() => !acting && setViewing(null)}>
          <div
            className="deco-modal card"
            role="dialog"
            aria-modal="true"
            aria-label="Decoration booking details"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="deco-modal-close"
              onClick={() => setViewing(null)}
              aria-label="Close details"
            >
              <X size={18} />
            </button>

            <div className="deco-modal-head">
              <img
                src={viewing.decorationImage || getDecorationImage(viewing.decorationId)}
                alt=""
                aria-hidden="true"
              />
              <div>
                <span className="section-label">✦ {viewing.category || "Decoration"}</span>
                <h2>{viewing.decorationName || "Decoration booking"}</h2>
                <div className="deco-modal-meta">
                  <StatusChip status={viewing.status || "pending"} size="sm" />
                  <strong>{formatINR(viewing.estimatedPrice || 0)}</strong>
                  <span>{budgetOf(viewing.budgetLevel)} budget</span>
                </div>
              </div>
            </div>

            <dl className="deco-modal-grid">
              <div>
                <dt>Customer</dt>
                <dd>{viewing.customerName || "—"}</dd>
              </div>
              <div>
                <dt><Mail size={13} aria-hidden="true" /> Email</dt>
                <dd>{viewing.customerEmail || "—"}</dd>
              </div>
              <div>
                <dt><Phone size={13} aria-hidden="true" /> Phone</dt>
                <dd>{viewing.customerPhone || "—"}</dd>
              </div>
              <div>
                <dt><CalendarDays size={13} aria-hidden="true" /> Event date</dt>
                <dd>{viewing.eventDate || "—"}</dd>
              </div>
              <div>
                <dt><MapPin size={13} aria-hidden="true" /> Location</dt>
                <dd>{viewing.eventLocation || "—"}</dd>
              </div>
              <div>
                <dt><Users size={13} aria-hidden="true" /> Guests</dt>
                <dd>{viewing.guestCount || "—"}</dd>
              </div>
              <div>
                <dt>Submitted</dt>
                <dd>{formatTime(viewing.createdAt)}</dd>
              </div>
              <div>
                <dt>Customer ID</dt>
                <dd className="deco-modal-uid">{viewing.customerId || "—"}</dd>
              </div>
            </dl>

            <div className="deco-modal-requirements">
              <h3>Additional requirements</h3>
              <p>{viewing.additionalRequirements || "No extra requirements were provided."}</p>
            </div>

            {(viewing.decidedAt || (viewing.status || "pending") !== "pending") && (
              <div className="deco-modal-decision">
                <h3>Decision</h3>
                <p>
                  <StatusChip status={viewing.status || "pending"} size="sm" />{" "}
                  {viewing.decidedByName ? `by ${viewing.decidedByName}` : ""}
                  {viewing.decidedAt ? ` · ${formatTime(viewing.decidedAt)}` : ""}
                </p>
              </div>
            )}

            {(viewing.status || "pending") === "pending" && (
              <div className="deco-modal-actions">
                <button
                  type="button"
                  className="btn-plum"
                  onClick={() => setConfirm({ booking: viewing, nextStatus: "approved" })}
                >
                  <Check size={15} /> Approve booking
                </button>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => setConfirm({ booking: viewing, nextStatus: "rejected" })}
                >
                  <Ban size={15} /> Reject booking
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── Confirm decision ──────────────────────────────────── */}
      <ConfirmDialog
        open={!!confirm}
        title={confirm?.nextStatus === "approved" ? "Approve this decoration booking?" : "Reject this decoration booking?"}
        message={
          confirm
            ? `${confirm.nextStatus === "approved" ? "Approve" : "Reject"} ${confirm.booking.decorationName || "this decoration"} for ${confirm.booking.customerName || "this customer"} on ${confirm.booking.eventDate || "the requested date"}? The customer sees the updated status immediately.`
            : ""
        }
        confirmLabel={confirm?.nextStatus === "approved" ? "Approve" : "Reject"}
        tone={confirm?.nextStatus === "approved" ? "plum" : "danger"}
        loading={acting}
        onCancel={() => {
          if (!acting) {
            setConfirm(null);
            setActionError("");
          }
        }}
        onConfirm={decide}
      >
        {actionError && <p className="admin-form-error">{actionError}</p>}
      </ConfirmDialog>
    </AdminShell>
  );
}

function budgetOf(level) {
  return level === "high" ? "High" : level === "moderate" ? "Moderate" : "Low";
}

/* Resolve the catalogue image for a booking (bookings store ids, not
 * image bytes — images always come from the live catalogue). */
function getDecorationImage(decorationId) {
  return getDecoration(decorationId)?.image || "";
}
