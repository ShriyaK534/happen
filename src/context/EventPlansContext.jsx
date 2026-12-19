import { createContext, useContext, useEffect, useState } from "react";

const PLANS_KEY = "happen_event_plans_v1";

const EventPlansContext = createContext(null);

function loadPlans() {
  try {
    const raw = localStorage.getItem(PLANS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/**
 * Shared event-plan state (auth/admin WIP).
 * Holds "Book Package" selections — these surface as notifications
 * on the admin dashboard. Persisted to localStorage.
 */
export function EventPlansProvider({ children }) {
  const [plans, setPlans] = useState(loadPlans);

  useEffect(() => {
    try {
      localStorage.setItem(PLANS_KEY, JSON.stringify(plans));
    } catch {
      /* storage unavailable — keep in-memory state */
    }
  }, [plans]);

  // Record a package selection made by a customer.
  const addPlan = (plan) => {
    const entry = {
      id: `PLAN-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: Date.now(),
      status: "pending",
      ...plan
    };
    setPlans((prev) => [entry, ...prev]);
    return entry;
  };

  const clearPlans = () => setPlans([]);

  // Admin accepts or rejects a package request.
  const decidePlan = (id, status) => {
    setPlans((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, status, decidedAt: Date.now() } : p
      )
    );
  };

  return (
    <EventPlansContext.Provider
      value={{ plans, setPlans, addPlan, clearPlans, decidePlan }}
    >
      {children}
    </EventPlansContext.Provider>
  );
}

export const useEventPlans = () => {
  const ctx = useContext(EventPlansContext);
  if (!ctx) throw new Error("useEventPlans must be used inside EventPlansProvider");
  return ctx;
};

/** Does this package request belong to the given user? */
export function planBelongsToUser(plan, user) {
  if (!user || !plan) return false;
  const planEmail = (plan.customer?.email || plan.customerEmail || "").toLowerCase();
  const userEmail = (user.email || "").toLowerCase();
  if (planEmail && userEmail) return planEmail === userEmail;
  const planName = plan.customer?.name || plan.customerName || "";
  return !!planName && planName === user.name;
}
