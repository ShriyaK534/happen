import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "happen_saved_events_v1";

export function useSavedEvents() {
  const [savedIds, setSavedIds] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // ignore storage errors
    }
    window.dispatchEvent(new CustomEvent("happen:saved-change", { detail: savedIds }));
  }, [savedIds]);

  useEffect(() => {
    const sync = (e) => {
      if (Array.isArray(e.detail)) setSavedIds(e.detail);
    };
    window.addEventListener("happen:saved-change", sync);
    return () => window.removeEventListener("happen:saved-change", sync);
  }, []);

  const toggleSave = useCallback((eventId) => {
    setSavedIds((prev) =>
      prev.includes(eventId) ? prev.filter((id) => id !== eventId) : [...prev, eventId]
    );
  }, []);

  const isSaved = useCallback((eventId) => savedIds.includes(eventId), [savedIds]);

  return { savedIds, toggleSave, isSaved };
}
