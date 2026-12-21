
import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

import {
  collection,
  addDoc,
  onSnapshot,
  query,
  where,
  serverTimestamp,
  getDocs,
  writeBatch
} from "firebase/firestore";

import { db } from "../../firebase/config";
import { useAuth } from "./AuthContext";
import {
  REQUEST_STATUSES,
  saveQuotation,
  requestModification,
  setRequestStatus
} from "../services/eventRequestService";
import { createAdminNotification } from "../services/notificationService";

const EventPlansContext = createContext(null);
const COLLECTION_NAME = "eventPlans";

export function EventPlansProvider({ children }) {
  const { user, loading: authLoading } = useAuth();

  const [plans, setPlans] = useState([]);
  const [plansLoading, setPlansLoading] = useState(true);

  const isAdmin = user?.isAdmin === true;

  // Listen to Firestore requests in real time.
  useEffect(() => {
    if (authLoading) return;

    if (!user?.id) {
      setPlans([]);
      setPlansLoading(false);
      return;
    }

    setPlansLoading(true);

    const plansCollection = collection(db, COLLECTION_NAME);

    // Admin sees every request.
    // Customers see only their own requests.
    const plansQuery = isAdmin
      ? query(plansCollection)
      : query(
          plansCollection,
          where("customerId", "==", user.id)
        );

    const unsubscribe = onSnapshot(
      plansQuery,
      (snapshot) => {
        const loadedPlans = snapshot.docs.map((document) => {
          const data = document.data();

          return {
            id: document.id,
            ...data,
            createdAt: data.createdAt?.toMillis
              ? data.createdAt.toMillis()
              : data.createdAt,
            decidedAt: data.decidedAt?.toMillis
              ? data.decidedAt.toMillis()
              : data.decidedAt
          };
        });

        loadedPlans.sort(
          (a, b) => (b.createdAt || 0) - (a.createdAt || 0)
        );

        setPlans(loadedPlans);
        setPlansLoading(false);
      },
      (error) => {
        console.error("Error loading event requests:", error);
        setPlansLoading(false);
      }
    );

    return unsubscribe;
  }, [user?.id, user?.isAdmin, authLoading, isAdmin]);

  // Save a package booking or custom event request.
  const addPlan = async (plan) => {
    if (!user?.id) {
      throw new Error("Please log in before submitting a request.");
    }

    const customer = {
      id: user.id,
      name: user.name || "",
      email: user.email || "",
      role: user.role || "customer",
      ...(plan.customer || {})
    };

    const entry = {
      ...plan,
      customer,
      customerId: user.id,
      customerName: customer.name,
      customerEmail: customer.email,
      status: "pending",
      createdAt: serverTimestamp()
    };

    const docRef = await addDoc(
      collection(db, COLLECTION_NAME),
      entry
    );

    // Notify the admin about the new request (Module 8).
    // A failed notification must never block the customer's submission.
    try {
      await createAdminNotification({
        type: "new_request",
        planId: docRef.id,
        title: "New event request",
        body: `${customer.name || "A customer"} submitted "${entry.eventTitle || entry.event?.title || entry.eventName || "an event request"}".`,
        actorId: user.id,
        actorName: customer.name || ""
      });
    } catch (error) {
      console.warn("Admin notification failed:", error);
    }

    return {
      id: docRef.id,
      ...entry
    };
  };

  // Admin accepts, rejects or requests changes on a request.
  const decidePlan = async (id, status) => {
    if (!isAdmin) {
      throw new Error("Only an admin can update request status.");
    }

    if (!REQUEST_STATUSES.includes(status)) {
      throw new Error("Invalid request status.");
    }

    await setRequestStatus(id, status);
  };

  // Admin saves a revised quotation (original estimate stays untouched).
  const reviseQuotation = async (id, quote) => {
    if (!isAdmin) {
      throw new Error("Only an admin can revise a quotation.");
    }

    await saveQuotation(id, {
      ...quote,
      revisedBy: user?.email || ""
    });
  };

  // Admin asks the customer to modify their requirements.
  const askForModification = async (id, note) => {
    if (!isAdmin) {
      throw new Error("Only an admin can request modifications.");
    }

    await requestModification(id, note, user?.email || "");
  };

  // Admin clears all requests.
  const clearPlans = async () => {
    if (!isAdmin) {
      throw new Error("Only an admin can clear requests.");
    }

    const snapshot = await getDocs(
      collection(db, COLLECTION_NAME)
    );

    // Firestore batches support up to 500 operations.
    const documents = snapshot.docs;

    for (let i = 0; i < documents.length; i += 500) {
      const batch = writeBatch(db);

      documents.slice(i, i + 500).forEach((document) => {
        batch.delete(document.ref);
      });

      await batch.commit();
    }
  };

  return (
    <EventPlansContext.Provider
      value={{
        plans,
        setPlans,
        addPlan,
        clearPlans,
        decidePlan,
        reviseQuotation,
        askForModification,
        plansLoading
      }}
    >
      {children}
    </EventPlansContext.Provider>
  );
}

export const useEventPlans = () => {
  const ctx = useContext(EventPlansContext);

  if (!ctx) {
    throw new Error(
      "useEventPlans must be used inside EventPlansProvider"
    );
  }

  return ctx;
};

export function planBelongsToUser(plan, user) {
  if (!user || !plan) return false;

  if (plan.customerId && user.id) {
    return plan.customerId === user.id;
  }

  const planEmail = (
    plan.customer?.email || plan.customerEmail || ""
  ).toLowerCase();

  const userEmail = (user.email || "").toLowerCase();

  if (planEmail && userEmail) {
    return planEmail === userEmail;
  }

  const planName = plan.customer?.name || plan.customerName || "";

  return !!planName && planName === user.name;
}
