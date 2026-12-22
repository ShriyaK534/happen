import { useRef, useState } from "react";
import { UploadCloud, ImagePlus, X, Check, AlertCircle, Loader2, Info } from "lucide-react";

import { MAX_IMAGE_BYTES } from "../../services/inspirationService";

const ALLOWED = ["image/jpeg", "image/png", "image/webp", "image/avif"];
const MAX_MB = MAX_IMAGE_BYTES / (1024 * 1024);

/**
 * Device image uploader: pick → local preview → title/description → upload.
 * Validates type + size before touching the network, shows honest loading,
 * success and error states (including "Firebase Storage is not enabled").
 */
export default function ImageUploader({ onUpload, compact = false }) {
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [busy, setBusy] = useState(false);

  const reset = () => {
    if (preview) URL.revokeObjectURL(preview);
    setFile(null);
    setPreview("");
    setTitle("");
    setDescription("");
    setError("");
    if (inputRef.current) inputRef.current.value = "";
  };

  const acceptFile = (chosen) => {
    setError("");
    setSuccess("");

    if (!chosen) return false;

    if (!ALLOWED.includes(chosen.type)) {
      setError("Please choose a JPEG, PNG, WebP or AVIF image.");
      return false;
    }

    if (chosen.size > MAX_IMAGE_BYTES) {
      setError(`That image is ${(chosen.size / (1024 * 1024)).toFixed(1)} MB — the limit is ${MAX_MB} MB. Please resize it first.`);
      return false;
    }

    if (preview) URL.revokeObjectURL(preview);
    setFile(chosen);
    setPreview(URL.createObjectURL(chosen));
    if (!title) setTitle(chosen.name.replace(/\.[^.]+$/, "").slice(0, 60));
    return true;
  };

  const pickFile = (e) => {
    const chosen = e.target.files?.[0];
    if (!chosen) return;
    const accepted = acceptFile(chosen);
    // Let users re-pick the same (rejected) file after fixing the input.
    if (!accepted && inputRef.current) inputRef.current.value = "";
  };

  const onDrop = (e) => {
    e.preventDefault();
    if (busy) return;
    const chosen = e.dataTransfer.files?.[0];
    if (chosen) acceptFile(chosen);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setError("");
    setSuccess("");

    if (!file) {
      setError("Choose an image first.");
      return;
    }

    try {
      setBusy(true);
      await onUpload(file, {
        title: title.trim() || file.name,
        description: description.trim()
      });
      setSuccess(`“${title.trim() || file.name}” added to this board.`);
      setTimeout(reset, 1200);
    } catch (err) {
      setError(err?.message || "Upload failed. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className={`insp-uploader card ${compact ? "compact" : ""}`} onSubmit={submit}>
      <div className="insp-uploader-head">
        <span className="section-label"><ImagePlus size={13} /> Add your own reference</span>
        <p>Upload a photo from your device (JPEG, PNG, WebP · max {MAX_MB} MB).</p>
      </div>

      <div className="insp-uploader-body">
        <button
          type="button"
          className={`insp-dropzone ${preview ? "has-preview" : ""}`}
          onClick={() => inputRef.current?.click()}
          disabled={busy}
          onDragOver={(e) => e.preventDefault()}
          onDrop={onDrop}
        >
          {preview ? (
            <img src={preview} alt="Selected preview" />
          ) : (
            <>
              <UploadCloud size={26} strokeWidth={1.4} />
              <strong>Choose image</strong>
              <em>or drag it here</em>
            </>
          )}
        </button>

        <input
          ref={inputRef}
          type="file"
          accept={ALLOWED.join(",")}
          onChange={pickFile}
          hidden
        />

        <div className="insp-uploader-fields">
          <label className="insp-field">
            <span>Title</span>
            <input
              className="input"
              value={title}
              maxLength={120}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Centrepiece idea"
              disabled={!file || busy}
            />
          </label>
          <label className="insp-field">
            <span>Description</span>
            <textarea
              className="textarea"
              rows={2}
              maxLength={400}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Why do you like this reference?"
              disabled={!file || busy}
            />
          </label>

          {file && (
            <p className="insp-file-meta">
              <Info size={12} /> {file.name} · {(file.size / (1024 * 1024)).toFixed(1)} MB
            </p>
          )}

          {error && (
            <p className="insp-inline-error" role="alert"><AlertCircle size={14} /> {error}</p>
          )}
          {success && (
            <p className="insp-inline-success" role="status"><Check size={14} /> {success}</p>
          )}
        </div>
      </div>

      <div className="insp-uploader-actions">
        {file && (
          <button type="button" className="btn-outline slim" onClick={reset} disabled={busy}>
            <X size={13} /> Clear
          </button>
        )}
        <button type="submit" className="btn-plum" disabled={busy || !file}>
          {busy ? (
            <><Loader2 size={14} className="spin" /> Uploading…</>
          ) : (
            <><UploadCloud size={14} /> Upload to board</>
          )}
        </button>
      </div>
    </form>
  );
}
