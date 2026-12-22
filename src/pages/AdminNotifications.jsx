import { useNavigate } from "react-router-dom";
import {
  BellRing,
  Inbox,
  MessageSquare,
  ClipboardList,
  Images,
  Sparkles,
  CheckCheck,
  ChevronRight
} from "lucide-react";

import AdminShell from "../components/admin/AdminShell";
import { EmptyState, RowSkeleton, ErrorState, InlineSpinner } from "../components/admin/AdminUI";
import { formatTime } from "../components/admin/StatusChip";
import useAdminNotifications from "../hooks/useAdminNotifications";

const TYPE_META = {
  new_request: { icon: Inbox, tone: "var(--pastel-sky)", label: "New Request" },
  customer_message: { icon: MessageSquare, tone: "var(--pastel-lavender)", label: "Customer Message" },
  modification_request: { icon: ClipboardList, tone: "var(--pastel-butter)", label: "Modification" },
  shared_board: { icon: Images, tone: "var(--pastel-mint)", label: "Shared Moodboard" },
  new_decoration_booking: { icon: Sparkles, tone: "var(--pastel-lime)", label: "Decoration Booking" }
};

export default function AdminNotifications() {
  const { notifications, unreadCount, loading, error, markRead, markAllRead } =
    useAdminNotifications();
  const navigate = useNavigate();

  const handleOpen = async (n) => {
    if (!n.read) await markRead(n.id);

    if (n.type === "shared_board" && n.actorId && n.planId) {
      navigate(`/admin/moodboards/${n.actorId}/${n.planId}`);
      return;
    }

    // Decoration bookings live in their own collection + admin section.
    if (n.type === "new_decoration_booking") {
      navigate("/admin/decoration-bookings");
      return;
    }

    if (n.planId) navigate(`/admin/requests/${n.planId}`);
  };

  return (
    <AdminShell title="Notifications" subtitle={`${unreadCount} unread`}>
      <div className="admin-page-head">
        <div>
          <span className="section-label">✦ Admin Notifications</span>
          <h1 className="display-title">Notifications</h1>
          <p>
            New requests, customer replies and modification requests — stored
            in Firestore, so they never disappear on refresh.
          </p>
        </div>

        <div className="admin-page-head-actions">
          <button
            type="button"
            className="btn-outline"
            onClick={markAllRead}
            disabled={unreadCount === 0}
            style={{ opacity: unreadCount === 0 ? 0.55 : 1 }}
          >
            <CheckCheck size={15} /> Mark all read
          </button>
        </div>
      </div>

      {loading ? (
        <RowSkeleton rows={5} />
      ) : error ? (
        <ErrorState
          message="Could not load notifications. Make sure Firestore rules allow admin reads."
          onRetry={() => window.location.reload()}
        />
      ) : notifications.length === 0 ? (
        <EmptyState icon={BellRing} title="No notifications yet">
          You will be notified when a customer submits a new request, replies
          to a message, or asks for a modification.
        </EmptyState>
      ) : (
        <div style={{ display: "grid", gap: 12 }}>
          {notifications.map((n) => {
            const meta = TYPE_META[n.type] || TYPE_META.new_request;
            const Icon = meta.icon;

            return (
              <button
                key={n.id}
                type="button"
                className={`card admin-notification ${n.read ? "is-read" : "is-unread"}`}
                onClick={() => handleOpen(n)}
              >
                <span className="admin-notification-icon" style={{ background: meta.tone }} aria-hidden="true">
                  <Icon size={16} strokeWidth={1.8} />
                </span>

                <span className="admin-notification-body">
                  <span className="admin-notification-top">
                    <strong>{n.title}</strong>
                    <span className="admin-notification-type">{meta.label}</span>
                    {!n.read && <span className="admin-unread-dot" aria-label="Unread" />}
                  </span>
                  <span className="admin-notification-text">{n.body}</span>
                  <time>{formatTime(n.createdAt)}</time>
                </span>

                <ChevronRight size={17} color="var(--ink-soft)" aria-hidden="true" />
              </button>
            );
          })}

          {loading && (
            <p style={{ display: "flex", gap: 8, alignItems: "center", color: "var(--ink-soft)", fontSize: 13.5 }}>
              <InlineSpinner /> Updating…
            </p>
          )}
        </div>
      )}
    </AdminShell>
  );
}
