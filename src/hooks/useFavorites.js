import { useCallback, useEffect, useState } from "react";

import { useAuth } from "../context/AuthContext";
import { subscribeFavorites, setFavorite } from "../services/inspirationService";

/** Real-time set of the customer's favourited inspirations. */
export default function useFavorites() {
  const { user } = useAuth();
  const uid = user?.id;

  const [favorites, setFavorites] = useState(() => new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!uid) {
      setFavorites(new Set());
      setLoading(false);
      return;
    }

    const unsubscribe = subscribeFavorites(
      uid,
      (data) => {
        setFavorites(data);
        setLoading(false);
      },
      () => setLoading(false)
    );

    return unsubscribe;
  }, [uid]);

  const toggleFavorite = useCallback(
    async (inspirationId) => {
      if (!uid) throw new Error("Please sign in to save favourites.");

      const isFavorite = favorites.has(inspirationId);

      // Optimistic update — Firestore snapshot confirms it.
      setFavorites((prev) => {
        const next = new Set(prev);
        if (isFavorite) next.delete(inspirationId);
        else next.add(inspirationId);
        return next;
      });

      try {
        await setFavorite(uid, inspirationId, !isFavorite);
      } catch (error) {
        setFavorites((prev) => {
          const next = new Set(prev);
          if (isFavorite) next.add(inspirationId);
          else next.delete(inspirationId);
          return next;
        });
        throw error;
      }
    },
    [uid, favorites]
  );

  return {
    favorites,
    loading,
    signedIn: !!uid,
    isFavorite: (id) => favorites.has(id),
    toggleFavorite
  };
}
