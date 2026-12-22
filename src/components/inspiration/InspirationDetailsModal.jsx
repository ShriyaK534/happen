import { useEffect, useState } from "react";
import { X, Heart, Bookmark, Copy, Check, Sparkles } from "lucide-react";

import InspirationImage from "./InspirationImage";
import SaveToBoardDialog from "./SaveToBoardDialog";
import { getRelatedInspirations } from "../../data/inspirations";

/**
 * Full inspiration detail: large image, story, metadata, suggested palette
 * (click a swatch to copy the HEX), suggested elements, related inspirations
 * and Save to Moodboard (existing or new board).
 */
export default function InspirationDetailsModal({
  item,
  boards,
  favorite,
  signedIn,
  onClose,
  onToggleFavorite,
  onCreateBoard,
  onSaveToBoard,
  onRequireAuth,
  onOpenRelated
}) {
  const [saveOpen, setSaveOpen] = useState(false);
  const [copied, setCopied] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      // The save dialog owns Escape while it is open.
      if (e.key === "Escape" && !saveOpen) onClose?.();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, saveOpen]);

  if (!item) return null;

  const related = getRelatedInspirations(item, 3);

  const copyHex = async (hex) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopied(hex);
      setTimeout(() => setCopied(""), 1400);
    } catch {
      setCopied("");
    }
  };

  const handleSave = async (boardId, target) => {
    setSaving(true);
    try {
      await onSaveToBoard(boardId, target);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="insp-modal-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose?.()}>
      <div className="insp-detail-modal card" role="dialog" aria-modal="true" aria-label={item.title}>
        <button type="button" className="insp-modal-close" onClick={onClose} aria-label="Close details">
          <X size={18} />
        </button>

        <div className="insp-detail-grid">
          <div className="insp-detail-media">
            <InspirationImage src={item.imageUrl} alt={item.title} eager />
            {item.credit && (
              <span className="insp-credit">
                Photo: {item.credit.creator || "Unsplash / Pexels"} · {item.credit.license}
              </span>
            )}
          </div>

          <div className="insp-detail-info">
            <span className="insp-card-cat static">{item.category}</span>
            <h2 className="insp-detail-title">{item.title}</h2>
            <p className="insp-detail-desc">{item.description}</p>

            <div className="insp-detail-facts">
              <span><strong>Style</strong>{item.style}</span>
              <span><strong>Theme</strong>{item.theme}</span>
              <span><strong>Setting</strong>{item.setting}</span>
              <span><strong>Saves</strong>{item.saves}</span>
            </div>

            <div className="insp-detail-section">
              <h4>Suggested palette</h4>
              <div className="insp-swatch-row">
                {item.palette.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    className="insp-swatch"
                    onClick={() => copyHex(hex)}
                    title={`Copy ${hex}`}
                  >
                    <span style={{ background: hex }} />
                    <code>{copied === hex ? <Check size={11} /> : <Copy size={11} />}</code>
                    <em>{copied === hex ? "Copied" : hex}</em>
                  </button>
                ))}
              </div>
            </div>

            <div className="insp-detail-section">
              <h4><Sparkles size={13} /> Suggested elements</h4>
              <div className="insp-chips static">
                {(item.elements || []).map((el) => (
                  <span key={el} className="chip">{el}</span>
                ))}
              </div>
            </div>

            <div className="insp-detail-actions">
              <button
                type="button"
                className={`insp-heart big ${favorite ? "is-on" : ""}`}
                aria-pressed={favorite}
                onClick={() => {
                  if (!signedIn) return onRequireAuth?.();
                  onToggleFavorite?.(item);
                }}
              >
                <Heart size={17} fill={favorite ? "currentColor" : "none"} />
                {favorite ? "Saved" : "Favourite"}
              </button>

              <button
                type="button"
                className="btn-plum"
                onClick={() => {
                  if (!signedIn) return onRequireAuth?.();
                  setSaveOpen(true);
                }}
              >
                <Bookmark size={15} /> Save to Moodboard
              </button>
            </div>

            {related.length > 0 && (
              <div className="insp-detail-section">
                <h4>Related inspirations</h4>
                <div className="insp-related">
                  {related.map((rel) => (
                    <button
                      key={rel.id}
                      type="button"
                      className="insp-related-item"
                      onClick={() => onOpenRelated?.(rel)}
                      aria-label={`Open ${rel.title}`}
                    >
                      <InspirationImage src={rel.imageUrl} alt={rel.title} />
                      <span>{rel.title}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {saveOpen && (
          <SaveToBoardDialog
            item={item}
            boards={boards}
            onClose={() => setSaveOpen(false)}
            onCreateBoard={onCreateBoard}
            onSave={handleSave}
          />
        )}
      </div>
    </div>
  );
}
