import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const ADMIN_ROLES = ["admin", "organizer"];

export default function ProtectedAdminRoute({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  // Wait for the auth state (and custom claims) before deciding.
  if (loading) {
    return (
      <div
        className="page-top-offset"
        style={{
          minHeight: "60vh",
          display: "grid",
          placeItems: "center",
          color: "var(--ink-soft)",
          fontSize: 14.5
        }}
      >
        Checking your access…
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" state={{ from: location.pathname }} replace />;
  }

  // `isAdmin` combines the Firebase custom claim with the trusted
  // profile role — never a value the frontend can raise itself.
  const allowed = user.isAdmin === true || ADMIN_ROLES.includes(user.role);

  if (!allowed) {
    return <Navigate to="/" replace />;
  }

  return children;
}
