import { Search, SlidersHorizontal, X } from "lucide-react";

import {
  INSPIRATION_CATEGORIES,
  DECORATION_STYLES,
  COLOUR_THEMES,
  SETTING_OPTIONS
} from "../../data/inspirations";

const SORT_OPTIONS = [
  { id: "popular", label: "Most Popular" },
  { id: "recent", label: "Recently Added" },
  { id: "saved", label: "Most Saved" }
];

/**
 * Gallery controls: category chips + decoration style / colour theme /
 * indoor-outdoor filters, free-text search and sorting.
 */
export default function InspirationFilters({ filters, onChange, total, onClear }) {
  const set = (patch) => onChange?.({ ...filters, ...patch });
  const hasActive =
    filters.search ||
    filters.category ||
    filters.style ||
    filters.theme ||
    filters.setting ||
    filters.sort !== "popular";

  return (
    <div className="insp-filters card">
      <div className="insp-filters-top">
        <label className="insp-search">
          <Search size={16} />
          <input
            type="search"
            className="input"
            placeholder="Search inspirations…"
            value={filters.search}
            onChange={(e) => set({ search: e.target.value })}
            aria-label="Search inspirations"
          />
        </label>

        <div className="insp-filters-selects">
          <label className="insp-select">
            <span>Style</span>
            <select
              className="select"
              value={filters.style}
              onChange={(e) => set({ style: e.target.value })}
            >
              <option value="">All styles</option>
              {DECORATION_STYLES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </label>

          <label className="insp-select">
            <span>Colour theme</span>
            <select
              className="select"
              value={filters.theme}
              onChange={(e) => set({ theme: e.target.value })}
            >
              <option value="">All themes</option>
              {COLOUR_THEMES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </label>

          <label className="insp-select">
            <span>Setting</span>
            <select
              className="select"
              value={filters.setting}
              onChange={(e) => set({ setting: e.target.value })}
            >
              <option value="">Indoor & outdoor</option>
              {SETTING_OPTIONS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </label>

          <label className="insp-select">
            <span>Sort by</span>
            <select
              className="select"
              value={filters.sort}
              onChange={(e) => set({ sort: e.target.value })}
            >
              {SORT_OPTIONS.map((s) => (
                <option key={s.id} value={s.id}>{s.label}</option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="insp-chips" role="group" aria-label="Filter by category">
        <span className="insp-chips-label">
          <SlidersHorizontal size={13} /> Category
        </span>
        <button
          type="button"
          className={`chip ${filters.category === "" ? "active" : ""}`}
          onClick={() => set({ category: "" })}
        >
          All
        </button>
        {INSPIRATION_CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            className={`chip ${filters.category === c ? "active" : ""}`}
            onClick={() => set({ category: filters.category === c ? "" : c })}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="insp-filters-foot">
        <span className="insp-results-count">
          {total} inspiration{total === 1 ? "" : "s"} found
        </span>
        {hasActive && (
          <button type="button" className="insp-clear" onClick={onClear}>
            <X size={13} /> Clear filters
          </button>
        )}
      </div>
    </div>
  );
}
