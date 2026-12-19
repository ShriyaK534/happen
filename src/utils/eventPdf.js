import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { formatINR } from "./formatCurrency";
import { GST_RATE, BASE_COORDINATION_FEE } from "./costCalculator";

const PLUM = [104, 88, 107];
const PLUM_DEEP = [78, 80, 81];
const INK = [31, 28, 26];
const MUTED = [92, 85, 80];
const IVORY = [245, 243, 238];
const BLUSH = [243, 207, 209];

/**
 * jsPDF's core fonts only cover Latin-1; characters such as ₹ — – ’ outside
 * that range are emitted as broken glyphs. Normalise to ASCII-safe text.
 */
function pdfSafe(value) {
  return String(value)
    .replace(/₹/g, "Rs. ")
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[—–]/g, "-")
    .replace(/ /g, " ")
    .replace(/[^\x20-\x7E·×]/g, "");
}

const money = (amount) => pdfSafe(formatINR(amount));

/**
 * Generates and downloads a formatted PDF reflecting the customer's
 * latest event-detail selections and estimated budget.
 */
export function downloadEventEstimatePdf({ event, selections, estimate }) {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 16;
  const contentW = pageW - margin * 2;
  let y = 0;

  const drawHeader = () => {
    doc.setFillColor(...PLUM);
    doc.rect(0, 0, pageW, 30, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text("HAPPEN", margin, 14, { charSpace: 2.2 });
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text("EVENT ESTIMATE", margin, 21, { charSpace: 1.6 });
    doc.setFontSize(9);
    doc.text(`Generated: ${pdfSafe(new Date().toLocaleString())}`, pageW - margin, 14, { align: "right" });
    doc.text("Life is full of moments. Let's make them happen.", pageW - margin, 21, { align: "right" });
    y = 40;
  };

  const sectionTitle = (title) => {
    if (y > pageH - 40) {
      doc.addPage();
      y = 20;
    }
    doc.setFillColor(...BLUSH);
    doc.roundedRect(margin, y - 5.5, contentW, 8, 2, 2, "F");
    doc.setTextColor(...INK);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text(title, margin + 3, y);
    y += 7;
  };

  drawHeader();

  // ── Event identity ─────────────────────────────────────────────
  doc.setTextColor(...INK);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(17);
  const titleLines = doc.splitTextToSize(pdfSafe(event.title), contentW);
  doc.text(titleLines, margin, y);
  y += titleLines.length * 7 + 2;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(...MUTED);
  doc.text(
    pdfSafe(
      `${event.category}  ·  ${event.displayDate}  ·  ${event.location}  ·  Organizer: ${event.organizer}`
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

  // ── Selections ─────────────────────────────────────────────────
  sectionTitle("Your Selections");
  autoTable(doc, {
    startY: y,
    margin: { left: margin, right: margin },
    theme: "grid",
    styles: { fontSize: 9.5, cellPadding: 2.6, textColor: INK, lineColor: [220, 214, 205], lineWidth: 0.2 },
    headStyles: { fillColor: PLUM, textColor: [255, 255, 255], fontStyle: "bold" },
    alternateRowStyles: { fillColor: IVORY },
    head: [["Option", "Your selection"]],
    body: [
      ["Venue", pdfSafe(`${selections.venue.name} — ${formatINR(selections.venue.price)}`)],
      ["Number of guests", `${selections.guests} people`],
      ["Catering", pdfSafe(`${selections.catering.label} — ${formatINR(selections.catering.perPerson)} per person`)],
      ["Decoration package", pdfSafe(`${selections.decoration.label} — ${formatINR(selections.decoration.price)}`)],
      [
        "Entertainment",
        selections.entertainment.length
          ? pdfSafe(selections.entertainment.map((e) => `${e.label} (${formatINR(e.price)})`).join(", "))
          : "None selected"
      ],
      [
        "Photography & services",
        selections.services.length
          ? pdfSafe(selections.services.map((s) => `${s.label} (${formatINR(s.price)})`).join(", "))
          : "None selected"
      ],
      ["Other event expenses", money(selections.otherExpenses)]
    ]
  });
  y = (doc.lastAutoTable?.finalY || y) + 8;

  // ── Cost breakdown ─────────────────────────────────────────────
  sectionTitle("Cost Breakdown");

  const breakdownRows = [
    [pdfSafe(`Venue — ${selections.venue.name}`), money(estimate.venue)],
    [pdfSafe(`Catering — ${selections.guests} guests × ${formatINR(selections.catering.perPerson)}`), money(estimate.catering)],
    [pdfSafe(`Decoration — ${selections.decoration.label}`), money(estimate.decoration)],
    ...selections.entertainment.map((e) => [pdfSafe(`Entertainment — ${e.label}`), money(e.price)]),
    ...selections.services.map((s) => [pdfSafe(`Service — ${s.label}`), money(s.price)]),
    ["Other event expenses", money(selections.otherExpenses)],
    ["Coordination fee", money(BASE_COORDINATION_FEE)],
    ["Subtotal", money(estimate.subtotal)],
    [`Taxes (GST ${Math.round(GST_RATE * 100)}%)`, money(estimate.taxes)]
  ];

  autoTable(doc, {
    startY: y,
    margin: { left: margin, right: margin },
    theme: "grid",
    styles: { fontSize: 9.5, cellPadding: 2.6, textColor: INK, lineColor: [220, 214, 205], lineWidth: 0.2 },
    columnStyles: { 1: { halign: "right", cellWidth: 58 } },
    alternateRowStyles: { fillColor: IVORY },
    body: breakdownRows,
    didParseCell: (data) => {
      if (data.row.index >= breakdownRows.length - 2) {
        data.cell.styles.fontStyle = "bold";
      }
    }
  });
  y = (doc.lastAutoTable?.finalY || y) + 6;

  // ── Total banner ───────────────────────────────────────────────
  if (y > pageH - 46) {
    doc.addPage();
    y = 24;
  }
  doc.setFillColor(...PLUM_DEEP);
  doc.roundedRect(margin, y, contentW, 22, 3, 3, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text("ESTIMATED TOTAL", margin + 6, y + 9);
  doc.setFontSize(16);
  doc.text(money(estimate.total), pageW - margin - 6, y + 10, { align: "right" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text(
    pdfSafe(`Across ${estimate.guests} guests · ${formatINR(estimate.perGuest)} per guest`),
    margin + 6,
    y + 16.5
  );
  doc.text("Includes coordination fee & 18% GST", pageW - margin - 6, y + 16.5, { align: "right" });
  y += 30;

  // ── Footer note on every page ──────────────────────────────────
  const pages = doc.getNumberOfPages();
  for (let p = 1; p <= pages; p++) {
    doc.setPage(p);
    doc.setDrawColor(220, 214, 205);
    doc.setLineWidth(0.3);
    doc.line(margin, pageH - 14, pageW - margin, pageH - 14);
    doc.setTextColor(...MUTED);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.text(
      pdfSafe(
        "Estimate only — reflects your latest selections and is not a confirmed quotation. Prices are indicative and subject to final availability."
      ),
      margin,
      pageH - 9.5,
      { maxWidth: contentW }
    );
    doc.text(`HAPPEN · Page ${p} of ${pages}`, pageW - margin, pageH - 4.5, { align: "right" });
  }

  doc.save(`HAPPEN-${event.id}-event-estimate.pdf`);
}
