import { TrendingUp } from "lucide-react";

/**
 * Analytics card used across the admin dashboard and reports.
 * `tone` accepts any HAPPEN pastel CSS variable.
 */
export default function StatCard({
  icon: Icon,
  value,
  label,
  sublabel,
  tone = "var(--pastel-sky)",
  accent = "var(--plum-deep)"
}) {
  return (
    <div className="card admin-stat-card" style={{ background: tone }}>
      <span className="admin-stat-icon" style={{ background: "rgba(255,255,255,0.72)", color: accent }} aria-hidden="true">
        <Icon size={17} strokeWidth={1.8} />
      </span>

      <div className="admin-stat-value" style={{ color: accent }}>
        {value}
      </div>

      <div className="admin-stat-label">{label}</div>

      {sublabel && (
        <div className="admin-stat-sublabel">
          <TrendingUp size={12} aria-hidden="true" />
          {sublabel}
        </div>
      )}
    </div>
  );
}
