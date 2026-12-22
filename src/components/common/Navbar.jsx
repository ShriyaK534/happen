import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import BrandMark from "./BrandMark";
import { getCategoryBySlug } from "../../data/categories";
import { useAuth } from "../../context/AuthContext";
import { useEventPlans, planBelongsToUser } from "../../context/EventPlansContext";

const NAV_LEFT = [
  { to: "/", label: "Home", end: true },
  { to: "/events", label: "Explore Events" },
  { to: "/plan-event", label: "Plan an Event" },
  { to: "/inspiration-board", label: "Inspiration Board" },
  { to: "/my-bookings", label: "My Bookings" }
];

const isAdminRole = (r) => r === "admin" || r === "organizer";

export default function Navbar() {
  const { pathname } = useLocation();
  const { user, logout } = useAuth();
  const { plans } = useEventPlans();
  const isHome = pathname === "/";
  const portalSlug = pathname.startsWith("/category/")
    ? pathname.slice("/category/".length)
    : null;
  const isPortal = !!portalSlug && !!getCategoryBySlug(portalSlug);
  const [scrolled, setScrolled] = useState(false);
  const [portalDone, setPortalDone] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const isAdmin = user?.isAdmin === true || isAdminRole(user?.role);
  const pendingCount = user
    ? plans.filter(
        (p) =>
          planBelongsToUser(p, user) && (p.status || "pending") === "pending"
      ).length
    : 0;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 56);

      // On category portals, keep the transparent hero navbar for the whole
      // video intro — the solid bar appears only once the video has finished
      // (75% of the runway) and the reveal content is on screen.
      if (isPortal) {
        const portal = document.querySelector(".cat-portal");
        if (portal) {
          const range = portal.offsetHeight - window.innerHeight;
          const progress = range > 0 ? -portal.getBoundingClientRect().top / range : 0;
          setPortalDone(progress >= 0.75);
        } else {
          setPortalDone(false);
        }
      } else {
        setPortalDone(false);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname, isPortal]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const useHeroStyle = isPortal ? !portalDone : isHome && !scrolled;

  return (
    <>
      <header className={`navbar ${useHeroStyle ? "nav-hero" : "nav-solid"}`}>
        <div className="container nav-inner">
          <nav className="nav-group-left" aria-label="Primary Left Navigation">
            {NAV_LEFT.map(({ to, label, end }) => (
              <NavLink key={to} to={to} end={end} className="nav-link">
                {label}
              </NavLink>
            ))}
          </nav>

          <Link to="/" className="nav-emblem" aria-label="HAPPEN Home">
            <BrandMark size={24} />
            <span>Happen</span>
          </Link>

          <nav className="nav-group-right" aria-label="Primary Right Navigation">
            <NavLink to="/about" className="nav-link">About</NavLink>
            <NavLink to="/contact" className="nav-link">Contact</NavLink>
            {user ? (
              <>
                {isAdmin ? (
                  <NavLink to="/admin" className="nav-link">Dashboard</NavLink>
                ) : (
                  <NavLink to="/notifications" className="nav-link">
                    Notifications
                    {pendingCount > 0 && (
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          minWidth: 17,
                          height: 17,
                          padding: "0 5px",
                          marginLeft: 6,
                          borderRadius: 999,
                          background: "var(--coral)",
                          color: "#fff",
                          fontSize: 10.5,
                          fontWeight: 700,
                          lineHeight: 1
                        }}
                      >
                        {pendingCount}
                      </span>
                    )}
                  </NavLink>
                )}
                <button
                  type="button"
                  className="nav-link"
                  onClick={() => logout()}
                  style={{ background: "none", border: "none", padding: 0, cursor: "pointer", font: "inherit" }}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink to="/auth" className="nav-link">Login</NavLink>
                <NavLink to="/auth?role=admin" className="nav-link">Admin</NavLink>
              </>
            )}
          </nav>

          <button
            type="button"
            className="nav-mobile-toggle"
            aria-label="Open navigation menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={19} />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="nav-mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
          <button
            type="button"
            className="drawer-close"
            aria-label="Close navigation menu"
            onClick={() => setMenuOpen(false)}
          >
            <X size={20} />
          </button>
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/events">Explore Events</NavLink>
          <NavLink to="/plan-event">Plan an Event</NavLink>
          <NavLink to="/inspiration-board">Inspiration Board</NavLink>
          <NavLink to="/my-bookings">My Bookings</NavLink>
          <NavLink to="/saved-events">Saved Events</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          {user ? (
            <>
              {isAdmin ? (
                <NavLink to="/admin">Dashboard</NavLink>
              ) : (
                <NavLink to="/notifications">
                  Notifications{pendingCount > 0 ? ` (${pendingCount})` : ""}
                </NavLink>
              )}
              <button
                type="button"
                onClick={() => logout()}
                style={{ background: "none", border: "none", padding: 0, cursor: "pointer", font: "inherit", color: "inherit" }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/auth">Login</NavLink>
              <NavLink to="/auth?role=admin">Admin Login</NavLink>
            </>
          )}
        </div>
      )}
    </>
  );
}
