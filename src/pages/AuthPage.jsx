import { useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const isAdminRole = (r) => r === "admin" || r === "organizer";

export default function AuthPage({ initialMode }) {
  const { login, signup, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const [mode, setMode] = useState(initialMode || "login"); // "login" | "signup"
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  // Two account options on both login & signup: customer or admin.
  const [role, setRole] = useState(() =>
    searchParams.get("role") === "admin" ? "admin" : "customer"
  );
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      let session;

      if (mode === "login") {
        session = await login({ email, password });

        // The chosen option must match the account's actual role.
        const accountIsAdmin = isAdminRole(session.role);
        if (role === "admin" && !accountIsAdmin) {
          await logout();
          throw new Error(
            "This account is not an Admin account. Choose Customer and try again."
          );
        }
        if (role === "customer" && accountIsAdmin) {
          await logout();
          throw new Error(
            "This is an Admin account. Choose Admin to sign in."
          );
        }
      } else {
        if (!name.trim()) throw new Error("Please enter your full name.");
        if (password.length < 6) {
          throw new Error("Password must be at least 6 characters.");
        }
        session = await signup({ name, email, password, role });
      }

      const redirectTo =
        location.state?.from || (isAdminRole(session.role) ? "/admin" : "/");
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  const switchMode = (next) => {
    setMode(next);
    setError("");
  };

  return (
    <div className="auth-page">
      <div className="container">
        <div className="auth-shell">
          {/* Left Editorial Brand Panel */}
          <div className="auth-brand-panel">
            <span className="section-label" style={{ color: "var(--rose)" }}>
              ✦ Happen Studio
            </span>
            <h1 className="auth-brand-title">
              Curate every moment,
              <br />
              <em>behind the scenes.</em>
            </h1>
            <p className="auth-brand-copy">
              Sign in to discover event packages and book packages as a customer — or
              manage incoming package requests and celebrations from the admin
              studio.
            </p>
            <div className="auth-brand-tags">
              <span>Weddings</span>
              <span>College Fests</span>
              <span>Birthdays</span>
              <span>Corporate</span>
              <span>Concerts</span>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="auth-form-panel">
            <div className="auth-toggle">
              <button
                type="button"
                className={`auth-tab ${mode === "login" ? "is-active" : ""}`}
                onClick={() => switchMode("login")}
              >
                Log In
              </button>
              <button
                type="button"
                className={`auth-tab ${mode === "signup" ? "is-active" : ""}`}
                onClick={() => switchMode("signup")}
              >
                Sign Up
              </button>
            </div>

            <h2 className="auth-heading">
              {mode === "login"
                ? "Welcome back"
                : role === "admin"
                ? "Create admin account"
                : "Create customer account"}
            </h2>
            <p className="auth-subtext">
              {mode === "login"
                ? role === "admin"
                  ? "Sign in to review package requests and manage events."
                  : "Enter your details to continue exploring events."
                : role === "admin"
                ? "Set up an admin account to run the studio."
                : "Set up your account to start booking packages."}
            </p>

            {error && <div className="auth-error">{error}</div>}

            <form onSubmit={handleSubmit} className="auth-form">
              {mode === "signup" && (
                <div className="auth-field">
                  <label htmlFor="auth-name">Full Name</label>
                  <input
                    id="auth-name"
                    type="text"
                    className="input"
                    placeholder="e.g. Ananya Rao"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              )}

              <div className="auth-field">
                <label htmlFor="auth-email">Email Address</label>
                <input
                  id="auth-email"
                  type="email"
                  className="input"
                  placeholder="you@happen.events"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="auth-field">
                <label htmlFor="auth-password">Password</label>
                <input
                  id="auth-password"
                  type="password"
                  className="input"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className="auth-field">
                <label>{mode === "login" ? "Log in as" : "Sign up as"}</label>
                <div className="auth-role-group" role="group" aria-label="Account type">
                  <button
                    type="button"
                    className={`auth-role-btn ${role === "customer" ? "is-active" : ""}`}
                    onClick={() => setRole("customer")}
                    aria-pressed={role === "customer"}
                  >
                    <strong>Customer</strong>
                    <span>Discover events &amp; book packages</span>
                  </button>
                  <button
                    type="button"
                    className={`auth-role-btn ${role === "admin" ? "is-active" : ""}`}
                    onClick={() => setRole("admin")}
                    aria-pressed={role === "admin"}
                  >
                    <strong>Admin</strong>
                    <span>Manage events &amp; package requests</span>
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="btn-coral auth-submit"
                disabled={submitting}
              >
                {submitting
                  ? "Please wait..."
                  : mode === "login"
                  ? role === "admin"
                    ? "Log In as Admin"
                    : "Log In"
                  : "Create Account"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
