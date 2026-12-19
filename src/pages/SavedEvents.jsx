import { Link } from "react-router-dom";
import { EVENTS } from "../data/events";
import { useSavedEvents } from "../hooks/useSavedEvents";
import EventCard from "../components/events/EventCard";

export default function SavedEvents() {
  const { savedIds } = useSavedEvents();
  const savedEvents = EVENTS.filter((ev) => savedIds.includes(ev.id));

  return (
    <div className="page-top-offset">
      <div className="inner-hero-banner">
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <span className="section-label">✦ Bookmarks</span>
          <h1 className="display-title" style={{ marginBottom: 12 }}>Saved Events</h1>
          <p style={{ color: "rgba(255,255,255,0.86)", maxWidth: 520 }}>
            Moments you&apos;ve bookmarked while exploring HAPPEN. Saved locally in your browser.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {savedEvents.length === 0 ? (
            <div className="card" style={{ maxWidth: 620, margin: "0 auto", textAlign: "center", padding: 48 }}>
              <h2 className="section-title" style={{ marginBottom: 12 }}>No saved events yet</h2>
              <p style={{ color: "var(--ink-muted)", marginBottom: 24 }}>
                Tap the bookmark icon on any event card to keep it handy for later.
              </p>
              <Link to="/events" className="btn-plum">Explore Events</Link>
            </div>
          ) : (
            <div className="events-grid">
              {savedEvents.map((ev) => (
                <EventCard key={ev.id} event={ev} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
