import { Heart, Bookmark, Eye } from "lucide-react";

import InspirationImage from "./InspirationImage";

const PaletteDots = ({ colors }) => (
  <span className="insp-palette-dots" aria-hidden="true">
    {(colors || []).slice(0, 5).map((c, i) => (
      <span key={`${c}-${i}`} className="insp-dot" style={{ background: c }} />
    ))}
  </span>
);

/**
 * Pinterest-style inspiration card: image, title, category, description,
 * heart (favourite), Save to Board and View Details.
 */
export default function InspirationCard({
  item,
  favorite,
  signedIn,
  eager,
  onToggleFavorite,
  onOpen,
  onSave,
  saving
}) {
  const handleFavorite = () => {
    // The parent page owns auth: signed-out hearts raise a sign-in prompt.
    onToggleFavorite?.(item);
  };

  return (
    <article className="insp-card card">
      <button
        type="button"
        className="insp-card-media"
        onClick={() => onOpen?.(item)}
        aria-label={`View details for ${item.title}`}
      >
        <InspirationImage src={item.imageUrl} alt={item.title} eager={eager} />
        <span className="insp-card-cat">{item.category}</span>
        <span className="insp-card-veil">
          <Eye size={15} /> View Details
        </span>
      </button>

      <div className="insp-card-body">
        <div className="insp-card-head">
          <h3 className="insp-card-title">{item.title}</h3>
          <button
            type="button"
            className={`insp-heart ${favorite ? "is-on" : ""}`}
            aria-pressed={favorite}
            aria-label={favorite ? "Remove from favourites" : "Add to favourites"}
            onClick={handleFavorite}
          >
            <Heart size={16} fill={favorite ? "currentColor" : "none"} />
          </button>
        </div>

        <p className="insp-card-desc">{item.description}</p>

        <div className="insp-card-meta">
          <PaletteDots colors={item.palette} />
          <span className="insp-card-style">{item.style} · {item.setting}</span>
        </div>

        <button
          type="button"
          className="btn-outline insp-card-save"
          disabled={saving}
          onClick={() => onSave?.(item)}
        >
          <Bookmark size={14} />
          {saving ? "Saving…" : "Save to Board"}
        </button>
      </div>
    </article>
  );
}
