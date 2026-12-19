import { createContext, useContext, useEffect, useState } from "react";

const AUTH_KEY = "happen_auth_user_v1";
const USERS_KEY = "happen_mock_users_v1";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(AUTH_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem(AUTH_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(AUTH_KEY);
    }
  }, [user]);

  const getStoredUsers = () => {
    try {
      return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    } catch {
      return [];
    }
  };

  // Swap this body with Firebase signInWithEmailAndPassword later
  const login = async ({ email, password }) => {
    const cleanEmail = email.trim().toLowerCase();
    const users = getStoredUsers();
    const found = users.find(
      (u) => u.email === cleanEmail && u.password === password
    );

    if (!found) {
      throw new Error("Invalid email or password.");
    }

    const sessionUser = {
      id: found.id,
      name: found.name,
      email: found.email,
      role: found.role
    };
    setUser(sessionUser);
    return sessionUser;
  };

  // Swap this body with Firebase createUserWithEmailAndPassword + Firestore write later
  const signup = async ({ name, email, password, role = "organizer" }) => {
    const cleanEmail = email.trim().toLowerCase();
    const users = getStoredUsers();

    if (users.some((u) => u.email === cleanEmail)) {
      throw new Error("An account with this email already exists.");
    }

    const newUser = {
      id: `USR-${Date.now()}`,
      name: name.trim(),
      email: cleanEmail,
      password,
      role
    };

    localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));

    const sessionUser = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role
    };
    setUser(sessionUser);
    return sessionUser;
  };

  // Swap this body with Firebase signOut later
  const logout = async () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
};