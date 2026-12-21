import { useEffect, useState } from "react";
import { Send } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { formatTime } from "./StatusChip";
import { InlineSpinner } from "./AdminUI";
import {
  subscribeToMessages,
  sendRequestMessage
} from "../../services/eventRequestService";

/**
 * Shared request conversation (Module 6).
 * Used by the admin request detail page and by the customer's
 * notifications page — same Firestore subcollection, same history.
 */
export default function RequestThread({ planId, emptyHint }) {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    setLoading(true);

    const unsubscribe = subscribeToMessages(
      planId,
      (items) => {
        setMessages(items);
        setLoading(false);
      },
      () => {
        setError("Could not load the conversation.");
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [planId]);

  const isAdminSender = user?.isAdmin === true;

  const sender = {
    id: user?.id || "",
    name: user?.name || user?.email || "Guest",
    role: isAdminSender ? "admin" : "customer"
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (sending || !text.trim()) return;

    try {
      setSending(true);
      setError("");
      await sendRequestMessage(planId, { text, sender });
      setText("");
    } catch (err) {
      setError(err.message || "Could not send the message.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="admin-thread">
      <div className="admin-thread-list" aria-live="polite">
        {loading ? (
          <p className="admin-thread-empty">
            <InlineSpinner /> Loading conversation…
          </p>
        ) : messages.length === 0 ? (
          <p className="admin-thread-empty">
            {emptyHint || "No messages yet — start the conversation."}
          </p>
        ) : (
          messages.map((m) => {
            const fromAdmin =
              m.senderRole === "admin" || m.senderRole === "organizer";
            const mine = fromAdmin === isAdminSender;

            return (
              <div
                key={m.id}
                className={`admin-bubble ${mine ? "is-mine" : "is-theirs"}`}
              >
                <div className="admin-bubble-head">
                  <strong>{m.senderName || "Guest"}</strong>
                  <span>{fromAdmin ? "Admin" : "Customer"}</span>
                  <time>{formatTime(m.createdAt)}</time>
                </div>
                <p>{m.text}</p>
              </div>
            );
          })
        )}
      </div>

      {error && <p className="admin-form-error">{error}</p>}

      <form className="admin-thread-compose" onSubmit={handleSend}>
        <input
          className="input"
          placeholder="Write a message about this request…"
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={2000}
          aria-label="Message"
        />
        <button
          type="submit"
          className="btn-plum"
          disabled={sending || !text.trim()}
        >
          {sending ? <InlineSpinner /> : <Send size={15} />} Send
        </button>
      </form>
    </div>
  );
}
