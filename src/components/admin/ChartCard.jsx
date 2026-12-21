import { ResponsiveContainer } from "recharts";
import { ChartSkeleton } from "./AdminUI";

/** Consistent card wrapper for every Recharts visualisation. */
export default function ChartCard({ title, subtitle, children, loading, height = 260, action }) {
  return (
    <div className="card admin-chart-card">
      <div className="admin-chart-head">
        <div>
          <h3>{title}</h3>
          {subtitle && <p>{subtitle}</p>}
        </div>
        {action}
      </div>

      {loading ? (
        <ChartSkeleton height={height} />
      ) : (
        <div style={{ width: "100%", height }}>
          <ResponsiveContainer width="100%" height="100%">
            {children}
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
