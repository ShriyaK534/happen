import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import {
  ArrowLeft, Pencil, Trash2, Share2, FileDown, Sparkles, Plus, X,
  ChevronLeft, ChevronRight, StickyNote, Link2, Palette, ImagePlus,
  Check, AlertCircle, Loader2, LayoutGrid, Star
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import useInspirationBoards, { useBoardItems } from "../hooks/useInspirationBoards";
import {
  updateBoard,
  removeBoardItem,
  updateBoardItem,
  reorderBoardItems,
  addUploadedReference,
  saveBoardNotes,
  saveBoardLinks
} from "../services/inspirationService";
import { shareBoard, unshareBoard } from "../services/inspirationSharingService";
import { uploadReferenceImage, deleteReferenceImage } from "../services/storageService";
import { generateMoodboardPdf } from "../utils/moodboardPdfGenerator";

import InspirationImage from "../components/inspiration/InspirationImage";
import ImageUploader from "../components/inspiration/ImageUploader";
import ShareMoodboard from "../components/inspiration/ShareMoodboard";
import EventBriefWizard from "../components/inspiration/EventBriefWizard";

export default function MoodboardDetails() {
  const { boardId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const uid = user?.id;

  const boardsApi = useInspirationBoards();
  const { items, loading: itemsLoading, error: itemsError } = useBoardItems(boardId);

  const board = useMemo(
    () => boardsApi.boards.find((b) => b.id === boardId),
    [boardsApi.boards, boardId]
  );

  const [toast, setToast] = useState(null);
  const [renaming, setRenaming] = useState(false);
  const [renameValue, setRenameValue] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [confirmRemoveId, setConfirmRemoveId] = useState("");
  const [notesDraft, setNotesDraft] = useState("");
  const [notesSaving, setNotesSaving] = useState(false);
  const [linksOpen, setLinksOpen] = useState(false);
  const [linkTitle, setLinkTitle] = useState("");
  const [linkUrl, setLinkUrl] = useState("");
  const [savingItemId, setSavingItemId] = useState("");
  const [briefOpen, setBriefOpen] = useState(false);
  const [pdfBusy, setPdfBusy] = useState(false);
  const [notesSynced, setNotesSynced] = useState(false);

  // Seed the notes editor with the stored value exactly once per board.
  useEffect(() => {
    if (board && !notesSynced) {
      setNotesDraft(board.notes || "");
      setNotesSynced(true);
    }
  }, [board, notesSynced]);

  const showToast = (tone, text) => {
    setToast({ tone, text });
    setTimeout(() => setToast(null), 3400);
  };

  if (boardsApi.loading) {
    return (
      <div className="insp-page board-page">
        <div className="container insp-loading"><Loader2 size={20} className="spin" /> Loading board…</div>
      </div>
    );
  }

  if (!board) {
    return (
      <div className="insp-page board-page">
        <div className="container insp-empty card">
          <AlertCircle size={30} strokeWidth={1.4} />
          <h3>Board not found</h3>
          <p>This moodboard doesn&apos;t exist, or it isn&apos;t one of your boards.</p>
          <Link to="/inspiration-board" className="btn-plum">Back to Inspiration Board</Link>
        </div>
      </div>
    );
  }

  const palettes = Array.isArray(board.palettes) ? board.palettes : [];
  const links = Array.isArray(board.links) ? board.links : [];
  const feedbackCount = (board.adminFeedback || []).length;

  /* ── Actions ───────────────────────────────────────────────── */
  const startRename = () => {
    setRenameValue(board.name);
    setRenaming(true);
  };

  const submitRename = async (e) => {
    e.preventDefault();
    if (!renameValue.trim()) return;
    try {
      await updateBoard(uid, boardId, { name: renameValue.trim() });
      setRenaming(false);
      showToast("ok", "Board renamed.");
    } catch (err) {
      showToast("error", err?.message || "Rename failed.");
    }
  };

  const deleteBoard = async () => {
    try {
      await boardsApi.removeBoard(boardId);
      navigate("/inspiration-board", { replace: true });
    } catch (err) {
      showToast("error", err?.message || "Could not delete the board.");
      setConfirmDelete(false);
    }
  };

  const removeItem = async (item) => {
    try {
      await removeBoardItem(uid, boardId, item.id);
      if (item.source === "upload") await deleteReferenceImage(item.imageUrl);
      setConfirmRemoveId("");
      showToast("ok", "Removed from board.");
    } catch (err) {
      showToast("error", err?.message || "Could not remove the image.");
    }
  };

  const moveItem = async (index, dir) => {
    const target = index + dir;
    if (target < 0 || target >= items.length) return;
    const ordered = items.map((i) => i.id);
    [ordered[index], ordered[target]] = [ordered[target], ordered[index]];
    try {
      await reorderBoardItems(uid, boardId, ordered);
    } catch (err) {
      showToast("error", err?.message || "Could not rearrange images.");
    }
  };

  const saveItemNote = async (item, note) => {
    setSavingItemId(item.id);
    try {
      await updateBoardItem(uid, boardId, item.id, { notes: note });
      showToast("ok", "Note saved.");
    } catch (err) {
      showToast("error", err?.message || "Could not save the note.");
    } finally {
      setSavingItemId("");
    }
  };

  const setCover = async (item) => {
    try {
      await updateBoard(uid, boardId, { coverImage: item.imageUrl });
      showToast("ok", "Cover image updated.");
    } catch (err) {
      showToast("error", err?.message || "Could not set the cover.");
    }
  };

  const saveNotes = async () => {
    setNotesSaving(true);
    try {
      await saveBoardNotes(uid, boardId, notesDraft);
      showToast("ok", "Notes saved.");
    } catch (err) {
      showToast("error", err?.message || "Could not save notes.");
    } finally {
      setNotesSaving(false);
    }
  };

  const addLink = async (e) => {
    e.preventDefault();
    const url = linkUrl.trim();
    if (!url) return;
    const normalised = /^https?:\/\//i.test(url) ? url : `https://${url}`;
    try {
      await saveBoardLinks(uid, boardId, [
        ...links,
        { id: `lnk_${Date.now().toString(36)}`, title: linkTitle.trim() || normalised, url: normalised }
      ]);
      setLinkTitle("");
      setLinkUrl("");
      setLinksOpen(false);
      showToast("ok", "Link added.");
    } catch (err) {
      showToast("error", err?.message || "Could not add the link.");
    }
  };

  const removeLink = async (id) => {
    try {
      await saveBoardLinks(uid, boardId, links.filter((l) => l.id !== id));
      showToast("ok", "Link removed.");
    } catch (err) {
      showToast("error", err?.message || "Could not remove the link.");
    }
  };

  const removePalette = async (id) => {
    try {
      await updateBoard(uid, boardId, { palettes: palettes.filter((p) => p.id !== id) });
      showToast("ok", "Palette removed.");
    } catch (err) {
      showToast("error", err?.message || "Could not remove the palette.");
    }
  };

  const handleUpload = async (file, { title, description }) => {
    const url = await uploadReferenceImage(uid, file);
    await addUploadedReference(uid, boardId, { url, title, description });
    showToast("ok", "Image uploaded to this board.");
  };

  const handleShare = async ({ budgetExpectation, specialRequirements }) => {
    await shareBoard(uid, boardId, {
      ownerName: user?.name || user?.email || "",
      boardName: board.name,
      eventType: board.eventType,
      budgetExpectation,
      specialRequirements
    });
  };

  const handleUnshare = async () => {
    await unshareBoard(uid, boardId);
  };

  const exportPdf = async () => {
    setPdfBusy(true);
    try {
      await generateMoodboardPdf({ board, items, customerName: user?.name || user?.email || "" });
      showToast("ok", "PDF downloaded.");
    } catch (err) {
      showToast("error", err?.message || "Could not generate the PDF.");
    } finally {
      setPdfBusy(false);
    }
  };

  const startBrief = () => {
    if (items.length === 0) {
      showToast("error", "Save at least one inspiration first — or add your own reference image.");
      return;
    }
    setBriefOpen(true);
  };

  const continueToPlanner = (brief) => {
    navigate("/plan-event", { state: { inspirationBrief: brief } });
  };

  /* ── Render ────────────────────────────────────────────────── */
  return (
    <div className="insp-page board-page">
      <section className="board-hero">
        <div className="container">
          <Link to="/inspiration-board" className="board-back">
            <ArrowLeft size={14} /> Inspiration Board
          </Link>

          <div className="board-hero-main">
            <div className="board-hero-text">
              <span className="section-label">✦ Moodboard</span>
              <h1 className="section-title">{board.name}</h1>
              <p className="board-meta">
                {board.eventType} · {items.length} item{items.length === 1 ? "" : "s"}
                {board.updatedAt ? ` · Updated ${new Date(board.updatedAt).toLocaleDateString()}` : ""}
                {board.isShared ? " · Shared with HAPPEN" : " · Private"}
                {feedbackCount > 0 ? ` · ${feedbackCount} feedback` : ""}
              </p>
            </div>

            <div className="board-actions">
              <button type="button" className="btn-outline slim" onClick={startRename}>
                <Pencil size={13} /> Rename
              </button>
              <button type="button" className="btn-outline slim" onClick={() => setConfirmDelete(true)}>
                <Trash2 size={13} /> Delete
              </button>
              <button type="button" className="btn-outline slim" onClick={exportPdf} disabled={pdfBusy}>
                {pdfBusy ? <Loader2 size={13} className="spin" /> : <FileDown size={13} />} Export PDF
              </button>
              <button type="button" className="btn-plum slim" onClick={startBrief}>
                <Sparkles size={14} /> Turn Into Event Plan
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="container board-layout">
        <div className="board-main">
          {/* ── Collage ── */}
          <div className="board-section-head">
            <h2><LayoutGrid size={16} /> Collage</h2>
            <span>{items.length} saved</span>
          </div>

          {itemsError && (
            <p className="insp-inline-error" role="alert"><AlertCircle size={14} /> {itemsError}</p>
          )}

          {itemsLoading ? (
            <div className="insp-loading"><Loader2 size={18} className="spin" /> Loading images…</div>
          ) : items.length === 0 ? (
            <div className="insp-empty card">
              <ImagePlus size={30} strokeWidth={1.4} />
              <h3>This board is empty</h3>
              <p>Browse the gallery and press “Save to Board”, or upload your own reference below.</p>
              <Link to="/inspiration-board" className="btn-plum">Browse inspirations</Link>
            </div>
          ) : (
            <div className="board-collage">
              {items.map((item, index) => (
                <BoardItemCard
                  key={item.id}
                  item={item}
                  index={index}
                  total={items.length}
                  confirming={confirmRemoveId === item.id}
                  saving={savingItemId === item.id}
                  onConfirmRemove={() => setConfirmRemoveId(item.id)}
                  onCancelRemove={() => setConfirmRemoveId("")}
                  onRemove={() => removeItem(item)}
                  onMove={(dir) => moveItem(index, dir)}
                  onSaveNote={(note) => saveItemNote(item, note)}
                  onSetCover={() => setCover(item)}
                  isCover={board.coverImage === item.imageUrl}
                />
              ))}
            </div>
          )}

          {/* ── Uploader ── */}
          <ImageUploader onUpload={handleUpload} />

          {/* ── Notes & links ── */}
          <section className="card board-notes">
            <h2><StickyNote size={16} /> Personal notes</h2>
            <textarea
              className="textarea"
              rows={4}
              maxLength={4000}
              value={notesDraft}
              onChange={(e) => setNotesDraft(e.target.value)}
              placeholder="Mood, must-haves, colours you love, references to revisit…"
            />
            <div className="board-notes-actions">
              <button
                type="button"
                className="btn-plum slim"
                onClick={saveNotes}
                disabled={notesSaving}
              >
                {notesSaving ? <Loader2 size={13} className="spin" /> : <Check size={13} />} Save notes
              </button>
              {(notesDraft || board.notes) && notesDraft !== board.notes && (
                <button type="button" className="btn-outline slim" onClick={() => setNotesDraft(board.notes || "")}>
                  Reset
                </button>
              )}
            </div>
          </section>

          <section className="card board-links">
            <div className="board-section-head">
              <h2><Link2 size={16} /> Reference links</h2>
              <button type="button" className="btn-outline slim" onClick={() => setLinksOpen((v) => !v)}>
                {linksOpen ? <X size={13} /> : <Plus size={13} />} {linksOpen ? "Cancel" : "Add link"}
              </button>
            </div>

            {linksOpen && (
              <form className="board-link-form" onSubmit={addLink}>
                <input
                  className="input"
                  placeholder="Label (optional)"
                  value={linkTitle}
                  maxLength={60}
                  onChange={(e) => setLinkTitle(e.target.value)}
                />
                <input
                  className="input"
                  placeholder="https://example.com/inspiration"
                  value={linkUrl}
                  maxLength={300}
                  onChange={(e) => setLinkUrl(e.target.value)}
                  required
                />
                <button type="submit" className="btn-plum slim">Add</button>
              </form>
            )}

            {links.length === 0 && !linksOpen ? (
              <p className="insp-muted">No links yet — save articles, product pages or venue tours here.</p>
            ) : (
              <ul className="board-link-list">
                {links.map((l) => (
                  <li key={l.id}>
                    <a href={l.url} target="_blank" rel="noreferrer">{l.title}</a>
                    <button type="button" onClick={() => removeLink(l.id)} aria-label={`Remove ${l.title}`}>
                      <X size={13} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* ── Palettes ── */}
          <section className="card board-palettes">
            <h2><Palette size={16} /> Saved palettes</h2>
            {palettes.length === 0 ? (
              <p className="insp-muted">
                No palettes yet — build one in the <Link to="/inspiration-board">Colour Studio</Link> and save it here.
              </p>
            ) : (
              <div className="board-palette-list">
                {palettes.map((p) => (
                  <div key={p.id} className="board-palette">
                    <span className="board-palette-strip">
                      {(p.colors || []).map((c) => <i key={c} style={{ background: c }} />)}
                    </span>
                    <strong>{p.name}</strong>
                    <button type="button" onClick={() => removePalette(p.id)} aria-label={`Remove ${p.name}`}>
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* ── Sidebar ── */}
        <aside className="board-side">
          <ShareMoodboard board={board} onShare={handleShare} onUnshare={handleUnshare} />

          <section className="card board-quick">
            <h2>Quick actions</h2>
            <button type="button" className="btn-outline slim" onClick={() => navigate("/inspiration-board")}>
              <Plus size={13} /> Add more inspirations
            </button>
            <button type="button" className="btn-outline slim" onClick={exportPdf} disabled={pdfBusy}>
              {pdfBusy ? <Loader2 size={13} className="spin" /> : <FileDown size={13} />} Download PDF
            </button>
            <button type="button" className="btn-outline slim" onClick={startBrief}>
              <Sparkles size={13} /> Turn into event plan
            </button>
            <button
              type="button"
              className="btn-outline slim"
              onClick={() =>
                showToast(
                  "ok",
                  board.isShared
                    ? "This board is already shared with the HAPPEN team."
                    : "Use the Share panel to send this board to the HAPPEN team."
                )
              }
            >
              <Share2 size={13} /> {board.isShared ? "Shared ✓" : "Share with admin"}
            </button>
          </section>
        </aside>
      </section>

      {/* ── Modals ── */}
      {renaming && (
        <div className="insp-modal-overlay small" onMouseDown={(e) => e.target === e.currentTarget && setRenaming(false)}>
          <form className="insp-confirm card" onSubmit={submitRename}>
            <h3>Rename moodboard</h3>
            <input
              className="input"
              value={renameValue}
              maxLength={80}
              onChange={(e) => setRenameValue(e.target.value)}
              autoFocus
            />
            <div className="insp-modal-actions">
              <button type="button" className="btn-outline" onClick={() => setRenaming(false)}>Cancel</button>
              <button type="submit" className="btn-plum" disabled={!renameValue.trim()}>Save name</button>
            </div>
          </form>
        </div>
      )}

      {confirmDelete && (
        <div className="insp-modal-overlay small" onMouseDown={(e) => e.target === e.currentTarget && setConfirmDelete(false)}>
          <div className="insp-confirm card" role="alertdialog" aria-modal="true">
            <h3>Delete “{board.name}”?</h3>
            <p>The board, its {items.length} images, notes, links and palettes are permanently removed.</p>
            <div className="insp-modal-actions">
              <button type="button" className="btn-outline" onClick={() => setConfirmDelete(false)}>Keep board</button>
              <button type="button" className="btn-danger" onClick={deleteBoard}>Delete forever</button>
            </div>
          </div>
        </div>
      )}

      {briefOpen && (
        <EventBriefWizard
          board={board}
          items={items}
          onClose={() => setBriefOpen(false)}
          onContinue={continueToPlanner}
        />
      )}

      {toast && (
        <div className={`insp-toast ${toast.tone}`} role="status">
          {toast.tone === "ok" ? <Check size={14} /> : <AlertCircle size={14} />} {toast.text}
        </div>
      )}
    </div>
  );
}

/* ── Single collage tile ─────────────────────────────────────── */
function BoardItemCard({
  item, index, total, confirming, saving,
  onConfirmRemove, onCancelRemove, onRemove, onMove, onSaveNote, onSetCover, isCover
}) {
  const [noteOpen, setNoteOpen] = useState(false);
  const [note, setNote] = useState(item.notes || "");

  return (
    <article className="board-item card">
      <div className="board-item-media">
        <InspirationImage src={item.imageUrl} alt={item.title} />
        {isCover && <span className="board-item-cover-badge"><Star size={10} /> Cover</span>}
        <span className="board-item-source">{item.source === "upload" ? "Upload" : item.category}</span>
      </div>

      <div className="board-item-body">
        <h4>{item.title}</h4>
        {item.description && <p>{item.description}</p>}

        {noteOpen ? (
          <div className="board-item-note">
            <textarea
              className="textarea"
              rows={3}
              maxLength={600}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Why this image? What to copy?"
              autoFocus
            />
            <div className="board-item-note-actions">
              <button type="button" className="btn-plum slim" disabled={saving} onClick={() => { onSaveNote(note); }}>
                {saving ? "Saving…" : "Save note"}
              </button>
              <button type="button" className="btn-outline slim" onClick={() => { setNote(item.notes || ""); setNoteOpen(false); }}>
                Close
              </button>
            </div>
          </div>
        ) : (
          <button type="button" className="board-item-note-toggle" onClick={() => setNoteOpen(true)}>
            <StickyNote size={12} /> {item.notes ? item.notes : "Add a note"}
          </button>
        )}

        <div className="board-item-actions">
          <button type="button" onClick={() => onMove(-1)} disabled={index === 0} aria-label="Move left">
            <ChevronLeft size={14} />
          </button>
          <button type="button" onClick={() => onMove(1)} disabled={index === total - 1} aria-label="Move right">
            <ChevronRight size={14} />
          </button>
          <button type="button" onClick={onSetCover} disabled={isCover} aria-label="Set as cover">
            <Star size={13} />
          </button>
          {confirming ? (
            <span className="board-item-confirm">
              <button type="button" className="danger" onClick={onRemove}>Remove</button>
              <button type="button" onClick={onCancelRemove}>Keep</button>
            </span>
          ) : (
            <button type="button" className="danger" onClick={onConfirmRemove} aria-label={`Remove ${item.title}`}>
              <Trash2 size={13} />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
