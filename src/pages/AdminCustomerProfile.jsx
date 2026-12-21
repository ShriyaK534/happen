import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  User,
  Mail,
  CalendarDays,
  ShieldCheck,
  Inbox,
  ChevronRight
} from "lucide-react";

import { useEventPlans } from "../context/EventPlansContext";
import AdminShell from "../components/admin/AdminShell";
import { EmptyState, RowSkeleton, ErrorState, InlineSpinner } from "../components/admin/AdminUI";
import { StatusChip, formatTime } from "../components/admin/StatusChip";
import { subscribeCustomer } from "../services/customerService";
import { planEstimatedValue } from "../utils/adminAnalytics";
import { formatINR } from "../utils/formatCurrency";

export default function AdminCustomerProfile() {
  const { uid } = useParams();
  const { plans, plansLoading } = useEventPlans();

  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");

    const unsubscribe = subscribeCustomer(
      uid,
      (profile) => {
        setCustomer(profile);
        setLoading(false);
      },
      () => {
        setError("Could not load this customer profile.");
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [uid]);

  const requests = plans.filter(
    (p) => p.customerId === uid || p.customer?.id === uid
  );

  const pending = requests.filter(
    (p) => (p.status || "pending") === "pending" || p.status === "changes_requested"
  ).length;
  const accepted = requests.filter((p) => p.status === "accepted").length;
  const totalValue = requests.reduce((sum, p) => sum + planEstimatedValue(p), 0);

  if (loading) {
    return (
      <AdminShell title="Customer" subtitle="Loading…">
        <div style={{ display: "flex", alignItems: "center", gap: 10, color: "var(--ink-soft)" }}>
          <InlineSpinner size={18} /> Loading customer profile…
        </div>
      </AdminShell>
    );
  }

  if (error || !customer) {
    return (
      <AdminShell title="Customer" subtitle="Not found">
        <ErrorState message={error || "This customer profile does not exist."} />
        <div style={{ marginTop: 18 }}>
          <Link to="/admin/customers" className="btn-plum">
            <ArrowLeft size={15} /> Back to Customers
          </Link>
        </div>
      </AdminShell>
    );
  }

  return (
    <AdminShell title="Customer Profile" subtitle={customer.name || customer.email}>
      <Link to="/admin/customers" className="back-link">
        <ArrowLeft size={15} /> Back to Customers
      </Link>

      <div className="admin-detail-head">
        <div>
          <span className="section-label">✦ Customer Profile</span>
          <h1>{customer.name || "Unnamed customer"}</h1>
          <p>
            <Mail size={13} aria-hidden="true" /> {customer.email}
          </p>
        </div>
        <span className="admin-pill is-accepted">
          {customer.role === "admin" || customer.role === "organizer"
            ? "Admin"
            : "Customer"}
        </span>
      </div>

      {/* ── Profile card ────────────────────────────────────── */}
      <div className="admin-stat-grid">
        <div className="card admin-stat-card" style={{ background: "var(--pastel-lavender)" }}>
          <span className="admin-stat-icon" aria-hidden="true">
            <CalendarDays size={17} strokeWidth={1.8} />
          </span>
          <div className="admin-stat-value" style={{ fontSize: 20 }}>
            {customer.createdAt ? formatTime(customer.createdAt) : "—"}
          </div>
          <div className="admin-stat-label">Registered On</div>
        </div>

        <div className="card admin-stat-card" style={{ background: "var(--pastel-sky)" }}>
          <span className="admin-stat-icon" aria-hidden="true">
            <Inbox size={17} strokeWidth={1.8} />
          </span>
          <div className="admin-stat-value">{requests.length}</div>
          <div className="admin-stat-label">Total Requests</div>
        </div>

        <div className="card admin-stat-card" style={{ background: "var(--pastel-butter)" }}>
          <span className="admin-stat-icon" aria-hidden="true">
            <User size={17} strokeWidth={1.8} />
          </span>
          <div className="admin-stat-value">{pending}</div>
          <div className="admin-stat-label">Pending</div>
        </div>

        <div className="card admin-stat-card" style={{ background: "var(--pastel-mint)" }}>
          <span className="admin-stat-icon" aria-hidden="true">
            <ShieldCheck size={17} strokeWidth={1.8} />
          </span>
          <div className="admin-stat-value">{accepted}</div>
          <div className="admin-stat-label">Accepted</div>
        </div>
      </div>

      <div className="card admin-account-strip" style={{ marginTop: 16 }}>
        <span className="corner-arrow-btn" aria-hidden="true">
          <User size={16} strokeWidth={1.7} />
        </span>
        <div>
          <strong>{customer.email}</strong>
          <span>
            UID: {customer.uid} · Estimated value of requests:{" "}
            {formatINR(totalValue)} (estimate, not revenue)
          </span>
        </div>
      </div>

      {/* ── Their requests ──────────────────────────────────── */}
      <div className="admin-section-head">
        <span className="section-label">
          ✦ Event Requests ({requests.length})
        </span>
      </div>

      {plansLoading ? (
        <RowSkeleton rows={4} />
      ) : requests.length === 0 ? (
        <EmptyState icon={Inbox} title="No requests yet">
          This customer has not submitted an event request.
        </EmptyState>
      ) : (
        <div style={{ display: "grid", gap: 12 }}>
          {requests.map((p) => {
            const value = planEstimatedValue(p);

            return (
              <Link
                key={p.id}
                to={`/admin/requests/${p.id}`}
                className="card admin-request-row"
              >
                <span className="corner-arrow-btn" aria-hidden="true">
                  <Inbox size={16} strokeWidth={1.7} />
                </span>

                <span className="admin-request-main">
                  <strong>
                    {p.eventTitle || p.event?.title || p.eventName || "Event request"}
                  </strong>
                  <span>
                    {p.category || p.event?.category || p.eventType || "—"}
                    {value > 0 ? ` · ${formatINR(value)} est.` : ""}
                  </span>
                  <span>Submitted {formatTime(p.createdAt)}</span>
                </span>

                <span className="admin-request-tail">
                  <StatusChip status={p.status} />
                  <ChevronRight size={17} color="var(--ink-soft)" />
                </span>
              </Link>
            );
          })}
        </div>
      )}
    </AdminShell>
  );
}
