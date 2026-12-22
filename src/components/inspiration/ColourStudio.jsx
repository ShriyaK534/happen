import { useMemo, useState } from "react";
import { Pipette, Copy, Check, Plus, X, Palette, Save, AlertCircle } from "lucide-react";

import { PALETTE_PRESETS, isHexColour } from "../../data/palettes";

/**
 * Colour Studio — eight curated presets plus a custom colour picker.
 * Every palette shows its HEX values (click to copy) and can be saved into
 * any of the customer's moodboards.
 */
export default function ColourStudio({ boards, signedIn, onSavePalette, onRequireAuth }) {
  const [activeId, setActiveId] = useState(PALETTE_PRESETS[0].id);
  const [copied, setCopied] = useState("");
  const [custom, setCustom] = useState(["#6E1E2A", "#D9B36A", "#F6EFE6", "#C9A0A6", "#FFF7EA"]);
  const [customName, setCustomName] = useState("My palette");
  const [picker, setPicker] = useState("#7E9273");
  const [boardId, setBoardId] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(null); // { tone, text }

  const isCustom = activeId === "custom";
  const active = useMemo(
    () => (isCustom ? { id: "custom", name: customName || "My palette", colors: custom } : PALETTE_PRESETS.find((p) => p.id === activeId) || PALETTE_PRESETS[0]),
    [isCustom, activeId, custom, customName]
  );

  const copyHex = async (hex) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopied(hex);
      setTimeout(() => setCopied(""), 1400);
    } catch {
      setMessage({ tone: "error", text: "Clipboard access was blocked — copy the HEX manually." });
    }
  };

  const addColour = () => {
    const value = picker.toUpperCase();
    if (!isHexColour(value)) {
      setMessage({ tone: "error", text: "Pick a valid colour first." });
      return;
    }
    if (custom.includes(value)) {
      setMessage({ tone: "error", text: "That colour is already in your palette." });
      return;
    }
    if (custom.length >= 6) {
      setMessage({ tone: "error", text: "A palette can hold up to 6 colours." });
      return;
    }
    setCustom((prev) => [...prev, value]);
    setMessage(null);
  };

  const removeColour = (hex) => {
    setCustom((prev) => prev.filter((c) => c !== hex));
    setMessage(null);
  };

  const saveToBoard = async () => {
    setMessage(null);

    if (!signedIn) {
      onRequireAuth?.();
      return;
    }
    if (!boardId) {
      setMessage({ tone: "error", text: "Choose a moodboard to save this palette into." });
      return;
    }
    if (active.colors.length < 2) {
      setMessage({ tone: "error", text: "A palette needs at least two colours." });
      return;
    }

    try {
      setBusy(true);
      await onSavePalette(boardId, {
        id: `pal_${Date.now().toString(36)}`,
        name: active.name,
        colors: active.colors
      });
      setMessage({ tone: "ok", text: `“${active.name}” saved to your moodboard.` });
    } catch (err) {
      setMessage({ tone: "error", text: err?.message || "Could not save the palette." });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="colour-studio">
      <div className="studio-head">
        <div>
          <span className="section-label">✦ Colour Studio</span>
          <h2 className="section-title">Build your event palette</h2>
          <p className="studio-sub">
            Start from a curated mood, then fine-tune with the custom picker. Click any swatch to copy
            its HEX.
          </p>
        </div>
      </div>

      <div className="studio-presets" role="list">
        {PALETTE_PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            role="listitem"
            className={`studio-preset ${activeId === p.id ? "is-on" : ""}`}
            onClick={() => { setActiveId(p.id); setMessage(null); }}
            aria-pressed={activeId === p.id}
          >
            <span className="studio-preset-strip">
              {p.colors.map((c) => <i key={c} style={{ background: c }} />)}
            </span>
            <strong>{p.name}</strong>
          </button>
        ))}

        <button
          type="button"
          className={`studio-preset custom ${activeId === "custom" ? "is-on" : ""}`}
          onClick={() => { setActiveId("custom"); setMessage(null); }}
          aria-pressed={activeId === "custom"}
        >
          <span className="studio-preset-strip">
            {(custom.length ? custom : ["#FFFFFF"]).map((c) => <i key={c} style={{ background: c }} />)}
          </span>
          <strong><Pipette size={13} /> Custom palette</strong>
        </button>
      </div>

      <div className="studio-panel card">
        <div className="studio-panel-head">
          <h3><Palette size={16} /> {active.name}</h3>
          <span>{active.colors.length} colours</span>
        </div>

        <div className="studio-swatches">
          {active.colors.map((hex) => (
            <div key={hex} className="studio-swatch">
              <button
                type="button"
                className="studio-swatch-chip"
                style={{ background: hex }}
                onClick={() => copyHex(hex)}
                title={`Copy ${hex}`}
                aria-label={`Copy ${hex}`}
              >
                {copied === hex && <Check size={14} color={contrast(hex)} />}
              </button>
              <code>{hex}</code>
              <button type="button" className="studio-copy" onClick={() => copyHex(hex)}>
                {copied === hex ? <Check size={12} /> : <Copy size={12} />}
                {copied === hex ? "Copied" : "Copy"}
              </button>
              {isCustom && (
                <button
                  type="button"
                  className="studio-remove"
                  onClick={() => removeColour(hex)}
                  aria-label={`Remove ${hex}`}
                  disabled={active.colors.length <= 2}
                >
                  <X size={12} />
                </button>
              )}
            </div>
          ))}
        </div>

        {isCustom && (
          <div className="studio-custom-bar">
            <label className="insp-field inline">
              <span>Palette name</span>
              <input
                className="input"
                value={customName}
                maxLength={40}
                onChange={(e) => setCustomName(e.target.value)}
              />
            </label>

            <label className="studio-picker">
              <input
                type="color"
                value={picker}
                onChange={(e) => setPicker(e.target.value)}
                aria-label="Choose a colour"
              />
              <span>{picker.toUpperCase()}</span>
            </label>

            <button type="button" className="btn-outline slim" onClick={addColour}>
              <Plus size={14} /> Add colour
            </button>
          </div>
        )}

        <div className="studio-save-bar">
          <label className="insp-field inline">
            <span>Save to moodboard</span>
            <select className="select" value={boardId} onChange={(e) => setBoardId(e.target.value)}>
              <option value="">
                {signedIn ? "Choose a board…" : "Sign in to save palettes"}
              </option>
              {(boards || []).map((b) => (
                <option key={b.id} value={b.id}>{b.name} ({b.itemCount || 0})</option>
              ))}
            </select>
          </label>

          <button type="button" className="btn-plum" onClick={saveToBoard} disabled={busy}>
            <Save size={14} /> {busy ? "Saving…" : "Save palette"}
          </button>
        </div>

        {message && (
          <p className={`insp-inline-${message.tone === "ok" ? "success" : "error"}`} role="status">
            {message.tone === "ok" ? <Check size={14} /> : <AlertCircle size={14} />} {message.text}
          </p>
        )}
      </div>
    </div>
  );
}

/** Readable icon colour over a swatch. */
function contrast(hex) {
  const value = hex.replace("#", "");
  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.55 ? "#1F1C1A" : "#FFFFFF";
}
