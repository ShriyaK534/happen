import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { subscribeCustomers } from "../services/customerService";

/**
 * Live list of registered customers from the `users` collection.
 * Only admins receive data — Firestore rules reject other callers.
 */
export default function useCustomers() {
  const { user } = useAuth();
  const isAdmin = user?.isAdmin === true;

  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isAdmin) {
      setCustomers([]);
      setLoading(false);
      return undefined;
    }

    setLoading(true);
    setError(null);

    const unsubscribe = subscribeCustomers(
      (items) => {
        setCustomers(items);
        setLoading(false);
      },
      (err) => {
        setError(err);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [isAdmin]);

  return { customers, loading, error };
}
