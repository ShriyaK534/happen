
/* ==========================================================================
   HAPPEN — Admin analytics helpers
   All figures are derived from Firestore data (eventPlans + users).
   Estimated booking values are clearly NOT revenue.
   ========================================================================== */

const MONTH_LABELS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
];

const startOfDay = (d) => {
  const date = new Date(d);
  date.setHours(0, 0, 0, 0);
  return date;
};

const startOfMonth = (d) => {
  const date = startOfDay(d);
  date.setDate(1);
  return date;
};

/** Parse the event date stored on a request (YYYY-MM-DD or display text). */
export function planEventDate(plan) {
  if (!plan) return null;

  const raw =
    (typeof plan.date === "string" && plan.date.trim()) ||
    (typeof plan.event?.displayDate === "string" && plan.event.displayDate.trim()) ||
    "";

  if (!raw || raw.toUpperCase() === "TBD") return null;

  const parsed = new Date(raw);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

/** The estimate used for analytics: admin revision first, customer estimate next. */
export function planEstimatedValue(plan) {
  const adminTotal = Number(plan?.adminQuote?.total);
  if (Number.isFinite(adminTotal) && adminTotal > 0) return adminTotal;

  const customerTotal = Number(plan?.estimate?.total);
  if (Number.isFinite(customerTotal) && customerTotal > 0) return customerTotal;

  return 0;
}

export function planStatus(plan) {
  return plan?.status || "pending";
}

/** Top-level request statistics. */
export function computeRequestStats(plans = [], customers = []) {
  const today = startOfDay(new Date());

  const total = plans.length;
  const pending = plans.filter((p) => planStatus(p) === "pending").length;
  const accepted = plans.filter((p) => planStatus(p) === "accepted").length;
  const rejected = plans.filter((p) => planStatus(p) === "rejected").length;
  const changesRequested = plans.filter(
    (p) => planStatus(p) === "changes_requested"
  ).length;

  const upcoming = plans.filter((p) => {
    const date = planEventDate(p);
    return planStatus(p) === "accepted" && date && startOfDay(date) >= today;
  }).length;

  const estimatedValue = plans.reduce((sum, p) => sum + planEstimatedValue(p), 0);

  return {
    total,
    pending,
    accepted,
    rejected,
    changesRequested,
    upcoming,
    customers: customers.length,
    estimatedValue
  };
}

/** Build the last `count` months (oldest first) ending with the current month. */
function lastMonths(count, endDate = new Date()) {
  const months = [];
  const cursor = startOfMonth(endDate);

  for (let i = count - 1; i >= 0; i -= 1) {
    const d = new Date(cursor.getFullYear(), cursor.getMonth() - i, 1);
    months.push({
      key: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`,
      label: MONTH_LABELS[d.getMonth()],
      year: d.getFullYear(),
      month: d.getMonth(),
      date: d
    });
  }

  return months;
}

const monthKeyOf = (millis) => {
  if (!millis) return null;
  const d = new Date(millis);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
};

/** Requests submitted per month for the last `count` months. */
export function monthlyRequestSeries(plans = [], count = 6) {
  const months = lastMonths(count);
  const counts = Object.fromEntries(months.map((m) => [m.key, 0]));

  plans.forEach((p) => {
    const key = monthKeyOf(p.createdAt);
    if (key && key in counts) counts[key] += 1;
  });

  return months.map((m) => ({ month: m.label, requests: counts[m.key] }));
}

/** Estimated booking value submitted per month (last `count` months). */
export function monthlyValueSeries(plans = [], count = 6) {
  const months = lastMonths(count);
  const totals = Object.fromEntries(months.map((m) => [m.key, 0]));

  plans.forEach((p) => {
    const key = monthKeyOf(p.createdAt);
    if (key && key in totals) totals[key] += planEstimatedValue(p);
  });

  return months.map((m) => ({
    month: m.label,
    estimatedValue: totals[m.key]
  }));
}

const PALETTE = [
  "#68586B", "#8C7B99", "#E8A3B8", "#5E8B7E",
  "#C9A227", "#B56576", "#4E4051", "#7FA8B5",
  "#A3B18A", "#B08968"
];

export function categoryPalette(index) {
  return PALETTE[index % PALETTE.length];
}

/** Distribution of requests across event categories. */
export function categoryDistribution(plans = []) {
  const map = new Map();

  plans.forEach((p) => {
    const category =
      p.category || p.event?.category || p.eventType || "Other";
    map.set(category, (map.get(category) || 0) + 1);
  });

  return [...map.entries()]
    .map(([name, value], index) => ({
      name,
      value,
      fill: categoryPalette(index)
    }))
    .sort((a, b) => b.value - a.value);
}

/** Distribution of requests across statuses. */
export function statusDistribution(plans = []) {
  const styles = {
    pending: { label: "Pending", fill: "#8C7B99" },
    accepted: { label: "Accepted", fill: "#5E8B7E" },
    rejected: { label: "Rejected", fill: "#B56576" },
    changes_requested: { label: "Changes Requested", fill: "#C9A227" }
  };

  const counts = { pending: 0, accepted: 0, rejected: 0, changes_requested: 0 };

  plans.forEach((p) => {
    const status = planStatus(p);
    counts[status] = (counts[status] || 0) + 1;
  });

  return Object.entries(counts)
    .filter(([, value]) => value > 0)
    .map(([key, value]) => ({
      key,
      name: styles[key]?.label || key,
      value,
      fill: styles[key]?.fill || "#68586B"
    }));
}

/** Requests grouped by submission date, sorted oldest → newest. */
export function dailyRequestSeries(plans = []) {
  const map = new Map();

  plans.forEach((p) => {
    if (!p.createdAt) return;
    const d = new Date(p.createdAt);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const entry = map.get(key) || { date: key, requests: 0, estimatedValue: 0 };
    entry.requests += 1;
    entry.estimatedValue += planEstimatedValue(p);
    map.set(key, entry);
  });

  return [...map.values()].sort((a, b) => a.date.localeCompare(b.date));
}

/** Filter requests by an inclusive date range (applied to submission date). */
export function filterByDateRange(plans = [], from, to) {
  const fromTime = from ? startOfDay(new Date(from)).getTime() : null;
  const toTime = to
    ? startOfDay(new Date(to)).getTime() + 24 * 60 * 60 * 1000 - 1
    : null;

  return plans.filter((p) => {
    const t = p.createdAt ? Number(p.createdAt) : null;
    if (t === null) return fromTime === null && toTime === null;
    if (fromTime !== null && t < fromTime) return false;
    if (toTime !== null && t > toTime) return false;
    return true;
  });
}

/** Summary numbers used by the Reports page. */
export function computeReportSummary(plans = []) {
  const accepted = plans.filter((p) => planStatus(p) === "accepted");
  const rejected = plans.filter((p) => planStatus(p) === "rejected");
  const decided = accepted.length + rejected.length;

  const estimatedValue = plans.reduce((sum, p) => sum + planEstimatedValue(p), 0);
  const revisedValue = plans.reduce(
    (sum, p) => sum + (Number(p.adminQuote?.total) || 0),
    0
  );

  return {
    total: plans.length,
    accepted: accepted.length,
    rejected: rejected.length,
    pending: plans.length - decided,
    acceptanceRate: decided > 0 ? Math.round((accepted.length / decided) * 100) : 0,
    estimatedValue,
    revisedValue,
    averageValue: plans.length > 0 ? Math.round(estimatedValue / plans.length) : 0
  };
}

/* ── CSV export ────────────────────────────────────────────────── */

const csvEscape = (value) => {
  const str = value === null || value === undefined ? "" : String(value);
  return /[",\n]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str;
};

export function buildRequestsCsv(plans = []) {
  const header = [
    "Request ID",
    "Submitted At",
    "Customer",
    "Email",
    "Event",
    "Category",
    "Event Date",
    "Guests",
    "Status",
    "Estimated Value (INR)",
    "Revised Quote (INR)",
    "Admin Note"
  ];

  const rows = plans.map((p) => [
    p.id,
    p.createdAt ? new Date(p.createdAt).toLocaleString() : "",
    p.customer?.name || p.customerName || "",
    p.customer?.email || p.customerEmail || "",
    p.eventTitle || p.event?.title || p.eventName || "",
    p.category || p.event?.category || p.eventType || "",
    planEventDate(p) ? planEventDate(p).toLocaleDateString() : p.date || "",
    p.guests || p.estimate?.guests || "",
    planStatus(p),
    planEstimatedValue(p) || "",
    p.adminQuote?.total ?? "",
    p.adminQuote?.note || ""
  ]);

  return [header, ...rows]
    .map((row) => row.map(csvEscape).join(","))
    .join("\r\n");
}

export function downloadCsv(filename, csvText) {
  const blob = new Blob(["\uFEFF" + csvText], {
    type: "text/csv;charset=utf-8;"
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
