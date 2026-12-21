import { useEffect } from "react";
import { X } from "lucide-react";
import { InlineSpinner } from "./AdminUI";

/**
 * Confirmation dialog for destructive / important admin actions
 * (accept, reject, clear, request changes…).
 */
export default function ConfirmDialog({
  open,
  title,
  message,
  children,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  tone = "plum",
  loading = false,
  onConfirm,
  onCancel
}) {
  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (e) => {
      if (e.key === "Escape" && !loading) onCancel?.();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, loading, onCancel]);

  if (!open) return null;

  return (
    <div
      className="admin-dialog-backdrop"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !loading) onCancel?.();
      }}
    >
      <div
        className="admin-dialog"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="admin-dialog-title"
      >
        <button
          type="button"
          className="admin-dialog-close"
          aria-label="Close dialog"
          onClick={() => onCancel?.()}
          disabled={loading}
        >
          <X size={16} />
        </button>

        <h3 id="admin-dialog-title">{title}</h3>

        {message && <p className="admin-dialog-message">{message}</p>}

        {children}

        <div className="admin-dialog-actions">
          <button
            type="button"
            className="btn-outline"
            onClick={() => onCancel?.()}
            disabled={loading}
          >
            {cancelLabel}
          </button>

          <button
            type="button"
            className={tone === "danger" ? "btn-danger" : "btn-plum"}
            onClick={() => onConfirm?.()}
            disabled={loading}
          >
            {loading && <InlineSpinner />}
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
