import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
  subscribeAdminNotifications,
  markNotificationRead,
  markNotificationsRead
} from "../services/notificationService";

/**
 * Live admin notification feed (Module 8).
 * Data lives in Firestore, so it survives page refreshes.
 */
export default function useAdminNotifications() {
  const { user } = useAuth();
  const isAdmin = user?.isAdmin === true;

  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isAdmin) {
      setNotifications([]);
      setLoading(false);
      return undefined;
    }

    setLoading(true);
    setError(null);

    const unsubscribe = subscribeAdminNotifications(
      (items) => {
        setNotifications(items);
        setLoading(false);
      },
      (err) => {
        setError(err);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [isAdmin]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markRead = async (id) => {
    try {
      await markNotificationRead(id);
    } catch (err) {
      console.error("Could not mark notification read:", err);
    }
  };

  const markAllRead = async () => {
    const unread = notifications.filter((n) => !n.read).map((n) => n.id);
    if (unread.length === 0) return;

    try {
      await markNotificationsRead(unread);
    } catch (err) {
      console.error("Could not mark notifications read:", err);
    }
  };

  return {
    notifications,
    unreadCount,
    loading,
    error,
    markRead,
    markAllRead
  };
}
