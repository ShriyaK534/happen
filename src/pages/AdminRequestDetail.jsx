import { useEffect, useMemo, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  X,
  User,
  MapPin,
  CalendarDays,
  Sparkles,
  Building2,
  BellRing,
  Wallet,
  MessageSquare,
  Send,
  ClipboardList,
  Users,
  UtensilsCrossed,
  Palette,
  PartyPopper
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { useEventPlans } from "../context/EventPlansContext";
import { StatusChip, formatTime } from "../components/admin/StatusChip";
import AdminShell from "../components/admin/AdminShell";
import ConfirmDialog from "../components/admin/ConfirmDialog";
import { InlineSpinner, EmptyState } from "../components/admin/AdminUI";
import {
  subscribeToMessages,
  sendRequestMessage
} from "../services/eventRequestService";
import { formatINR } from "../utils/formatCurrency";
import { ADDITIONAL_SERVICES, DECORATION_OPTIONS } from "../data/services";

/* ── Small building blocks ─────────────────────────────────────── */

function DetailRow({ label, value }) {
  if (value === null || value === undefined || value === "" || value === false) {
    return null;
  }

  return (
    <div className="admin-detail-row">
      <div className="admin-detail-label">{label}</div>
      <div className="admin-detail-value">{value}</div>
    </div>
  );
}

function SectionCard({ icon: Icon, title, tone, children, action }) {
  return (
    <div className="card admin-section-card" style={{ background: tone }}>
      <div className="admin-section-card-head">
        <h2>
          <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
          {title}
        </h2>
        {action}
      </div>
      {children}
    </div>
  );
}

/* ── Message thread (Module 6) ─────────────────────────────────── */

function RequestThread({ planId, plan }) {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    setLoading(true);
    const unsubscribe = subscribeToMessages(
      planId,
      (items) => {
        setMessages(items);
        setLoading(false);
      },
      () => {
        setError("Could not load the conversation.");
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [planId]);

  const isAdminSender = user?.isAdmin === true;

  const sender = {
    id: user?.id || "",
    name: user?.name || user?.email || "Guest",
    role: isAdminSender ? "admin" : "customer"
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (sending || !text.trim()) return;

    try {
      setSending(true);
      setError("");
      await sendRequestMessage(planId, { text, sender });
      setText("");
    } catch (err) {
      setError(err.message || "Could not send the message.");
    } finally {
      setSending(false);
    }
  };

  const customerName = plan.customer?.name || plan.customerName || "the customer";

  return (
    <div className="admin-thread">
      <div className="admin-thread-list" aria-live="polite">
        {loading ? (
          <p className="admin-thread-empty">
            <InlineSpinner /> Loading conversation…
          </p>
        ) : messages.length === 0 ? (
          <p className="admin-thread-empty">
            No messages yet. Start the conversation with {customerName} — they
            will see it in their notifications.
          </p>
        ) : (
          messages.map((m) => {
            const fromAdmin = m.senderRole === "admin" || m.senderRole === "organizer";
            const mine = fromAdmin === isAdminSender;

            return (
              <div
                key={m.id}
                className={`admin-bubble ${mine ? "is-mine" : "is-theirs"}`}
              >
                <div className="admin-bubble-head">
                  <strong>{m.senderName || "Guest"}</strong>
                  <span>{fromAdmin ? "Admin" : "Customer"}</span>
                  <time>{formatTime(m.createdAt)}</time>
                </div>
                <p>{m.text}</p>
              </div>
            );
          })
        )}
      </div>

      {error && <p className="admin-form-error">{error}</p>}

      <form className="admin-thread-compose" onSubmit={handleSend}>
        <input
          className="input"
          placeholder={`Write a message about this request…`}
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={2000}
          aria-label="Message"
        />
        <button
          type="submit"
          className="btn-plum"
          disabled={sending || !text.trim()}
        >
          {sending ? <InlineSpinner /> : <Send size={15} />} Send
        </button>
      </form>
    </div>
  );
}

/* ── Budget editor (Module 5) ──────────────────────────────────── */

const quoteField = (value) => (value === "" || value === undefined || value === null ? "" : String(value));

function BudgetSection({ plan }) {
  const { reviseQuotation } = useEventPlans();
  const original = plan.estimate || null;
  const existing = plan.adminQuote || null;

  const [venue, setVenue] = useState(quoteField(existing?.venue ?? original?.venue));
  const [catering, setCatering] = useState(quoteField(existing?.catering ?? original?.catering));
  const [decoration, setDecoration] = useState(quoteField(existing?.decoration ?? original?.decoration));
  const [services, setServices] = useState(quoteField(existing?.services ?? original?.services));
  const [other, setOther] = useState(quoteField(existing?.other ?? original?.other));
  const [taxes, setTaxes] = useState(quoteField(existing?.taxes ?? original?.taxes));
  const [note, setNote] = useState(existing?.note || "");

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [savedAt, setSavedAt] = useState("");

  const num = (v) => (Number.isFinite(Number(v)) && Number(v) >= 0 ? Number(v) : 0);

  const preview = useMemo(() => {
    const base =
      num(venue) + num(catering) + num(decoration) + num(services) + num(other);
    const tax = taxes === "" ? Math.round(base * 0.18) : num(taxes);

    return { base, tax, total: base + tax };
  }, [venue, catering, decoration, services, other, taxes]);

  const handleSave = async () => {
    if (saving) return;

    try {
      setSaving(true);
      setError("");

      await reviseQuotation(plan.id, {
        guests: plan.guests || original?.guests || 0,
        venue,
        catering,
        decoration,
        services,
        other,
        taxes: taxes === "" ? null : taxes,
        note
      });

      setSavedAt(new Date().toLocaleTimeString());
    } catch (err) {
      setError(err.message || "Could not save the quotation.");
    } finally {
      setSaving(false);
    }
  };

  const money = (v) => formatINR(v || 0);

  return (
    <div style={{ display: "grid", gap: 18 }}>
      {/* Customer's original estimate — read only */}
      <div className="admin-quote-panel admin-quote-original">
        <div className="admin-quote-head">
          <h3>Customer&apos;s Original Estimate</h3>
          <span>Read only — never modified</span>
        </div>

        {original ? (
          <div className="admin-quote-grid">
            <div><span>Venue</span><strong>{money(original.venue)}</strong></div>
            <div><span>Catering</span><strong>{money(original.catering)}</strong></div>
            <div><span>Decoration</span><strong>{money(original.decoration)}</strong></div>
            <div><span>Services</span><strong>{money(original.services)}</strong></div>
            <div><span>Coordination</span><strong>{money(original.other)}</strong></div>
            <div><span>Taxes</span><strong>{money(original.taxes)}</strong></div>
            <div className="is-total">
              <span>Estimated total</span>
              <strong>{money(original.total)}</strong>
            </div>
          </div>
        ) : (
          <p className="admin-quote-empty">
            {plan.priceLabel
              ? `This package request shows a package price of ${plan.priceLabel} — no separate cost breakdown was provided.`
              : "The customer did not submit a cost breakdown for this request."}
          </p>
        )}
      </div>

      {/* Admin revised quotation */}
      <div className="admin-quote-panel admin-quote-revised">
        <div className="admin-quote-head">
          <h3>Revised Quotation</h3>
          <span>Visible to the customer</span>
        </div>

        <div className="admin-quote-form">
          <label>
            Venue cost (₹)
            <input
              className="input"
              type="number"
              min="0"
              value={venue}
              onChange={(e) => setVenue(e.target.value)}
            />
          </label>
          <label>
            Catering cost (₹)
            <input
              className="input"
              type="number"
              min="0"
              value={catering}
              onChange={(e) => setCatering(e.target.value)}
            />
          </label>
          <label>
            Decoration cost (₹)
            <input
              className="input"
              type="number"
              min="0"
              value={decoration}
              onChange={(e) => setDecoration(e.target.value)}
            />
          </label>
          <label>
            Additional services (₹)
            <input
              className="input"
              type="number"
              min="0"
              value={services}
              onChange={(e) => setServices(e.target.value)}
            />
          </label>
          <label>
            Extra charges (₹)
            <input
              className="input"
              type="number"
              min="0"
              value={other}
              onChange={(e) => setOther(e.target.value)}
            />
          </label>
          <label>
            Taxes (₹) — blank = 18% GST
            <input
              className="input"
              type="number"
              min="0"
              value={taxes}
              placeholder={String(preview.tax)}
              onChange={(e) => setTaxes(e.target.value)}
            />
          </label>
        </div>

        <label className="admin-quote-note">
          Admin note explaining the changes
          <textarea
            className="textarea"
            rows={3}
            maxLength={600}
            placeholder="e.g. Venue upgraded to the rooftop hall; catering raised to the premium menu…"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </label>

        <div className="admin-quote-summary">
          <div>
            <span>Subtotal</span>
            <strong>{money(preview.base)}</strong>
          </div>
          <div>
            <span>Taxes</span>
            <strong>{money(preview.tax)}</strong>
          </div>
          <div className="is-total">
            <span>Revised total</span>
            <strong>{money(preview.total)}</strong>
          </div>
          {original?.total > 0 && (
            <div
              className={`admin-quote-diff ${
                preview.total >= original.total ? "is-up" : "is-down"
              }`}
            >
              <span>vs original</span>
              <strong>
                {preview.total >= original.total ? "+" : "−"}
                {money(Math.abs(preview.total - original.total))}
              </strong>
            </div>
          )}
        </div>

        {error && <p className="admin-form-error">{error}</p>}
        {savedAt && !error && (
          <p className="admin-form-success">Quotation saved at {savedAt}.</p>
        )}

        <button
          type="button"
          className="btn-plum"
          onClick={handleSave}
          disabled={saving}
        >
          {saving ? <InlineSpinner /> : <Wallet size={15} />} Save Revised Quotation
        </button>

        {existing && (
          <p className="admin-quote-stamp">
            Last revised {formatTime(plan.adminQuoteAt || existing.revisedAt)}
            {existing.revisedBy ? ` by ${existing.revisedBy}` : ""}
          </p>
        )}
      </div>
    </div>
  );
}

/* ── Page ──────────────────────────────────────────────────────── */

export default function AdminRequestDetail() {
  const { planId } = useParams();
  const { plans, plansLoading, decidePlan, askForModification } = useEventPlans();
  const navigate = useNavigate();

  const [dialog, setDialog] = useState(null); // 'accept' | 'reject' | 'modify'
  const [modNote, setModNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [actionError, setActionError] = useState("");

  const plan = plans.find((p) => p.id === planId);

  const closeDialog = () => {
    if (busy) return;
    setDialog(null);
    setActionError("");
    setModNote("");
  };

  const runAction = async (fn) => {
    if (busy) return;

    try {
      setBusy(true);
      setActionError("");
      await fn();
      setDialog(null);
      setModNote("");
    } catch (err) {
      setActionError(err.message || "The action failed. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  if (plansLoading && !plan) {
    return (
      <AdminShell title="Request" subtitle="Loading…">
        <div className="admin-detail-loading">Loading request…</div>
      </AdminShell>
    );
  }

  if (!plan) {
    return (
      <AdminShell title="Request" subtitle="Not found">
        <EmptyState icon={ClipboardList} title="Request not found">
          This request may have been cleared from Firestore.
        </EmptyState>
        <div style={{ marginTop: 18 }}>
          <Link to="/admin" className="btn-plum">
            Back to Dashboard
          </Link>
        </div>
      </AdminShell>
    );
  }

  const customer = plan.customer || {
    name: plan.customerName || "Guest",
    email: plan.customerEmail || "",
    role: "guest"
  };
  const ev = plan.event || {};
  const title = ev.title || plan.eventTitle || plan.eventName || "Event request";
  const category = ev.category || plan.category || plan.eventType || "";
  const organizer = ev.organizer || plan.organizer || "";
  const priceLabel = ev.priceLabel || plan.priceLabel || "";
  const status = plan.status || "pending";

  const decoration = DECORATION_OPTIONS.find((d) => d.id === plan.decorationTier);
  const selectedServices = Array.isArray(plan.services) ? plan.services : [];
  const serviceLabels = selectedServices.map((id) => {
    const known = ADDITIONAL_SERVICES.find((s) => s.id === id);
    return known ? `${known.label} (${formatINR(known.price)})` : id;
  });

  const isCustomRequest = plan.requestType === "custom" || !!plan.estimate;

  return (
    <AdminShell title="Request Detail" subtitle={title}>
      <Link to="/admin/requests" className="back-link">
        <ArrowLeft size={15} /> Back to Requests
      </Link>

      {/* ── Header ─────────────────────────────────────────── */}
      <div className="admin-detail-head">
        <div>
          <span className="section-label">✦ Event Request</span>
          <h1>{title}</h1>
          <p>
            {category}
            {priceLabel ? ` · ${priceLabel}` : ""} · Submitted{" "}
            {formatTime(plan.createdAt)}
            {plan.decidedAt ? ` · Updated ${formatTime(plan.decidedAt)}` : ""}
          </p>
        </div>
        <StatusChip status={status} />
      </div>

      {actionError && (
        <div className="card admin-form-error" role="alert" style={{ marginBottom: 16 }}>
          {actionError}
        </div>
      )}

      {status === "changes_requested" && plan.modificationRequest && (
        <div className="card admin-modification-banner">
          <ClipboardList size={17} aria-hidden="true" />
          <div>
            <strong>Changes requested from the customer</strong>
            <p>{plan.modificationRequest.note}</p>
            <span>
              {formatTime(
                plan.modificationRequest.requestedAt?.toMillis
                  ? plan.modificationRequest.requestedAt.toMillis()
                  : plan.modificationRequest.requestedAt
              ) || formatTime(plan.decidedAt)}
            </span>
          </div>
        </div>
      )}

      {/* ── Details grid ──────────────────────────────────── */}
      <div className="admin-detail-grid">
        <SectionCard icon={User} title="Customer Details" tone="var(--pastel-lavender)">
          <DetailRow label="Name" value={customer.name} />
          <DetailRow label="Email" value={customer.email || "Not signed in (guest)"} />
          <DetailRow
            label="Account Type"
            value={
              customer.role && customer.role !== "guest"
                ? customer.role === "admin" || customer.role === "organizer"
                  ? "Admin"
                  : "Customer"
                : "Guest"
            }
          />
          <DetailRow label="Customer ID" value={customer.id || plan.customerId || "—"} />
          <DetailRow label="Submitted" value={formatTime(plan.createdAt)} />
          <DetailRow label="Request ID" value={plan.id} />
          <div className="admin-customer-note">
            <BellRing size={13} aria-hidden="true" />
            {status === "pending"
              ? "Customer is waiting for your response."
              : "The customer sees this status in their notifications."}
          </div>
        </SectionCard>

        <SectionCard icon={Sparkles} title="Event & Requirements" tone="var(--pastel-peach)">
          <DetailRow label="Event" value={title} />
          <DetailRow label="Category" value={category} />
          <DetailRow label="Event Date" value={plan.date || ev.displayDate} />
          <DetailRow
            label="Time"
            value={
              plan.startTime && plan.endTime
                ? `${plan.startTime} – ${plan.endTime}`
                : plan.startTime || plan.endTime || ""
            }
          />
          <DetailRow
            label="Guests"
            value={plan.guests || plan.estimate?.guests || ""}
          />
          <DetailRow label="Location" value={plan.location || ev.location} />
          <DetailRow label="Package Price" value={priceLabel} />
          <DetailRow label="Organizer" value={organizer} />
          {!isCustomRequest && (
            <>
              <DetailRow label="Venue" value={ev.venue?.name} />
              <DetailRow label="Address" value={ev.venue?.address} />
              <DetailRow label="Theme" value={ev.theme?.name} />
            </>
          )}
          {ev.description && (
            <div className="admin-detail-row">
              <div className="admin-detail-label">Description</div>
              <div className="admin-detail-value">{ev.description}</div>
            </div>
          )}
        </SectionCard>

        <SectionCard icon={Building2} title="Venue Requirements" tone="var(--pastel-sky)">
          <DetailRow label="Venue Setting" value={plan.venueSetting} />
          <DetailRow label="Venue Type" value={plan.venueType} />
          <DetailRow
            label="Venue Budget"
            value={plan.venueBudget ? formatINR(plan.venueBudget) : ""}
          />
          <DetailRow label="Preferred Area" value={plan.venueLocation} />
          <DetailRow label="City" value={plan.location} />
          {!plan.venueSetting && !plan.venueType && !plan.venueBudget && (
            <p className="admin-detail-empty">
              No venue preferences were captured for this request.
            </p>
          )}
        </SectionCard>

        <SectionCard icon={UtensilsCrossed} title="Catering & Decoration" tone="var(--pastel-mint)">
          <DetailRow label="Menu Type" value={plan.menuType ? plan.menuType.toUpperCase() : ""} />
          <DetailRow
            label="Cost per Person"
            value={plan.cateringPerPerson ? formatINR(plan.cateringPerPerson) : ""}
          />
          <DetailRow
            label="Decoration Tier"
            value={
              decoration
                ? `${decoration.label} — ${formatINR(decoration.price)}`
                : plan.decorationTier
            }
          />
          {decoration && (
            <DetailRow label="Decoration Includes" value={decoration.desc} />
          )}
          {!plan.menuType && !plan.decorationTier && (
            <p className="admin-detail-empty">
              This package request did not include catering or decoration
              preferences.
            </p>
          )}
        </SectionCard>

        <SectionCard icon={PartyPopper} title="Additional Services" tone="var(--pastel-butter)">
          {serviceLabels.length > 0 ? (
            <ul className="admin-service-list">
              {serviceLabels.map((label) => (
                <li key={label}>{label}</li>
              ))}
            </ul>
          ) : (
            <p className="admin-detail-empty">No additional services selected.</p>
          )}
          {selectedServices.length > 0 && plan.estimate?.services > 0 && (
            <DetailRow
              label="Services Total"
              value={formatINR(plan.estimate.services)}
            />
          )}
        </SectionCard>

        <SectionCard icon={MapPin} title="Special Instructions" tone="var(--pastel-lilac)">
          <p className="admin-instructions">
            {plan.customRequirements ||
              ev.description ||
              "The customer left no special instructions."}
          </p>
          {ev.id || plan.eventId ? (
            <div style={{ marginTop: 14 }}>
              <Link
                to={`/events/${ev.id || plan.eventId}`}
                className="btn-outline"
                style={{ fontSize: 13, padding: "9px 16px" }}
              >
                <CalendarDays size={14} /> Open Event Page
              </Link>
            </div>
          ) : null}
        </SectionCard>
      </div>

      {/* ── Budget (Module 5) ──────────────────────────────── */}
      <div className="admin-section-head">
        <span className="section-label">✦ Budget Review</span>
      </div>
      <div className="card admin-budget-wrap">
        <BudgetSection key={plan.id} plan={plan} />
      </div>

      {/* ── Messages (Module 6) ────────────────────────────── */}
      <div className="admin-section-head">
        <span className="section-label">✦ Request Conversation</span>
      </div>
      <div className="card admin-thread-card">
        <div className="admin-section-card-head">
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 400, display: "flex", alignItems: "center", gap: 10 }}>
            <MessageSquare size={18} strokeWidth={1.7} aria-hidden="true" />
            Messages with {customer.name || "the customer"}
          </h2>
        </div>
        <RequestThread key={plan.id} planId={plan.id} plan={plan} />
      </div>

      {/* ── Decision ───────────────────────────────────────── */}
      <div className="admin-section-head">
        <span className="section-label">✦ Your Decision</span>
      </div>
      <div className="card admin-decision-card">
        <p>
          Accepting or rejecting notifies the customer immediately — they see
          the status in their notifications. You can also ask the customer to
          modify their requirements.
        </p>

        <div className="admin-decision-actions">
          <button
            type="button"
            className="btn-plum"
            onClick={() => setDialog("accept")}
            disabled={status === "accepted" || busy}
            style={{
              background: status === "accepted" ? "#3F5A34" : undefined
            }}
          >
            <Check size={15} /> {status === "accepted" ? "Accepted ✓" : "Accept Request"}
          </button>

          <button
            type="button"
            className="btn-outline admin-btn-danger"
            onClick={() => setDialog("reject")}
            disabled={status === "rejected" || busy}
          >
            <X size={15} /> {status === "rejected" ? "Rejected ✕" : "Reject Request"}
          </button>

          <button
            type="button"
            className="btn-outline"
            onClick={() => setDialog("modify")}
            disabled={status === "changes_requested" || busy}
          >
            <ClipboardList size={15} /> Request Changes
          </button>

          {status !== "pending" && (
            <button
              type="button"
              className="btn-outline"
              onClick={() => runAction(() => decidePlan(plan.id, "pending"))}
              disabled={busy}
            >
              {busy ? <InlineSpinner /> : null} Reset to pending
            </button>
          )}
        </div>

        {status !== "pending" && (
          <p className="admin-decision-stamp">
            Status: <strong>{status.replace("_", " ")}</strong> ·{" "}
            {formatTime(plan.decidedAt)}
          </p>
        )}
      </div>

      <div style={{ marginTop: 22 }}>
        <button type="button" className="btn-outline" onClick={() => navigate("/admin/requests")}>
          <Users size={15} /> Back to all requests
        </button>
      </div>

      {/* ── Dialogs ────────────────────────────────────────── */}
      <ConfirmDialog
        open={dialog === "accept"}
        title="Accept this request?"
        message={`${title} will be marked as accepted and ${customer.name || "the customer"} will see the status immediately.`}
        confirmLabel="Accept Request"
        loading={busy}
        onCancel={closeDialog}
        onConfirm={() => runAction(() => decidePlan(plan.id, "accepted"))}
      />

      <ConfirmDialog
        open={dialog === "reject"}
        title="Reject this request?"
        message={`${title} will be marked as rejected. ${customer.name || "The customer"} will be notified and can still send you a message.`}
        confirmLabel="Reject Request"
        tone="danger"
        loading={busy}
        onCancel={closeDialog}
        onConfirm={() => runAction(() => decidePlan(plan.id, "rejected"))}
      />

      <ConfirmDialog
        open={dialog === "modify"}
        title="Request modifications"
        message="Tell the customer what needs to change. The status becomes “Changes requested” and they will be notified."
        confirmLabel="Send Request"
        loading={busy}
        onCancel={closeDialog}
        onConfirm={() =>
          runAction(() => askForModification(plan.id, modNote))
        }
      >
        <label className="admin-dialog-field">
          What should the customer modify?
          <textarea
            className="textarea"
            rows={4}
            maxLength={600}
            placeholder="e.g. Please increase the guest count to 250 and confirm the rooftop venue availability."
            value={modNote}
            onChange={(e) => setModNote(e.target.value)}
          />
        </label>
        {actionError && dialog === "modify" && (
          <p className="admin-form-error">{actionError}</p>
        )}
      </ConfirmDialog>
    </AdminShell>
  );
}
