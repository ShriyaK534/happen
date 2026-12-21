import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Users, ChevronRight, Mail, CalendarDays } from "lucide-react";

import { useEventPlans } from "../context/EventPlansContext";
import useCustomers from "../hooks/useCustomers";
import AdminShell from "../components/admin/AdminShell";
import { RowSkeleton, EmptyState, ErrorState } from "../components/admin/AdminUI";
import { formatTime } from "../components/admin/StatusChip";

export default function AdminCustomers() {
  const { customers, loading, error } = useCustomers();
  const { plans, plansLoading } = useEventPlans();
  const [search, setSearch] = useState("");

  // Per-customer request stats computed from the live request stream.
  const statsByUid = useMemo(() => {
    const map = new Map();

    plans.forEach((p) => {
      const uid = p.customerId || p.customer?.id;
      if (!uid) return;

      const entry = map.get(uid) || { total: 0, pending: 0, accepted: 0, rejected: 0 };
      entry.total += 1;

      const status = p.status || "pending";
      if (status === "pending" || status === "changes_requested") entry.pending += 1;
      if (status === "accepted") entry.accepted += 1;
      if (status === "rejected") entry.rejected += 1;

      map.set(uid, entry);
    });

    return map;
  }, [plans]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return customers;

    return customers.filter(
      (c) =>
        (c.name || "").toLowerCase().includes(term) ||
        (c.email || "").toLowerCase().includes(term)
    );
  }, [customers, search]);

  return (
    <AdminShell title="Customers" subtitle={`${customers.length} registered account${customers.length === 1 ? "" : "s"}`}>
      <div className="admin-page-head">
        <div>
          <span className="section-label">✦ Customer Management</span>
          <h1 className="display-title">Customers</h1>
          <p>
            Every registered account from the <code>users</code> collection,
            with their request history. Passwords and authentication data are
            never displayed.
          </p>
        </div>
      </div>

      <div className="card admin-filters">
        <label className="admin-search">
          <Search size={16} aria-hidden="true" />
          <input
            type="search"
            className="input"
            placeholder="Search customers by name or email…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search customers"
          />
        </label>
      </div>

      {error ? (
        <ErrorState
          message="Could not load customers. Make sure you are signed in as an admin."
          onRetry={() => window.location.reload()}
        />
      ) : loading || plansLoading ? (
        <RowSkeleton rows={5} />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={Users}
          title={search ? "No customers match your search" : "No customers yet"}
          action={
            search ? (
              <button type="button" className="btn-plum" onClick={() => setSearch("")}>
                Clear search
              </button>
            ) : null
          }
        >
          {search
            ? "Try a different name or email address."
            : "Registered customers will appear here as soon as they sign up."}
        </EmptyState>
      ) : (
        <div className="card admin-table-card">
          <div className="admin-table-scroll">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Registered</th>
                  <th>Requests</th>
                  <th>Pending</th>
                  <th>Accepted</th>
                  <th aria-label="Open" />
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => {
                  const stats = statsByUid.get(c.uid) || {
                    total: 0,
                    pending: 0,
                    accepted: 0
                  };

                  return (
                    <tr key={c.uid}>
                      <td data-label="Customer">
                        <strong>{c.name || "Unnamed customer"}</strong>
                        <span className="admin-cell-sub">
                          <Mail size={11} aria-hidden="true" /> {c.email}
                        </span>
                      </td>
                      <td data-label="Registered">
                        {c.createdAt ? formatTime(c.createdAt) : "—"}
                      </td>
                      <td data-label="Requests">
                        <span className="admin-pill">{stats.total}</span>
                      </td>
                      <td data-label="Pending">
                        <span className="admin-pill is-pending">{stats.pending}</span>
                      </td>
                      <td data-label="Accepted">
                        <span className="admin-pill is-accepted">{stats.accepted}</span>
                      </td>
                      <td className="admin-table-action">
                        <Link
                          to={`/admin/customers/${c.uid}`}
                          className="admin-open-btn"
                          aria-label={`Open profile of ${c.name || c.email}`}
                        >
                          Profile <ChevronRight size={15} />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <p className="admin-table-note">
        <CalendarDays size={13} aria-hidden="true" /> Customer records are
        streamed live from Firestore — new sign-ups appear automatically.
      </p>
    </AdminShell>
  );
}
