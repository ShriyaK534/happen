import { Link } from "react-router-dom";
import {
  LayoutDashboard,
  LogOut,
  ArrowLeft,
  Inbox,
  Clock3,
  CheckCircle2,
  XCircle,
  Users,
  CalendarClock,
  BellRing,
  ChevronRight,
  RefreshCw,
  Wallet
} from "lucide-react";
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
  AreaChart,
  Area
} from "recharts";

import { useAuth } from "../context/AuthContext";
import { useEventPlans } from "../context/EventPlansContext";
import useCustomers from "../hooks/useCustomers";

import AdminShell from "../components/admin/AdminShell";
import StatCard from "../components/admin/StatCard";
import ChartCard from "../components/admin/ChartCard";
import { StatSkeleton, EmptyState } from "../components/admin/AdminUI";
import { StatusChip, formatTime } from "../components/admin/StatusChip";
import { formatINR } from "../utils/formatCurrency";
import {
  computeRequestStats,
  monthlyRequestSeries,
  monthlyValueSeries,
  categoryDistribution,
  statusDistribution
} from "../utils/adminAnalytics";

// Re-exported for existing imports (Notifications.jsx, AdminRequestDetail.jsx).
export { StatusChip, formatTime };

const ROLE_LABEL = {
  admin: "Admin",
  organizer: "Admin",
  customer: "Customer",
  user: "Customer",
  guest: "Guest"
};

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

const PENDING_FILL = "#8C7B99";
const ACCEPTED_FILL = "#5E8B7E";
const REJECTED_FILL = "#B56576";
const CHANGES_FILL = "#C9A227";

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const { plans, plansLoading, clearPlans } = useEventPlans();
  const { customers, loading: customersLoading } = useCustomers();

  const stats = computeRequestStats(plans, customers);
  const loading = plansLoading || customersLoading;

  const monthlyRequests = monthlyRequestSeries(plans, 6);
  const monthlyValue = monthlyValueSeries(plans, 6);
  const categories = categoryDistribution(plans);
  const statuses = statusDistribution(plans);

  const recent = plans.slice(0, 5);

  return (
    <AdminShell title="Overview" subtitle="Live analytics from Firestore">
      {/* ── Heading ─────────────────────────────────────────── */}
      <div className="admin-page-head">
        <div>
          <span className="section-label">✦ Admin Area</span>
          <h1 className="display-title">Admin Dashboard</h1>
          <p>
            Welcome{user?.name ? `, ${user.name}` : ""}. Review, accept or
            reject every request a customer submits.
          </p>
        </div>

        <div className="admin-page-head-actions">
          <Link to="/admin/requests" className="btn-plum">
            <Inbox size={15} /> Review Requests
          </Link>
          <Link to="/" className="btn-outline">
            <ArrowLeft size={15} /> Back to Home
          </Link>
          <button type="button" className="btn-outline" onClick={() => logout()}>
            <LogOut size={15} /> Log out
          </button>
        </div>
      </div>

      {/* ── Account strip ───────────────────────────────────── */}
      <div className="card admin-account-strip">
        <span className="corner-arrow-btn" aria-hidden="true">
          <LayoutDashboard size={16} strokeWidth={1.7} />
        </span>
        <div>
          <strong>Signed in as {user?.email}</strong>
          <span>Role: {ROLE_LABEL[user?.role] || "Admin"}</span>
        </div>
        <Link to="/admin/notifications" className="admin-account-link">
          <BellRing size={14} /> Notifications
        </Link>
      </div>

      {/* ── Analytics cards (Module 1) ──────────────────────── */}
      <div className="admin-stat-grid">
        {loading ? (
          Array.from({ length: 6 }).map((_, i) => <StatSkeleton key={i} />)
        ) : (
          <>
            <StatCard
              icon={Inbox}
              value={stats.total}
              label="Total Event Requests"
              tone="var(--pastel-sky)"
              sublabel="All time"
            />
            <StatCard
              icon={Clock3}
              value={stats.pending}
              label="Pending Requests"
              tone="var(--pastel-lavender)"
              sublabel={stats.changesRequested > 0 ? `${stats.changesRequested} need changes` : "Awaiting review"}
            />
            <StatCard
              icon={CheckCircle2}
              value={stats.accepted}
              label="Accepted Requests"
              tone="var(--pastel-mint)"
              accent="#2F4A28"
              sublabel="Confirmed bookings"
            />
            <StatCard
              icon={XCircle}
              value={stats.rejected}
              label="Rejected Requests"
              tone="var(--pastel-blush)"
              accent="#8F342A"
              sublabel="Declined requests"
            />
            <StatCard
              icon={Users}
              value={stats.customers}
              label="Total Customers"
              tone="var(--pastel-lilac)"
              sublabel="Registered accounts"
            />
            <StatCard
              icon={CalendarClock}
              value={stats.upcoming}
              label="Upcoming Events"
              tone="var(--pastel-butter)"
              accent="#7A5B12"
              sublabel="Accepted & scheduled"
            />
          </>
        )}
      </div>

      {/* ── Charts (Module 1) ───────────────────────────────── */}
      <div className="admin-chart-grid">
        <ChartCard
          title="Monthly Event Requests"
          subtitle="Requests submitted over the last 6 months"
          loading={loading}
          height={250}
        >
          <BarChart data={monthlyRequests} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(31,28,26,0.10)" vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#7E756E" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: "#7E756E" }} axisLine={false} tickLine={false} allowDecimals={false} />
            <Tooltip {...CHART_TOOLTIP} cursor={{ fill: "rgba(104,88,107,0.08)" }} />
            <Bar dataKey="requests" name="Requests" fill="#68586B" radius={[8, 8, 0, 0]} maxBarSize={42} />
          </BarChart>
        </ChartCard>

        <ChartCard
          title="Monthly Estimated Booking Value"
          subtitle="Customer estimates — not confirmed revenue"
          loading={loading}
          height={250}
        >
          <AreaChart data={monthlyValue} margin={{ top: 8, right: 8, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="valueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8C7B99" stopOpacity={0.55} />
                <stop offset="100%" stopColor="#8C7B99" stopOpacity={0.04} />
              </linearGradient>
            </defs>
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
            <Area
              type="monotone"
              dataKey="estimatedValue"
              name="Estimated value"
              stroke="#68586B"
              strokeWidth={2.4}
              fill="url(#valueGradient)"
            />
          </AreaChart>
        </ChartCard>

        <ChartCard
          title="Event Category Distribution"
          subtitle="Which categories customers request most"
          loading={loading}
          height={250}
        >
          <PieChart>
            <Pie
              data={categories}
              dataKey="value"
              nameKey="name"
              innerRadius={54}
              outerRadius={86}
              paddingAngle={3}
              stroke="rgba(255,255,255,0.85)"
            >
              {categories.map((entry, index) => (
                <Cell key={`cat-${index}`} fill={entry.fill} />
              ))}
            </Pie>
            <Legend
              verticalAlign="bottom"
              height={34}
              iconType="circle"
              iconSize={9}
              wrapperStyle={{ fontSize: 12, color: "#5C5550" }}
            />
            <Tooltip {...CHART_TOOLTIP} />
          </PieChart>
        </ChartCard>

        <ChartCard
          title="Request Status Distribution"
          subtitle="Pending, accepted, rejected & changes requested"
          loading={loading}
          height={250}
        >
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
                <Cell
                  key={entry.key}
                  fill={
                    entry.key === "pending"
                      ? PENDING_FILL
                      : entry.key === "accepted"
                        ? ACCEPTED_FILL
                        : entry.key === "rejected"
                          ? REJECTED_FILL
                          : CHANGES_FILL
                  }
                />
              ))}
            </Pie>
            <Legend
              verticalAlign="bottom"
              height={34}
              iconType="circle"
              iconSize={9}
              wrapperStyle={{ fontSize: 12, color: "#5C5550" }}
            />
            <Tooltip {...CHART_TOOLTIP} />
          </PieChart>
        </ChartCard>
      </div>

      {/* ── Estimated value summary ─────────────────────────── */}
      <div className="card admin-value-banner">
        <span className="admin-stat-icon" aria-hidden="true">
          <Wallet size={17} strokeWidth={1.8} />
        </span>
        <div>
          <strong>{formatINR(stats.estimatedValue)}</strong>
          <span>
            Total estimated booking value across {stats.total} request
            {stats.total === 1 ? "" : "s"}. This is an estimate, not completed
            revenue.
          </span>
        </div>
        <Link to="/admin/reports" className="btn-outline">
          Open Reports <ChevronRight size={15} />
        </Link>
      </div>

      {/* ── Recent requests ─────────────────────────────────── */}
      <div className="admin-section-head">
        <span className="section-label">✦ Recent Requests</span>
        <Link to="/admin/requests" className="btn-outline">
          View all <ChevronRight size={15} />
        </Link>
      </div>

      {plansLoading ? (
        <StatSkeleton />
      ) : recent.length === 0 ? (
        <EmptyState icon={BellRing} title="No requests yet">
          When a customer plans an event or books a package, the request will
          appear here in real time.
        </EmptyState>
      ) : (
        <div style={{ display: "grid", gap: 12 }}>
          {recent.map((p) => (
            <Link
              key={p.id}
              to={`/admin/requests/${p.id}`}
              className="card admin-request-row"
            >
              <span className="corner-arrow-btn" aria-hidden="true">
                <Inbox size={16} strokeWidth={1.7} />
              </span>

              <span className="admin-request-main">
                <strong>
                  {p.eventTitle || p.event?.title || p.eventName || "Event request"}
                </strong>
                <span>
                  {p.customer?.name || p.customerName || "Guest"}
                  {(p.customer?.email || p.customerEmail) &&
                    ` · ${p.customer?.email || p.customerEmail}`}
                </span>
                <span>
                  {p.category || p.event?.category || p.eventType || "—"}
                  {p.priceLabel ? ` · ${p.priceLabel}` : ""} · {formatTime(p.createdAt)}
                </span>
              </span>

              <span className="admin-request-tail">
                <StatusChip status={p.status} />
                <ChevronRight size={17} color="var(--ink-soft)" />
              </span>
            </Link>
          ))}
        </div>
      )}

      {/* ── Quick actions ───────────────────────────────────── */}
      <div className="admin-quick-grid">
        <Link to="/admin/requests" className="card admin-quick-card">
          <Inbox size={18} strokeWidth={1.7} />
          <strong>Manage Requests</strong>
          <span>Search, filter and decide on every request</span>
        </Link>
        <Link to="/admin/calendar" className="card admin-quick-card">
          <CalendarClock size={18} strokeWidth={1.7} />
          <strong>Event Calendar</strong>
          <span>See accepted events by month and week</span>
        </Link>
        <Link to="/admin/customers" className="card admin-quick-card">
          <Users size={18} strokeWidth={1.7} />
          <strong>Customers</strong>
          <span>Browse profiles and their request history</span>
        </Link>
        <Link to="/admin/reports" className="card admin-quick-card">
          <RefreshCw size={18} strokeWidth={1.7} />
          <strong>Reports & CSV</strong>
          <span>Export filtered reports for your team</span>
        </Link>
      </div>
    </AdminShell>
  );
}
