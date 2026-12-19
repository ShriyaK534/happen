import { useParams, Link } from "react-router-dom";
import { ArrowLeft, CalendarDays, MapPin, Ticket } from "lucide-react";
import { EVENTS } from "../data/events";
import { formatINR } from "../utils/formatCurrency";

export default function Booking() {
  const { eventId } = useParams();
  const event = EVENTS.find((e) => e.id === eventId);

  return (
    <div className="page-top-offset">
      <div className="inner-hero-banner">
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <span className="section-label">✦ Demo Booking Flow</span>
          <h1 className="display-title" style={{ marginBottom: 12 }}>
            {event ? `Book: ${event.title}` : "Ticket Booking"}
          </h1>
          <p style={{ color: "rgba(255,255,255,0.86)", maxWidth: 600 }}>
            This is a frontend demonstration — no real payment or reservation will be processed.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container" style={{ maxWidth: 760 }}>
          {event && (
            <div
              className="card"
              style={{
                display: "flex",
                gap: 20,
                flexWrap: "wrap",
                alignItems: "center",
                marginBottom: 24,
                background: "var(--pastel-blush)"
              }}
            >
              <img
                src={event.image}
                alt={event.title}
                style={{
                  width: 132,
                  height: 100,
                  objectFit: "cover",
                  borderRadius: "var(--radius-md)",
                  flexShrink: 0
                }}
                onError={(e) => {
                  e.currentTarget.src =
                    "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=85";
                }}
              />
              <div style={{ flex: "1 1 260px" }}>
                <span className="section-label" style={{ color: "var(--plum-deep)" }}>
                  ✦ {event.category}
                </span>
                <h2
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 26,
                    fontWeight: 400,
                    margin: "6px 0 8px"
                  }}
                >
                  {event.title}
                </h2>
                <p style={{ fontSize: 14, display: "flex", gap: 7, alignItems: "center", marginBottom: 4 }}>
                  <CalendarDays size={14} strokeWidth={1.8} aria-hidden="true" />
                  {event.displayDate}
                </p>
                <p style={{ fontSize: 14, display: "flex", gap: 7, alignItems: "center", marginBottom: 4 }}>
                  <MapPin size={14} strokeWidth={1.8} aria-hidden="true" />
                  {event.venue.name} · {event.location}
                </p>
                <p style={{ fontSize: 14, display: "flex", gap: 7, alignItems: "center" }}>
                  <Ticket size={14} strokeWidth={1.8} aria-hidden="true" />
                  From {event.isFree ? "Free Entry" : formatINR(event.price)} · {event.organizer}
                </p>
              </div>
            </div>
          )}

          <div className="card" style={{ textAlign: "center", padding: "clamp(28px, 5vw, 44px)" }}>
            <h2 className="section-title" style={{ fontSize: 30, marginBottom: 12 }}>
              Checkout is a demonstration
            </h2>
            <p style={{ color: "var(--ink-muted)", maxWidth: 520, margin: "0 auto 26px" }}>
              Payment gateway integration is intentionally not wired up in this demo. You can still
              explore the event in full detail or build a complete budget estimate with a PDF
              download.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
              <Link
                to={event ? `/events/${event.id}` : "/events"}
                className="btn-outline"
              >
                <ArrowLeft size={15} /> Back to Event
              </Link>
              {event && (
                <Link to={`/events/${event.id}#cost-estimator`} className="btn-plum">
                  Open Cost Estimator
                </Link>
              )}
              <Link to="/events" className="btn-outline">
                Explore More Events
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
