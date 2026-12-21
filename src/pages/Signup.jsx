
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerCustomer } from "../services/authService";

export default function Signup() {
  console.log("SIGNUP COMPONENT LOADED");
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();

    console.log("SIGNUP BUTTON CLICKED");
    setError("");

    // Validate passwords
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    try {
      setLoading(true);

      console.log("Calling Firebase registration...");

      // Register user in Firebase Authentication
      const result = await registerCustomer(
        name.trim(),
        email.trim(),
        password
      );

      console.log("FIREBASE USER CREATED:", result.uid);

      // Registration successful
      navigate("/");

    } catch (err) {
      console.error("SIGNUP ERROR:", err.code, err.message);

      const messages = {
        "auth/email-already-in-use":
          "This email is already registered.",

        "auth/invalid-email":
          "Please enter a valid email address.",

        "auth/weak-password":
          "Please choose a stronger password.",

        "auth/operation-not-allowed":
          "Email and password sign-in is not enabled in Firebase.",

        "auth/network-request-failed":
          "Network error. Please check your internet connection.",

        "auth/api-key-not-valid":
          "Firebase API key is invalid. Check your Firebase configuration."
      };

      setError(
        messages[err.code] ||
        err.message ||
        "Registration failed. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-page">
      <div className="container">
        <div className="auth-shell">

          <div className="auth-brand-panel">
            <h1 className="auth-brand-title">
              Every celebration begins with a little <em>wonder.</em>
            </h1>

            <p className="auth-brand-copy">
              Create your Happen account and bring your celebrations,
              event plans and bookings together in one place.
            </p>

            <div className="auth-brand-tags">
              <span>Plan Events</span>
              <span>Book Tickets</span>
              <span>Celebrate More</span>
            </div>
          </div>

          <div className="auth-form-panel">
            <p className="section-label">Happen Account</p>

            <h2 className="auth-heading">Create Account</h2>

            <p className="auth-subtext">
              Join Happen and start planning your next celebration.
            </p>

            {error && (
              <div className="auth-error" role="alert">
                {error}
              </div>
            )}

            <form
              className="auth-form"
              onSubmit={handleSignup}
            >

              <div className="auth-field">
                <label htmlFor="signup-name">Full Name</label>
                <input
                  id="signup-name"
                  className="input"
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="auth-field">
                <label htmlFor="signup-email">Email Address</label>
                <input
                  id="signup-email"
                  className="input"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="auth-field">
                <label htmlFor="signup-password">Password</label>
                <input
                  id="signup-password"
                  className="input"
                  type="password"
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                />
              </div>

              <div className="auth-field">
                <label htmlFor="signup-confirm">
                  Confirm Password
                </label>
                <input
                  id="signup-confirm"
                  className="input"
                  type="password"
                  placeholder="Re-enter your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn-plum auth-submit"
                disabled={loading}
              >
                {loading ? "Creating Account..." : "Create Account"}
              </button>

            </form>

            <p className="auth-subtext" style={{ marginTop: "20px" }}>
              Already have an account?{" "}
              <Link to="/login">Login</Link>
            </p>

          </div>
        </div>
      </div>
    </section>
  );
}
