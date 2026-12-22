import { useCallback, useEffect, useState } from "react";

import { useAuth } from "../context/AuthContext";
import {
  subscribeBoards,
  subscribeBoardItems,
  createBoard,
  updateBoard,
  deleteBoard
} from "../services/inspirationService";

/** Real-time moodboards of the signed-in customer. */
export default function useInspirationBoards() {
  const { user } = useAuth();
  const uid = user?.id;

  const [boards, setBoards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!uid) {
      setBoards([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const unsubscribe = subscribeBoards(
      uid,
      (data) => {
        setBoards(data);
        setError("");
        setLoading(false);
      },
      (err) => {
        setError(err.message || "Could not load your moodboards.");
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [uid]);

  const create = useCallback(
    (payload) => {
      if (!uid) return Promise.reject(new Error("Please sign in first."));
      return createBoard(uid, user?.name || user?.email || "", payload);
    },
    [uid, user?.name, user?.email]
  );

  const update = useCallback(
    (boardId, patch) => {
      if (!uid) return Promise.reject(new Error("Please sign in first."));
      return updateBoard(uid, boardId, patch);
    },
    [uid]
  );

  const remove = useCallback(
    (boardId) => {
      if (!uid) return Promise.reject(new Error("Please sign in first."));
      return deleteBoard(uid, boardId);
    },
    [uid]
  );

  return {
    boards,
    loading,
    error,
    signedIn: !!uid,
    createBoard: create,
    updateBoard: update,
    removeBoard: remove
  };
}

/** Real-time items (saved inspirations) of one of the customer's boards. */
export function useBoardItems(boardId) {
  const { user } = useAuth();
  const uid = user?.id;

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!uid || !boardId) {
      setItems([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const unsubscribe = subscribeBoardItems(
      uid,
      boardId,
      (data) => {
        setItems(data);
        setError("");
        setLoading(false);
      },
      (err) => {
        setError(err.message || "Could not load this board.");
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [uid, boardId]);

  return { items, loading, error };
}
