import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X, Plus, FolderHeart, Check, AlertCircle } from "lucide-react";

/**
 * "Save to Board" dialog — pick an existing moodboard or create a new one,
 * then save the inspiration into it. Duplicate saves are rejected by the
 * service and surfaced here as an honest error.
 */
export default function SaveToBoardDialog({
  item,
  boards,
  onClose,
  onCreateBoard,
  onSave
}) {
  const [mode, setMode] = useState("pick"); // pick | create
  const [selectedId, setSelectedId] = useState("");
  const [newName, setNewName] = useState("");
  const [newType, setNewType] = useState(item?.category || "Weddings");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState("");

  useEffect(() => {
    if (boards.length === 1) setSelectedId(boards[0].id);
  }, [boards]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose?.();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  // Lock background scrolling while the dialog is open, restoring whatever
  // the previous value was (another modal may already have locked it).
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  const submit = async (e) => {
    e?.preventDefault?.();
    if (busy || done) return;
    setError("");

    try {
      setBusy(true);

      let boardId = selectedId;

      if (mode === "create") {
        if (!newName.trim()) throw new Error("Please give the new board a name.");
        boardId = await onCreateBoard({
          name: newName.trim(),
          eventType: newType,
          description: ""
        });
      }

      if (!boardId) throw new Error("Choose a board first.");

      await onSave(boardId, item);
      setDone("Saved to your moodboard.");
      setTimeout(() => onClose?.(), 900);
    } catch (err) {
      setError(err?.message || "Could not save. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  // Rendered at the document root: the page-enter transform on <main> would
  // otherwise become the containing block for position: fixed.
  return createPortal(
    <div className="insp-modal-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose?.()}>
      <div className="insp-modal card" role="dialog" aria-modal="true" aria-label="Save to moodboard">
        <button type="button" className="insp-modal-close" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>

        <span className="section-label">✦ Save inspiration</span>
        <h3 className="insp-modal-title">{item?.title}</h3>
        <p className="insp-modal-sub">Choose a moodboard, or start a new one.</p>

        {done ? (
          <div className="insp-inline-success">
            <Check size={16} /> {done}
          </div>
        ) : (
          <form onSubmit={submit} className="insp-save-form">
            {mode === "pick" ? (
              boards.length === 0 ? (
                <p className="insp-muted">
                  You don&apos;t have any moodboards yet — create your first one below.
                </p>
              ) : (
                <div className="insp-board-picker" role="radiogroup" aria-label="Choose a moodboard">
                  {boards.map((b) => (
                    <label
                      key={b.id}
                      className={`insp-board-option ${selectedId === b.id ? "is-on" : ""}`}
                    >
                      <input
                        type="radio"
                        name="board"
                        checked={selectedId === b.id}
                        onChange={() => setSelectedId(b.id)}
                      />
                      <span className="insp-board-option-cover">
                        {b.coverImage ? <img src={b.coverImage} alt="" /> : <FolderHeart size={16} />}
                      </span>
                      <span className="insp-board-option-info">
                        <strong>{b.name}</strong>
                        <small>
                          {b.itemCount || 0} item{(b.itemCount || 0) === 1 ? "" : "s"} · {b.eventType}
                        </small>
                      </span>
                    </label>
                  ))}
                </div>
              )
            ) : (
              <div className="insp-create-inline">
                <label className="insp-field">
                  <span>Board name</span>
                  <input
                    className="input"
                    value={newName}
                    maxLength={80}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="e.g. Dream Wedding 2027"
                    autoFocus
                  />
                </label>
                <label className="insp-field">
                  <span>Event type</span>
                  <select className="select" value={newType} onChange={(e) => setNewType(e.target.value)}>
                    {["Weddings", "Birthdays", "Engagements", "Anniversaries", "Corporate Events",
                      "College Events", "Baby Shows", "Farewell Parties", "Festivals", "Private Parties"]
                      .map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </label>
              </div>
            )}

            {error && (
              <p className="insp-inline-error" role="alert">
                <AlertCircle size={14} /> {error}
              </p>
            )}

            <div className="insp-modal-actions">
              <button
                type="button"
                className="btn-outline"
                onClick={() => setMode(mode === "pick" ? "create" : "pick")}
                disabled={busy}
              >
                <Plus size={14} />
                {mode === "pick" ? "New board" : "Pick existing"}
              </button>
              <button type="submit" className="btn-plum" disabled={busy}>
                {busy ? "Saving…" : mode === "create" ? "Create & save" : "Save to board"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>,
    document.body
  );
}
