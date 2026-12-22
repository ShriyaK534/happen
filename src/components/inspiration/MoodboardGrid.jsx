import { useState } from "react";
import { Plus, FolderHeart, LayoutGrid, Loader2, AlertCircle } from "lucide-react";

import MoodboardCard from "./MoodboardCard";

const EVENT_TYPES = [
  "Weddings", "Birthdays", "Engagements", "Anniversaries", "Corporate Events",
  "College Events", "Baby Shows", "Farewell Parties", "Festivals", "Private Parties"
];

/** Create-new-board tile (expands into a small form) + the moodboard grid. */
export default function MoodboardGrid({
  boards,
  loading,
  error,
  signedIn,
  onCreate,
  onRename,
  onDelete,
  onOpen,
  onRequireAuth
}) {
  const [creating, setCreating] = useState(false);
  const [name, setName] = useState("");
  const [eventType, setEventType] = useState("Weddings");
  const [description, setDescription] = useState("");
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState("");

  const submitCreate = async (e) => {
    e.preventDefault();
    if (busy) return;
    setFormError("");

    if (!name.trim()) {
      setFormError("Please give your board a name.");
      return;
    }

    try {
      setBusy(true);
      await onCreate({ name: name.trim(), eventType, description: description.trim() });
      setName("");
      setDescription("");
      setCreating(false);
    } catch (err) {
      setFormError(err?.message || "Could not create the board.");
    } finally {
      setBusy(false);
    }
  };

  if (!signedIn) {
    return (
      <div className="insp-empty card">
        <FolderHeart size={34} strokeWidth={1.3} />
        <h3>Your moodboards live here</h3>
        <p>Sign in to create boards, save inspirations and share them with the HAPPEN team.</p>
        <button type="button" className="btn-plum" onClick={onRequireAuth}>
          Sign in to start
        </button>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="insp-loading">
        <Loader2 size={20} className="spin" /> Loading your moodboards…
      </div>
    );
  }

  if (error) {
    return (
      <div className="insp-empty card error">
        <AlertCircle size={30} strokeWidth={1.4} />
        <h3>Could not load your moodboards</h3>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="mood-grid">
      {creating ? (
        <form className="card mood-create" onSubmit={submitCreate}>
          <span className="section-label">✦ New moodboard</span>
          <label className="insp-field">
            <span>Board name *</span>
            <input
              className="input"
              value={name}
              maxLength={80}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Rustic Garden Wedding"
              autoFocus
            />
          </label>
          <label className="insp-field">
            <span>Event type</span>
            <select className="select" value={eventType} onChange={(e) => setEventType(e.target.value)}>
              {EVENT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </label>
          <label className="insp-field">
            <span>Description</span>
            <textarea
              className="textarea"
              rows={2}
              maxLength={300}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What is this board for?"
            />
          </label>

          {formError && (
            <p className="insp-inline-error" role="alert"><AlertCircle size={14} /> {formError}</p>
          )}

          <div className="insp-modal-actions">
            <button type="button" className="btn-outline" onClick={() => { setCreating(false); setFormError(""); }} disabled={busy}>
              Cancel
            </button>
            <button type="submit" className="btn-plum" disabled={busy}>
              {busy ? "Creating…" : "Create board"}
            </button>
          </div>
        </form>
      ) : (
        <button type="button" className="mood-create-tile" onClick={() => setCreating(true)}>
          <Plus size={22} />
          <strong>Create moodboard</strong>
          <em>Group inspirations for your event</em>
        </button>
      )}

      {boards.map((board) => (
        <MoodboardCard
          key={board.id}
          board={board}
          onOpen={onOpen}
          onRename={onRename}
          onDelete={onDelete}
        />
      ))}

      {!creating && boards.length === 0 && (
        <div className="mood-empty-inline">
          <LayoutGrid size={26} strokeWidth={1.3} />
          <p>
            <strong>No moodboards yet.</strong> Browse the gallery and press “Save to Board”, or create
            your first board above.
          </p>
        </div>
      )}
    </div>
  );
}
