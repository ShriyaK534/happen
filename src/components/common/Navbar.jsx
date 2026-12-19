import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import BrandMark from "./BrandMark";

export default function Navbar() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 56);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const useHeroStyle = isHome && !scrolled;

  return (
    <>
      <header className={`navbar ${useHeroStyle ? "nav-hero" : "nav-solid"}`}>
        <div className="container nav-inner">
          <nav className="nav-group-left" aria-label="Primary Left Navigation">
            <NavLink to="/" end className="nav-link">Home</NavLink>
            <NavLink to="/events" className="nav-link">Explore</NavLink>
            <NavLink to="/plan-event" className="nav-link">Plan an Event</NavLink>
          </nav>

          <Link to="/" className="nav-emblem" aria-label="HAPPEN Home">
            <BrandMark size={24} />
            <span>Happen</span>
          </Link>

          <nav className="nav-group-right" aria-label="Primary Right Navigation">
            <NavLink to="/about" className="nav-link">About</NavLink>
            <NavLink to="/contact" className="nav-link">Contact</NavLink>
            <NavLink to="/login" className="nav-link">Account</NavLink>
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
          <NavLink to="/saved-events">Saved Events</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <NavLink to="/login">Login</NavLink>
        </div>
      )}
    </>
  );
}
