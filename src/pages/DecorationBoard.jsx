import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Sparkles } from "lucide-react";

import {
  DECORATION_CATEGORIES,
  DECORATION_OPTIONS,
  BUDGET_LEVELS
} from "../data/decorationOptions";
import DecorationCard from "../components/decoration/DecorationCard";
import heroDecor from "../assets/decoration/indian-wedding-high.jpg";

/* Decoration-only catalogue. Independent from Plan Event and the
 * event packages on /events — nothing here is an event package. */
export default function DecorationBoard() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get("category") || "all";
  const budgetParam = searchParams.get("budget") || "all";

  const activeCategory = DECORATION_CATEGORIES.some((c) => c.id === categoryParam)
    ? categoryParam
    : "all";
  const activeBudget = BUDGET_LEVELS.some((b) => b.id === budgetParam)
    ? budgetParam
    : "all";

  const setParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value === "all") next.delete(key);
    else next.set(key, value);
    setSearchParams(next, { replace: true });
  };

  const filtered = useMemo(
    () =>
      DECORATION_OPTIONS.filter(
        (o) =>
          (activeCategory === "all" || o.categoryId === activeCategory) &&
          (activeBudget === "all" || o.budgetLevel === activeBudget)
      ),
    [activeCategory, activeBudget]
  );

  const categoryName =
    activeCategory === "all"
      ? null
      : DECORATION_CATEGORIES.find((c) => c.id === activeCategory)?.name;

  return (
    <div className="page-top-offset">
      {/* ── Hero (decoration photo, non-white) ─────────────────── */}
      <div className="inner-hero-banner deco-hero">
        <img className="deco-hero-img" src={heroDecor} alt="" aria-hidden="true" />
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <span className="section-label">✦ Decoration Only</span>
          <h1 className="display-title" style={{ marginBottom: 14 }}>
            Decoration Board
          </h1>
          <p
            style={{
              color: "rgba(255,255,255,0.88)",
              maxWidth: 560,
              fontSize: 16.5,
              marginBottom: 18
            }}
          >
            Pick a category, choose a budget level and book the décor alone —
            these are decoration services, not event packages.
          </p>
          <span className="hero-count-badge" aria-live="polite">
            {filtered.length} decoration{filtered.length === 1 ? "" : "s"} curated
          </span>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {/* ── Notice ─────────────────────────────────────────── */}
          <div className="deco-notice">
            <Sparkles size={16} aria-hidden="true" />
            <span>
              <strong>Decoration only.</strong> Booking here reserves styling and
              décor for your date — it is not an event package. Planning an
              entire event?{" "}
              <Link to="/plan-event">Plan an Event</Link> instead.
            </span>
          </div>

          {/* ── Filters (category + budget, combined) ──────────── */}
          <div className="deco-filters">
            <div className="deco-filter-group">
              <span className="deco-filter-label">Category</span>
              <div className="deco-chip-row" role="group" aria-label="Filter by category">
                <button
                  type="button"
                  className={`chip ${activeCategory === "all" ? "active" : ""}`}
                  onClick={() => setParam("category", "all")}
                >
                  All
                </button>
                {DECORATION_CATEGORIES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className={`chip ${activeCategory === c.id ? "active" : ""}`}
                    onClick={() => setParam("category", c.id)}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="deco-filter-group">
              <span className="deco-filter-label">Budget</span>
              <div className="deco-chip-row" role="group" aria-label="Filter by budget level">
                <button
                  type="button"
                  className={`chip ${activeBudget === "all" ? "active" : ""}`}
                  onClick={() => setParam("budget", "all")}
                >
                  All
                </button>
                {BUDGET_LEVELS.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    className={`chip ${activeBudget === b.id ? "active" : ""}`}
                    onClick={() => setParam("budget", b.id)}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* ── Results ────────────────────────────────────────── */}
          <div className="deco-results-head">
            <span className="section-label">
              ✦ {filtered.length} Result{filtered.length === 1 ? "" : "s"}
              {categoryName ? ` · ${categoryName}` : ""}
              {activeBudget !== "all"
                ? ` · ${BUDGET_LEVELS.find((b) => b.id === activeBudget)?.label} budget`
                : ""}
            </span>
            {(activeCategory !== "all" || activeBudget !== "all") && (
              <button
                type="button"
                className="btn-outline"
                onClick={() => setSearchParams({}, { replace: true })}
              >
                Clear filters
              </button>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="card deco-empty">
              <p>No decorations match these filters yet.</p>
              <button
                type="button"
                className="btn-plum"
                onClick={() => setSearchParams({}, { replace: true })}
              >
                Show all decorations
              </button>
            </div>
          ) : (
            <div className="deco-grid">
              {filtered.map((option) => (
                <DecorationCard key={option.id} option={option} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
