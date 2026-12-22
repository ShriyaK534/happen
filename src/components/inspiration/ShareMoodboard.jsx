import { useState } from "react";
import { Share2, ShieldCheck, Lock, MessageSquareQuote, Check, AlertCircle, Loader2 } from "lucide-react";

/**
 * Share a moodboard with the HAPPEN admins + render their feedback.
 * Unshared boards are never exposed to admins (enforced by firestore.rules).
 */
export default function ShareMoodboard({ board, onShare, onUnshare }) {
  const [budgetExpectation, setBudgetExpectation] = useState(board?.budgetExpectation || "");
  const [specialRequirements, setSpecialRequirements] = useState(board?.specialRequirements || "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const isShared = !!board?.isShared;
  const feedback = Array.isArray(board?.adminFeedback) ? board.adminFeedback : [];

  const share = async (e) => {
    e?.preventDefault?.();
    if (busy) return;
    setError("");
    setNotice("");

    if (!budgetExpectation.trim() && !specialRequirements.trim()) {
      setError("Add a budget expectation or a note so the team has something to respond to.");
      return;
    }

    try {
      setBusy(true);
      await onShare({
        budgetExpectation: budgetExpectation.trim(),
        specialRequirements: specialRequirements.trim()
      });
      setNotice("Shared with the HAPPEN team. You'll see their feedback right here.");
    } catch (err) {
      setError(err?.message || "Could not share the board.");
    } finally {
      setBusy(false);
    }
  };

  const unshare = async () => {
    if (busy) return;
    setError("");
    setNotice("");
    try {
      setBusy(true);
      await onUnshare();
      setNotice("Board unshared — admins no longer have access.");
    } catch (err) {
      setError(err?.message || "Could not update sharing.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="card share-panel">
      <div className="share-head">
        <span className="section-label">
          {isShared ? <ShieldCheck size={13} /> : <Share2 size={13} />}
          {isShared ? "Shared with HAPPEN" : "Share with admin"}
        </span>

        <span className={`share-state ${isShared ? "on" : ""}`}>
          {isShared ? (
            <><Share2 size={12} /> Shared {board?.sharedAt ? new Date(board.sharedAt).toLocaleDateString() : ""}</>
          ) : (
            <><Lock size={12} /> Private</>
          )}
        </span>
      </div>

      <p className="share-note">
        {isShared
          ? "The HAPPEN team can see this board's images, notes, palette and requirements — and only this board. You can stop sharing at any time."
          : "Sharing sends this board to the HAPPEN team for ideas and feedback. Nothing is visible to admins until you press share."}
      </p>

      {isShared ? (
        <div className="share-actions">
          <button type="button" className="btn-outline slim" onClick={unshare} disabled={busy}>
            {busy ? <Loader2 size={13} className="spin" /> : <Lock size={13} />} Stop sharing
          </button>
        </div>
      ) : (
        <form className="share-form" onSubmit={share}>
          <label className="insp-field">
            <span>Budget expectation (₹)</span>
            <input
              className="input"
              type="number"
              min={0}
              step={1000}
              value={budgetExpectation}
              onChange={(e) => setBudgetExpectation(e.target.value)}
              placeholder="e.g. 250000"
            />
          </label>
          <label className="insp-field">
            <span>Special requirements</span>
            <textarea
              className="textarea"
              rows={3}
              maxLength={1200}
              value={specialRequirements}
              onChange={(e) => setSpecialRequirements(e.target.value)}
              placeholder="Must-have moments, themes you love, constraints…"
            />
          </label>

          <div className="share-actions">
            <button type="submit" className="btn-plum" disabled={busy}>
              {busy ? <><Loader2 size={14} className="spin" /> Sharing…</> : <><Share2 size={14} /> Share with admin</>}
            </button>
          </div>
        </form>
      )}

      {error && <p className="insp-inline-error" role="alert"><AlertCircle size={14} /> {error}</p>}
      {notice && <p className="insp-inline-success" role="status"><Check size={14} /> {notice}</p>}

      {isShared && (
        <div className="share-feedback">
          <h4><MessageSquareQuote size={14} /> Feedback from the HAPPEN team</h4>
          {feedback.length === 0 ? (
            <p className="insp-muted">No feedback yet — the team usually responds within a day.</p>
          ) : (
            <ul>
              {feedback.map((fb) => (
                <li key={fb.id} className="card">
                  <p>{fb.text}</p>
                  <small>
                    {fb.author || "HAPPEN Team"} ·{" "}
                    {fb.createdAt ? new Date(fb.createdAt).toLocaleString() : ""}
                  </small>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}
