import { useMemo, useState } from "react";
import { Download, Minus, Plus, Sparkles } from "lucide-react";
import { DECORATION_OPTIONS, ADDITIONAL_SERVICES } from "../../data/services";
import { CATERING_MENUS } from "../../data/catering";
import { calculatePlanEstimate } from "../../utils/costCalculator";
import { formatINR } from "../../utils/formatCurrency";
import { downloadEventEstimatePdf } from "../../utils/eventPdf";

const clampGuests = (v) => Math.max(10, Math.min(1000, Number(v) || 10));

export default function EventEstimator({ event }) {
  const cfg = event.estimator;
  const initialMenu = CATERING_MENUS.find((m) => m.id === cfg.defaultMenu) || CATERING_MENUS[0];

  const [venueId, setVenueId] = useState(cfg.defaultVenue);
  const [guests, setGuests] = useState(cfg.defaultGuests);
  const [menuId, setMenuId] = useState(initialMenu.id);
  const [perPerson, setPerPerson] = useState(initialMenu.defaultPerPerson);
  const [decorId, setDecorId] = useState("standard");
  const [entIds, setEntIds] = useState([]);
  const [serviceIds, setServiceIds] = useState([]);
  const [otherExp, setOtherExp] = useState(0);

  const venue = cfg.venueOptions.find((v) => v.id === venueId) || cfg.venueOptions[0];
  const menu = CATERING_MENUS.find((m) => m.id === menuId) || initialMenu;
  const decor = DECORATION_OPTIONS.find((d) => d.id === decorId) || DECORATION_OPTIONS[1];

  const entItems = cfg.entertainment.filter((e) => entIds.includes(e.id));
  const svcItems = ADDITIONAL_SERVICES.filter((s) => serviceIds.includes(s.id));
  const entTotal = entItems.reduce((sum, e) => sum + e.price, 0);
  const svcTotal = svcItems.reduce((sum, s) => sum + s.price, 0);
  const other = Math.max(0, Number(otherExp) || 0);

  const estimate = useMemo(
    () =>
      calculatePlanEstimate({
        guests,
        venueBudget: venue.price,
        cateringPerPerson: perPerson,
        decorationCost: decor.price,
        servicesTotal: svcTotal,
        additionalCosts: entTotal + other
      }),
    [guests, venue, perPerson, decor, svcTotal, entTotal, other]
  );

  const toggle = (id, setter) =>
    setter((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const handleDownload = () => {
    downloadEventEstimatePdf({
      event,
      selections: {
        venue: { name: venue.name, price: venue.price },
        guests: estimate.guests,
        catering: { label: menu.label, perPerson },
        decoration: { label: decor.label, price: decor.price },
        entertainment: entItems,
        services: svcItems,
        otherExpenses: other
      },
      estimate
    });
  };

  const summaryRows = [
    { label: `Venue — ${venue.name}`, value: formatINR(estimate.venue) },
    { label: `Catering — ${estimate.guests} × ${formatINR(perPerson)}`, value: formatINR(estimate.catering) },
    { label: `Decoration — ${decor.label}`, value: formatINR(estimate.decoration) },
    ...(entItems.length
      ? [{ label: `Entertainment (${entItems.length})`, value: formatINR(entTotal) }]
      : []),
    ...(svcItems.length
      ? [{ label: `Services (${svcItems.length})`, value: formatINR(svcTotal) }]
      : []),
    ...(other > 0 ? [{ label: "Other expenses", value: formatINR(other) }] : []),
    { label: "Coordination fee", value: formatINR(estimate.other) },
    { label: "Taxes (18% GST)", value: formatINR(estimate.taxes) }
  ];

  const sectionCard = (num, title, children) => (
    <div className="card">
      <h3 className="section-title" style={{ fontSize: 26, marginBottom: 14 }}>
        {num}. {title}
      </h3>
      {children}
    </div>
  );

  const checkRow = (checked, onChange, label, price, key) => (
    <label
      key={key}
      style={{
        display: "flex",
        gap: 10,
        alignItems: "center",
        cursor: "pointer",
        padding: "9px 12px",
        borderRadius: 12,
        background: checked ? "var(--pastel-mint)" : "var(--surface-soft)",
        border: `1px solid ${checked ? "var(--plum)" : "transparent"}`,
        transition: "var(--transition)"
      }}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        style={{ accentColor: "var(--plum)", width: 16, height: 16 }}
      />
      <span style={{ fontSize: 14.5, flex: 1 }}>{label}</span>
      <strong style={{ fontSize: 14, color: "var(--plum-deep)", whiteSpace: "nowrap" }}>
        {formatINR(price)}
      </strong>
    </label>
  );

  return (
    <div className="planner-layout" style={{ alignItems: "start" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        {/* 1 · Venue */}
        {sectionCard(1, "Venue Selection", (
          <div className="three-col-grid">
            {cfg.venueOptions.map((v) => {
              const active = v.id === venueId;
              return (
                <button
                  key={v.id}
                  type="button"
                  className="card"
                  style={{
                    padding: 16,
                    textAlign: "left",
                    cursor: "pointer",
                    background: active ? "var(--pastel-sky)" : "var(--canvas)",
                    borderColor: active ? "var(--plum-deep)" : "var(--hairline)",
                    boxShadow: active ? "var(--shadow-hover)" : "none"
                  }}
                  onClick={() => setVenueId(v.id)}
                  aria-pressed={active}
                >
                  <div style={{ fontFamily: "var(--font-display)", fontSize: 20, lineHeight: 1.2 }}>
                    {v.name}
                  </div>
                  <div style={{ color: "var(--plum-deep)", fontWeight: 600, margin: "6px 0 4px" }}>
                    {formatINR(v.price)}
                  </div>
                  <p style={{ fontSize: 12.5, color: "rgba(31,28,26,0.72)" }}>{v.desc}</p>
                </button>
              );
            })}
          </div>
        ))}

        {/* 2 · Guests */}
        {sectionCard(2, "Number of Guests", (
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
              <div className="est-stepper">
                <button
                  type="button"
                  aria-label="Decrease guests"
                  onClick={() => setGuests((g) => clampGuests(g - 10))}
                >
                  <Minus size={16} />
                </button>
                <input
                  type="number"
                  min="10"
                  max="1000"
                  value={guests}
                  onChange={(e) => setGuests(clampGuests(e.target.value))}
                  aria-label="Guest count"
                />
                <button
                  type="button"
                  aria-label="Increase guests"
                  onClick={() => setGuests((g) => clampGuests(g + 10))}
                >
                  <Plus size={16} />
                </button>
              </div>
              <span style={{ fontSize: 14, color: "var(--ink-muted)" }}>
                people · {formatINR(estimate.perGuest)} per guest (estimated)
              </span>
            </div>
            <input
              type="range"
              min="10"
              max="1000"
              step="10"
              value={estimate.guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              aria-label="Guest count slider"
              style={{ width: "100%", marginTop: 16, accentColor: "var(--plum)" }}
            />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--ink-soft)" }}>
              <span>10</span>
              <span>1,000</span>
            </div>
          </div>
        ))}

        {/* 3 · Catering */}
        {sectionCard(3, "Food & Catering", (
          <div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {CATERING_MENUS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className={`chip ${menuId === m.id ? "active" : ""}`}
                  onClick={() => {
                    setMenuId(m.id);
                    setPerPerson(m.defaultPerPerson);
                  }}
                >
                  {m.label} ({formatINR(m.defaultPerPerson)}/person)
                </button>
              ))}
            </div>
            <label style={{ display: "block", marginTop: 16, fontSize: 13.5, color: "var(--ink-muted)" }}>
              Per-person food cost (adjustable)
              <input
                type="number"
                min="0"
                step="50"
                value={perPerson}
                onChange={(e) => setPerPerson(Math.max(0, Number(e.target.value) || 0))}
                className="input"
                style={{ marginTop: 6, background: "#FFFFFF", maxWidth: 220 }}
                aria-label="Per-person food cost"
              />
            </label>
          </div>
        ))}

        {/* 4 · Decoration */}
        {sectionCard(4, "Decoration Package", (
          <div className="three-col-grid">
            {DECORATION_OPTIONS.map((d, idx) => {
              const tones = ["var(--pastel-blush)", "var(--pastel-lime)", "var(--pastel-lavender)"];
              const active = decorId === d.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  className="card"
                  style={{
                    padding: 16,
                    textAlign: "left",
                    cursor: "pointer",
                    background: active ? tones[idx] : "var(--canvas)",
                    borderColor: active ? "var(--plum-deep)" : "var(--hairline)",
                    boxShadow: active ? "var(--shadow-hover)" : "none"
                  }}
                  onClick={() => setDecorId(d.id)}
                  aria-pressed={active}
                >
                  <div style={{ fontFamily: "var(--font-display)", fontSize: 20 }}>{d.label}</div>
                  <div style={{ color: "var(--plum-deep)", fontWeight: 600, margin: "4px 0" }}>
                    {formatINR(d.price)}
                  </div>
                  <p style={{ fontSize: 12.5, color: "rgba(31,28,26,0.72)" }}>{d.desc}</p>
                </button>
              );
            })}
          </div>
        ))}

        {/* 5 · Entertainment */}
        {sectionCard(5, "Entertainment & Activities", (
          <div style={{ display: "grid", gap: 10 }}>
            {cfg.entertainment.map((e) =>
              checkRow(
                entIds.includes(e.id),
                () => toggle(e.id, setEntIds),
                e.label,
                e.price,
                e.id
              )
            )}
          </div>
        ))}

        {/* 6 · Services */}
        {sectionCard(6, "Photography & Additional Services", (
          <div className="two-col-grid" style={{ gap: 10 }}>
            {ADDITIONAL_SERVICES.map((s) =>
              checkRow(
                serviceIds.includes(s.id),
                () => toggle(s.id, setServiceIds),
                s.label,
                s.price,
                s.id
              )
            )}
          </div>
        ))}

        {/* 7 · Other expenses */}
        {sectionCard(7, "Other Event Expenses", (
          <label style={{ display: "block", fontSize: 13.5, color: "var(--ink-muted)" }}>
            Extra transport, invitations, returns or anything event-specific (₹)
            <input
              type="number"
              min="0"
              step="500"
              value={otherExp}
              onChange={(e) => setOtherExp(Math.max(0, Number(e.target.value) || 0))}
              className="input"
              style={{ marginTop: 6, background: "#FFFFFF", maxWidth: 260 }}
              aria-label="Other event expenses"
            />
          </label>
        ))}
      </div>

      {/* Sticky live summary */}
      <aside className="card est-summary" aria-label="Live cost estimate">
        <span className="section-label" style={{ color: "var(--plum-deep)" }}>
          ✦ Live Cost Estimate
        </span>
        <h3 style={{ fontFamily: "var(--font-display)", fontSize: 32, fontWeight: 400, margin: "8px 0 4px" }}>
          {event.title}
        </h3>
        <p style={{ fontSize: 13.5, color: "var(--ink-muted)", marginBottom: 14 }}>
          {venue.name} · {estimate.guests} guests · {menu.label} menu
        </p>

        <div className="est-summary-lines">
          {summaryRows.map((row) => (
            <div key={row.label} className="est-summary-row">
              <span>{row.label}</span>
              <strong>{row.value}</strong>
            </div>
          ))}
        </div>

        <div className="est-total-block">
          <span className="est-total-label">Estimated Total</span>
          <span key={estimate.total} className="budget-total-pop est-total-value">
            {formatINR(estimate.total)}
          </span>
          <span className="est-total-sub">
            {formatINR(estimate.perGuest)} per guest · incl. GST
          </span>
        </div>

        <button type="button" className="btn-plum" style={{ width: "100%", marginBottom: 10 }} onClick={handleDownload}>
          <Download size={15} /> Download Event Details as PDF
        </button>
        <p style={{ fontSize: 12.5, color: "var(--ink-muted)", textAlign: "center", lineHeight: 1.5 }}>
          <Sparkles size={12} style={{ verticalAlign: -2, marginRight: 4 }} />
          PDF reflects your latest selections and calculations.
        </p>
      </aside>
    </div>
  );
}
