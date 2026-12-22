import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Compass, LayoutGrid, Palette, Sparkles, Heart, Bookmark, Info } from "lucide-react";

import { INSPIRATIONS } from "../data/inspirations";
import { saveBoardPalettes, addCatalogueItem } from "../services/inspirationService";
import { useAuth } from "../context/AuthContext";
import useInspirationBoards from "../hooks/useInspirationBoards";
import useFavorites from "../hooks/useFavorites";

import InspirationCard from "../components/inspiration/InspirationCard";
import InspirationFilters from "../components/inspiration/InspirationFilters";
import InspirationDetailsModal from "../components/inspiration/InspirationDetailsModal";
import SaveToBoardDialog from "../components/inspiration/SaveToBoardDialog";
import MoodboardGrid from "../components/inspiration/MoodboardGrid";
import ColourStudio from "../components/inspiration/ColourStudio";

const INITIAL_FILTERS = {
  search: "",
  category: "",
  style: "",
  theme: "",
  setting: "",
  sort: "popular"
};

const TABS = [
  { id: "gallery", label: "Gallery", icon: Compass },
  { id: "boards", label: "My Moodboards", icon: LayoutGrid },
  { id: "studio", label: "Colour Studio", icon: Palette }
];

export default function InspirationBoard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const signedIn = !!user?.id;

  const [tab, setTab] = useState("gallery");
  const [filters, setFilters] = useState(INITIAL_FILTERS);

  const [detailItem, setDetailItem] = useState(null);
  const [saveItem, setSaveItem] = useState(null);
  const [savingId, setSavingId] = useState("");
  const [toast, setToast] = useState(null);

  const boardsApi = useInspirationBoards();
  const favoritesApi = useFavorites();

  const showToast = (tone, text) => {
    setToast({ tone, text });
    setTimeout(() => setToast(null), 3200);
  };

  const requireAuth = () => {
    navigate("/auth", { state: { from: { pathname: "/inspiration-board" } } });
  };

  /* ── Gallery filtering & sorting ───────────────────────────── */
  const visible = useMemo(() => {
    const term = filters.search.trim().toLowerCase();

    const list = INSPIRATIONS.filter((item) => {
      if (filters.category && item.category !== filters.category) return false;
      if (filters.style && item.style !== filters.style) return false;
      if (filters.theme && item.theme !== filters.theme) return false;
      if (filters.setting && item.setting !== "Both" && item.setting !== filters.setting) return false;

      if (term) {
        const haystack = [
          item.title,
          item.description,
          item.category,
          item.style,
          item.theme,
          ...(item.elements || [])
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(term)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (filters.sort === "recent") {
      sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (filters.sort === "saved") {
      sorted.sort((a, b) => (b.saves || 0) - (a.saves || 0));
    } else {
      sorted.sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
    }
    return sorted;
  }, [filters]);

  /* ── Actions ───────────────────────────────────────────────── */
  const handleToggleFavorite = async (item) => {
    if (!signedIn) return requireAuth();
    try {
      await favoritesApi.toggleFavorite(item.id);
    } catch (err) {
      showToast("error", err?.message || "Could not update favourites.");
    }
  };

  const handleCreateBoard = async (payload) => {
    const id = await boardsApi.createBoard(payload);
    showToast("ok", `Board “${payload.name}” created.`);
    return id;
  };

  const handleSaveToBoard = async (boardId, item) => {
    if (!signedIn) return requireAuth();
    setSavingId(item.id);
    try {
      await addCatalogueItem(user.id, boardId, item);
      showToast("ok", `“${item.title}” saved to your moodboard.`);
    } finally {
      setSavingId("");
    }
  };

  const handleSavePalette = async (boardId, palette) => {
    if (!signedIn) return requireAuth();
    const board = boardsApi.boards.find((b) => b.id === boardId);
    const existing = Array.isArray(board?.palettes) ? board.palettes : [];
    await saveBoardPalettes(user.id, boardId, [...existing, palette]);
    showToast("ok", `Palette “${palette.name}” saved.`);
  };

  const handleRenameBoard = (board) => {
    const name = window.prompt("Rename moodboard", board.name);
    if (name === null) return;
    boardsApi
      .updateBoard(board.id, { name })
      .then(() => showToast("ok", "Board renamed."))
      .catch((err) => showToast("error", err?.message || "Could not rename the board."));
  };

  const handleDeleteBoard = async (boardId) => {
    await boardsApi.removeBoard(boardId);
    showToast("ok", "Board deleted.");
  };

  const openBoard = (board) => navigate(`/inspiration-board/board/${board.id}`);

  /* ── Render ────────────────────────────────────────────────── */
  return (
    <div className="insp-page">
      <section className="insp-hero">
        <div className="container">
          <span className="section-label">✦ Inspiration Board</span>
          <h1 className="display-title">Find the look<br />of your event</h1>
          <p className="insp-hero-sub">
            Browse {INSPIRATIONS.length} curated inspirations across {new Set(INSPIRATIONS.map((i) => i.category)).size} event
            categories, collect them into moodboards, build your palette — and turn it all into a plan.
          </p>

          <div className="insp-hero-stats">
            <span><strong>{INSPIRATIONS.length}</strong> Inspirations</span>
            <span><strong>{boardsApi.boards.length}</strong> Your boards</span>
            <span><strong>{favoritesApi.favorites.size}</strong> Favourites</span>
          </div>

          <div className="insp-tabs" role="tablist" aria-label="Inspiration Board sections">
            {TABS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={tab === id}
                className={`insp-tab ${tab === id ? "is-on" : ""}`}
                onClick={() => setTab(id)}
              >
                <Icon size={15} /> {label}
                {id === "boards" && boardsApi.boards.length > 0 && (
                  <em>{boardsApi.boards.length}</em>
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="container insp-content">
        {tab === "gallery" && (
          <>
            <InspirationFilters
              filters={filters}
              onChange={setFilters}
              total={visible.length}
              onClear={() => setFilters(INITIAL_FILTERS)}
            />

            {visible.length === 0 ? (
              <div className="insp-empty card">
                <Info size={30} strokeWidth={1.4} />
                <h3>No inspirations match those filters</h3>
                <p>Try a different category, style or search term.</p>
                <button type="button" className="btn-plum" onClick={() => setFilters(INITIAL_FILTERS)}>
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="insp-masonry">
                {visible.map((item, index) => (
                  <InspirationCard
                    key={item.id}
                    item={item}
                    eager={index < 4}
                    favorite={favoritesApi.isFavorite(item.id)}
                    signedIn={signedIn}
                    saving={savingId === item.id}
                    onToggleFavorite={handleToggleFavorite}
                    onOpen={setDetailItem}
                    onSave={(it) => (signedIn ? setSaveItem(it) : requireAuth())}
                  />
                ))}
              </div>
            )}
          </>
        )}

        {tab === "boards" && (
          <MoodboardGrid
            boards={boardsApi.boards}
            loading={boardsApi.loading}
            error={boardsApi.error}
            signedIn={signedIn}
            onCreate={handleCreateBoard}
            onRename={handleRenameBoard}
            onDelete={handleDeleteBoard}
            onOpen={openBoard}
            onRequireAuth={requireAuth}
          />
        )}

        {tab === "studio" && (
          <ColourStudio
            boards={boardsApi.boards}
            signedIn={signedIn}
            onSavePalette={handleSavePalette}
            onRequireAuth={requireAuth}
          />
        )}
      </section>

      <section className="insp-howto">
        <div className="container">
          <span className="section-label"><Sparkles size={13} /> How it works</span>
          <div className="insp-howto-grid">
            <div className="card">
              <Heart size={18} />
              <h4>Collect</h4>
              <p>Heart what you love, then save any inspiration into a moodboard of its own.</p>
            </div>
            <div className="card">
              <Palette size={18} />
              <h4>Compose</h4>
              <p>Mix curated palettes with your own colours, notes and reference uploads.</p>
            </div>
            <div className="card">
              <Bookmark size={18} />
              <h4>Plan</h4>
              <p>Turn the board into an event brief, share it with our team, and plan the day.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Detail modal */}
      {detailItem && (
        <InspirationDetailsModal
          item={detailItem}
          boards={boardsApi.boards}
          favorite={favoritesApi.isFavorite(detailItem.id)}
          signedIn={signedIn}
          onClose={() => setDetailItem(null)}
          onToggleFavorite={handleToggleFavorite}
          onCreateBoard={handleCreateBoard}
          onSaveToBoard={handleSaveToBoard}
          onRequireAuth={requireAuth}
          onOpenRelated={(rel) => setDetailItem(rel)}
        />
      )}

      {/* Quick save dialog (from card button) */}
      {saveItem && (
        <SaveToBoardDialog
          item={saveItem}
          boards={boardsApi.boards}
          onClose={() => setSaveItem(null)}
          onCreateBoard={handleCreateBoard}
          onSave={handleSaveToBoard}
        />
      )}

      {toast && (
        <div className={`insp-toast ${toast.tone}`} role="status">
          {toast.tone === "ok" ? <Bookmark size={14} /> : <Info size={14} />} {toast.text}
        </div>
      )}
    </div>
  );
}
