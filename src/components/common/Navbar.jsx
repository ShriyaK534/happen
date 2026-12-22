import { useState, useEffect, useMemo } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, Search, ShoppingBag, User, Trash2 } from "lucide-react";
import BrandMark from "./BrandMark";
import { getCategoryBySlug } from "../../data/categories";
import { useAuth } from "../../context/AuthContext";
import { useEventPlans, planBelongsToUser } from "../../context/EventPlansContext";
import { useCart } from "../../context/CartContext";
import { EVENTS } from "../../data/events";
import {
  DECORATION_CATEGORIES,
  DECORATION_OPTIONS,
  budgetLabel
} from "../../data/decorationOptions";
import { formatINR } from "../../utils/formatCurrency";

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
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { plans } = useEventPlans();
  const cart = useCart();

  const isHome = pathname === "/";
  const portalSlug = pathname.startsWith("/category/")
    ? pathname.slice("/category/".length)
    : null;
  const isPortal = !!portalSlug && !!getCategoryBySlug(portalSlug);
  const [scrolled, setScrolled] = useState(false);
  const [portalDone, setPortalDone] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Top-right tools: search overlay + cart panel
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [cartOpen, setCartOpen] = useState(false);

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

  // Close overlays with Escape
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setCartOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // ── Search: events, decoration categories, decoration options ──────
  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return null;

    const events = EVENTS.filter(
      (e) =>
        (e.title || "").toLowerCase().includes(q) ||
        (e.category || "").toLowerCase().includes(q) ||
        (e.location || "").toLowerCase().includes(q)
    ).slice(0, 4);

    const categories = DECORATION_CATEGORIES.filter((c) =>
      c.name.toLowerCase().includes(q)
    ).slice(0, 3);

    const decorations = DECORATION_OPTIONS.filter((o) => {
      const cat = DECORATION_CATEGORIES.find((c) => c.id === o.categoryId);
      return (
        (cat?.name || "").toLowerCase().includes(q) ||
        `${cat?.name || ""} decor`.toLowerCase().includes(q) ||
        budgetLabel(o.budgetLevel).toLowerCase().includes(q)
      );
    }).slice(0, 4);

    return { events, categories, decorations };
  }, [query]);

  const goTo = (to) => {
    setSearchOpen(false);
    setCartOpen(false);
    setMenuOpen(false);
    setQuery("");
    navigate(to);
  };

  const openSearch = () => {
    setCartOpen(false);
    setSearchOpen(true);
  };

  const openCart = () => {
    setSearchOpen(false);
    setCartOpen((v) => !v);
  };

  const decorationLabel = (option) => {
    const cat = DECORATION_CATEGORIES.find((c) => c.id === option.categoryId);
    return `${cat?.name || "Decoration"} Decor — ${budgetLabel(option.budgetLevel)} Budget`;
  };

  const useHeroStyle = isPortal ? !portalDone : isHome && !scrolled;

  const searchOverlay = searchOpen && (
    <div className="nav-overlay" onClick={() => setSearchOpen(false)}>
      <div
        className="nav-search-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Search HAPPEN"
        onClick={(e) => e.stopPropagation()}
      >
        <label className="nav-search-field">
          <Search size={17} aria-hidden="true" />
          <input
            autoFocus
            type="search"
            className="input"
            placeholder="Search events, decoration categories, decorations…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search HAPPEN"
          />
          <button
            type="button"
            className="nav-search-close"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
          >
            <X size={17} />
          </button>
        </label>

        <div className="nav-search-results">
          {!searchResults ? (
            <p className="nav-search-hint">
              Try “wedding”, “birthday”, “haldi”, “corporate”…
            </p>
          ) : (
            <>
              {searchResults.events.length > 0 && (
                <div className="nav-search-group">
                  <span className="nav-search-group-label">Event packages</span>
                  {searchResults.events.map((ev) => (
                    <button
                      key={ev.id}
                      type="button"
                      className="nav-search-item"
                      onClick={() => goTo(`/events/${ev.id}`)}
                    >
                      <strong>{ev.title}</strong>
                      <span>{ev.category} · {ev.location}</span>
                    </button>
                  ))}
                </div>
              )}

              {searchResults.categories.length > 0 && (
                <div className="nav-search-group">
                  <span className="nav-search-group-label">Decoration categories</span>
                  {searchResults.categories.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      className="nav-search-item"
                      onClick={() => goTo(`/decoration-board?category=${c.id}`)}
                    >
                      <strong>{c.name}</strong>
                      <span>{c.tagline}</span>
                    </button>
                  ))}
                </div>
              )}

              {searchResults.decorations.length > 0 && (
                <div className="nav-search-group">
                  <span className="nav-search-group-label">Decoration options</span>
                  {searchResults.decorations.map((o) => (
                    <button
                      key={o.id}
                      type="button"
                      className="nav-search-item"
                      onClick={() => goTo(`/decoration-board/${o.id}`)}
                    >
                      <strong>{decorationLabel(o)}</strong>
                      <span>{formatINR(o.estimatedPrice)} starting estimate</span>
                    </button>
                  ))}
                </div>
              )}

              {searchResults.events.length === 0 &&
                searchResults.categories.length === 0 &&
                searchResults.decorations.length === 0 && (
                  <p className="nav-search-hint">
                    No matches for “{query.trim()}”. Try another word.
                  </p>
                )}
            </>
          )}
        </div>
      </div>
    </div>
  );

  const cartPanel = cartOpen && (
    <>
      <div className="nav-overlay nav-overlay-plain" onClick={() => setCartOpen(false)} />
      <div className="nav-cart-panel" role="dialog" aria-label="Decoration cart">
        <div className="nav-cart-head">
          <span>
            <ShoppingBag size={15} aria-hidden="true" /> Cart ({cart.count})
          </span>
          <button type="button" onClick={() => setCartOpen(false)} aria-label="Close cart">
            <X size={16} />
          </button>
        </div>

        {cart.items.length === 0 ? (
          <div className="nav-cart-empty">
            <p>Your cart is empty — shortlist decorations you love.</p>
            <button
              type="button"
              className="btn-plum"
              onClick={() => goTo("/decoration-board")}
            >
              Browse decorations
            </button>
          </div>
        ) : (
          <>
            <ul className="nav-cart-list">
              {cart.items.map((item) => (
                <li key={item.id}>
                  <img src={item.image} alt="" aria-hidden="true" />
                  <div>
                    <strong>{decorationLabel(item)}</strong>
                    <span>{formatINR(item.estimatedPrice)} starting estimate</span>
                  </div>
                  <div className="nav-cart-item-actions">
                    <button
                      type="button"
                      className="nav-cart-book"
                      onClick={() => goTo(`/decoration-board/${item.id}/book`)}
                    >
                      Book
                    </button>
                    <button
                      type="button"
                      className="nav-cart-remove"
                      onClick={() => cart.removeItem(item.id)}
                      aria-label="Remove from cart"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="nav-cart-foot">
              <button type="button" className="btn-outline" onClick={() => cart.clear()}>
                Clear cart
              </button>
              <button type="button" className="btn-plum" onClick={() => goTo("/decoration-board")}>
                Browse more
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );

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

            {/* Top-right tools: Search · Cart · Profile */}
            <button
              type="button"
              className="nav-icon-btn"
              onClick={openSearch}
              aria-label="Search"
              title="Search"
            >
              <Search size={17} />
            </button>

            <button
              type="button"
              className="nav-icon-btn"
              onClick={openCart}
              aria-label={`Cart, ${cart.count} item${cart.count === 1 ? "" : "s"}`}
              title="Cart"
            >
              <ShoppingBag size={17} />
              {cart.count > 0 && <span className="nav-icon-badge">{cart.count}</span>}
            </button>

            <button
              type="button"
              className="nav-icon-btn"
              onClick={() => goTo(user ? "/profile" : "/auth")}
              aria-label={user ? "Profile" : "Login"}
              title={user ? "Profile" : "Login"}
            >
              <User size={17} />
            </button>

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

      {searchOverlay}
      {cartPanel}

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
          <NavLink to="/decoration-board">Decoration Board</NavLink>
          <NavLink to="/inspiration-board">Inspiration Board</NavLink>
          <NavLink to="/my-bookings">My Bookings</NavLink>
          <NavLink to="/saved-events">Saved Events</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>

          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              setSearchOpen(true);
            }}
            style={{
              background: "none",
              border: "none",
              padding: 0,
              textAlign: "left",
              font: "inherit",
              color: "inherit",
              cursor: "pointer"
            }}
          >
            Search
          </button>

          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              setCartOpen(true);
            }}
            style={{
              background: "none",
              border: "none",
              padding: 0,
              textAlign: "left",
              font: "inherit",
              color: "inherit",
              cursor: "pointer"
            }}
          >
            Cart ({cart.count})
          </button>

          <NavLink to={user ? "/profile" : "/auth"}>
            {user ? "Profile" : "Login"}
          </NavLink>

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
              <NavLink to="/auth?role=admin">Admin Login</NavLink>
            </>
          )}
        </div>
      )}
    </>
  );
}
