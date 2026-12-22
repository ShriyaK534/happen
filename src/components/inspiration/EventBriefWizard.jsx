import { useMemo, useState } from "react";
import { X, Sparkles, ArrowRight, ArrowLeft, CalendarDays, MapPin, Users, Wallet, Check, AlertCircle } from "lucide-react";

import { PLANNER_EVENT_TYPES } from "../../data/services";
import InspirationImage from "./InspirationImage";

/** Board event types -> the planner's own event type values. */
const boardTypeToPlanner = (boardType) => {
  const map = {
    Weddings: "Wedding",
    Birthdays: "Birthday",
    Engagements: "Engagement",
    Anniversaries: "Anniversary",
    "Corporate Events": "Corporate Event",
    "College Events": "College Festival",
    "Private Parties": "Private Party",
    "Baby Shows": "Other",
    "Farewell Parties": "Other",
    Festivals: "Other"
  };
  return map[boardType] || "Other";
};

/**
 * "Turn Inspiration Into Event Plan" — a short wizard that collects the
 * event essentials, generates a structured brief the customer reviews and
 * edits, then hands it to the existing Plan an Event flow (single
 * submission path via addPlan).
 */
export default function EventBriefWizard({ board, items, onClose, onContinue }) {
  const [step, setStep] = useState(1);
  const [busy, setBusy] = useState(false);

  const [form, setForm] = useState(() => ({
    eventType: boardTypeToPlanner(board?.eventType),
    date: "",
    location: "",
    guests: 100,
    budget: 150000,
    specialRequirements: ""
  }));

  const [errors, setErrors] = useState({});

  const palette = useMemo(() => {
    const fromBoard = (board?.palettes || [])[0]?.colors;
    if (fromBoard?.length) return fromBoard;
    const fromItems = items.flatMap((i) => i.palette || []).slice(0, 5);
    return fromItems;
  }, [board, items]);

  const set = (patch) => setForm((prev) => ({ ...prev, ...patch }));

  const validate = () => {
    const next = {};
    if (!PLANNER_EVENT_TYPES.includes(form.eventType)) next.eventType = "Choose an event type.";
    if (!form.date) next.date = "Pick your event date.";
    else if (new Date(form.date) < new Date(new Date().toDateString())) next.date = "The date cannot be in the past.";
    if (!form.location.trim()) next.location = "Tell us where the event happens.";
    if (!Number(form.guests) || Number(form.guests) < 1) next.guests = "Guest count must be at least 1.";
    if (!Number(form.budget) || Number(form.budget) < 1000) next.budget = "Budget must be at least ₹1,000.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const generate = (e) => {
    e?.preventDefault();
    if (!validate()) return;
    setStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const continueToPlanner = async () => {
    if (busy) return;
    try {
      setBusy(true);
      await onContinue({
        boardId: board.id,
        boardName: board.name,
        eventType: form.eventType,
        date: form.date,
        location: form.location.trim(),
        guests: Number(form.guests),
        budget: Number(form.budget),
        specialRequirements: form.specialRequirements.trim(),
        imageCount: items.length,
        imageTitles: items.slice(0, 12).map((i) => i.title),
        palette,
        notes: board.notes || "",
        generatedAt: new Date().toISOString()
      });
    } finally {
      setBusy(false);
    }
  };

  const input = (key, placeholder, type = "text") => (
    <label className="insp-field">
      <span>{placeholder} *</span>
      <input
        className="input"
        type={type}
        value={form[key]}
        onChange={(e) => set({ [key]: e.target.value })}
        placeholder={placeholder}
      />
      {errors[key] && <em className="insp-field-error">{errors[key]}</em>}
    </label>
  );

  return (
    <div className="insp-modal-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose?.()}>
      <div className="insp-brief card" role="dialog" aria-modal="true" aria-label="Turn inspiration into event plan">
        <button type="button" className="insp-modal-close" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>

        <span className="section-label">✦ Step {step} of 2</span>
        <h2 className="insp-modal-title">
          {step === 1 ? "Turn Inspiration Into Event Plan" : "Review your event brief"}
        </h2>
        <p className="insp-modal-sub">
          {step === 1
            ? `We'll carry your ${items.length} saved image${items.length === 1 ? "" : "s"}, palette and notes from “${board?.name}” into the planner.`
            : "Check the generated brief — edit anything before it reaches the planner."}
        </p>

        {step === 1 ? (
          <form onSubmit={generate} className="insp-brief-form">
            <div className="insp-brief-source">
              <div className="insp-brief-thumbs">
                {items.slice(0, 4).map((i) => (
                  <InspirationImage key={i.id} src={i.imageUrl} alt={i.title} />
                ))}
                {items.length > 4 && <span className="insp-brief-more">+{items.length - 4}</span>}
              </div>
              <div className="insp-brief-palette">
                {palette.length ? palette.map((c) => <i key={c} style={{ background: c }} />) : <small>No palette yet</small>}
              </div>
            </div>

            <div className="insp-brief-grid">
              <label className="insp-field">
                <span>Event type *</span>
                <select
                  className="select"
                  value={form.eventType}
                  onChange={(e) => set({ eventType: e.target.value })}
                >
                  {PLANNER_EVENT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
                {errors.eventType && <em className="insp-field-error">{errors.eventType}</em>}
              </label>

              <label className="insp-field">
                <span><CalendarDays size={12} /> Event date *</span>
                <input
                  className="input"
                  type="date"
                  value={form.date}
                  onChange={(e) => set({ date: e.target.value })}
                />
                {errors.date && <em className="insp-field-error">{errors.date}</em>}
              </label>

              <label className="insp-field">
                <span><MapPin size={12} /> Location *</span>
                <input
                  className="input"
                  value={form.location}
                  onChange={(e) => set({ location: e.target.value })}
                  placeholder="City or venue"
                />
                {errors.location && <em className="insp-field-error">{errors.location}</em>}
              </label>

              <label className="insp-field">
                <span><Users size={12} /> Guest count *</span>
                <input
                  className="input"
                  type="number"
                  min={1}
                  value={form.guests}
                  onChange={(e) => set({ guests: e.target.value })}
                />
                {errors.guests && <em className="insp-field-error">{errors.guests}</em>}
              </label>

              <label className="insp-field">
                <span><Wallet size={12} /> Budget (₹) *</span>
                <input
                  className="input"
                  type="number"
                  min={1000}
                  step={1000}
                  value={form.budget}
                  onChange={(e) => set({ budget: e.target.value })}
                />
                {errors.budget && <em className="insp-field-error">{errors.budget}</em>}
              </label>

              <label className="insp-field span-2">
                <span>Special requirements</span>
                <textarea
                  className="textarea"
                  rows={3}
                  maxLength={1200}
                  value={form.specialRequirements}
                  onChange={(e) => set({ specialRequirements: e.target.value })}
                  placeholder="Dietary needs, accessibility, must-have moments…"
                />
              </label>
            </div>

            <p className="insp-brief-note">
              Nothing is submitted yet — you'll review the brief next, then continue into the existing
              Plan an Event flow.
            </p>

            <div className="insp-modal-actions">
              <button type="button" className="btn-outline" onClick={onClose}>Cancel</button>
              <button type="submit" className="btn-plum">
                <Sparkles size={15} /> Generate brief
              </button>
            </div>
          </form>
        ) : (
          <div className="insp-brief-review">
            <div className="insp-brief-summary card">
              <dl>
                <div><dt>Event</dt><dd>{form.eventType} · {board?.name}</dd></div>
                <div><dt>Date</dt><dd>{new Date(form.date).toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" })}</dd></div>
                <div><dt>Location</dt><dd>{form.location}</dd></div>
                <div><dt>Guests</dt><dd>{form.guests}</dd></div>
                <div><dt>Budget</dt><dd>₹{Number(form.budget).toLocaleString("en-IN")}</dd></div>
                <div><dt>Inspiration</dt><dd>{items.length} images · {palette.length} palette colours</dd></div>
              </dl>
            </div>

            {form.specialRequirements && (
              <div className="insp-brief-block">
                <h4>Special requirements</h4>
                <p>{form.specialRequirements}</p>
              </div>
            )}

            {board?.notes && (
              <div className="insp-brief-block">
                <h4>Board notes</h4>
                <p>{board.notes}</p>
              </div>
            )}

            <div className="insp-brief-block">
              <h4>Saved inspirations</h4>
              <ul className="insp-brief-list">
                {items.map((i) => <li key={i.id}>{i.title}</li>)}
                {items.length === 0 && <li className="insp-muted">No images saved yet — you can still continue.</li>}
              </ul>
            </div>

            <p className="insp-brief-note warn">
              <AlertCircle size={13} /> The planner will show an <strong>indicative estimate</strong>,
              not a confirmed quotation — the HAPPEN team reviews every request personally.
            </p>

            <div className="insp-modal-actions">
              <button type="button" className="btn-outline" onClick={() => setStep(1)}>
                <ArrowLeft size={14} /> Edit details
              </button>
              <button type="button" className="btn-plum" onClick={continueToPlanner} disabled={busy}>
                {busy ? "Opening planner…" : <>Continue to Plan an Event <ArrowRight size={15} /></>}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
