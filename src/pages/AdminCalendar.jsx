import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  CalendarClock,
  Sparkles
} from "lucide-react";

import { useEventPlans } from "../context/EventPlansContext";
import AdminShell from "../components/admin/AdminShell";
import { EmptyState, RowSkeleton } from "../components/admin/AdminUI";
import { StatusChip, formatTime } from "../components/admin/StatusChip";
import { planEventDate, planStatus } from "../utils/adminAnalytics";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MONTH_LABELS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const STATUS_DOT = {
  pending: "#8C7B99",
  accepted: "#5E8B7E",
  rejected: "#B56576",
  changes_requested: "#C9A227"
};

const dateKey = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

const startOfWeek = (d) => {
  const date = new Date(d);
  date.setHours(0, 0, 0, 0);
  const day = (date.getDay() + 6) % 7; // Monday-first
  date.setDate(date.getDate() - day);
  return date;
};

const addDays = (d, days) => {
  const date = new Date(d);
  date.setDate(date.getDate() + days);
  return date;
};

const isSameDay = (a, b) => dateKey(a) === dateKey(b);

export default function AdminCalendar() {
  const { plans, plansLoading } = useEventPlans();
  const navigate = useNavigate();

  const [view, setView] = useState("month"); // 'month' | 'week'
  const [cursor, setCursor] = useState(() => new Date());

  // Index the existing Firestore requests by their event date.
  const eventsByDate = useMemo(() => {
    const map = new Map();

    plans.forEach((p) => {
      const date = planEventDate(p);
      if (!date) return;
      const key = dateKey(date);
      const list = map.get(key) || [];
      list.push(p);
      map.set(key, list);
    });

    map.forEach((list) =>
      list.sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0))
    );

    return map;
  }, [plans]);

  const undated = plans.filter((p) => !planEventDate(p));

  const upcomingAccepted = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return plans
      .filter((p) => {
        const date = planEventDate(p);
        return date && planStatus(p) === "accepted" && date >= today;
      })
      .sort((a, b) => planEventDate(a) - planEventDate(b))
      .slice(0, 8);
  }, [plans]);

  const monthCells = useMemo(() => {
    const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
    const offset = (first.getDay() + 6) % 7;
    const start = addDays(first, -offset);

    return Array.from({ length: 42 }, (_, i) => addDays(start, i));
  }, [cursor]);

  const weekCells = useMemo(() => {
    const start = startOfWeek(cursor);
    return Array.from({ length: 7 }, (_, i) => addDays(start, i));
  }, [cursor]);

  const goPrev = () =>
    setCursor((c) =>
      view === "month"
        ? new Date(c.getFullYear(), c.getMonth() - 1, 1)
        : addDays(c, -7)
    );

  const goNext = () =>
    setCursor((c) =>
      view === "month"
        ? new Date(c.getFullYear(), c.getMonth() + 1, 1)
        : addDays(c, 7)
    );

  const goToday = () => setCursor(new Date());

  const heading =
    view === "month"
      ? `${MONTH_LABELS[cursor.getMonth()]} ${cursor.getFullYear()}`
      : `${weekCells[0].toLocaleDateString(undefined, { day: "numeric", month: "short" })} – ${weekCells[6].toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })}`;

  const renderEventChip = (p) => {
    const status = planStatus(p);
    const title = p.eventTitle || p.event?.title || p.eventName || "Event";

    return (
      <button
        key={p.id}
        type="button"
        className="admin-cal-event"
        style={{ borderLeftColor: STATUS_DOT[status] || STATUS_DOT.pending }}
        title={`${title} — ${status.replace("_", " ")}`}
        onClick={(e) => {
          e.stopPropagation();
          navigate(`/admin/requests/${p.id}`);
        }}
      >
        <span className="admin-cal-dot" style={{ background: STATUS_DOT[status] || STATUS_DOT.pending }} />
        {title}
      </button>
    );
  };

  const renderDay = (day, inMonth) => {
    const key = dateKey(day);
    const events = eventsByDate.get(key) || [];
    const today = isSameDay(day, new Date());

    return (
      <div
        key={key}
        className={`admin-cal-cell ${inMonth ? "" : "is-outside"} ${today ? "is-today" : ""}`}
      >
        <span className="admin-cal-daynum">{day.getDate()}</span>
        <div className="admin-cal-events">
          {events.slice(0, 3).map(renderEventChip)}
          {events.length > 3 && (
            <span className="admin-cal-more">+{events.length - 3} more</span>
          )}
        </div>
      </div>
    );
  };

  return (
    <AdminShell title="Calendar" subtitle={`${plans.length} scheduled request${plans.length === 1 ? "" : "s"}`}>
      <div className="admin-page-head">
        <div>
          <span className="section-label">✦ Event Calendar</span>
          <h1 className="display-title">Event Calendar</h1>
          <p>
            Every accepted and pending request, placed on the calendar straight
            from Firestore. Click any event to open its full details.
          </p>
        </div>

        <div className="admin-page-head-actions">
          <div className="admin-view-toggle" role="group" aria-label="Calendar view">
            <button
              type="button"
              className={`chip ${view === "month" ? "active" : ""}`}
              onClick={() => setView("month")}
            >
              <CalendarDays size={14} /> Month
            </button>
            <button
              type="button"
              className={`chip ${view === "week" ? "active" : ""}`}
              onClick={() => setView("week")}
            >
              <CalendarClock size={14} /> Week
            </button>
          </div>
        </div>
      </div>

      <div className="admin-cal-layout">
        {/* ── Calendar ──────────────────────────────────────── */}
        <div className="card admin-cal-card">
          <div className="admin-cal-toolbar">
            <button type="button" className="btn-outline" onClick={goPrev} aria-label="Previous">
              <ChevronLeft size={16} />
            </button>
            <h2>{heading}</h2>
            <button type="button" className="btn-outline" onClick={goNext} aria-label="Next">
              <ChevronRight size={16} />
            </button>
            <button type="button" className="btn-plum" onClick={goToday}>
              Today
            </button>
          </div>

          <div className="admin-cal-weekdays">
            {WEEKDAYS.map((d) => (
              <span key={d}>{d}</span>
            ))}
          </div>

          {plansLoading ? (
            <RowSkeleton rows={3} />
          ) : view === "month" ? (
            <div className="admin-cal-grid">
              {monthCells.map((day) =>
                renderDay(day, day.getMonth() === cursor.getMonth())
              )}
            </div>
          ) : (
            <div className="admin-cal-grid is-week">
              {weekCells.map((day) => renderDay(day, true))}
            </div>
          )}

          <div className="admin-cal-legend">
            {Object.entries(STATUS_DOT).map(([status, color]) => (
              <span key={status}>
                <i style={{ background: color }} />
                {status.replace("_", " ")}
              </span>
            ))}
          </div>
        </div>

        {/* ── Upcoming accepted ─────────────────────────────── */}
        <aside className="card admin-cal-upcoming">
          <h3>
            <Sparkles size={16} strokeWidth={1.7} aria-hidden="true" />
            Upcoming Accepted Events
          </h3>

          {plansLoading ? (
            <RowSkeleton rows={3} />
          ) : upcomingAccepted.length === 0 ? (
            <EmptyState icon={CalendarClock} title="No upcoming events">
              Accept a request with a future event date and it will appear here.
            </EmptyState>
          ) : (
            <ul className="admin-upcoming-list">
              {upcomingAccepted.map((p) => {
                const date = planEventDate(p);

                return (
                  <li key={p.id}>
                    <button
                      type="button"
                      onClick={() => navigate(`/admin/requests/${p.id}`)}
                    >
                      <span className="admin-upcoming-date">
                        <strong>{date.getDate()}</strong>
                        {MONTH_LABELS[date.getMonth()].slice(0, 3)}
                      </span>
                      <span className="admin-upcoming-body">
                        <strong>
                          {p.eventTitle || p.event?.title || p.eventName || "Event"}
                        </strong>
                        <span>
                          {p.customer?.name || p.customerName || "Guest"}
                          {p.location ? ` · ${p.location}` : ""}
                        </span>
                        <time>{formatTime(p.createdAt)}</time>
                      </span>
                      <StatusChip status={planStatus(p)} size="sm" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}

          {undated.length > 0 && (
            <p className="admin-cal-note">
              {undated.length} request{undated.length === 1 ? "" : "s"}{" "}
              {undated.length === 1 ? "has" : "have"} no event date yet
              (TBD) and {undated.length === 1 ? "is" : "are"} not shown on the
              calendar.
            </p>
          )}
        </aside>
      </div>
    </AdminShell>
  );
}
