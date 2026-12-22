
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import { useEventPlanner } from "../hooks/useEventPlanner";
import { useEventPlans } from "../context/EventPlansContext";
import { useAuth } from "../context/AuthContext";

import {
  PLANNER_EVENT_TYPES,
  DECORATION_OPTIONS,
  ADDITIONAL_SERVICES
} from "../data/services";

import { VENUE_TYPES } from "../data/venues";
import { CATERING_MENUS } from "../data/catering";
import { formatINR } from "../utils/formatCurrency";
import cloudscapeImg from "../assets/cloudscape-realm.jpg";

export default function PlanEvent() {
  const formRef = useRef(null);

  const [submitting, setSubmitting] = useState(false);
  const [submittedRequest, setSubmittedRequest] = useState(null);
  const [submitError, setSubmitError] = useState("");

  const { addPlan } = useEventPlans();
  const { user } = useAuth();

  const {
    plan,
    estimate,
    generatedPlan,
    updateField,
    toggleService,
    generatePlan,
    editRequirements,
    resetForm
  } = useEventPlanner();

  // ── Inspiration Board brief hand-off ────────────────────────────
  // MoodboardDetails navigates here with `state.inspirationBrief`; we
  // prefill the planner once so the customer still reviews everything in
  // the normal flow (submission stays a single addPlan path).
  const location = useLocation();
  const inspirationBrief = location.state?.inspirationBrief || null;
  const [briefApplied, setBriefApplied] = useState(false);
  const [briefDismissed, setBriefDismissed] = useState(false);

  useEffect(() => {
    if (!inspirationBrief || briefApplied) return;
    setBriefApplied(true);

    const brief = inspirationBrief;
    if (brief.eventType) updateField("eventType", brief.eventType);
    if (brief.boardName) updateField("eventName", brief.boardName);
    if (brief.date) updateField("date", brief.date);
    if (brief.location) updateField("location", brief.location);
    if (brief.guests) updateField("guests", Number(brief.guests));

    if (brief.budget) {
      const max = Number(brief.budget) || 0;
      updateField("maxBudget", max);
      updateField("minBudget", Math.max(1000, Math.round((max * 0.7) / 1000) * 1000));
    }

    const palette = Array.isArray(brief.palette) && brief.palette.length
      ? `\nColour palette: ${brief.palette.join(", ")}`
      : "";
    const requirements = [
      brief.specialRequirements ? `Special requirements: ${brief.specialRequirements}` : "",
      brief.notes ? `Moodboard notes: ${brief.notes}` : "",
      palette.trim()
    ]
      .filter(Boolean)
      .join("\n");

    if (requirements) updateField("customRequirements", requirements);

    // Bring the prefilled form into view.
    const timer = setTimeout(() => scrollToForm(), 350);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inspirationBrief, briefApplied]);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  };

  // Submit generated custom event plan to Firebase.
  const handleSendRequest = async () => {
    if (!user?.id) {
      setSubmitError(
        "Please log in before submitting your event request."
      );
      return;
    }

    if (!generatedPlan || submitting || submittedRequest) {
      return;
    }

    try {
      setSubmitting(true);
      setSubmitError("");

      const eventName =
        generatedPlan.eventName ||
        `${generatedPlan.eventType} Celebration`;

      const eventEstimate = generatedPlan.estimate || {};

      const request = await addPlan({
        requestType: "custom",

        eventTitle: eventName,
        category: generatedPlan.eventType,

        event: {
          title: eventName,
          category: generatedPlan.eventType,
          location: generatedPlan.location || "",
          displayDate: generatedPlan.date || "TBD",
          description: generatedPlan.customRequirements || "",
          startTime: generatedPlan.startTime || "",
          endTime: generatedPlan.endTime || ""
        },

        eventType: generatedPlan.eventType || "",
        eventName: generatedPlan.eventName || "",
        date: generatedPlan.date || "",
        startTime: generatedPlan.startTime || "",
        endTime: generatedPlan.endTime || "",

        location: generatedPlan.location || "",
        guests: Number(generatedPlan.guests) || 0,

        venueSetting: generatedPlan.venueSetting || "",
        venueType: generatedPlan.venueType || "",
        venueBudget: Number(generatedPlan.venueBudget) || 0,
        venueLocation: generatedPlan.venueLocation || "",

        menuType: generatedPlan.menuType || "",
        cateringPerPerson:
          Number(generatedPlan.cateringPerPerson) || 0,

        decorationTier: generatedPlan.decorationTier || "",

        services: Array.isArray(generatedPlan.services)
          ? generatedPlan.services
          : [],

        customRequirements:
          generatedPlan.customRequirements || "",

        // Link this request back to the inspiration moodboard it came from
        // (rendered in the admin request detail view).
        ...(inspirationBrief
          ? {
              moodboardRef: {
                boardId: inspirationBrief.boardId || "",
                boardName: inspirationBrief.boardName || "",
                imageCount: Number(inspirationBrief.imageCount) || 0,
                palette: Array.isArray(inspirationBrief.palette)
                  ? inspirationBrief.palette.slice(0, 8)
                  : [],
                generatedAt: inspirationBrief.generatedAt || ""
              }
            }
          : {}),

        estimate: {
          venue: Number(eventEstimate.venue) || 0,
          catering: Number(eventEstimate.catering) || 0,
          decoration: Number(eventEstimate.decoration) || 0,
          services: Number(eventEstimate.services) || 0,
          other: Number(eventEstimate.other) || 0,
          taxes: Number(eventEstimate.taxes) || 0,
          total: Number(eventEstimate.total) || 0,
          perGuest: Number(eventEstimate.perGuest) || 0,
          guests: Number(eventEstimate.guests) || 0
        }
      });

      setSubmittedRequest(request.id);

    } catch (error) {
      console.error("Request submission failed:", error);

      setSubmitError(
        error.message ||
        "Unable to send your request. Please try again."
      );

    } finally {
      setSubmitting(false);
    }
  };

  // Reset both planner and submission state.
  const handleReset = () => {
    setSubmittedRequest(null);
    setSubmitError("");
    resetForm();
  };

  // GENERATED EVENT PLAN SCREEN
  if (generatedPlan) {
    return (
      <div className="page-top-offset">

        <div className="inner-hero-banner">
          <div
            className="container"
            style={{
              maxWidth: 860,
              position: "relative",
              zIndex: 2
            }}
          >
            <span className="section-label">
              ✦ Demo Event Plan Generated
            </span>

            <h1
              className="display-title"
              style={{ marginBottom: 12 }}
            >
              {generatedPlan.eventName ||
                `${generatedPlan.eventType} Celebration`}
            </h1>

            <p style={{ color: "rgba(255,255,255,0.88)" }}>
              Structured event summary generated at{" "}
              {generatedPlan.generatedAt}.
            </p>
          </div>
        </div>

        <section className="section">
          <div
            className="container"
            style={{ maxWidth: 860 }}
          >

            {/* SELECTED REQUIREMENTS */}
            <div
              className="card"
              style={{
                marginBottom: 24,
                background: "var(--pastel-blush)"
              }}
            >
              <h2
                className="section-title"
                style={{ fontSize: 32, marginBottom: 14 }}
              >
                Your Selected Requirements
              </h2>

              <p>
                <strong>Event Type:</strong>{" "}
                {generatedPlan.eventType}
              </p>

              <p>
                <strong>Date &amp; Time:</strong>{" "}
                {generatedPlan.date || "TBD"} (
                {generatedPlan.startTime} – {generatedPlan.endTime})
              </p>

              <p>
                <strong>Location:</strong>{" "}
                {generatedPlan.location}
              </p>

              <p>
                <strong>Guests:</strong>{" "}
                {generatedPlan.guests}
              </p>

              <p>
                <strong>Venue Preference:</strong>{" "}
                {generatedPlan.venueSetting} ·{" "}
                {generatedPlan.venueType}
              </p>

              <p>
                <strong>Menu Type:</strong>{" "}
                {String(generatedPlan.menuType || "").toUpperCase()} (
                {formatINR(generatedPlan.cateringPerPerson)} / person)
              </p>

              <p>
                <strong>Decoration Tier:</strong>{" "}
                {String(generatedPlan.decorationTier || "").toUpperCase()}
              </p>

              <p>
                <strong>Selected Services:</strong>{" "}
                {generatedPlan.services?.join(", ") || "None"}
              </p>

              {generatedPlan.customRequirements && (
                <p style={{ marginTop: 10 }}>
                  <strong>Vision Notes:</strong>{" "}
                  {generatedPlan.customRequirements}
                </p>
              )}
            </div>

            {/* BUDGET BREAKDOWN */}
            <div
              className="card"
              style={{
                background: "var(--pastel-butter)",
                marginBottom: 28
              }}
            >
              <h2
                className="section-title"
                style={{ fontSize: 32, marginBottom: 14 }}
              >
                Estimated Budget Breakdown
              </h2>

              <p>
                Venue Budget:{" "}
                <strong>
                  {formatINR(generatedPlan.estimate.venue)}
                </strong>
              </p>

              <p>
                Catering ({generatedPlan.estimate.guests} guests):{" "}
                <strong>
                  {formatINR(generatedPlan.estimate.catering)}
                </strong>
              </p>

              <p>
                Decoration:{" "}
                <strong>
                  {formatINR(generatedPlan.estimate.decoration)}
                </strong>
              </p>

              <p>
                Additional Services:{" "}
                <strong>
                  {formatINR(generatedPlan.estimate.services)}
                </strong>
              </p>

              <p>
                Coordination Fee:{" "}
                <strong>
                  {formatINR(generatedPlan.estimate.other)}
                </strong>
              </p>

              <p>
                Taxes (18% GST):{" "}
                <strong>
                  {formatINR(generatedPlan.estimate.taxes)}
                </strong>
              </p>

              <h3
                style={{
                  marginTop: 14,
                  fontFamily: "var(--font-display)",
                  color: "var(--plum-deep)",
                  fontSize: 32,
                  fontWeight: 400
                }}
              >
                Estimated Total:{" "}
                {formatINR(generatedPlan.estimate.total)}
                {" "}(
                {formatINR(generatedPlan.estimate.perGuest)}
                {" "} / guest)
              </h3>
            </div>

            {/* SEND REQUEST TO ADMIN */}
            <div
              className="card"
              style={{
                marginBottom: 24,
                background: "var(--pastel-lavender)"
              }}
            >
              <h2
                className="section-title"
                style={{ fontSize: 28, marginBottom: 10 }}
              >
                Ready to Plan Your Event?
              </h2>

              <p
                style={{
                  color: "var(--ink-muted)",
                  fontSize: 14.5,
                  lineHeight: 1.7,
                  marginBottom: 18
                }}
              >
                Send your event requirements and estimated budget
                to the HAPPEN administration team. They will review
                your request and update its status.
              </p>

              {submittedRequest ? (
                <div
                  style={{
                    background: "var(--pastel-mint)",
                    borderRadius: 14,
                    padding: 20
                  }}
                >
                  <h3
                    style={{
                      color: "#2F4A28",
                      marginBottom: 8
                    }}
                  >
                    ✓ Request Sent Successfully!
                  </h3>

                  <p style={{ fontSize: 14, lineHeight: 1.6 }}>
                    Your custom event request has been submitted
                    to the HAPPEN admin.
                  </p>

                  <p
                    style={{
                      fontSize: 12,
                      marginTop: 10,
                      overflowWrap: "anywhere"
                    }}
                  >
                    Request ID: {submittedRequest}
                  </p>

                  <p style={{ fontSize: 13, marginTop: 8 }}>
                    Your request is now awaiting admin review.
                  </p>
                </div>
              ) : (
                <button
                  type="button"
                  className="btn-plum"
                  style={{
                    width: "100%",
                    padding: 16
                  }}
                  onClick={handleSendRequest}
                  disabled={submitting}
                >
                  {submitting
                    ? "Sending Your Request..."
                    : "Send Request to Admin →"}
                </button>
              )}

              {submitError && (
                <p
                  role="alert"
                  style={{
                    color: "#B42318",
                    marginTop: 12,
                    fontSize: 14
                  }}
                >
                  {submitError}
                </p>
              )}
            </div>

            {/* ACTION BUTTONS */}
            <div
              style={{
                display: "flex",
                gap: 12,
                flexWrap: "wrap"
              }}
            >
              <button
                type="button"
                className="btn-plum"
                onClick={editRequirements}
                disabled={submitting}
              >
                Edit Requirements
              </button>

              <button
                type="button"
                className="btn-outline"
                onClick={handleReset}
                disabled={submitting}
              >
                Reset Form
              </button>

              <Link to="/" className="btn-outline">
                Back to Home
              </Link>
            </div>

          </div>
        </section>
      </div>
    );
  }

  // EVENT PLANNER FORM SCREEN
  return (
    <div className="page-top-offset">

      {/* HERO */}
      <section
        style={{
          position: "relative",
          padding: "clamp(72px, 9vw, 116px) 0",
          backgroundImage: `linear-gradient(180deg, rgba(78,64,96,0.52) 0%, rgba(140,123,153,0.28) 100%), url(${cloudscapeImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center 60%",
          color: "#FFFFFF",
          textAlign: "center"
        }}
      >
        <div
          className="container"
          style={{ maxWidth: 820 }}
        >
          <span
            className="section-label"
            style={{ color: "var(--pastel-mint)" }}
          >
            ✦ Custom Event Planner
          </span>

          <h1
            className="display-title"
            style={{
              marginBottom: 16,
              textShadow: "0 6px 28px rgba(48,30,56,0.3)"
            }}
          >
            Create Beyond Reality
          </h1>

          <p
            style={{
              color: "rgba(255,255,255,0.92)",
              fontSize: 17,
              marginBottom: 28,
              maxWidth: 560,
              marginInline: "auto"
            }}
          >
            Tell us what you're imagining. We'll help you shape
            it into a beautifully planned celebration with live
            cost breakdowns.
          </p>

          <button
            type="button"
            className="btn-glass"
            onClick={scrollToForm}
          >
            Start Planning
          </button>
        </div>
      </section>

      <section className="section" ref={formRef}>
        {inspirationBrief && !briefDismissed && (
          <div className="container" style={{ marginBottom: 26 }}>
            <div
              className="card"
              role="status"
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 14,
                justifyContent: "space-between",
                borderLeft: "4px solid var(--plum)",
                background: "var(--pastel-lavender)"
              }}
            >
              <div>
                <strong style={{ display: "block", marginBottom: 4 }}>
                  Moodboard brief applied — “{inspirationBrief.boardName}”
                </strong>
                <span style={{ fontSize: 14, color: "var(--ink-muted)" }}>
                  Event type, date, location, guests, budget, palette and notes from your
                  inspiration board are prefilled below. Review, adjust anything, then generate
                  your plan as usual.
                </span>
              </div>
              <button
                type="button"
                className="btn-outline slim"
                onClick={() => setBriefDismissed(true)}
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        <div className="container planner-layout">

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 22
            }}
          >

            {/* EVENT TYPE */}
            <div className="card">
              <h2 className="section-title" style={{ fontSize: 30, marginBottom: 14 }}>
                1. Event Type
              </h2>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {PLANNER_EVENT_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    className={`chip ${plan.eventType === type ? "active" : ""}`}
                    onClick={() => updateField("eventType", type)}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* BASIC INFORMATION */}
            <div className="card">
              <h2 className="section-title" style={{ fontSize: 30, marginBottom: 14 }}>
                2. Basic Event Information
              </h2>

              <div className="two-col-grid" style={{ gap: 14 }}>
                <input
                  className="input"
                  placeholder="Event Name"
                  value={plan.eventName}
                  onChange={(e) => updateField("eventName", e.target.value)}
                />

                <input
                  className="input"
                  type="date"
                  value={plan.date}
                  onChange={(e) => updateField("date", e.target.value)}
                />

                <input
                  className="input"
                  type="time"
                  value={plan.startTime}
                  onChange={(e) => updateField("startTime", e.target.value)}
                />

                <input
                  className="input"
                  type="time"
                  value={plan.endTime}
                  onChange={(e) => updateField("endTime", e.target.value)}
                />

                <input
                  className="input"
                  placeholder="City / Location"
                  value={plan.location}
                  onChange={(e) => updateField("location", e.target.value)}
                />

                <input
                  className="input"
                  type="number"
                  min="10"
                  max="1000"
                  value={plan.guests}
                  onChange={(e) => updateField("guests", Number(e.target.value))}
                  placeholder="Guests"
                />
              </div>
            </div>

            {/* VENUE PREFERENCES */}
            <div className="card">
              <h2 className="section-title" style={{ fontSize: 30, marginBottom: 14 }}>
                3. Venue Preferences
              </h2>

              <div className="two-col-grid" style={{ gap: 14 }}>
                <select
                  className="select"
                  value={plan.venueSetting}
                  onChange={(e) => updateField("venueSetting", e.target.value)}
                >
                  <option>Indoor</option>
                  <option>Outdoor</option>
                  <option>Indoor &amp; Outdoor</option>
                </select>

                <select
                  className="select"
                  value={plan.venueType}
                  onChange={(e) => updateField("venueType", e.target.value)}
                >
                  {VENUE_TYPES.map((vt) => (
                    <option key={vt}>{vt}</option>
                  ))}
                </select>

                <input
                  className="input"
                  type="number"
                  value={plan.venueBudget}
                  onChange={(e) => updateField("venueBudget", Number(e.target.value))}
                  placeholder="Venue Budget (₹)"
                />

                <input
                  className="input"
                  placeholder="Preferred area"
                  value={plan.venueLocation}
                  onChange={(e) => updateField("venueLocation", e.target.value)}
                />
              </div>
            </div>

            {/* CATERING */}
            <div className="card">
              <h2 className="section-title" style={{ fontSize: 30, marginBottom: 14 }}>
                4. Food &amp; Catering
              </h2>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {CATERING_MENUS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className={`chip ${plan.menuType === m.id ? "active" : ""}`}
                    onClick={() => {
                      updateField("menuType", m.id);
                      updateField("cateringPerPerson", m.defaultPerPerson);
                    }}
                  >
                    {m.label} ({formatINR(m.defaultPerPerson)}/person)
                  </button>
                ))}
              </div>
            </div>

            {/* DECORATION */}
            <div className="card">
              <h2 className="section-title" style={{ fontSize: 30, marginBottom: 14 }}>
                5. Decoration
              </h2>

              <div className="three-col-grid">
                {DECORATION_OPTIONS.map((d, idx) => {
                  const tones = [
                    "var(--pastel-blush)",
                    "var(--pastel-lime)",
                    "var(--pastel-lavender)"
                  ];

                  const active = plan.decorationTier === d.id;

                  return (
                    <button
                      key={d.id}
                      type="button"
                      className="card"
                      style={{
                        padding: 18,
                        textAlign: "left",
                        cursor: "pointer",
                        background: active
                          ? tones[idx % tones.length]
                          : "var(--canvas)",
                        borderColor: active
                          ? "var(--plum-deep)"
                          : "var(--hairline)",
                        boxShadow: active
                          ? "var(--shadow-hover)"
                          : "none"
                      }}
                      onClick={() => updateField("decorationTier", d.id)}
                    >
                      <div
                        style={{
                          fontFamily: "var(--font-display)",
                          fontSize: 24
                        }}
                      >
                        {d.label}
                      </div>

                      <div
                        style={{
                          color: "var(--plum-deep)",
                          marginBottom: 6
                        }}
                      >
                        {formatINR(d.price)}
                      </div>

                      <p
                        style={{
                          fontSize: 13,
                          color: "rgba(31,28,26,0.72)"
                        }}
                      >
                        {d.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ADDITIONAL SERVICES */}
            <div className="card">
              <h2 className="section-title" style={{ fontSize: 30, marginBottom: 14 }}>
                6. Additional Services
              </h2>

              <div className="two-col-grid" style={{ gap: 12 }}>
                {ADDITIONAL_SERVICES.map((s) => (
                  <label
                    key={s.id}
                    style={{
                      display: "flex",
                      gap: 10,
                      alignItems: "center",
                      cursor: "pointer"
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={plan.services.includes(s.id)}
                      onChange={() => toggleService(s.id)}
                      style={{
                        accentColor: "var(--plum)",
                        width: 16,
                        height: 16
                      }}
                    />

                    <span>
                      {s.label} — <strong>{formatINR(s.price)}</strong>
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* CUSTOM REQUIREMENTS */}
            <div className="card">
              <h2 className="section-title" style={{ fontSize: 30, marginBottom: 14 }}>
                7. Describe Your Vision
              </h2>

              <textarea
                className="textarea"
                rows={4}
                placeholder="Describe the event you have in mind..."
                value={plan.customRequirements}
                onChange={(e) => updateField("customRequirements", e.target.value)}
              />
            </div>

          </div>

          {/* LIVE SUMMARY */}
          <aside
            className="card"
            style={{
              position: "sticky",
              top: 96,
              background: "var(--pastel-lavender)"
            }}
          >
            <span
              className="section-label"
              style={{ color: "var(--plum-deep)" }}
            >
              ✦ Live Planning Summary
            </span>

            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 34,
                fontWeight: 400,
                marginBottom: 12
              }}
            >
              Estimated Budget
            </h3>

            <p style={{ fontSize: 14.5, marginBottom: 4 }}>
              Type: <strong>{plan.eventType}</strong>
            </p>

            <p style={{ fontSize: 14.5, marginBottom: 4 }}>
              Guests: <strong>{estimate.guests}</strong>
            </p>

            <hr
              style={{
                border: "none",
                borderTop: "1px solid rgba(31,28,26,0.14)",
                margin: "14px 0"
              }}
            />

            <p style={{ fontSize: 14.5 }}>
              Venue: <strong>{formatINR(estimate.venue)}</strong>
            </p>

            <p style={{ fontSize: 14.5 }}>
              Catering: <strong>{formatINR(estimate.catering)}</strong>
            </p>

            <p style={{ fontSize: 14.5 }}>
              Decoration: <strong>{formatINR(estimate.decoration)}</strong>
            </p>

            <p style={{ fontSize: 14.5 }}>
              Services: <strong>{formatINR(estimate.services)}</strong>
            </p>

            <p style={{ fontSize: 14.5 }}>
              Coordination Fee: <strong>{formatINR(estimate.other)}</strong>
            </p>

            <p style={{ fontSize: 14.5 }}>
              Taxes (18% GST): <strong>{formatINR(estimate.taxes)}</strong>
            </p>

            <div
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 38,
                color: "var(--plum-deep)",
                margin: "16px 0"
              }}
            >
              <span
                key={estimate.total}
                className="budget-total-pop"
              >
                {formatINR(estimate.total)}
              </span>
            </div>

            <button
              type="button"
              className="btn-plum"
              style={{
                width: "100%",
                marginBottom: 10
              }}
              onClick={generatePlan}
            >
              Generate My Event Plan
            </button>

            <button
              type="button"
              className="btn-outline"
              style={{ width: "100%" }}
              onClick={handleReset}
            >
              Reset Form
            </button>
          </aside>

        </div>
      </section>
    </div>
  );
}
