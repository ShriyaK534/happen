
import { useState } from "react";
import {
  useLocation,
  useNavigate,
  useSearchParams
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";

const isAdminRole = (role) =>
  role === "admin" || role === "organizer";

export default function AuthPage({ initialMode }) {
  const { login, signup, logout } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const [mode, setMode] = useState(initialMode || "login");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [role, setRole] = useState(() =>
    searchParams.get("role") === "admin"
      ? "admin"
      : "customer"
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
        session = await login({
          email: email.trim(),
          password
        });

        const accountIsAdmin = isAdminRole(session.role);

        if (role === "admin" && !accountIsAdmin) {
          await logout();

          throw new Error(
            "This is not an Admin account. Please select Customer."
          );
        }

        if (role === "customer" && accountIsAdmin) {
          await logout();

          throw new Error(
            "This is an Admin account. Please select Admin."
          );
        }
      } else {
        if (!name.trim()) {
          throw new Error("Please enter your full name.");
        }

        if (password.length < 6) {
          throw new Error(
            "Password must contain at least 6 characters."
          );
        }

        // Public registration always creates a Customer.
        session = await signup({
          name: name.trim(),
          email: email.trim(),
          password,
          role: "customer"
        });
      }

      const redirectTo = isAdminRole(session.role)
        ? "/admin"
        : (location.state?.from || "/");

      navigate(redirectTo, { replace: true });

    } catch (err) {
      console.error("Authentication error:", err);

      const messages = {
        "auth/email-already-in-use":
          "This email is already registered.",
        "auth/invalid-email":
          "Please enter a valid email address.",
        "auth/weak-password":
          "Please choose a stronger password.",
        "auth/invalid-credential":
          "Incorrect email or password.",
        "auth/network-request-failed":
          "Network error. Please check your internet connection."
      };

      setError(
        messages[err.code] ||
        err.message ||
        "Something went wrong. Please try again."
      );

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

            <span
              className="section-label"
              style={{ color: "var(--rose)" }}
            >
              ✦ Happen Studio
            </span>

            <h1 className="auth-brand-title">
              Curate every moment,
              <br />
              <em>behind the scenes.</em>
            </h1>

            <p className="auth-brand-copy">
              Sign in to discover event packages and book
              celebrations, or manage incoming requests
              through the Happen admin studio.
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

            {/* Login / Signup Toggle */}

            <div className="auth-toggle">

              <button
                type="button"
                className={`auth-tab ${
                  mode === "login" ? "is-active" : ""
                }`}
                onClick={() => switchMode("login")}
              >
                Log In
              </button>

              <button
                type="button"
                className={`auth-tab ${
                  mode === "signup" ? "is-active" : ""
                }`}
                onClick={() => switchMode("signup")}
              >
                Sign Up
              </button>

            </div>

            {/* Heading */}

            <h2 className="auth-heading">
              {mode === "login"
                ? "Welcome back"
                : "Create your customer account"}
            </h2>

            <p className="auth-subtext">
              {mode === "login"
                ? role === "admin"
                  ? "Sign in to review package requests and manage events."
                  : "Enter your details to continue exploring events."
                : "Create your account and start planning your next celebration."}
            </p>

            {/* Error Message */}

            {error && (
              <div className="auth-error" role="alert">
                {error}
              </div>
            )}

            {/* Authentication Form */}

            <form
              onSubmit={handleSubmit}
              className="auth-form"
            >

              {/* Full Name - Signup Only */}

              {mode === "signup" && (
                <div className="auth-field">

                  <label htmlFor="auth-name">
                    Full Name
                  </label>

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

              {/* Email */}

              <div className="auth-field">

                <label htmlFor="auth-email">
                  Email Address
                </label>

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

              {/* Password */}

              <div className="auth-field">

                <label htmlFor="auth-password">
                  Password
                </label>

                <input
                  id="auth-password"
                  type="password"
                  className="input"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                />

              </div>

              {/* Role Selection - Login Only */}

              {mode === "login" && (
                <div className="auth-field">

                  <label>
                    Log in as
                  </label>

                  <div
                    className="auth-role-group"
                    role="group"
                    aria-label="Account type"
                  >

                    <button
                      type="button"
                      className={`auth-role-btn ${
                        role === "customer" ? "is-active" : ""
                      }`}
                      onClick={() => setRole("customer")}
                      aria-pressed={role === "customer"}
                    >
                      <strong>Customer</strong>
                      <span>
                        Discover events &amp; book packages
                      </span>
                    </button>

                    <button
                      type="button"
                      className={`auth-role-btn ${
                        role === "admin" ? "is-active" : ""
                      }`}
                      onClick={() => setRole("admin")}
                      aria-pressed={role === "admin"}
                    >
                      <strong>Admin</strong>
                      <span>
                        Manage events &amp; package requests
                      </span>
                    </button>

                  </div>

                </div>
              )}

              {/* Submit Button */}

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
                    : "Create Customer Account"}
              </button>

            </form>

          </div>
        </div>
      </div>
    </div>
  );
}
