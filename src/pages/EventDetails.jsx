import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Bookmark,
  CalendarDays,
  MapPin,
  Users,
  Check,
  Sparkles,
  Palette,
  UtensilsCrossed,
  Music4,
  ConciergeBell
} from "lucide-react";
import { EVENTS } from "../data/events";
import { getCategorySlug } from "../data/categories";
import { formatINR } from "../utils/formatCurrency";
import { useSavedEvents } from "../hooks/useSavedEvents";
import { useEventPlans } from "../context/EventPlansContext";
import { useAuth } from "../context/AuthContext";
import EventEstimator from "../components/events/EventEstimator";
import Reveal from "../components/common/Reveal";

function InfoSection({ icon: Icon, title, tone, children }) {
  return (
    <div className="card" style={{ background: tone }}>
      <h2
        className="section-title"
        style={{ fontSize: 30, marginBottom: 14, display: "flex", alignItems: "center", gap: 10 }}
      >
        <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
        {title}
      </h2>
      {children}
    </div>
  );
}

export default function EventDetails() {
  const { eventId } = useParams();
  const event = EVENTS.find((e) => e.id === eventId);
  const { isSaved, toggleSave } = useSavedEvents();
  const { addPlan } = useEventPlans();
  const { user } = useAuth();
  const [packageSent, setPackageSent] = useState(false);

  // Selecting a package notifies the admin — further booking flow comes later.
  const handleBookPackage = () => {
    if (packageSent || !event) return;
    addPlan({
      // Customer preference details the admin reviews
      customer: {
        id: user?.id || null,
        name: user?.name || "Guest",
        email: user?.email || "",
        role: user?.role || "guest"
      },
      customerName: user?.name || "Guest",
      customerEmail: user?.email || "",
      eventId: event.id,
      eventTitle: event.title,
      category: event.category,
      priceLabel: event.priceLabel,
      organizer: event.organizer,
      event: {
        id: event.id,
        title: event.title,
        category: event.category,
        description: event.description,
        image: event.image,
        location: event.location,
        organizer: event.organizer,
        displayDate: event.displayDate,
        priceLabel: event.priceLabel,
        venue: {
          name: event.venue?.name,
          address: event.venue?.address,
          capacity: event.venue?.capacity,
          parking: event.venue?.parking
        },
        theme: {
          name: event.theme?.name,
          concept: event.theme?.concept
        }
      }
    });
    setPackageSent(true);
  };

  if (!event) {
    return (
      <div className="page-top-offset">
        <section className="section">
          <div className="container" style={{ textAlign: "center" }}>
            <h1 className="section-title">Event not found</h1>
            <Link to="/events" className="btn-plum" style={{ marginTop: 18 }}>
              Back to Explore Events
            </Link>
          </div>
        </section>
      </div>
    );
  }

  const saved = isSaved(event.id);

  return (
    <div className="page-top-offset">
      <section className="section" style={{ paddingBottom: "clamp(40px, 5vw, 64px)" }}>
        <div className="container">
          <Link to="/events" className="back-link">
            <ArrowLeft size={15} /> Back to Explore Events
          </Link>

          {/* ── Hero ─────────────────────────────────────────── */}
          <div className="card details-hero-grid" style={{ padding: 0, overflow: "hidden", marginBottom: 28 }}>
            <div style={{ minHeight: 380 }}>
              <img
                src={event.image}
                alt={event.title}
                onError={(e) => {
                  e.currentTarget.src = "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=85";
                }}
              />
            </div>
            <div style={{ padding: "clamp(24px, 3.5vw, 44px)", display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <span className="section-label">✦ {event.category}</span>
              <h1
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(30px, 3.4vw, 44px)",
                  fontWeight: 400,
                  lineHeight: 1.08,
                  margin: "10px 0 14px"
                }}
              >
                {event.title}
              </h1>
              <p style={{ color: "var(--ink-muted)", marginBottom: 18 }}>{event.description}</p>
              <p style={{ fontSize: 14.5, marginBottom: 6, display: "flex", gap: 8, alignItems: "center" }}>
                <MapPin size={15} strokeWidth={1.8} aria-hidden="true" />
                <strong>Location:</strong> {event.location}
              </p>
              <p style={{ fontSize: 14.5, marginBottom: 24 }}>
                <strong>Organizer:</strong> {event.organizer}
              </p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <button
                  type="button"
                  className="btn-plum"
                  onClick={handleBookPackage}
                  disabled={packageSent}
                >
                  {packageSent ? "Package Sent ✓" : "Book Package"}
                </button>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => toggleSave(event.id)}
                  style={{ background: saved ? "var(--pastel-blush)" : "transparent" }}
                >
                  <Bookmark size={15} fill={saved ? "currentColor" : "none"} />
                  {saved ? "Saved" : "Save Event"}
                </button>
              </div>
              {packageSent && (
                <p
                  style={{
                    marginTop: 14,
                    fontSize: 13.5,
                    lineHeight: 1.6,
                    color: "var(--plum-deep)"
                  }}
                >
                  ✓ Package selected — the admin has been notified and will
                  reach out with the package details.
                </p>
              )}
            </div>
          </div>

          {/* ── Theme & Concept + Gallery ───────────────────── */}
          <div className="est-info-grid" style={{ marginBottom: 24 }}>
            <Reveal variant="up">
              <InfoSection icon={Sparkles} title="Theme & Concept" tone="var(--pastel-lavender)">
                <p
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 26,
                    marginBottom: 8,
                    color: "var(--plum-deep)"
                  }}
                >
                  {event.theme.name}
                </p>
                <p style={{ color: "rgba(31,28,26,0.78)", fontSize: 15.5, lineHeight: 1.7 }}>
                  {event.theme.concept}
                </p>
              </InfoSection>
            </Reveal>

            <Reveal variant="up" delay={90}>
              <InfoSection icon={Palette} title="Event Images" tone="var(--pastel-peach)">
                <div className="est-gallery">
                  {event.gallery.map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt={`${event.title} — image ${i + 1}`}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.src = event.image;
                      }}
                    />
                  ))}
                </div>
              </InfoSection>
            </Reveal>
          </div>

          {/* ── Venue & Facilities + Decorations ────────────── */}
          <div className="est-info-grid" style={{ marginBottom: 24 }}>
            <Reveal variant="left">
              <InfoSection icon={MapPin} title="Venue & Facilities" tone="var(--pastel-sky)">
                <p style={{ fontFamily: "var(--font-display)", fontSize: 24, marginBottom: 4 }}>
                  {event.venue.name}
                </p>
                <p style={{ fontSize: 14.5, color: "rgba(31,28,26,0.74)", marginBottom: 6 }}>
                  {event.venue.address}
                </p>
                <p style={{ fontSize: 14, marginBottom: 16 }}>
                  <strong>Capacity:</strong> {event.venue.capacity} · <strong>Parking:</strong>{" "}
                  {event.venue.parking}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {event.facilities.map((f) => (
                    <span key={f} className="est-facility-chip">
                      <Check size={13} strokeWidth={2.4} aria-hidden="true" />
                      {f}
                    </span>
                  ))}
                </div>
              </InfoSection>
            </Reveal>

            <Reveal variant="right" delay={90}>
              <InfoSection icon={Sparkles} title="Decorations & Arrangements" tone="var(--pastel-lime)">
                <p style={{ color: "rgba(31,28,26,0.78)", fontSize: 15.5, lineHeight: 1.7 }}>
                  {event.decorations}
                </p>
                <p style={{ marginTop: 14, fontSize: 13.5, color: "var(--ink-muted)" }}>
                  Decoration packages can be customised in the cost estimator below.
                </p>
              </InfoSection>
            </Reveal>
          </div>

          {/* ── Food & Catering + Entertainment ─────────────── */}
          <div className="est-info-grid" style={{ marginBottom: 24 }}>
            <Reveal variant="up">
              <InfoSection icon={UtensilsCrossed} title="Food & Catering" tone="var(--pastel-butter)">
                <p style={{ fontFamily: "var(--font-display)", fontSize: 23, marginBottom: 10 }}>
                  {event.catering.style}
                </p>
                {event.catering.highlights.map((h) => (
                  <div key={h} className="est-list-item">
                    <span className="est-list-dot" aria-hidden="true" />
                    <span>{h}</span>
                  </div>
                ))}
              </InfoSection>
            </Reveal>

            <Reveal variant="up" delay={90}>
              <InfoSection icon={Music4} title="Entertainment & Activities" tone="var(--pastel-blush)">
                <p style={{ color: "rgba(31,28,26,0.78)", fontSize: 15, marginBottom: 10 }}>
                  {event.entertainment.desc}
                </p>
                {event.entertainment.activities.map((a) => (
                  <div key={a} className="est-list-item">
                    <span className="est-list-dot" aria-hidden="true" />
                    <span>{a}</span>
                  </div>
                ))}
              </InfoSection>
            </Reveal>
          </div>

          {/* ── Included services + Schedule ─────────────────── */}
          <div className="est-info-grid" style={{ marginBottom: 24 }}>
            <Reveal variant="up">
              <InfoSection icon={ConciergeBell} title="What's Included" tone="var(--pastel-lilac)">
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {event.services.map((s) => (
                    <span key={s} className="est-facility-chip">
                      <Check size={13} strokeWidth={2.4} aria-hidden="true" />
                      {s}
                    </span>
                  ))}
                </div>
                <p style={{ marginTop: 16, fontSize: 13.5, color: "var(--ink-muted)" }}>
                  Additional services — photography, videography, lighting, security and more — can be
                  added in the estimator.
                </p>
              </InfoSection>
            </Reveal>

            <Reveal variant="up" delay={90}>
              <InfoSection icon={CalendarDays} title="Schedule" tone="var(--pastel-mint)">
                {event.schedule.map((s, i) => (
                  <div key={i} style={{ padding: "13px 0", borderBottom: "1px solid rgba(31,28,26,0.1)" }}>
                    <div
                      style={{
                        fontSize: 12,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        color: "var(--plum-deep)",
                        marginBottom: 4
                      }}
                    >
                      {s.time}
                    </div>
                    <div style={{ fontFamily: "var(--font-display)", fontSize: 21 }}>{s.title}</div>
                    <p style={{ fontSize: 14, color: "rgba(31,28,26,0.74)" }}>{s.desc}</p>
                  </div>
                ))}
              </InfoSection>
            </Reveal>
          </div>

          {/* ── Tickets ─────────────────────────────────────── */}
          <Reveal variant="up" style={{ marginBottom: 36 }}>
            <div className="card" style={{ background: "var(--pastel-sky)" }}>
              <h2 className="section-title" style={{ fontSize: 30, marginBottom: 16 }}>
                Available Tickets
              </h2>
              <div className="est-info-grid">
                {event.tickets.map((t) => (
                  <div
                    key={t.id}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 12,
                      padding: "14px 16px",
                      background: "rgba(255,255,255,0.72)",
                      borderRadius: 14,
                      border: "1px solid rgba(31,28,26,0.08)"
                    }}
                  >
                    <div>
                      <div style={{ fontFamily: "var(--font-display)", fontSize: 21 }}>{t.name}</div>
                      <p style={{ fontSize: 13, color: "rgba(31,28,26,0.72)" }}>{t.benefits}</p>
                    </div>
                    <strong style={{ color: "var(--plum-deep)", whiteSpace: "nowrap" }}>
                      {t.price === 0 ? "Free" : formatINR(t.price)}
                    </strong>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* ── Interactive Cost Estimator ──────────────────── */}
          <Reveal variant="up">
            <div id="cost-estimator" style={{ marginBottom: 18, scrollMarginTop: 100 }}>
              <span className="section-label">✦ Customise Your Requirements</span>
              <h2 className="section-title" style={{ fontSize: "clamp(30px, 3.4vw, 42px)", marginTop: 8 }}>
                Interactive Cost Estimator
              </h2>
              <p style={{ color: "var(--ink-muted)", maxWidth: 640, marginTop: 8 }}>
                Adjust the venue, guest count, decoration, catering, entertainment and services — the
                estimated budget updates instantly, and the PDF download reflects your exact selections.
              </p>
            </div>
            <EventEstimator event={event} />
          </Reveal>

          {/* ── Closing CTA ─────────────────────────────────── */}
          <div
            style={{
              display: "flex",
              gap: 12,
              flexWrap: "wrap",
              marginTop: 40,
              paddingTop: 28,
              borderTop: "1px solid var(--hairline)"
            }}
          >
            <button
              type="button"
              className="btn-plum"
              onClick={handleBookPackage}
              disabled={packageSent}
            >
              {packageSent ? "Package Sent ✓" : "Book Package"}
            </button>
            <Link
              to={
                getCategorySlug(event.category)
                  ? `/category/${getCategorySlug(event.category)}`
                  : `/events?category=${encodeURIComponent(event.category)}`
              }
              className="btn-outline"
            >
              More {event.category}
            </Link>
            <Link to="/plan-event" className="btn-outline">
              Plan a Custom Event
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
