import { useMemo, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line,
  ResponsiveContainer
} from "recharts";
import {
  Download,
  CalendarRange,
  Info,
  Inbox,
  CheckCircle2,
  XCircle,
  Percent,
  Wallet,
  RotateCcw
} from "lucide-react";

import { useEventPlans } from "../context/EventPlansContext";
import AdminShell from "../components/admin/AdminShell";
import StatCard from "../components/admin/StatCard";
import { EmptyState } from "../components/admin/AdminUI";
import { formatINR } from "../utils/formatCurrency";
import {
  filterByDateRange,
  computeReportSummary,
  monthlyRequestSeries,
  categoryDistribution,
  statusDistribution,
  dailyRequestSeries,
  buildRequestsCsv,
  downloadCsv
} from "../utils/adminAnalytics";

const CHART_TOOLTIP = {
  contentStyle: {
    background: "#FFFFFF",
    border: "1px solid rgba(31,28,26,0.12)",
    borderRadius: 14,
    fontSize: 13,
    fontFamily: "var(--font-body)",
    boxShadow: "0 14px 40px rgba(24,18,22,0.10)"
  }
};

const PRESETS = [
  { id: "30", label: "Last 30 days", days: 30 },
  { id: "90", label: "Last 90 days", days: 90 },
  { id: "year", label: "This year", year: true },
  { id: "all", label: "All time" }
];

const toInputValue = (date) => {
  const d = new Date(date);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const monthsBetween = (from, to) => {
  if (!from || !to) return 6;

  const a = new Date(from);
  const b = new Date(to);
  const diff =
    (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth()) + 1;

  return Math.min(Math.max(diff, 3), 24);
};

export default function AdminReports() {
  const { plans, plansLoading } = useEventPlans();

  const [preset, setPreset] = useState("all");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [exporting, setExporting] = useState(false);

  const applyPreset = (id) => {
    setPreset(id);

    const option = PRESETS.find((p) => p.id === id);
    const now = new Date();

    if (!option || !option.days && !option.year) {
      setFrom("");
      setTo("");
      return;
    }

    if (option.year) {
      setFrom(toInputValue(new Date(now.getFullYear(), 0, 1)));
      setTo(toInputValue(now));
      return;
    }

    const start = new Date(now);
    start.setDate(start.getDate() - option.days);
    setFrom(toInputValue(start));
    setTo(toInputValue(now));
  };

  const customRange = useMemo(
    () => ({ from, to }),
    [from, to]
  );

  const filtered = useMemo(
    () => filterByDateRange(plans, customRange.from, customRange.to),
    [plans, customRange]
  );

  const summary = computeReportSummary(filtered);

  const monthCount = monthsBetween(customRange.from, customRange.to);
  const monthly = monthlyRequestSeries(filtered, monthCount);
  const categories = categoryDistribution(filtered);
  const statuses = statusDistribution(filtered);
  const trend = dailyRequestSeries(filtered);

  const hasRange = !!(customRange.from || customRange.to);

  const handleExport = () => {
    if (exporting || filtered.length === 0) return;

    try {
      setExporting(true);
      const range = hasRange
        ? `${customRange.from || "start"}_to_${customRange.to || "today"}`
        : "all_time";

      downloadCsv(
        `happen-event-requests_${range}.csv`,
        buildRequestsCsv(filtered)
      );
    } finally {
      setExporting(false);
    }
  };

  return (
    <AdminShell title="Reports" subtitle={`${filtered.length} request${filtered.length === 1 ? "" : "s"} in range`}>
      <div className="admin-page-head">
        <div>
          <span className="section-label">✦ Reports & Analytics</span>
          <h1 className="display-title">Reports</h1>
          <p>
            Request trends, category popularity and estimated booking value —
            exportable as CSV for your team.
          </p>
        </div>

        <div className="admin-page-head-actions">
          <button
            type="button"
            className="btn-plum"
            onClick={handleExport}
            disabled={exporting || filtered.length === 0}
            style={{ opacity: filtered.length === 0 ? 0.55 : 1 }}
          >
            <Download size={15} /> {exporting ? "Preparing…" : "Export CSV"}
          </button>
        </div>
      </div>

      {/* ── Estimate vs revenue notice ──────────────────────── */}
      <div className="card admin-notice">
        <Info size={17} aria-hidden="true" />
        <p>
          <strong>Estimated booking value is not revenue.</strong> All money
          figures below are estimates captured from customer requests and any
          admin-revised quotations. They are not confirmed or completed
          revenue.
        </p>
      </div>

      {/* ── Date range filter ───────────────────────────────── */}
      <div className="card admin-filters">
        <span className="admin-filter-label">
          <CalendarRange size={14} aria-hidden="true" /> Date range
        </span>

        <div className="admin-chip-row" role="group" aria-label="Date range presets">
          {PRESETS.map((option) => (
            <button
              key={option.id}
              type="button"
              className={`chip ${preset === option.id ? "active" : ""}`}
              onClick={() => applyPreset(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="admin-filter-row">
          <label className="admin-filter-label" htmlFor="report-from">
            From
          </label>
          <input
            id="report-from"
            type="date"
            className="input admin-date-input"
            value={from}
            onChange={(e) => {
              setFrom(e.target.value);
              setPreset("custom");
            }}
          />

          <label className="admin-filter-label" htmlFor="report-to">
            To
          </label>
          <input
            id="report-to"
            type="date"
            className="input admin-date-input"
            value={to}
            onChange={(e) => {
              setTo(e.target.value);
              setPreset("custom");
            }}
          />

          {hasRange && (
            <button
              type="button"
              className="btn-outline"
              onClick={() => applyPreset("all")}
            >
              <RotateCcw size={14} /> Reset
            </button>
          )}
        </div>
      </div>

      {plansLoading ? (
        <div className="admin-stat-grid">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="card admin-stat-card" aria-hidden="true">
              <span className="admin-skeleton" style={{ width: 34, height: 34, borderRadius: 10, display: "block" }} />
              <span className="admin-skeleton" style={{ width: "60%", height: 24, display: "block", marginTop: 16 }} />
              <span className="admin-skeleton" style={{ width: "80%", height: 12, display: "block", marginTop: 10 }} />
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={Inbox}
          title="No requests in this date range"
          action={
            <button type="button" className="btn-plum" onClick={() => applyPreset("all")}>
              Show all time
            </button>
          }
        >
          Adjust the date range to include more requests.
        </EmptyState>
      ) : (
        <>
          {/* ── Summary cards ────────────────────────────────── */}
          <div className="admin-stat-grid">
            <StatCard
              icon={Inbox}
              value={summary.total}
              label="Requests in Range"
              tone="var(--pastel-sky)"
              sublabel={`${monthCount} month view`}
            />
            <StatCard
              icon={CheckCircle2}
              value={summary.accepted}
              label="Accepted"
              tone="var(--pastel-mint)"
              accent="#2F4A28"
              sublabel={`${summary.rejected} rejected`}
            />
            <StatCard
              icon={XCircle}
              value={summary.rejected}
              label="Rejected"
              tone="var(--pastel-blush)"
              accent="#8F342A"
              sublabel={`${summary.pending} still pending`}
            />
            <StatCard
              icon={Percent}
              value={`${summary.acceptanceRate}%`}
              label="Acceptance Rate"
              tone="var(--pastel-lavender)"
              sublabel="Of decided requests"
            />
            <StatCard
              icon={Wallet}
              value={formatINR(summary.estimatedValue)}
              label="Est. Booking Value"
              tone="var(--pastel-butter)"
              accent="#7A5B12"
              sublabel="Estimate — not revenue"
            />
            <StatCard
              icon={Wallet}
              value={formatINR(summary.revisedValue)}
              label="Revised Quotations"
              tone="var(--pastel-lilac)"
              accent="#4E4051"
              sublabel="Admin revised totals"
            />
          </div>

          {/* ── Charts ───────────────────────────────────────── */}
          <div className="admin-chart-grid">
            <div className="card admin-chart-card">
              <div className="admin-chart-head">
                <div>
                  <h3>Total Requests by Month</h3>
                  <p>Submission volume across the selected range</p>
                </div>
              </div>
              <div style={{ width: "100%", height: 250 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthly} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(31,28,26,0.10)" vertical={false} />
                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#7E756E" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: "#7E756E" }} axisLine={false} tickLine={false} allowDecimals={false} />
                    <Tooltip {...CHART_TOOLTIP} cursor={{ fill: "rgba(104,88,107,0.08)" }} />
                    <Bar dataKey="requests" name="Requests" fill="#68586B" radius={[8, 8, 0, 0]} maxBarSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="card admin-chart-card">
              <div className="admin-chart-head">
                <div>
                  <h3>Accepted vs Rejected</h3>
                  <p>Decisions made in the selected range</p>
                </div>
              </div>
              <div style={{ width: "100%", height: 250 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statuses}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={54}
                      outerRadius={86}
                      paddingAngle={3}
                      stroke="rgba(255,255,255,0.85)"
                    >
                      {statuses.map((entry) => (
                        <Cell key={entry.key} fill={entry.fill} />
                      ))}
                    </Pie>
                    <Legend verticalAlign="bottom" height={34} iconType="circle" iconSize={9} wrapperStyle={{ fontSize: 12, color: "#5C5550" }} />
                    <Tooltip {...CHART_TOOLTIP} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="card admin-chart-card">
              <div className="admin-chart-head">
                <div>
                  <h3>Most Popular Categories</h3>
                  <p>Which events customers request most</p>
                </div>
              </div>
              <div style={{ width: "100%", height: 250 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={categories.slice(0, 7)}
                    layout="vertical"
                    margin={{ top: 8, right: 16, left: 24, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(31,28,26,0.10)" horizontal={false} />
                    <XAxis type="number" tick={{ fontSize: 12, fill: "#7E756E" }} axisLine={false} tickLine={false} allowDecimals={false} />
                    <YAxis type="category" dataKey="name" tick={{ fontSize: 12, fill: "#5C5550" }} axisLine={false} tickLine={false} width={110} />
                    <Tooltip {...CHART_TOOLTIP} cursor={{ fill: "rgba(104,88,107,0.08)" }} />
                    <Bar dataKey="value" name="Requests" radius={[0, 8, 8, 0]} maxBarSize={22}>
                      {categories.slice(0, 7).map((entry, index) => (
                        <Cell key={`bar-${index}`} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="card admin-chart-card">
              <div className="admin-chart-head">
                <div>
                  <h3>Monthly Booking Trend</h3>
                  <p>Estimated value over time — not revenue</p>
                </div>
              </div>
              <div style={{ width: "100%", height: 250 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={monthly} margin={{ top: 8, right: 8, left: -10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(31,28,26,0.10)" vertical={false} />
                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#7E756E" }} axisLine={false} tickLine={false} />
                    <YAxis
                      tick={{ fontSize: 12, fill: "#7E756E" }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v) => (v >= 100000 ? `${Math.round(v / 100000)}L` : v.toLocaleString("en-IN"))}
                    />
                    <Tooltip
                      {...CHART_TOOLTIP}
                      formatter={(value) => [formatINR(value), "Estimated value"]}
                    />
                    <Line
                      type="monotone"
                      dataKey="estimatedValue"
                      name="Estimated value"
                      stroke="#68586B"
                      strokeWidth={2.6}
                      dot={{ r: 3, fill: "#68586B" }}
                      activeDot={{ r: 5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* ── Daily detail ─────────────────────────────────── */}
          <div className="admin-section-head">
            <span className="section-label">✦ Daily Breakdown</span>
            <button
              type="button"
              className="btn-outline"
              onClick={handleExport}
              disabled={exporting}
            >
              <Download size={14} /> Export {filtered.length} rows as CSV
            </button>
          </div>

          <div className="card admin-table-card">
            <div className="admin-table-scroll">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Requests</th>
                    <th>Estimated Value</th>
                  </tr>
                </thead>
                <tbody>
                  {[...trend].reverse().slice(0, 30).map((row) => (
                    <tr key={row.date}>
                      <td data-label="Date">{row.date}</td>
                      <td data-label="Requests">
                        <span className="admin-pill">{row.requests}</span>
                      </td>
                      <td data-label="Estimated Value">{formatINR(row.estimatedValue)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </AdminShell>
  );
}
