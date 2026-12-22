import { useState } from "react";
import { FolderHeart, Pencil, Trash2, Share2, MessageSquareQuote, MoreHorizontal } from "lucide-react";

import InspirationImage from "./InspirationImage";

const timeAgo = (ms) => {
  if (!ms) return "just now";
  const diff = Date.now() - ms;
  const mins = Math.round(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours} hr ago`;
  const days = Math.round(hours / 24);
  if (days < 30) return `${days} day${days === 1 ? "" : "s"} ago`;
  return new Date(ms).toLocaleDateString();
};

/** Moodboard tile: cover, name, event type, item count, updated time, actions. */
export default function MoodboardCard({ board, onOpen, onRename, onDelete }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const handleDelete = async () => {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await onDelete?.(board.id);
    } catch (err) {
      setError(err?.message || "Could not delete this board.");
      setBusy(false);
      setConfirming(false);
    }
  };

  return (
    <article className="card mood-card">
      <button
        type="button"
        className="mood-card-cover"
        onClick={() => onOpen?.(board)}
        aria-label={`Open ${board.name}`}
      >
        {board.coverImage ? (
          <InspirationImage src={board.coverImage} alt={board.name} />
        ) : (
          <span className="mood-cover-empty">
            <FolderHeart size={26} strokeWidth={1.4} />
            <em>No images yet</em>
          </span>
        )}
        <span className="mood-card-count">{board.itemCount || 0}</span>

        {board.isShared && (
          <span className="mood-badge shared"><Share2 size={11} /> Shared</span>
        )}
        {(board.adminFeedback || []).length > 0 && (
          <span className="mood-badge feedback">
            <MessageSquareQuote size={11} /> {(board.adminFeedback || []).length}
          </span>
        )}
      </button>

      <div className="mood-card-body">
        <div className="mood-card-head">
          <div>
            <h3>{board.name}</h3>
            <span className="mood-card-type">{board.eventType}</span>
          </div>

          <div className="mood-card-menu">
            <button
              type="button"
              className="mood-icon-btn"
              aria-label="Board actions"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <MoreHorizontal size={16} />
            </button>
            {menuOpen && (
              <div className="mood-menu-pop" onMouseLeave={() => setMenuOpen(false)}>
                <button type="button" onClick={() => { setMenuOpen(false); onOpen?.(board); }}>
                  Open board
                </button>
                <button type="button" onClick={() => { setMenuOpen(false); onRename?.(board); }}>
                  <Pencil size={13} /> Rename
                </button>
                <button type="button" className="danger" onClick={() => { setMenuOpen(false); setConfirming(true); }}>
                  <Trash2 size={13} /> Delete
                </button>
              </div>
            )}
          </div>
        </div>

        <p className="mood-card-meta">
          {board.itemCount || 0} item{(board.itemCount || 0) === 1 ? "" : "s"} · Updated {timeAgo(board.updatedAt)}
        </p>

        {error && <p className="insp-inline-error" role="alert">{error}</p>}

        <div className="mood-card-actions">
          <button type="button" className="btn-plum slim" onClick={() => onOpen?.(board)}>
            Open
          </button>
          <button type="button" className="btn-outline slim" onClick={() => onRename?.(board)}>
            <Pencil size={13} /> Rename
          </button>
        </div>
      </div>

      {confirming && (
        <div className="insp-modal-overlay small" onMouseDown={(e) => e.target === e.currentTarget && setConfirming(false)}>
          <div className="insp-confirm card" role="alertdialog" aria-modal="true">
            <h3>Delete “{board.name}”?</h3>
            <p>This permanently removes the board, its {board.itemCount || 0} saved images, notes and links.</p>
            <div className="insp-modal-actions">
              <button type="button" className="btn-outline" onClick={() => setConfirming(false)} disabled={busy}>
                Keep board
              </button>
              <button type="button" className="btn-danger" onClick={handleDelete} disabled={busy}>
                {busy ? "Deleting…" : "Delete forever"}
              </button>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
