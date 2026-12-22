import { useMemo, useState } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowLeft, CheckCircle2, CalendarDays } from "lucide-react";

import { getDecoration, getDecorationCardData, budgetLabel } from "../data/decorationOptions";
import { formatINR } from "../utils/formatCurrency";
import { useAuth } from "../context/AuthContext";
import {
  createDecorationBooking,
  validateDecorationBooking
} from "../services/decorationBookingService";

const todayISO = () => new Date().toISOString().slice(0, 10);

/* Independent decoration booking: saves to decorationBookings with
 * status "pending" — admin approval is always required. */
export default function DecorationBooking() {
  const { decorationId } = useParams();
  const { user } = useAuth();
  const option = getDecoration(decorationId);

  const [form, setForm] = useState({
    customerName: user?.name || "",
    customerEmail: user?.email || "",
    customerPhone: "",
    eventDate: "",
    eventLocation: "",
    guestCount: "",
    additionalRequirements: ""
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [booking, setBooking] = useState(null);

  const data = useMemo(
    () => (option ? getDecorationCardData(option) : null),
    [option]
  );

  if (!option || !data) {
    return (
      <div className="page-top-offset">
        <section className="section">
          <div className="container deco-empty">
            <h1 className="display-title">Decoration not found</h1>
            <Link to="/decoration-board" className="btn-plum">
              Back to Decoration Board
            </Link>
          </div>
        </section>
      </div>
    );
  }

  if (!user) return <Navigate to="/auth" replace />;

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setError("");

    const check = validateDecorationBooking({
      ...form,
      guestCount: Number(form.guestCount),
      decorationId: option.id,
      decorationName: `${data.category} Decor — ${data.budgetLabel} Budget`,
      category: data.category,
      budgetLevel: option.budgetLevel,
      estimatedPrice: option.estimatedPrice
    });

    if (!check.ok) {
      setError(check.error);
      return;
    }

    try {
      setSubmitting(true);
      const created = await createDecorationBooking({ user, booking: check.value });
      setBooking(created);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(err.message || "Could not submit your booking. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  /* ── Success state ─────────────────────────────────────────── */
  if (booking) {
    return (
      <div className="page-top-offset">
        <section className="section">
          <div className="container deco-success">
            <span className="deco-success-icon">
              <CheckCircle2 size={34} />
            </span>
            <span className="section-label">✦ Booking Submitted</span>
            <h1 className="display-title">Your decoration request is in</h1>
            <p>
              We've saved your <strong>{booking.decorationName}</strong> request
              for <strong>{booking.eventDate}</strong> in{" "}
              <strong>{booking.eventLocation}</strong>. The HAPPEN team will
              review it — nothing is confirmed until an admin approves it.
            </p>
            <div className="deco-success-actions">
              <Link to="/dashboard" className="btn-plum">
                View in Dashboard
              </Link>
              <Link to="/decoration-board" className="btn-outline">
                Browse more decorations
              </Link>
            </div>
          </div>
        </section>
      </div>
    );
  }

  /* ── Form ──────────────────────────────────────────────────── */
  return (
    <div className="page-top-offset">
      <section className="section">
        <div className="container">
          <Link to={`/decoration-board/${option.id}`} className="deco-back-link">
            <ArrowLeft size={15} /> Back to details
          </Link>

          <div className="deco-booking-layout">
            <div className="deco-booking-form-wrap">
              <span className="section-label">✦ Decoration Booking</span>
              <h1 className="display-title">Book this decoration</h1>
              <p className="deco-booking-intro">
                Decoration only — this reserves styling and décor, not an event
                package. Your request stays <strong>pending</strong> until a
                HAPPEN admin approves it.
              </p>

              <form className="deco-form" onSubmit={handleSubmit} noValidate>
                <div className="deco-form-row">
                  <label>
                    Full name
                    <input
                      className="input"
                      type="text"
                      autoComplete="name"
                      value={form.customerName}
                      onChange={set("customerName")}
                      required
                    />
                  </label>
                  <label>
                    Email
                    <input
                      className="input"
                      type="email"
                      autoComplete="email"
                      value={form.customerEmail}
                      onChange={set("customerEmail")}
                      required
                    />
                  </label>
                </div>

                <div className="deco-form-row">
                  <label>
                    Phone number
                    <input
                      className="input"
                      type="tel"
                      autoComplete="tel"
                      placeholder="e.g. 98765 43210"
                      value={form.customerPhone}
                      onChange={set("customerPhone")}
                      required
                    />
                  </label>
                  <label>
                    Event date
                    <input
                      className="input"
                      type="date"
                      min={todayISO()}
                      value={form.eventDate}
                      onChange={set("eventDate")}
                      required
                    />
                  </label>
                </div>

                <div className="deco-form-row">
                  <label>
                    Event location
                    <input
                      className="input"
                      type="text"
                      placeholder="Venue / area / city"
                      value={form.eventLocation}
                      onChange={set("eventLocation")}
                      required
                    />
                  </label>
                  <label>
                    Guest count
                    <input
                      className="input"
                      type="number"
                      min="1"
                      inputMode="numeric"
                      placeholder="e.g. 120"
                      value={form.guestCount}
                      onChange={set("guestCount")}
                      required
                    />
                  </label>
                </div>

                <label>
                  Additional requirements
                  <textarea
                    className="textarea"
                    rows={4}
                    maxLength={600}
                    placeholder="Colour theme, timing constraints, access details…"
                    value={form.additionalRequirements}
                    onChange={set("additionalRequirements")}
                  />
                </label>

                {/* Read-only selection summary */}
                <div className="deco-selection-summary">
                  <img src={data.image} alt="" aria-hidden="true" />
                  <div>
                    <strong>{data.category} Decor</strong>
                    <span>
                      {budgetLabel(option.budgetLevel)} budget ·{" "}
                      {formatINR(option.estimatedPrice)} starting estimate
                    </span>
                  </div>
                </div>

                {error && (
                  <p className="deco-form-error" role="alert">
                    {error}
                  </p>
                )}

                <button type="submit" className="btn-plum" disabled={submitting}>
                  <CalendarDays size={16} />
                  {submitting ? "Submitting…" : "Submit Decoration Booking"}
                </button>

                <p className="deco-form-fineprint">
                  Saved with your account UID as <em>pending</em>. You'll see the
                  status update here and in your dashboard once our team
                  approves or declines it.
                </p>
              </form>
            </div>

            {/* ── Side summary ────────────────────────────────── */}
            <aside className="deco-booking-summary card">
              <img
                className="deco-summary-img"
                src={data.image}
                alt={`${data.category} decoration`}
              />
              <div className="deco-summary-body">
                <span className="deco-card-category">{data.category}</span>
                <h3>{data.category} Decor</h3>
                <p>{data.description}</p>
                <div className="deco-card-price">
                  <strong>{formatINR(option.estimatedPrice)}</strong>
                  <span>starting estimate</span>
                </div>
                <ul className="deco-includes">
                  {(data.includes || []).slice(0, 4).map((item) => (
                    <li key={item}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
