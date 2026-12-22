import { Link } from "react-router-dom";
import { ShoppingBag, Check } from "lucide-react";
import { getDecorationCardData } from "../../data/decorationOptions";
import { formatINR } from "../../utils/formatCurrency";
import { useCart } from "../../context/CartContext";

const BUDGET_TONE = {
  low: { background: "var(--pastel-mint)", color: "#2F4A28" },
  moderate: { background: "var(--pastel-butter)", color: "#7A5B12" },
  high: { background: "var(--pastel-lavender)", color: "var(--plum-deep)" }
};

/**
 * Decoration-only catalogue card: photo, category, budget level,
 * starting estimate, short description, View Details + Book buttons
 * and a shortlist (cart) toggle.
 */
export default function DecorationCard({ option }) {
  const data = getDecorationCardData(option);
  const { has, toggleItem } = useCart();
  const inCart = has(data.id);

  return (
    <article className="deco-card">
      <div className="deco-card-media">
        <img src={data.image} alt={`${data.category} decoration — ${data.budgetLabel} budget`} loading="lazy" />
        <span className="deco-budget-badge" style={BUDGET_TONE[data.budgetLevel] || BUDGET_TONE.low}>
          {data.budgetLabel} Budget
        </span>
        <button
          type="button"
          className={`deco-cart-btn ${inCart ? "active" : ""}`}
          onClick={() => toggleItem(option)}
          aria-label={inCart ? `Remove ${data.category} from cart` : `Add ${data.category} to cart`}
          title={inCart ? "In your cart" : "Add to cart"}
        >
          {inCart ? <Check size={15} /> : <ShoppingBag size={15} />}
        </button>
      </div>

      <div className="deco-card-body">
        <span className="deco-card-category">{data.category}</span>
        <h3 className="deco-card-title">{data.category} Decor</h3>
        <p className="deco-card-desc">{data.description}</p>

        <div className="deco-card-price">
          <strong>{formatINR(data.estimatedPrice)}</strong>
          <span>starting estimate</span>
        </div>

        <div className="deco-card-actions">
          <Link to={`/decoration-board/${data.id}`} className="btn-outline">
            View Details
          </Link>
          <Link to={`/decoration-board/${data.id}/book`} className="btn-plum">
            Book Decoration
          </Link>
        </div>
      </div>
    </article>
  );
}
