
import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

import {
  onAuthStateChanged,
  getIdTokenResult
} from "firebase/auth";

import { auth } from "../../firebase/config";

import {
  registerCustomer,
  loginUser,
  logoutUser
} from "../services/authService";

import {
  getUserProfile
} from "../services/userservices";

const AuthContext = createContext(null);

const ADMIN_ROLES = ["admin", "organizer"];

/**
 * Build the session user from the Firebase account, the Firestore profile
 * and the Firebase custom claim.
 *
 * Trust model (Module 9):
 *  - `claimAdmin` comes from a Firebase custom claim (set server-side only)
 *    and is the production-grade admin signal.
 *  - `profile.role` is kept for backwards compatibility with existing admin
 *    accounts. Firestore rules prevent users from changing their own role,
 *    so it can never be raised by the frontend.
 */
const buildSessionUser = async (firebaseUser, profile) => {
  let claimAdmin = false;

  try {
    const token = await getIdTokenResult(firebaseUser);
    claimAdmin = token?.claims?.admin === true;
  } catch (error) {
    console.warn("Could not read auth claims:", error);
  }

  const profileRole = profile?.role || "customer";
  const role = claimAdmin ? "admin" : profileRole;

  return {
    id: firebaseUser.uid,
    name: profile?.name || "",
    email: firebaseUser.email,
    role,
    claimAdmin,
    isAdmin: claimAdmin || ADMIN_ROLES.includes(profileRole)
  };
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      try {
        if (firebaseUser) {
          const profile = await getUserProfile(firebaseUser.uid);
          const sessionUser = await buildSessionUser(firebaseUser, profile);
          setUser(sessionUser);
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error("Auth state error:", error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  const signup = async ({ name, email, password, role }) => {
    // Public registration must never grant admin privileges.
    if (role === "admin" || role === "organizer") {
      throw new Error(
        "Admin accounts must be created through an authorized process."
      );
    }

    const firebaseUser = await registerCustomer(
      name.trim(),
      email.trim().toLowerCase(),
      password
    );

    const sessionUser = {
      id: firebaseUser.uid,
      name: name.trim(),
      email: firebaseUser.email,
      role: "customer",
      claimAdmin: false,
      isAdmin: false
    };

    setUser(sessionUser);
    return sessionUser;
  };

  const login = async ({ email, password }) => {
    const firebaseUser = await loginUser(
      email.trim().toLowerCase(),
      password
    );

    const profile = await getUserProfile(firebaseUser.uid);
    const sessionUser = await buildSessionUser(firebaseUser, profile);

    setUser(sessionUser);
    return sessionUser;
  };

  const logout = async () => {
    await logoutUser();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, login, signup, logout, loading }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);

  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return ctx;
};
