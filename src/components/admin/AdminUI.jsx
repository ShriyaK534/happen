import { AlertTriangle, Inbox, Loader2 } from "lucide-react";

/** Lightweight shimmer block used by every loading state. */
export function Skeleton({ height = 16, width = "100%", radius = 10, style }) {
  return (
    <span
      aria-hidden="true"
      className="admin-skeleton"
      style={{
        display: "block",
        height,
        width,
        borderRadius: radius,
        ...style
      }}
    />
  );
}

export function StatSkeleton() {
  return (
    <div className="card admin-stat-card" aria-hidden="true">
      <Skeleton height={34} width={34} radius={10} />
      <Skeleton height={26} width="60%" style={{ marginTop: 16 }} />
      <Skeleton height={12} width="80%" style={{ marginTop: 10 }} />
    </div>
  );
}

export function ChartSkeleton({ height = 260 }) {
  return (
    <div className="card" style={{ padding: 22 }} aria-hidden="true">
      <Skeleton height={16} width="45%" />
      <Skeleton height={12} width="65%" style={{ marginTop: 8 }} />
      <div
        style={{
          height,
          display: "flex",
          alignItems: "flex-end",
          gap: 12,
          marginTop: 22
        }}
      >
        {[55, 78, 42, 90, 64, 72, 50].map((h, i) => (
          <Skeleton key={i} height={`${h}%`} width="100%" radius={8} />
        ))}
      </div>
    </div>
  );
}

export function RowSkeleton({ rows = 5 }) {
  return (
    <div aria-hidden="true" style={{ display: "grid", gap: 12 }}>
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="card"
          style={{ padding: "16px 20px", display: "flex", gap: 14, alignItems: "center" }}
        >
          <Skeleton height={36} width={36} radius={999} />
          <div style={{ flex: 1 }}>
            <Skeleton height={14} width="42%" />
            <Skeleton height={11} width="66%" style={{ marginTop: 8 }} />
          </div>
          <Skeleton height={22} width={78} radius={999} />
        </div>
      ))}
    </div>
  );
}

export function EmptyState({ icon: Icon = Inbox, title, children, action }) {
  return (
    <div className="card admin-empty-state">
      <span className="admin-empty-icon" aria-hidden="true">
        <Icon size={20} strokeWidth={1.7} />
      </span>
      <h3>{title}</h3>
      {children && <p>{children}</p>}
      {action}
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="card admin-error-state" role="alert">
      <AlertTriangle size={20} strokeWidth={1.7} aria-hidden="true" />
      <div>
        <strong>Something went wrong</strong>
        <p>{message || "Please try again in a moment."}</p>
      </div>
      {onRetry && (
        <button type="button" className="btn-outline" onClick={onRetry}>
          Retry
        </button>
      )}
    </div>
  );
}

export function InlineSpinner({ size = 15 }) {
  return <Loader2 size={size} className="admin-spin" aria-hidden="true" />;
}
