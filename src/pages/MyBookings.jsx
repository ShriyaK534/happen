import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  MapPin,
  Users,
  ChevronDown,
  Sparkles,
  Clock,
  Ticket,
  Palette
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { useEventPlans } from "../context/EventPlansContext";
import { subscribeUserBookings } from "../services/decorationBookingService";
import { getDecoration, budgetLabel } from "../data/decorationOptions";
import { DECORATION_OPTIONS, ADDITIONAL_SERVICES } from "../data/services";
import { EVENTS } from "../data/events";
import { formatINR } from "../utils/formatCurrency";
import StatusChip from "../components/admin/StatusChip";

/* ── Helpers ─────────────────────────────────────────────────────────── */

const CATEGORY_HINTS = [
  { words: ["wedding", "engagement", "anniversary"], category: "Weddings" },
  { words: ["birthday", "private", "party"], category: "Birthdays" },
  { words: ["college"], category: "College Festivals" },
  { words: ["corporate"], category: "Corporate Events" },
  { words: ["concert"], category: "Concerts" }
];

/** Pick an event image that matches the booked event type. */
function eventImageFor(plan) {
  if (plan.event?.image) return plan.event.image;

  const haystack = `${plan.category || ""} ${plan.eventType || ""} ${
    plan.eventTitle || plan.event?.title || ""
  }`.toLowerCase();

  const hint = CATEGORY_HINTS.find((h) => h.words.some((w) => haystack.includes(w)));
  const match = hint && EVENTS.find((ev) => ev.category === hint.category);
  return match?.image || EVENTS[0]?.image || "";
}

/** Human date that tolerates ISO dates, Firestore millis and free text. */
function prettyDate(value) {
  if (!value) return "";
  if (typeof value === "number") {
    return new Date(value).toLocaleDateString(undefined, {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  }
  const str = String(value);
  const parsed = new Date(/^\d{4}-\d{2}-\d{2}$/.test(str) ? `${str}T00:00:00` : str);
  if (Number.isNaN(parsed.getTime())) return str;
  return parsed.toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

/** eventPlans uses "accepted"; the bookings UI speaks "approved". */
const normalizeEventStatus = (status) =>
  status === "accepted" ? "approved" : status || "pending";

const money = (value) => formatINR(Number(value) || 0);

function Meta({ icon: Icon, children }) {
  return (
    <span className="booking-meta-item">
      <Icon size={14} strokeWidth={1.8} aria-hidden="true" />
      {children}
    </span>
  );
}

function DetailRow({ label, value }) {
  if (value === null || value === undefined || value === "") return null;
  return (
    <div className="booking-detail-row">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function BookingShell({ image, kicker, title, status, meta, priceLabel, priceText, details, footerNote }) {
  const [open, setOpen] = useState(false);

  return (
    <article className="booking-card">
      <div className="booking-card-media" aria-hidden="true">
        {image ? (
          <img src={image} alt="" loading="lazy" />
        ) : (
          <span className="booking-card-media-fallback">
            <Ticket size={26} strokeWidth={1.5} />
          </span>
        )}
      </div>

      <div className="booking-card-body">
        <div className="booking-card-head">
          <div className="booking-card-titles">
            <span className="booking-kicker">{kicker}</span>
            <h3>{title}</h3>
          </div>
          <StatusChip status={status} size="sm" />
        </div>

        {meta.length > 0 && (
          <div className="booking-meta">
            {meta.map(({ icon, text }, i) => (
              <Meta key={`${i}-${text}`} icon={icon}>
                {text}
              </Meta>
            ))}
          </div>
        )}

        <div className="booking-foot">
          <div className="booking-price">
            <span>{priceLabel}</span>
            <strong>{priceText}</strong>
          </div>
          <button
            type="button"
            className="booking-details-btn"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Hide Details" : "View Details"}
            <ChevronDown size={15} className={`booking-chevron ${open ? "is-open" : ""}`} />
          </button>
        </div>

        {open && (
          <div className="booking-details">
            <div className="booking-details-grid">{details}</div>
            {footerNote && <p className="booking-note">{footerNote}</p>}
          </div>
        )}
      </div>
    </article>
  );
}

/* ── Event booking card ──────────────────────────────────────────────── */

function EventBookingCard({ plan }) {
  const status = normalizeEventStatus(plan.status);
  const estimate = plan.estimate || {};
  const quote = plan.adminQuote || null;

  const title =
    plan.eventTitle ||
    plan.eventName ||
    plan.event?.title ||
    `${plan.category || "Event"} Booking`;

  const date = plan.date || plan.event?.displayDate || "";
  const location = plan.location || plan.event?.location || plan.venueLocation || "";
  const guests = Number(plan.guests || estimate.guests || 0);
  const total = Number((quote ? quote.total : estimate.total) || 0);

  const tier = DECORATION_OPTIONS.find((o) => o.id === plan.decorationTier);
  const packageLabel = [plan.category || plan.eventType, tier ? `${tier.label} decor` : ""]
    .filter(Boolean)
    .join(" · ");

  const serviceLabels = (Array.isArray(plan.services) ? plan.services : []).map(
    (id) => ADDITIONAL_SERVICES.find((s) => s.id === id)?.label || id
  );

  const meta = [
    date && { icon: CalendarDays, text: date },
    location && { icon: MapPin, text: location },
    guests > 0 && { icon: Users, text: `${guests} guests` },
    packageLabel && { icon: Sparkles, text: packageLabel }
  ].filter(Boolean);

  const estimateRows = [
    ["Venue", estimate.venue],
    ["Catering", estimate.catering],
    ["Decoration", estimate.decoration],
    ["Services", estimate.services],
    ["Coordination", estimate.other],
    ["Taxes (GST)", estimate.taxes]
  ].filter(([, value]) => Number(value) > 0);

  const packagePrice = plan.priceLabel || plan.event?.priceLabel || "";

  const details = [
    <DetailRow key="id" label="Booking ID" value={plan.id} />,
    <DetailRow key="type" label="Event type" value={plan.category || plan.eventType} />,
    <DetailRow key="organizer" label="Organizer" value={plan.organizer} />,
    <DetailRow key="venue-name" label="Venue" value={plan.event?.venue?.name} />,
    <DetailRow key="setting" label="Venue setting" value={plan.venueSetting} />,
    <DetailRow key="venue" label="Venue type" value={plan.venueType} />,
    <DetailRow key="menu" label="Menu" value={plan.menuType} />,
    <DetailRow key="services" label="Services" value={serviceLabels.join(", ")} />,
    <DetailRow key="guests" label="Guest count" value={guests || ""} />,
    <DetailRow key="package-price" label="Package price" value={packagePrice} />,
    <DetailRow key="created" label="Requested on" value={prettyDate(plan.createdAt)} />,
    <DetailRow key="decided" label="Last update" value={prettyDate(plan.decidedAt)} />,
    ...estimateRows.map(([label, value]) => (
      <DetailRow key={label} label={label} value={money(value)} />
    )),
    quote && <DetailRow key="quote-total" label="Admin quote" value={money(quote.total)} />
  ];

  const note = quote?.note ? `Note from the HAPPEN team: “${quote.note}”` : "";

  const priceText = total > 0 ? money(total) : packagePrice || "On request";

  return (
    <BookingShell
      image={eventImageFor(plan)}
      kicker="Event Booking"
      title={title}
      status={status}
      meta={meta}
      priceLabel={quote ? "Quoted total" : total > 0 ? "Estimated total" : "Package"}
      priceText={priceText}
      details={details}
      footerNote={note}
    />
  );
}

/* ── Decoration booking card ─────────────────────────────────────────── */

function DecorationBookingCard({ booking }) {
  const status = booking.status || "pending";
  const decoration = getDecoration(booking.decorationId);
  const title = booking.decorationName || decoration?.name || "Decoration Booking";

  const meta = [
    booking.eventDate && { icon: CalendarDays, text: prettyDate(booking.eventDate) },
    booking.eventLocation && { icon: MapPin, text: booking.eventLocation },
    Number(booking.guestCount) > 0 && {
      icon: Users,
      text: `${booking.guestCount} guests`
    },
    booking.budgetLevel && {
      icon: Palette,
      text: `${budgetLabel(booking.budgetLevel)} budget`
    }
  ].filter(Boolean);

  const details = [
    <DetailRow key="id" label="Booking ID" value={booking.id} />,
    <DetailRow key="category" label="Category" value={booking.category} />,
    <DetailRow
      key="budget"
      label="Decoration budget"
      value={booking.budgetLevel ? `${budgetLabel(booking.budgetLevel)} budget` : ""}
    />,
    <DetailRow key="guests" label="Guest count" value={booking.guestCount} />,
    <DetailRow key="contact" label="Contact" value={booking.customerName} />,
    <DetailRow key="phone" label="Phone" value={booking.customerPhone} />,
    <DetailRow key="email" label="Email" value={booking.customerEmail} />,
    <DetailRow key="created" label="Requested on" value={prettyDate(booking.createdAt)} />,
    <DetailRow
      key="decision"
      label="Decision"
      value={
        status !== "pending" && booking.decidedAt
          ? `${status === "approved" ? "Approved" : "Rejected"} by ${
              booking.decidedByName || "HAPPEN team"
            } · ${prettyDate(booking.decidedAt)}`
          : ""
      }
    />
  ];

  const note = booking.additionalRequirements
    ? `Your requirements: “${booking.additionalRequirements}”`
    : "";

  return (
    <BookingShell
      image={decoration?.image || ""}
      kicker={`Decoration · ${booking.category || "Custom"}`}
      title={title}
      status={status}
      meta={meta}
      priceLabel="Estimated price"
      priceText={money(booking.estimatedPrice)}
      details={details}
      footerNote={note}
    />
  );
}

/* ── Empty / loading states ──────────────────────────────────────────── */

function BookingState({ icon: Icon, title, text, children }) {
  return (
    <div className="booking-empty">
      {Icon && (
        <span className="booking-empty-icon">
          <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
        </span>
      )}
      {title && <h3>{title}</h3>}
      {text && <p>{text}</p>}
      {children}
    </div>
  );
}

/* ── Page ────────────────────────────────────────────────────────────── */

export default function MyBookings() {
  const { user } = useAuth();
  const { plans, plansLoading } = useEventPlans();

  const [tab, setTab] = useState("events");
  const [decoBookings, setDecoBookings] = useState([]);
  const [decoLoading, setDecoLoading] = useState(true);
  const [decoError, setDecoError] = useState("");

  // Live decoration bookings for the signed-in customer only (Firestore
  // query is filtered by customerId, so status changes appear instantly).
  useEffect(() => {
    if (!user?.id) {
      setDecoBookings([]);
      setDecoLoading(false);
      return undefined;
    }

    setDecoLoading(true);
    setDecoError("");

    const unsubscribe = subscribeUserBookings(
      user.id,
      (items) => {
        setDecoBookings(items);
        setDecoLoading(false);
      },
      (error) => {
        setDecoError(
          error?.message || "Could not load your decoration bookings right now."
        );
        setDecoLoading(false);
      }
    );

    return unsubscribe;
  }, [user?.id]);

  // Event plans stream live from EventPlansContext; keep only this UID's.
  const myPlans = useMemo(() => {
    if (!user?.id) return [];
    return plans.filter(
      (plan) => plan.customerId === user.id || plan.customer?.id === user.id
    );
  }, [plans, user?.id]);

  const eventCount = myPlans.length;
  const decoCount = decoBookings.length;

  return (
    <div className="page-top-offset">
      <div className="inner-hero-banner">
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <span className="section-label">✦ Account</span>
          <h1 className="display-title" style={{ marginBottom: 12 }}>
            My Bookings
          </h1>
          <p style={{ color: "rgba(255,255,255,0.86)", maxWidth: 560 }}>
            Track your event and decoration bookings, their live status, and every
            detail in one place.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {!user ? (
            <BookingState
              icon={Ticket}
              title="Sign in to see your bookings"
              text="Your event and decoration bookings are linked to your account."
            >
              <div className="booking-empty-actions">
                <Link to="/auth" className="btn-plum">
                  Log in
                </Link>
                <Link to="/events" className="btn-outline">
                  Explore Events
                </Link>
              </div>
            </BookingState>
          ) : (
            <>
              <div className="booking-tabs" role="tablist" aria-label="Booking type">
                <button
                  type="button"
                  role="tab"
                  id="tab-events"
                  aria-selected={tab === "events"}
                  aria-controls="panel-events"
                  className={`booking-tab ${tab === "events" ? "is-active" : ""}`}
                  onClick={() => setTab("events")}
                >
                  <Sparkles size={15} aria-hidden="true" />
                  Event Bookings
                  <span className="booking-tab-count">{plansLoading ? "…" : eventCount}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  id="tab-decorations"
                  aria-selected={tab === "decorations"}
                  aria-controls="panel-decorations"
                  className={`booking-tab ${tab === "decorations" ? "is-active" : ""}`}
                  onClick={() => setTab("decorations")}
                >
                  <Palette size={15} aria-hidden="true" />
                  Decoration Bookings
                  <span className="booking-tab-count">{decoLoading ? "…" : decoCount}</span>
                </button>
              </div>

              {tab === "events" ? (
                <div
                  id="panel-events"
                  role="tabpanel"
                  aria-labelledby="tab-events"
                  className="booking-list"
                >
                  {plansLoading ? (
                    <BookingState title="Loading your event bookings…" />
                  ) : eventCount === 0 ? (
                    <BookingState
                      icon={Sparkles}
                      title="No event bookings yet"
                      text="Plan your first event and it will show up here with its live status."
                    >
                      <div className="booking-empty-actions">
                        <Link to="/plan-event" className="btn-plum">
                          Plan an Event
                        </Link>
                        <Link to="/events" className="btn-outline">
                          Explore Events
                        </Link>
                      </div>
                    </BookingState>
                  ) : (
                    myPlans.map((plan) => <EventBookingCard key={plan.id} plan={plan} />)
                  )}
                </div>
              ) : (
                <div
                  id="panel-decorations"
                  role="tabpanel"
                  aria-labelledby="tab-decorations"
                  className="booking-list"
                >
                  {decoLoading ? (
                    <BookingState title="Loading your decoration bookings…" />
                  ) : decoError ? (
                    <BookingState icon={Clock} title="Something went wrong" text={decoError} />
                  ) : decoCount === 0 ? (
                    <BookingState
                      icon={Palette}
                      title="No decoration bookings yet"
                      text="Pick a decoration from the board and your booking will appear here."
                    >
                      <div className="booking-empty-actions">
                        <Link to="/decoration-board" className="btn-plum">
                          Browse Decorations
                        </Link>
                      </div>
                    </BookingState>
                  ) : (
                    decoBookings.map((booking) => (
                      <DecorationBookingCard key={booking.id} booking={booking} />
                    ))
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}
