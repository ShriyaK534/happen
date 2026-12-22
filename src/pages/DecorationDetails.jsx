import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Check, ShoppingBag, Calendar, MapPin, Users, Info } from "lucide-react";

import { getDecoration, getDecorationCardData, DECORATION_CATEGORIES } from "../data/decorationOptions";
import { formatINR } from "../utils/formatCurrency";
import { useCart } from "../context/CartContext";

const BUDGET_TONE = {
  low: { background: "var(--pastel-mint)", color: "#2F4A28" },
  moderate: { background: "var(--pastel-butter)", color: "#7A5B12" },
  high: { background: "var(--pastel-lavender)", color: "var(--plum-deep)" }
};

/* Decoration-only detail view — never presented as an event package. */
export default function DecorationDetails() {
  const { decorationId } = useParams();
  const option = getDecoration(decorationId);
  const { has, toggleItem } = useCart();

  if (!option) {
    return (
      <div className="page-top-offset">
        <section className="section">
          <div className="container deco-empty">
            <h1 className="display-title">Decoration not found</h1>
            <p>This decoration may have been renamed or removed.</p>
            <Link to="/decoration-board" className="btn-plum">
              Back to Decoration Board
            </Link>
          </div>
        </section>
      </div>
    );
  }

  const data = getDecorationCardData(option);
  const category = DECORATION_CATEGORIES.find((c) => c.id === option.categoryId);
  const inCart = has(data.id);

  return (
    <div className="page-top-offset">
      <section className="section">
        <div className="container">
          <Link to="/decoration-board" className="deco-back-link">
            <ArrowLeft size={15} /> Decoration Board
          </Link>

          <div className="deco-detail">
            {/* ── Large photo ──────────────────────────────────── */}
            <div className="deco-detail-media">
              <img src={data.image} alt={`${data.category} decoration — ${data.budgetLabel} budget`} />
              <span className="deco-budget-badge" style={BUDGET_TONE[data.budgetLevel] || BUDGET_TONE.low}>
                {data.budgetLabel} Budget
              </span>
            </div>

            {/* ── Info ─────────────────────────────────────────── */}
            <div className="deco-detail-info">
              <span className="section-label">✦ {data.category}</span>
              <h1 className="display-title">{data.category} Decor</h1>

              <div className="deco-detail-price">
                <strong>{formatINR(data.estimatedPrice)}</strong>
                <span>starting estimate · final price confirmed by HAPPEN</span>
              </div>

              <p className="deco-detail-desc">{data.description}</p>

              {/* Explicit: decoration only, not an event package */}
              <div className="deco-notice">
                <Info size={16} aria-hidden="true" />
                <span>
                  <strong>Decoration only — not an event package.</strong> This
                  booking covers styling and décor for the date you choose.
                  Venue, catering, artists and full event planning are separate.
                </span>
              </div>

              <div className="deco-detail-actions">
                <Link to={`/decoration-board/${data.id}/book`} className="btn-plum">
                  Book Decoration
                </Link>
                <button
                  type="button"
                  className={`btn-outline ${inCart ? "deco-cart-on" : ""}`}
                  onClick={() => toggleItem(option)}
                >
                  {inCart ? <Check size={15} /> : <ShoppingBag size={15} />}
                  {inCart ? "In Cart" : "Add to Cart"}
                </button>
              </div>

              {/* ── What's included ────────────────────────────── */}
              <div className="deco-detail-block">
                <h2>What's Included</h2>
                <ul className="deco-includes">
                  {(data.includes || []).map((item) => (
                    <li key={item}>
                      <Check size={15} aria-hidden="true" /> {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* ── Specs ──────────────────────────────────────── */}
              <div className="deco-detail-block">
                <h2>Specifications</h2>
                <dl className="deco-specs">
                  {(data.specs || []).map((spec) => (
                    <div key={spec.label}>
                      <dt>{spec.label}</dt>
                      <dd>{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* ── Quick facts ────────────────────────────────── */}
              <div className="deco-quick-facts">
                <span>
                  <Calendar size={14} aria-hidden="true" /> Date chosen at booking
                </span>
                <span>
                  <MapPin size={14} aria-hidden="true" /> {data.bestFor || "Your venue"}
                </span>
                <span>
                  <Users size={14} aria-hidden="true" /> Guest count captured in booking
                </span>
              </div>

              <p className="deco-category-note">
                Category: <strong>{category?.name || data.category}</strong> ·
                Budget level: <strong>{data.budgetLabel}</strong>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
