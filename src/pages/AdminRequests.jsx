import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Inbox,
  ChevronRight,
  ArrowUpDown,
  SlidersHorizontal,
  Trash2,
  X
} from "lucide-react";

import { useEventPlans } from "../context/EventPlansContext";
import AdminShell from "../components/admin/AdminShell";
import { RowSkeleton, EmptyState } from "../components/admin/AdminUI";
import ConfirmDialog from "../components/admin/ConfirmDialog";
import { StatusChip, formatTime } from "../components/admin/StatusChip";
import { planEstimatedValue } from "../utils/adminAnalytics";
import { formatINR } from "../utils/formatCurrency";
import { PLANNER_EVENT_TYPES } from "../data/services";

const STATUS_FILTERS = [
  { id: "all", label: "All" },
  { id: "pending", label: "Pending" },
  { id: "accepted", label: "Accepted" },
  { id: "rejected", label: "Rejected" },
  { id: "changes_requested", label: "Changes Requested" }
];

export default function AdminRequests() {
  const { plans, plansLoading, clearPlans } = useEventPlans();

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("newest");
  const [confirmClear, setConfirmClear] = useState(false);
  const [clearing, setClearing] = useState(false);
  const [clearError, setClearError] = useState("");

  const handleClearAll = async () => {
    if (clearing) return;

    try {
      setClearing(true);
      setClearError("");
      await clearPlans();
      setConfirmClear(false);
    } catch (err) {
      setClearError(err.message || "Could not clear the requests.");
    } finally {
      setClearing(false);
    }
  };

  // Categories come from live data plus the planner's known types.
  const categories = useMemo(() => {
    const set = new Set(PLANNER_EVENT_TYPES);

    plans.forEach((p) => {
      const value = p.category || p.event?.category || p.eventType;
      if (value) set.add(value);
    });

    return [...set].sort();
  }, [plans]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();

    const result = plans.filter((p) => {
      const name = (p.customer?.name || p.customerName || "").toLowerCase();
      const email = (p.customer?.email || p.customerEmail || "").toLowerCase();

      if (term && !name.includes(term) && !email.includes(term)) return false;

      const planStatus = p.status || "pending";
      if (status !== "all" && planStatus !== status) return false;

      const planCategory = p.category || p.event?.category || p.eventType || "";
      if (category !== "all" && planCategory !== category) return false;

      return true;
    });

    result.sort((a, b) =>
      sort === "newest"
        ? (b.createdAt || 0) - (a.createdAt || 0)
        : (a.createdAt || 0) - (b.createdAt || 0)
    );

    return result;
  }, [plans, search, status, category, sort]);

  const hasFilters =
    search.trim() !== "" || status !== "all" || category !== "all";

  const resetFilters = () => {
    setSearch("");
    setStatus("all");
    setCategory("all");
    setSort("newest");
  };

  return (
    <AdminShell title="Requests" subtitle={`${plans.length} total request${plans.length === 1 ? "" : "s"}`}>
      <div className="admin-page-head">
        <div>
          <span className="section-label">✦ Event Requests</span>
          <h1 className="display-title">Request Management</h1>
          <p>
            Search by customer, filter by status or category, and open any
            request to accept, reject or ask for changes.
          </p>
        </div>
      </div>

      {/* ── Filters ─────────────────────────────────────────── */}
      <div className="card admin-filters">
        <label className="admin-search">
          <Search size={16} aria-hidden="true" />
          <input
            type="search"
            className="input"
            placeholder="Search by customer name or email…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search requests by customer name or email"
          />
        </label>

        <div className="admin-filter-row">
          <span className="admin-filter-label">
            <SlidersHorizontal size={14} aria-hidden="true" /> Status
          </span>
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
        </div>

        <div className="admin-filter-row">
          <label className="admin-filter-label" htmlFor="request-category">
            Category
          </label>
          <select
            id="request-category"
            className="select admin-filter-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="all">All categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <label className="admin-filter-label" htmlFor="request-sort">
            Sort
          </label>
          <select
            id="request-sort"
            className="select admin-filter-select"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>

          {hasFilters && (
            <button type="button" className="btn-outline" onClick={resetFilters}>
              <X size={14} /> Clear filters
            </button>
          )}
        </div>
      </div>

      {/* ── Results ─────────────────────────────────────────── */}
      <div className="admin-section-head">
        <span className="section-label">
          ✦ {filtered.length} Result{filtered.length === 1 ? "" : "s"}
        </span>
        <span style={{ display: "inline-flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
          <span className="admin-filter-label">
            <ArrowUpDown size={14} aria-hidden="true" />
            {sort === "newest" ? "Newest first" : "Oldest first"}
          </span>
          {plans.length > 0 && (
            <button
              type="button"
              className="btn-outline admin-btn-danger"
              onClick={() => setConfirmClear(true)}
              style={{ padding: "8px 14px", fontSize: 13 }}
            >
              <Trash2 size={14} /> Clear all requests
            </button>
          )}
        </span>
      </div>

      {plansLoading ? (
        <RowSkeleton rows={6} />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={Inbox}
          title={hasFilters ? "No requests match your filters" : "No requests yet"}
          action={
            hasFilters ? (
              <button type="button" className="btn-plum" onClick={resetFilters}>
                Clear filters
              </button>
            ) : null
          }
        >
          {hasFilters
            ? "Try a different search term or reset the filters."
            : "New customer requests will appear here in real time."}
        </EmptyState>
      ) : (
        <div className="card admin-table-card">
          <div className="admin-table-scroll">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Event</th>
                  <th>Submitted</th>
                  <th>Est. Value</th>
                  <th>Status</th>
                  <th aria-label="Open" />
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => {
                  const value = planEstimatedValue(p);

                  return (
                    <tr key={p.id}>
                      <td data-label="Customer">
                        <strong>
                          {p.customer?.name || p.customerName || "Guest"}
                        </strong>
                        <span className="admin-cell-sub">
                          {p.customer?.email || p.customerEmail || "No email"}
                        </span>
                      </td>
                      <td data-label="Event">
                        <strong>
                          {p.eventTitle || p.event?.title || p.eventName || "Event request"}
                        </strong>
                        <span className="admin-cell-sub">
                          {p.category || p.event?.category || p.eventType || "—"}
                        </span>
                      </td>
                      <td data-label="Submitted">{formatTime(p.createdAt)}</td>
                      <td data-label="Est. Value">
                        {value > 0 ? formatINR(value) : "—"}
                      </td>
                      <td data-label="Status">
                        <StatusChip status={p.status} size="sm" />
                      </td>
                      <td className="admin-table-action">
                        <Link
                          to={`/admin/requests/${p.id}`}
                          className="admin-open-btn"
                          aria-label={`Open request from ${p.customer?.name || p.customerName || "customer"}`}
                        >
                          Open <ChevronRight size={15} />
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

      <ConfirmDialog
        open={confirmClear}
        title="Clear all requests?"
        message={`This permanently deletes all ${plans.length} event requests from Firestore, including their conversations. This cannot be undone.`}
        confirmLabel="Delete everything"
        tone="danger"
        loading={clearing}
        onCancel={() => {
          if (!clearing) {
            setConfirmClear(false);
            setClearError("");
          }
        }}
        onConfirm={handleClearAll}
      >
        {clearError && <p className="admin-form-error">{clearError}</p>}
      </ConfirmDialog>
    </AdminShell>
  );
}
