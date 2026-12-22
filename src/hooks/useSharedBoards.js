import { useEffect, useState } from "react";

import {
  subscribeSharedBoards,
  subscribeSharedBoardItems
} from "../services/inspirationSharingService";

/** Admin: every moodboard customers have explicitly shared. */
export function useSharedBoards() {
  const [boards, setBoards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const unsubscribe = subscribeSharedBoards(
      (data) => {
        setBoards(data);
        setError("");
        setLoading(false);
      },
      (err) => {
        setError(err.message || "Could not load shared moodboards.");
        setLoading(false);
      }
    );

    return unsubscribe;
  }, []);

  return { boards, loading, error };
}

/** Admin: live items of one shared board. */
export function useSharedBoardItems(ownerUid, boardId) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!ownerUid || !boardId) {
      setItems([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const unsubscribe = subscribeSharedBoardItems(
      ownerUid,
      boardId,
      (data) => {
        setItems(data);
        setError("");
        setLoading(false);
      },
      (err) => {
        setError(err.message || "Could not load the board images.");
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [ownerUid, boardId]);

  return { items, loading, error };
}
