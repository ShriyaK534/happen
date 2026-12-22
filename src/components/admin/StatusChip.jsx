const STATUS_STYLES = {
  pending: { background: "var(--pastel-lavender)", color: "var(--plum-deep)" },
  accepted: { background: "var(--pastel-mint)", color: "#2F4A28" },
  approved: { background: "var(--pastel-mint)", color: "#2F4A28" },
  rejected: { background: "var(--pastel-blush)", color: "#8F342A" },
  changes_requested: { background: "var(--pastel-butter)", color: "#7A5B12" }
};

const STATUS_LABELS = {
  pending: "Pending",
  accepted: "Accepted",
  approved: "Approved",
  rejected: "Rejected",
  changes_requested: "Changes Requested"
};

export function StatusChip({ status, size = "md" }) {
  const s = status || "pending";
  const compact = size === "sm";

  return (
    <span
      style={{
        fontSize: compact ? 10 : 11,
        fontWeight: 600,
        letterSpacing: "0.07em",
        textTransform: "uppercase",
        padding: compact ? "4px 9px" : "5px 11px",
        borderRadius: 999,
        whiteSpace: "nowrap",
        display: "inline-block",
        ...(STATUS_STYLES[s] || STATUS_STYLES.pending)
      }}
    >
      {STATUS_LABELS[s] || s}
    </span>
  );
}

export function formatTime(ts) {
  if (!ts) return "";
  try {
    return new Date(ts).toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short"
    });
  } catch {
    return "";
  }
}

export default StatusChip;
