import { Link } from "react-router-dom";
import BrandMark from "./BrandMark";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link
              to="/"
              className="nav-emblem"
              style={{ color: "#FFFFFF", marginBottom: 14 }}
            >
              <BrandMark size={24} />
              <span>Happen</span>
            </Link>
            <p
              style={{
                color: "rgba(255,255,255,0.68)",
                fontFamily: "var(--font-display)",
                fontSize: 22,
                lineHeight: 1.25,
                maxWidth: 300
              }}
            >
              &ldquo;Life is full of moments. Let&apos;s make them happen.&rdquo;
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
              <Link to="/events">Explore Events</Link>
              <Link to="/plan-event">Plan an Event</Link>
              <Link to="/saved-events">Saved Events</Link>
            </div>
          </div>
          <div>
            <h4>Account (Demo)</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/my-bookings">My Bookings</Link>
              <Link to="/my-tickets">My Tickets</Link>
              <Link to="/profile">Profile</Link>
            </div>
          </div>
          <div>
            <h4>Company</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
              <Link to="/about">About Us</Link>
              <Link to="/contact">Contact</Link>
              <Link to="/login">Login</Link>
              <Link to="/signup">Sign Up</Link>
            </div>
          </div>
        </div>
        <p
          style={{
            paddingTop: 24,
            fontSize: 13,
            color: "rgba(255,255,255,0.48)",
            textAlign: "center"
          }}
        >
          © 2026 HAPPEN — Frontend demonstration. Bookings, auth, and event plan generation are simulated locally.
        </p>
      </div>
    </footer>
  );
}
