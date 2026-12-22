import jsPDF from "jspdf";

/**
 * HAPPEN — Moodboard PDF export (jsPDF, same visual language as eventPdf.js).
 *
 * Images are loaded defensively: a photograph that fails to load (offline,
 * blocked, corrupt) is replaced by a labelled "Image unavailable" tile so the
 * export still completes instead of throwing.
 */

const PLUM = [104, 88, 107];
const PLUM_DEEP = [78, 64, 81];
const INK = [31, 28, 26];
const MUTED = [92, 85, 80];
const IVORY = [245, 243, 238];
const BLUSH = [243, 207, 209];
const LINE = [220, 214, 205];

/** jsPDF core fonts are Latin-1 only — normalise to ASCII-safe text. */
function pdfSafe(value) {
  return String(value ?? "")
    .replace(/₹/g, "Rs. ")
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[—–]/g, "-")
    .replace(/ /g, " ")
    .replace(/[^\x20-\x7E·×]/g, "");
}

const hexToRgb = (hex) => {
  const value = String(hex).replace("#", "");
  if (!/^[0-9A-Fa-f]{6}$/.test(value)) return [200, 200, 200];
  return [
    parseInt(value.slice(0, 2), 16),
    parseInt(value.slice(2, 4), 16),
    parseInt(value.slice(4, 6), 16)
  ];
};

/** Resolve an <img> → canvas data URL, or null when it cannot be used. */
function toDataUrl(src, timeoutMs = 9000) {
  return new Promise((resolve) => {
    if (!src) return resolve(null);

    const image = new Image();
    image.crossOrigin = "anonymous";

    const done = (value) => {
      clearTimeout(timer);
      resolve(value);
    };

    const timer = setTimeout(() => done(null), timeoutMs);

    image.onload = () => {
      try {
        const maxSide = 1000;
        const scale = Math.min(1, maxSide / Math.max(image.naturalWidth, image.naturalHeight));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
        const ctx = canvas.getContext("2d");
        ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
        done({
          data: canvas.toDataURL("image/jpeg", 0.82),
          aspect: image.naturalWidth / Math.max(1, image.naturalHeight)
        });
      } catch {
        done(null); // tainted canvas or decode failure
      }
    };

    image.onerror = () => done(null);
    image.src = src;
  });
}

/**
 * Export a moodboard (board doc + items) as a branded PDF.
 * @param {{board: object, items: object[], customerName?: string}} payload
 */
export async function generateMoodboardPdf({ board, items = [], customerName = "" }) {
  if (!board) throw new Error("No moodboard to export.");

  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 16;
  const contentW = pageW - margin * 2;
  let y = 0;

  const ensureSpace = (needed) => {
    if (y + needed > pageH - 24) {
      doc.addPage();
      y = 20;
    }
  };

  const drawHeader = () => {
    doc.setFillColor(...PLUM);
    doc.rect(0, 0, pageW, 30, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text("HAPPEN", margin, 14, { charSpace: 2.2 });
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text("MOODBOARD", margin, 21, { charSpace: 1.6 });
    doc.text(`Generated: ${pdfSafe(new Date().toLocaleString())}`, pageW - margin, 14, { align: "right" });
    doc.text("Life is full of moments. Let's make them happen.", pageW - margin, 21, { align: "right" });
    y = 40;
  };

  const sectionTitle = (title) => {
    ensureSpace(18);
    doc.setFillColor(...BLUSH);
    doc.roundedRect(margin, y - 5.5, contentW, 8, 2, 2, "F");
    doc.setTextColor(...INK);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text(title, margin + 3, y);
    y += 7;
  };

  const wrapped = (text, size = 10, color = MUTED, gap = 5.5) => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(size);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(pdfSafe(text), contentW);
    lines.forEach((line) => {
      ensureSpace(8);
      doc.text(line, margin, y);
      y += gap;
    });
  };

  drawHeader();

  // ── Board identity ───────────────────────────────────────────────
  doc.setTextColor(...INK);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  const titleLines = doc.splitTextToSize(pdfSafe(board.name || "Moodboard"), contentW);
  doc.text(titleLines, margin, y);
  y += titleLines.length * 7 + 2;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(...MUTED);
  doc.text(
    pdfSafe(
      `${board.eventType || "Event"}  ·  ${items.length} image${items.length === 1 ? "" : "s"}` +
        (customerName ? `  ·  Prepared for ${customerName}` : "") +
        (board.isShared ? "  ·  Shared with the HAPPEN team" : "")
    ),
    margin,
    y,
    { maxWidth: contentW }
  );
  y += 6;
  doc.setDrawColor(...PLUM);
  doc.setLineWidth(0.5);
  doc.line(margin, y, pageW - margin, y);
  y += 8;

  // ── Colour palette ───────────────────────────────────────────────
  const palettes = Array.isArray(board.palettes) ? board.palettes : [];
  const inlinePalette =
    palettes.length > 0
      ? palettes
      : [{ name: "Colours from your saved inspirations", colors: (items.flatMap((i) => i.palette || []) || []).slice(0, 6) }];

  if (inlinePalette.some((p) => (p.colors || []).length)) {
    sectionTitle("Colour Palette");
    inlinePalette.forEach((palette) => {
      const colors = (palette.colors || []).filter((c) => /^#[0-9A-Fa-f]{6}$/.test(c));
      if (!colors.length) return;

      ensureSpace(24);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9.5);
      doc.setTextColor(...INK);
      doc.text(pdfSafe(palette.name || "Palette"), margin, y);
      y += 4;

      const sw = 22;
      const gap = 6;
      colors.slice(0, 8).forEach((hex, i) => {
        const x = margin + i * (sw + gap);
        if (x + sw > pageW - margin) return;
        doc.setFillColor(...hexToRgb(hex));
        doc.roundedRect(x, y, sw, 12, 2, 2, "F");
        doc.setDrawColor(...LINE);
        doc.setLineWidth(0.2);
        doc.roundedRect(x, y, sw, 12, 2, 2, "S");
        doc.setFont("helvetica", "normal");
        doc.setFontSize(7);
        doc.setTextColor(...MUTED);
        doc.text(pdfSafe(hex.toUpperCase()), x, y + 16);
      });
      y += 22;
    });
  }

  // ── Inspiration images ───────────────────────────────────────────
  if (items.length > 0) {
    sectionTitle("Inspiration Images");

    const colGap = 6;
    const cellW = (contentW - colGap) / 2;
    const imgH = 46;

    // Preload sequentially so layout stays predictable.
    const sources = [];
    for (const item of items) {
      sources.push({ item, img: await toDataUrl(item.imageUrl) });
    }

    for (let i = 0; i < sources.length; i += 2) {
      ensureSpace(imgH + 18);

      for (let col = 0; col < 2; col++) {
        const entry = sources[i + col];
        if (!entry) continue;

        const x = margin + col * (cellW + colGap);

        if (entry.img) {
          try {
            // Contain the photo inside the cell so nothing is distorted.
            let w = cellW;
            let h = cellW / (entry.img.aspect || 1.55);
            if (h > imgH) {
              h = imgH;
              w = imgH * (entry.img.aspect || 1.55);
            }
            doc.setFillColor(...IVORY);
            doc.rect(x, y, cellW, imgH, "F");
            doc.addImage(entry.img.data, "JPEG", x + (cellW - w) / 2, y + (imgH - h) / 2, w, h);
            doc.setDrawColor(...LINE);
            doc.setLineWidth(0.2);
            doc.rect(x, y, cellW, imgH, "S");
          } catch {
            drawUnavailableTile(doc, x, y, cellW, imgH);
          }
        } else {
          drawUnavailableTile(doc, x, y, cellW, imgH);
        }

        doc.setFont("helvetica", "bold");
        doc.setFontSize(8.5);
        doc.setTextColor(...INK);
        doc.text(pdfSafe(entry.item.title || "Untitled"), x + 1, y + imgH + 4.5, { maxWidth: cellW - 2 });

        doc.setFont("helvetica", "normal");
        doc.setFontSize(7.5);
        doc.setTextColor(...MUTED);
        doc.text(pdfSafe(entry.item.category || ""), x + 1, y + imgH + 9, { maxWidth: cellW - 2 });
      }

      y += imgH + 14;
    }
  }

  // ── Notes ────────────────────────────────────────────────────────
  if (board.notes) {
    sectionTitle("Personal Notes");
    wrapped(board.notes, 10, INK, 5.5);
    y += 4;
  }

  // ── Links ────────────────────────────────────────────────────────
  const links = Array.isArray(board.links) ? board.links : [];
  if (links.length) {
    sectionTitle("Reference Links");
    links.forEach((link) => {
      ensureSpace(10);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9);
      doc.setTextColor(...PLUM);
      doc.text(`• ${pdfSafe(link.title)}`, margin, y);
      y += 4.5;
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      doc.setTextColor(...MUTED);
      doc.text(pdfSafe(link.url), margin + 4, y, { maxWidth: contentW - 4 });
      y += 6;
    });
    y += 2;
  }

  // ── Preferences (only present when the board was shared) ─────────
  if (board.budgetExpectation || board.specialRequirements) {
    sectionTitle("Preferences Shared with HAPPEN");
    if (board.budgetExpectation) {
      wrapped(`Budget expectation: Rs. ${pdfSafe(String(board.budgetExpectation).replace(/[^\d]/g, ""))}`, 10, INK, 5.5);
    }
    if (board.specialRequirements) {
      wrapped(board.specialRequirements, 10, INK, 5.5);
    }
    y += 4;
  }

  // ── Footer on every page ─────────────────────────────────────────
  const pages = doc.getNumberOfPages();
  for (let p = 1; p <= pages; p++) {
    doc.setPage(p);
    doc.setDrawColor(...LINE);
    doc.setLineWidth(0.3);
    doc.line(margin, pageH - 14, pageW - margin, pageH - 14);
    doc.setTextColor(...MUTED);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.text(
      pdfSafe(
        "Inspiration moodboard prepared by HAPPEN — ideas only. Any figures mentioned are indicative and not a confirmed quotation."
      ),
      margin,
      pageH - 9.5,
      { maxWidth: contentW }
    );
    doc.text(`HAPPEN · Page ${p} of ${pages}`, pageW - margin, pageH - 4.5, { align: "right" });
  }

  const safeName = String(board.name || "moodboard")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 40);

  doc.save(`HAPPEN-${safeName || "moodboard"}-moodboard.pdf`);
}

function drawUnavailableTile(doc, x, y, w, h) {
  doc.setFillColor(...IVORY);
  doc.roundedRect(x, y, w, h, 2, 2, "F");
  doc.setDrawColor(...LINE);
  doc.setLineWidth(0.3);
  doc.roundedRect(x, y, w, h, 2, 2, "S");
  doc.setTextColor(...MUTED);
  doc.setFont("helvetica", "italic");
  doc.setFontSize(8.5);
  doc.text("Image unavailable", x + w / 2, y + h / 2, { align: "center" });
}
