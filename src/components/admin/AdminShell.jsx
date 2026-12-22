import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Inbox,
  CalendarDays,
  Users,
  BarChart3,
  BellRing,
  Images,
  Sparkles,
  LogOut,
  ArrowLeft,
  Menu,
  X
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";
import useAdminNotifications from "../../hooks/useAdminNotifications";
import BrandMark from "../common/BrandMark";

const NAV_ITEMS = [
  { to: "/admin", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/admin/requests", label: "Requests", icon: Inbox },
  { to: "/admin/decoration-bookings", label: "Decoration Bookings", icon: Sparkles },
  { to: "/admin/moodboards", label: "Moodboards", icon: Images },
  { to: "/admin/calendar", label: "Calendar", icon: CalendarDays },
  { to: "/admin/customers", label: "Customers", icon: Users },
  { to: "/admin/reports", label: "Reports", icon: BarChart3 },
  { to: "/admin/notifications", label: "Notifications", icon: BellRing }
];

/**
 * Shared chrome for every admin page: fixed sidebar, top bar with the
 * notification bell, and a responsive off-canvas menu on mobile.
 */
export default function AdminShell({ title, subtitle, children }) {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  const { unreadCount } = useAdminNotifications();
  const [menuOpen, setMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    if (loggingOut) return;
    try {
      setLoggingOut(true);
      await logout();
    } finally {
      setLoggingOut(false);
    }
  };

  const initials = (user?.name || user?.email || "A")
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const nav = (
    <nav className="admin-nav" aria-label="Admin navigation">
      {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
        <NavLink key={to} to={to} end={end} className="admin-nav-link">
          <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
          <span>{label}</span>
          {label === "Notifications" && unreadCount > 0 && (
            <span className="admin-nav-badge">{unreadCount}</span>
          )}
        </NavLink>
      ))}
    </nav>
  );

  return (
    <div className="admin-layout page-top-offset">
      {/* ── Sidebar ─────────────────────────────────────────── */}
      <aside className={`admin-sidebar ${menuOpen ? "is-open" : ""}`}>
        <div className="admin-sidebar-head">
          <Link to="/" className="admin-brand" aria-label="HAPPEN home">
            <BrandMark size={22} />
            <span>
              Happen <em>Admin</em>
            </span>
          </Link>

          <button
            type="button"
            className="admin-drawer-close"
            aria-label="Close admin menu"
            onClick={() => setMenuOpen(false)}
          >
            <X size={18} />
          </button>
        </div>

        {nav}

        <div className="admin-sidebar-foot">
          <Link to="/" className="admin-foot-link">
            <ArrowLeft size={15} /> Back to site
          </Link>
          <button
            type="button"
            className="admin-foot-link"
            onClick={handleLogout}
            disabled={loggingOut}
          >
            <LogOut size={15} /> {loggingOut ? "Logging out…" : "Log out"}
          </button>
        </div>
      </aside>

      {menuOpen && (
        <button
          type="button"
          className="admin-drawer-backdrop"
          aria-label="Close admin menu"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* ── Main column ─────────────────────────────────────── */}
      <div className="admin-main">
        <header className="admin-topbar">
          <button
            type="button"
            className="admin-menu-btn"
            aria-label="Open admin menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={18} />
          </button>

          <div className="admin-topbar-title">
            <strong>{title}</strong>
            {subtitle && <span>{subtitle}</span>}
          </div>

          <div className="admin-topbar-actions">
            <Link
              to="/admin/notifications"
              className="admin-bell"
              aria-label={`Notifications (${unreadCount} unread)`}
            >
              <BellRing size={17} strokeWidth={1.8} />
              {unreadCount > 0 && <span className="admin-bell-badge">{unreadCount}</span>}
            </Link>

            <span className="admin-avatar" title={user?.email || ""}>
              {initials}
            </span>
          </div>
        </header>

        <div className="admin-content">{children}</div>
      </div>
    </div>
  );
}
