import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft, Images, Send, Trash2, MessageSquareQuote, Palette,
  StickyNote, Link2, Wallet, AlertCircle, Loader2, Check
} from "lucide-react";

import AdminShell from "../components/admin/AdminShell";
import { RowSkeleton, EmptyState, ErrorState } from "../components/admin/AdminUI";
import { formatTime } from "../components/admin/StatusChip";
import { useSharedBoards, useSharedBoardItems } from "../hooks/useSharedBoards";
import { addBoardFeedback, removeBoardFeedback } from "../services/inspirationSharingService";
import { useAuth } from "../context/AuthContext";
import InspirationImage from "../components/inspiration/InspirationImage";

/**
 * Admin — one shared moodboard: images, palette, notes, links and the
 * feedback conversation. Admins can write and delete feedback; customers
 * can read it but never edit it (firestore.rules).
 */
export default function AdminMoodboardDetail() {
  const { ownerUid, boardId } = useParams();
  const { user } = useAuth();

  const { boards, loading, error } = useSharedBoards();
  const { items, loading: itemsLoading, error: itemsError } = useSharedBoardItems(ownerUid, boardId);

  const board = useMemo(
    () => boards.find((b) => b.id === boardId && b.ownerUid === ownerUid),
    [boards, boardId, ownerUid]
  );

  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [actionError, setActionError] = useState("");
  const [notice, setNotice] = useState("");

  const feedback = Array.isArray(board?.adminFeedback) ? board.adminFeedback : [];
  const palettes = Array.isArray(board?.palettes) ? board.palettes : [];
  const links = Array.isArray(board?.links) ? board.links : [];

  const submitFeedback = async (e) => {
    e.preventDefault();
    if (busy) return;
    setActionError("");
    setNotice("");

    if (!text.trim()) {
      setActionError("Write some feedback first.");
      return;
    }

    try {
      setBusy(true);
      await addBoardFeedback(ownerUid, boardId, {
        text: text.trim(),
        author: user?.name || "HAPPEN Team"
      });
      setText("");
      setNotice("Feedback sent — the customer sees it on their board.");
    } catch (err) {
      setActionError(err?.message || "Could not send feedback.");
    } finally {
      setBusy(false);
    }
  };

  const deleteFeedback = async (id) => {
    setActionError("");
    try {
      await removeBoardFeedback(ownerUid, boardId, id);
      setNotice("Feedback removed.");
    } catch (err) {
      setActionError(err?.message || "Could not remove feedback.");
    }
  };

  if (error) {
    return (
      <AdminShell title="Moodboard" subtitle="Shared board">
        <ErrorState
          message="Could not load this moodboard. Make sure you are signed in as an admin."
          onRetry={() => window.location.reload()}
        />
      </AdminShell>
    );
  }

  if (loading) {
    return (
      <AdminShell title="Moodboard" subtitle="Shared board">
        <RowSkeleton rows={6} />
      </AdminShell>
    );
  }

  if (!board) {
    return (
      <AdminShell title="Moodboard" subtitle="Shared board">
        <EmptyState
          icon={Images}
          title="Board unavailable"
          action={
            <Link to="/admin/moodboards" className="btn-plum">
              Back to moodboards
            </Link>
          }
        >
          This board is not shared any more — the customer stopped sharing it, so
          access was revoked immediately.
        </EmptyState>
      </AdminShell>
    );
  }

  return (
    <AdminShell
      title={board.name}
      subtitle={`${board.ownerName || "Customer"} · ${board.eventType || "Event"}`}
    >
      <Link to="/admin/moodboards" className="admin-back-link">
        <ArrowLeft size={14} /> All shared moodboards
      </Link>

      <div className="admin-page-head">
        <div>
          <span className="section-label">✦ Shared Moodboard</span>
          <h1 className="display-title">{board.name}</h1>
          <p>
            {board.ownerName || "Unnamed customer"} · {board.eventType || "Event type not set"}
            {board.sharedAt ? ` · Shared ${formatTime(board.sharedAt)}` : ""}
            {" · "}
            {items.length} image{items.length === 1 ? "" : "s"}
          </p>
        </div>
      </div>

      {(board.budgetExpectation || board.specialRequirements) && (
        <div className="card admin-mood-prefs">
          {board.budgetExpectation && (
            <p>
              <Wallet size={14} aria-hidden="true" />{" "}
              <strong>Budget expectation:</strong> ₹{board.budgetExpectation}
            </p>
          )}
          {board.specialRequirements && (
            <p>
              <AlertCircle size={14} aria-hidden="true" />{" "}
              <strong>Special requirements:</strong> {board.specialRequirements}
            </p>
          )}
        </div>
      )}

      {/* ── Feedback composer ── */}
      <section className="card admin-mood-feedback">
        <h2><MessageSquareQuote size={16} /> Feedback to the customer</h2>
        {actionError && (
          <p className="insp-inline-error" role="alert"><AlertCircle size={14} /> {actionError}</p>
        )}
        {notice && (
          <p className="insp-inline-success" role="status"><Check size={14} /> {notice}</p>
        )}

        <form onSubmit={submitFeedback} className="admin-mood-feedback-form">
          <textarea
            className="textarea"
            rows={3}
            maxLength={1200}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Recommendations, tweaks, palette advice, must-have elements…"
          />
          <button type="submit" className="btn-plum" disabled={busy}>
            {busy ? <><Loader2 size={14} className="spin" /> Sending…</> : <><Send size={14} /> Send feedback</>}
          </button>
        </form>

        {feedback.length > 0 && (
          <ul className="admin-mood-feedback-list">
            {feedback.map((fb) => (
              <li key={fb.id}>
                <p>{fb.text}</p>
                <small>
                  {fb.author || "HAPPEN Team"} ·{" "}
                  {fb.createdAt ? new Date(fb.createdAt).toLocaleString() : ""}
                </small>
                <button
                  type="button"
                  onClick={() => deleteFeedback(fb.id)}
                  aria-label="Delete this feedback"
                >
                  <Trash2 size={13} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* ── Images ── */}
      <section className="card admin-mood-section">
        <h2><Images size={16} /> Inspiration images</h2>
        {itemsError ? (
          <p className="insp-inline-error" role="alert"><AlertCircle size={14} /> {itemsError}</p>
        ) : itemsLoading ? (
          <div className="insp-loading"><Loader2 size={18} className="spin" /> Loading images…</div>
        ) : items.length === 0 ? (
          <p className="insp-muted">No images on this board.</p>
        ) : (
          <div className="admin-mood-grid">
            {items.map((item) => (
              <figure key={item.id} className="admin-mood-item">
                <InspirationImage src={item.imageUrl} alt={item.title} />
                <figcaption>
                  <strong>{item.title}</strong>
                  <span>{item.source === "upload" ? "Customer upload" : item.category}</span>
                  {item.notes && <em>“{item.notes}”</em>}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </section>

      {/* ── Palette / notes / links ── */}
      <div className="admin-mood-cols">
        <section className="card admin-mood-section">
          <h2><Palette size={16} /> Palettes</h2>
          {palettes.length === 0 ? (
            <p className="insp-muted">No saved palettes.</p>
          ) : (
            palettes.map((p) => (
              <div key={p.id} className="admin-mood-palette">
                <strong>{p.name}</strong>
                <span>
                  {(p.colors || []).map((c) => (
                    <i key={c} style={{ background: c }} title={c} />
                  ))}
                </span>
              </div>
            ))
          )}
        </section>

        <section className="card admin-mood-section">
          <h2><StickyNote size={16} /> Customer notes</h2>
          {board.notes ? <p className="admin-mood-notes">{board.notes}</p> : <p className="insp-muted">No notes.</p>}

          <h2 style={{ marginTop: 18 }}><Link2 size={16} /> Reference links</h2>
          {links.length === 0 ? (
            <p className="insp-muted">No links.</p>
          ) : (
            <ul className="board-link-list">
              {links.map((l) => (
                <li key={l.id}>
                  <a href={l.url} target="_blank" rel="noreferrer">{l.title}</a>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </AdminShell>
  );
}
