import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Sparkles, CalendarDays, MapPin } from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import { subscribeUserBookings } from "../../services/decorationBookingService";
import { getDecoration } from "../../data/decorationOptions";
import { formatINR } from "../../utils/formatCurrency";
import StatusChip from "../admin/StatusChip";

const budgetName = (level) =>
  level === "high" ? "High" : level === "moderate" ? "Moderate" : "Low";

/* Live "My Decoration Bookings" list for the customer dashboard. */
export default function MyDecorationBookings() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.id) {
      setBookings([]);
      setLoading(false);
      return undefined;
    }

    const unsubscribe = subscribeUserBookings(
      user.id,
      (items) => {
        setBookings(items);
        setLoading(false);
      },
      () => setLoading(false)
    );
    return unsubscribe;
  }, [user?.id]);

  if (!user) return null;

  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="deco-dash-head">
          <span className="section-label">
            <Sparkles size={13} aria-hidden="true" /> My Decoration Bookings
          </span>
          <Link
            to="/decoration-board"
            className="btn-outline"
            style={{ padding: "8px 14px", fontSize: 13 }}
          >
            Book a decoration
          </Link>
        </div>

        {loading ? (
          <div className="card deco-dash-empty">
            <p>Loading your decoration bookings…</p>
          </div>
        ) : bookings.length === 0 ? (
          <div className="card deco-dash-empty">
            <p>
              No decoration bookings yet. Pick a category on the Decoration
              Board — decoration only, never an event package.
            </p>
            <Link to="/decoration-board" className="btn-plum">
              Explore Decoration Board
            </Link>
          </div>
        ) : (
          <div className="deco-dash-list">
            {bookings.map((b) => (
              <article key={b.id} className="card deco-dash-item">
                <img
                  src={getDecoration(b.decorationId)?.image || ""}
                  alt=""
                  aria-hidden="true"
                />
                <div className="deco-dash-info">
                  <strong>{b.decorationName || "Decoration"}</strong>
                  <span className="deco-dash-meta">
                    <CalendarDays size={13} aria-hidden="true" /> {b.eventDate || "—"}
                    <MapPin size={13} aria-hidden="true" /> {b.eventLocation || "—"}
                  </span>
                  <span className="deco-dash-meta">
                    {b.category} · {budgetName(b.budgetLevel)} budget ·{" "}
                    {formatINR(b.estimatedPrice || 0)} est.
                  </span>
                  {(b.status || "pending") !== "pending" && b.decidedAt && (
                    <span className="deco-dash-decision">
                      {b.status === "approved" ? "Approved" : "Declined"} by{" "}
                      {b.decidedByName || "HAPPEN team"}
                    </span>
                  )}
                </div>
                <div className="deco-dash-status">
                  <StatusChip status={b.status || "pending"} size="sm" />
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
