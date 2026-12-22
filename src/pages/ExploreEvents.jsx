import { useState, useMemo, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { EVENTS } from "../data/events";
import { getCategorySlug } from "../data/categories";
import EventCard from "../components/events/EventCard";

const CATEGORY_BLURBS = {
  All: "Browse curated weddings, concerts, campus festivals, workshops, and intimate dinners happening near you.",
  Weddings: "Previews, tastings, and showcases for the day everything orbits around.",
  Birthdays: "Workshops, carnivals, and brunches styled for the people you celebrate.",
  "College Festivals": "Campus nights, open mics, and student-led showcases worth showing up for.",
  "Corporate Events": "Founders dinners, launches, and offsites built around real conversation.",
  Concerts: "Open-air sets, acoustic sundowns, and lantern-lit folk nights.",
  "Private Celebrations": "Intimate dinners, anniversaries, and engagements worth the candlelight."
};

export default function ExploreEvents() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get("category") || "All";
  const [category, setCategory] = useState(initialCat);
  const [search, setSearch] = useState(searchParams.get("q") || "");
  const categories = ["All", ...new Set(EVENTS.map((e) => e.category))];

  useEffect(() => {
    const paramCat = searchParams.get("category");
    if (paramCat && categories.includes(paramCat)) {
      setCategory(paramCat);
    }

    // Deep-link support: /events?q=term (used by the navbar search).
    const paramQ = searchParams.get("q") || "";
    setSearch((current) => (current === paramQ ? current : paramQ));
  }, [searchParams]);

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    if (cat === "All") {
      searchParams.delete("category");
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: cat }, { replace: true });
    }
  };

  const filtered = useMemo(() => {
    return EVENTS.filter((ev) => {
      const matchCat = category === "All" || ev.category === category;
      const matchText =
        !search.trim() ||
        ev.title.toLowerCase().includes(search.toLowerCase()) ||
        ev.location.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchText;
    });
  }, [category, search]);

  const categoryCount =
    category === "All" ? EVENTS.length : EVENTS.filter((e) => e.category === category).length;
  const blurb = CATEGORY_BLURBS[category] || CATEGORY_BLURBS.All;

  return (
    <div className="page-top-offset">
      <div className="inner-hero-banner">
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <span className="section-label">
            ✦ {category === "All" ? "Discover Existing Events" : `${category} Collection`}
          </span>
          <h1 className="display-title" style={{ marginBottom: 14 }}>
            {category === "All" ? "Explore Events" : category}
          </h1>
          <p style={{ color: "rgba(255,255,255,0.86)", maxWidth: 540, fontSize: 16.5, marginBottom: 18 }}>
            {blurb}
          </p>
          <span className="hero-count-badge" aria-live="polite">
            {categoryCount} {categoryCount === 1 ? "event" : "events"}
            {category !== "All" ? ` in ${category}` : " curated"}
          </span>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {/* ── Single CTA to the Decoration Board ─────────────── */}
          <Link to="/decoration-board" className="deco-cta-banner">
            <div className="deco-cta-copy">
              <span className="section-label">✦ Decoration Only</span>
              <h2>Explore Decoration Only</h2>
              <p>
                12 decoration categories with Low, Moderate and High budgets —
                booked on their own, separate from event packages.
              </p>
            </div>
            <span className="btn-plum deco-cta-btn">Open Decoration Board</span>
          </Link>

          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", marginBottom: 32 }}>
            <input
              className="input"
              style={{ maxWidth: 340, background: "#FFFFFF" }}
              placeholder="Search by event name or city..."
              value={search}
              onChange={(e) => {
                const value = e.target.value;
                setSearch(value);
                const next = new URLSearchParams(searchParams);
                if (value) next.set("q", value);
                else next.delete("q");
                setSearchParams(next, { replace: true });
              }}
            />
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {categories.map((cat) => {
                const slug = getCategorySlug(cat);
                const to =
                  cat === "All"
                    ? "/events"
                    : slug
                      ? `/category/${slug}`
                      : `/events?category=${encodeURIComponent(cat)}`;
                return (
                  <Link
                    key={cat}
                    to={to}
                    className={`chip ${category === cat ? "active" : ""}`}
                  >
                    {cat}
                  </Link>
                );
              })}
            </div>
          </div>

          <p
            aria-live="polite"
            style={{ fontSize: 13.5, color: "var(--ink-soft)", letterSpacing: "0.04em", marginBottom: 22 }}
          >
            Showing {filtered.length} of {categoryCount} {categoryCount === 1 ? "event" : "events"}
            {category !== "All" ? ` · ${category}` : ""}
            {search.trim() ? ` · matching “${search.trim()}”` : ""}
          </p>

          {filtered.length === 0 ? (
            <div className="card" style={{ textAlign: "center", padding: 48 }}>
              <h2 className="section-title" style={{ fontSize: 30, marginBottom: 10 }}>No events match your filter</h2>
              <p style={{ color: "var(--ink-muted)", marginBottom: 20 }}>Try clearing your search or choosing another category.</p>
              <button
                type="button"
                className="btn-plum"
                onClick={() => {
                  setSearch("");
                  handleCategoryChange("All");
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div key={category} className="events-grid">
              {filtered.map((ev, idx) => (
                <div
                  key={ev.id}
                  className="filter-card-enter"
                  style={{ "--deck-delay": `${idx * 65}ms` }}
                >
                  <EventCard event={ev} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
