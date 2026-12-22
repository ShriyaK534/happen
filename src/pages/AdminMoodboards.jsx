import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Images, ChevronRight, Mail, CalendarDays, MessageSquareQuote } from "lucide-react";

import AdminShell from "../components/admin/AdminShell";
import { RowSkeleton, EmptyState, ErrorState } from "../components/admin/AdminUI";
import { formatTime } from "../components/admin/StatusChip";
import { useSharedBoards } from "../hooks/useSharedBoards";

/**
 * Admin — moodboards customers have EXPLICITLY shared.
 * Private (unshared) boards never appear here; firestore.rules only lets
 * admins read inspiration boards where isShared == true.
 */
export default function AdminMoodboards() {
  const { boards, loading, error } = useSharedBoards();
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return boards;

    return boards.filter(
      (b) =>
        (b.name || "").toLowerCase().includes(term) ||
        (b.ownerName || "").toLowerCase().includes(term) ||
        (b.eventType || "").toLowerCase().includes(term)
    );
  }, [boards, search]);

  return (
    <AdminShell
      title="Moodboards"
      subtitle={`${boards.length} shared board${boards.length === 1 ? "" : "s"}`}
    >
      <div className="admin-page-head">
        <div>
          <span className="section-label">✦ Inspiration Board</span>
          <h1 className="display-title">Shared Moodboards</h1>
          <p>
            Boards customers chose to share with the HAPPEN team — with their images,
            palettes, notes and requirements. Boards that were never shared stay
            private and cannot be read here.
          </p>
        </div>
      </div>

      <div className="card admin-filters">
        <label className="admin-search">
          <Search size={16} aria-hidden="true" />
          <input
            type="search"
            className="input"
            placeholder="Search by customer, board or event type…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search shared moodboards"
          />
        </label>
      </div>

      {error ? (
        <ErrorState
          message="Could not load shared moodboards. Make sure you are signed in as an admin."
          onRetry={() => window.location.reload()}
        />
      ) : loading ? (
        <RowSkeleton rows={5} />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={Images}
          title={search ? "No shared boards match your search" : "No shared moodboards yet"}
          action={
            search ? (
              <button type="button" className="btn-plum" onClick={() => setSearch("")}>
                Clear search
              </button>
            ) : null
          }
        >
          {search
            ? "Try a different customer name, board name or event type."
            : "When a customer presses “Share with admin” on a moodboard, it appears here automatically."}
        </EmptyState>
      ) : (
        <div className="card admin-table-card">
          <div className="admin-table-scroll">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Board</th>
                  <th>Event type</th>
                  <th>Images</th>
                  <th>Budget expectation</th>
                  <th>Shared</th>
                  <th>Feedback</th>
                  <th aria-label="Open" />
                </tr>
              </thead>
              <tbody>
                {filtered.map((b) => (
                  <tr key={`${b.ownerUid}-${b.id}`}>
                    <td data-label="Customer">
                      <strong>{b.ownerName || "Unnamed customer"}</strong>
                      <span className="admin-cell-sub">
                        <Mail size={11} aria-hidden="true" /> {b.ownerUid}
                      </span>
                    </td>
                    <td data-label="Board">
                      <strong>{b.name}</strong>
                      {b.specialRequirements && (
                        <span className="admin-cell-sub" title={b.specialRequirements}>
                          {b.specialRequirements.slice(0, 60)}
                          {b.specialRequirements.length > 60 ? "…" : ""}
                        </span>
                      )}
                    </td>
                    <td data-label="Event type">{b.eventType || "—"}</td>
                    <td data-label="Images">
                      <span className="admin-pill">{b.itemCount || 0}</span>
                    </td>
                    <td data-label="Budget expectation">
                      {b.budgetExpectation ? `₹${b.budgetExpectation}` : "—"}
                    </td>
                    <td data-label="Shared">{b.sharedAt ? formatTime(b.sharedAt) : "—"}</td>
                    <td data-label="Feedback">
                      <span className="admin-pill">
                        <MessageSquareQuote size={11} aria-hidden="true" />{" "}
                        {(b.adminFeedback || []).length}
                      </span>
                    </td>
                    <td className="admin-table-action">
                      <Link
                        to={`/admin/moodboards/${b.ownerUid}/${b.id}`}
                        className="admin-open-btn"
                        aria-label={`Open board ${b.name}`}
                      >
                        Open <ChevronRight size={15} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <p className="admin-table-note">
        <CalendarDays size={13} aria-hidden="true" /> Shared boards stream live from Firestore —
        new shares appear automatically, and unsharing removes access immediately.
      </p>
    </AdminShell>
  );
}
