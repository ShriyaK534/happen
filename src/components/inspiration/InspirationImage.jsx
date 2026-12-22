import { useEffect, useState } from "react";
import { ImageOff, RotateCw } from "lucide-react";

/**
 * Inspiration image with explicit loading / loaded / failed states.
 *
 * There are NO placeholder graphics: if a photograph fails to load the card
 * degrades to a quiet error panel that says so (with a retry), so a broken
 * asset never masquerades as content.
 */
export default function InspirationImage({
  src,
  alt = "",
  className = "",
  eager = false,
  children
}) {
  const [status, setStatus] = useState(src ? "loading" : "error");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    setStatus(src ? "loading" : "error");
  }, [src]);

  if (!src || status === "error") {
    return (
      <div className={`insp-img insp-img-error ${className}`} role="img" aria-label={alt || "Image unavailable"}>
        <ImageOff size={20} strokeWidth={1.6} />
        <span>Image unavailable</span>
        {src && (
          <button
            type="button"
            className="insp-img-retry"
            onClick={(e) => {
              e.stopPropagation();
              setAttempt((a) => a + 1);
              setStatus("loading");
            }}
          >
            <RotateCw size={12} /> Retry
          </button>
        )}
      </div>
    );
  }

  return (
    <div className={`insp-img ${status === "loading" ? "is-loading" : ""} ${className}`}>
      <img
        key={attempt}
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        onLoad={() => setStatus("ok")}
        onError={() => setStatus("error")}
      />
      {children}
    </div>
  );
}
