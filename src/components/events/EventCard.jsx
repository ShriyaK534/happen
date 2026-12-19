import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Bookmark } from "lucide-react";
import { useSavedEvents } from "../../hooks/useSavedEvents";
import fallbackImg from "../../assets/floral-portal.jpg";

const CATEGORY_PASTELS = {
  Weddings: "var(--pastel-blush)",
  "College Festivals": "var(--pastel-butter)",
  Birthdays: "var(--pastel-lilac)",
  "Corporate Events": "var(--pastel-sky)",
  Concerts: "var(--pastel-lime)",
  "Private Celebrations": "var(--pastel-peach)"
};

export default function EventCard({ event }) {
  const { isSaved, toggleSave } = useSavedEvents();
  const [popping, setPopping] = useState(false);
  const saved = isSaved(event.id);
  const pillBg = CATEGORY_PASTELS[event.category] || "var(--pastel-lavender)";

  const handleSave = () => {
    toggleSave(event.id);
    setPopping(false);
    requestAnimationFrame(() => setPopping(true));
  };

  return (
    <article className="event-card">
      <div className="event-card-img">
        <Link to={`/events/${event.id}`} aria-label={event.title}>
          <img
            src={event.image}
            alt={event.title}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.src = fallbackImg;
            }}
          />
        </Link>
        <span className="tag-pill" style={{ background: pillBg }}>
          {event.category}
        </span>
        <button
          type="button"
          className={`save-heart-btn ${saved ? "saved" : ""} ${popping ? "just-saved" : ""}`}
          aria-label={saved ? `Remove ${event.title} from saved` : `Save ${event.title}`}
          aria-pressed={saved}
          onClick={handleSave}
          onAnimationEnd={() => setPopping(false)}
        >
          <Bookmark size={15} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>

      <Link to={`/events/${event.id}`} className="event-card-body">
        <span className="event-card-date">{event.displayDate}</span>
        <h3 className="event-card-title">{event.title}</h3>
        <p className="event-card-location">{event.location}</p>
        <div className="event-card-footer">
          <strong style={{ color: event.isFree ? "#4C6240" : "var(--ink)" }}>
            {event.priceLabel}
          </strong>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 13.5, color: "var(--plum)" }}>
            View Event <ArrowUpRight size={15} />
          </span>
        </div>
      </Link>
    </article>
  );
}
