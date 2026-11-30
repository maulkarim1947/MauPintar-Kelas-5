import { jsPDF } from "jspdf";
import { STUDY_MODULES, type SubjectStudyModule, type StudyTable } from "../data/studyMaterials";

// Standard A4 dimensions in mm
const PAGE_W = 210;
const PAGE_H = 297;
const MARGIN_X = 10;
const MARGIN_TOP = 10;
const MARGIN_BOTTOM = 10;
const CONTENT_W = PAGE_W - MARGIN_X * 2; // 190mm
const FOOTER_Y = PAGE_H - 7;

// Colors
const COLOR_EMERALD = [23, 158, 76] as const; // #179E4C
const COLOR_DARK = [30, 27, 22] as const; // #1E1B16
const COLOR_GOLD = [217, 155, 22] as const; // #D99B16
const COLOR_OAK_BG = [247, 238, 223] as const; // #F7EEDF
const COLOR_MUTED = [90, 83, 72] as const; // #5A5348
const COLOR_LIGHT_MINT = [233, 247, 238] as const; // #E9F7EE
const COLOR_LIGHT_YELLOW = [254, 243, 199] as const; // #FEF3C7

function sanitizePdfText(text: string): string {
  // Convert any non-Latin or unsupported characters for jsPDF default fonts into clean transliterated forms
  return text
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/[–—]/g, "-")
    .replace(/[•]/g, "*")
    .replace(/\s+/g, " ")
    .trim();
}

function drawPageHeader(
  doc: jsPDF,
  mod: SubjectStudyModule,
  pageInSubject: 1 | 2,
  overallPageNumber: number,
  totalPages: number
) {
  // Top Emerald Brand Bar
  doc.setFillColor(...COLOR_EMERALD);
  doc.rect(MARGIN_X, MARGIN_TOP, CONTENT_W, 11, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.setTextColor(255, 255, 255);
  doc.text(
    "MAU PINTAR BIMBINGAN BELAJAR - BUKU SAKU MATERI RESMI SAS KELAS 5 SD",
    MARGIN_X + 3,
    MARGIN_TOP + 4.8
  );

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(253, 230, 138); // Pale gold
  doc.text(
    "Kurikulum Merdeka Kemendikbudristek & Modul KKG SD Kabupaten Sidoarjo - Terintegrasi 30 Soal Ujian",
    MARGIN_X + 3,
    MARGIN_TOP + 8.8
  );

  // Subject Title & Page Subtitle Strip
  const titleY = MARGIN_TOP + 12;
  doc.setFillColor(...COLOR_OAK_BG);
  doc.setDrawColor(...COLOR_GOLD);
  doc.setLineWidth(0.4);
  doc.rect(MARGIN_X, titleY, CONTENT_W, 9.5, "FD");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(...COLOR_DARK);
  doc.text(
    `${mod.subjectName.toUpperCase()} - HALAMAN ${pageInSubject} DARI 2`,
    MARGIN_X + 3,
    titleY + 4.5
  );

  const subLabel =
    pageInSubject === 1
      ? "Bagian 1: Rangkuman Konsep Inti, Teori Baku & Tabel Pembelajaran"
      : "Bagian 2: Kaidah Khusus, Rumus & Panduan Strategis Tuntas 30 Soal SAS";
  doc.setFont("helvetica", "italic");
  doc.setFontSize(7.5);
  doc.setTextColor(...COLOR_MUTED);
  doc.text(subLabel, MARGIN_X + 3, titleY + 8);

  // Page counter badge in header
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(...COLOR_EMERALD);
  const pageBadge = `Hal. ${overallPageNumber} dari ${totalPages}`;
  const badgeW = doc.getTextWidth(pageBadge);
  doc.text(pageBadge, MARGIN_X + CONTENT_W - badgeW - 3, titleY + 6);
}

function drawPageFooter(
  doc: jsPDF,
  mod: SubjectStudyModule,
  overallPageNumber: number,
  totalPages: number
) {
  doc.setDrawColor(200, 190, 175);
  doc.setLineWidth(0.3);
  doc.line(MARGIN_X, FOOTER_Y - 3, MARGIN_X + CONTENT_W, FOOTER_Y - 3);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(...COLOR_MUTED);
  doc.text(
    "Mau Pintar Bimbingan Belajar - Materi Terintegrasi Menjawab 30 Soal Ujian SAS Kelas 5 SD - Bebas Diedit/Dicetak untuk Belajar",
    MARGIN_X,
    FOOTER_Y
  );

  const rightText = `${mod.subjectName} - Hal. ${overallPageNumber}/${totalPages}`;
  const rightW = doc.getTextWidth(rightText);
  doc.text(rightText, MARGIN_X + CONTENT_W - rightW, FOOTER_Y);
}

function drawReferencesBox(doc: jsPDF, references: string[], startY: number): number {
  doc.setFillColor(...COLOR_LIGHT_MINT);
  doc.setDrawColor(...COLOR_EMERALD);
  doc.setLineWidth(0.3);

  const cleanRefs = references.map((r) => sanitizePdfText(r));
  const height = 5 + cleanRefs.length * 3.4;
  doc.rect(MARGIN_X, startY, CONTENT_W, height, "FD");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.5);
  doc.setTextColor(...COLOR_EMERALD);
  doc.text("SUMBER RUJUKAN RESMI:", MARGIN_X + 2.5, startY + 3.8);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(6.8);
  doc.setTextColor(...COLOR_DARK);
  cleanRefs.forEach((ref, idx) => {
    doc.text(`* ${ref}`, MARGIN_X + 38, startY + 3.8 + idx * 3.4);
  });

  return startY + height + 2;
}

function drawSectionHeading(
  doc: jsPDF,
  title: string,
  startY: number,
  badgeText?: string
): number {
  doc.setFillColor(...COLOR_EMERALD);
  doc.rect(MARGIN_X, startY, 2.5, 5, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.8);
  doc.setTextColor(...COLOR_DARK);
  doc.text(sanitizePdfText(title), MARGIN_X + 4.5, startY + 3.8);

  if (badgeText) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.2);
    doc.setTextColor(...COLOR_GOLD);
    const badgeW = doc.getTextWidth(badgeText);
    doc.text(badgeText, MARGIN_X + CONTENT_W - badgeW, startY + 3.8);
  }

  return startY + 6.2;
}

function drawBulletPoints(
  doc: jsPDF,
  points: string[],
  startY: number,
  maxPoints = 6
): number {
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(...COLOR_DARK);

  let currentY = startY;
  const items = points.slice(0, maxPoints);

  for (let i = 0; i < items.length; i++) {
    const rawPoint = sanitizePdfText(items[i]);
    const bulletPrefix = `${i + 1}. `;
    const prefixW = doc.getTextWidth(bulletPrefix);
    const wrapped = doc.splitTextToSize(rawPoint, CONTENT_W - prefixW - 4);

    doc.setFont("helvetica", "bold");
    doc.setTextColor(...COLOR_EMERALD);
    doc.text(bulletPrefix, MARGIN_X + 1.5, currentY);

    doc.setFont("helvetica", "normal");
    doc.setTextColor(...COLOR_DARK);
    for (let lineIdx = 0; lineIdx < wrapped.length; lineIdx++) {
      doc.text(wrapped[lineIdx], MARGIN_X + 1.5 + prefixW, currentY);
      currentY += 3.3;
    }
    currentY += 0.8;
  }

  return currentY;
}

function drawTableBox(doc: jsPDF, table: StudyTable, startY: number): number {
  const cleanTitle = sanitizePdfText(table.title);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.8);
  doc.setTextColor(...COLOR_DARK);
  doc.text(cleanTitle, MARGIN_X + 1, startY + 3.2);

  let tableY = startY + 4.5;
  const numCols = table.headers.length;
  if (numCols === 0) return tableY;

  // Compute column widths
  const colWidths: number[] = [];
  if (numCols === 3) {
    colWidths.push(CONTENT_W * 0.28, CONTENT_W * 0.36, CONTENT_W * 0.36);
  } else if (numCols === 4) {
    colWidths.push(
      CONTENT_W * 0.22,
      CONTENT_W * 0.26,
      CONTENT_W * 0.26,
      CONTENT_W * 0.26
    );
  } else {
    const eqW = CONTENT_W / numCols;
    for (let c = 0; c < numCols; c++) colWidths.push(eqW);
  }

  // Draw header row
  const headerH = 5.2;
  doc.setFillColor(229, 224, 211); // #E5E0D3
  doc.setDrawColor(...COLOR_DARK);
  doc.setLineWidth(0.3);
  doc.rect(MARGIN_X, tableY, CONTENT_W, headerH, "FD");

  let colX = MARGIN_X;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(6.8);
  doc.setTextColor(...COLOR_DARK);
  for (let c = 0; c < numCols; c++) {
    const headerText = sanitizePdfText(table.headers[c]);
    doc.text(headerText, colX + 1.5, tableY + 3.6);
    if (c > 0) {
      doc.line(colX, tableY, colX, tableY + headerH);
    }
    colX += colWidths[c];
  }
  tableY += headerH;

  // Draw rows (max 6 rows to fit strictly)
  const rows = table.rows.slice(0, 6);
  for (let r = 0; r < rows.length; r++) {
    const rowData = rows[r];
    // Calculate required height based on wrapped lines in cells
    let maxLines = 1;
    const cellLinesList: string[][] = [];
    for (let c = 0; c < numCols; c++) {
      const cellText = sanitizePdfText(rowData[c] || "");
      const lines = doc.splitTextToSize(cellText, colWidths[c] - 2.5);
      cellLinesList.push(lines);
      if (lines.length > maxLines) maxLines = lines.length;
    }

    const rowH = Math.max(4.2, maxLines * 3 + 1.2);
    // Alternating row background
    if (r % 2 === 1) {
      doc.setFillColor(250, 248, 242);
      doc.rect(MARGIN_X, tableY, CONTENT_W, rowH, "F");
    }
    doc.rect(MARGIN_X, tableY, CONTENT_W, rowH, "S");

    let cellX = MARGIN_X;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(6.5);
    doc.setTextColor(...COLOR_DARK);
    for (let c = 0; c < numCols; c++) {
      const lines = cellLinesList[c];
      for (let l = 0; l < lines.length; l++) {
        doc.text(lines[l], cellX + 1.2, tableY + 2.8 + l * 2.8);
      }
      if (c > 0) {
        doc.line(cellX, tableY, cellX, tableY + rowH);
      }
      cellX += colWidths[c];
    }
    tableY += rowH;
  }

  return tableY + 2;
}

function drawExamTipBox(doc: jsPDF, tip: string, startY: number): number {
  doc.setFillColor(...COLOR_LIGHT_YELLOW);
  doc.setDrawColor(...COLOR_GOLD);
  doc.setLineWidth(0.4);

  const cleanTip = sanitizePdfText(tip);
  const prefix = "TIPS MENJAWAB SOAL: ";
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.2);
  const prefixW = doc.getTextWidth(prefix);
  const wrapped = doc.splitTextToSize(cleanTip, CONTENT_W - prefixW - 4);
  const boxH = Math.max(5.5, wrapped.length * 3.2 + 2.8);

  doc.rect(MARGIN_X, startY, CONTENT_W, boxH, "FD");

  doc.setTextColor(146, 64, 14); // Dark Amber
  doc.text(prefix, MARGIN_X + 2, startY + 3.8);

  doc.setFont("helvetica", "normal");
  doc.setTextColor(...COLOR_DARK);
  for (let i = 0; i < wrapped.length; i++) {
    doc.text(wrapped[i], MARGIN_X + 2 + prefixW, startY + 3.8 + i * 3.2);
  }

  return startY + boxH + 2;
}

function drawQuestionMappingsSection(
  doc: jsPDF,
  mod: SubjectStudyModule,
  startY: number
): number {
  let y = drawSectionHeading(
    doc,
    "PANDUAN STRATEGIS TUNTAS 30 SOAL SAS (PEMETAAN KUNCI JAWABAN)",
    startY,
    "Bank Soal Terintegrasi"
  );

  doc.setFillColor(252, 250, 246);
  doc.setDrawColor(...COLOR_EMERALD);
  doc.setLineWidth(0.3);

  const mappings = mod.questionMappings.slice(0, 6);
  const boxH = Math.min(68, mappings.length * 10 + 4);
  doc.rect(MARGIN_X, y, CONTENT_W, boxH, "FD");

  let itemY = y + 3.8;
  for (let i = 0; i < mappings.length; i++) {
    const m = mappings[i];
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.2);
    doc.setTextColor(...COLOR_EMERALD);
    doc.text(`[${m.questionRange}]`, MARGIN_X + 2.5, itemY);

    doc.setFont("helvetica", "bold");
    doc.setTextColor(...COLOR_DARK);
    doc.text(sanitizePdfText(m.topic), MARGIN_X + 24, itemY);

    const ruleText = sanitizePdfText(m.keyRule);
    const wrappedRule = doc.splitTextToSize(ruleText, CONTENT_W - 27);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(6.8);
    doc.setTextColor(...COLOR_MUTED);
    for (let r = 0; r < Math.min(2, wrappedRule.length); r++) {
      doc.text(wrappedRule[r], MARGIN_X + 24, itemY + 3.1 + r * 2.8);
    }

    itemY += Math.max(8.5, (wrappedRule.length > 1 ? 2 : 1) * 2.8 + 5.5);
    if (i < mappings.length - 1) {
      doc.setDrawColor(235, 230, 220);
      doc.setLineWidth(0.2);
      doc.line(MARGIN_X + 2, itemY - 1.8, MARGIN_X + CONTENT_W - 2, itemY - 1.8);
    }
  }

  return y + boxH + 2.5;
}

function drawAntiMisconceptionSection(
  doc: jsPDF,
  mod: SubjectStudyModule,
  startY: number
): number {
  doc.setFillColor(...COLOR_OAK_BG);
  doc.setDrawColor(...COLOR_GOLD);
  doc.setLineWidth(0.4);

  const tips = mod.antiMisconceptionTips.slice(0, 2);
  const height = 15;
  doc.rect(MARGIN_X, startY, CONTENT_W, height, "FD");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.4);
  doc.setTextColor(146, 64, 14); // Dark Amber
  doc.text("CATATAN EMAS GURU - HINDARI KESALAHAN UMUM SISWA:", MARGIN_X + 2.5, startY + 4);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(6.8);
  doc.setTextColor(...COLOR_DARK);

  let tipY = startY + 7.5;
  for (const tip of tips) {
    const wrapped = doc.splitTextToSize(`* ${sanitizePdfText(tip)}`, CONTENT_W - 5);
    for (let l = 0; l < Math.min(2, wrapped.length); l++) {
      doc.text(wrapped[l], MARGIN_X + 3, tipY);
      tipY += 3;
    }
  }

  return startY + height + 2;
}

export function generateCompleteStudyMaterialsPdf(): jsPDF {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
    compress: true,
  });

  const totalModules = STUDY_MODULES.length; // 10 subjects
  const totalPages = totalModules * 2; // Exactly 20 pages!

  STUDY_MODULES.forEach((mod, subjIdx) => {
    const pageNum1 = subjIdx * 2 + 1;
    const pageNum2 = subjIdx * 2 + 2;

    if (subjIdx > 0) {
      doc.addPage("a4", "portrait");
    }

    // ============================================================
    // PAGE 1: Rangkuman Konsep Inti, Teori Baku & Tabel Pembelajaran
    // ============================================================
    drawPageHeader(doc, mod, 1, pageNum1, totalPages);
    let y = MARGIN_TOP + 23;

    // References Box
    y = drawReferencesBox(doc, mod.officialReferences, y);

    // Chapter 1
    const chap1 = mod.chapters[0];
    if (chap1) {
      y = drawSectionHeading(doc, `${chap1.chapterNumber}: ${chap1.title}`, y);
      y = drawBulletPoints(doc, chap1.keyPoints, y, 5);

      if (chap1.table) {
        y = drawTableBox(doc, chap1.table, y);
      }
      y = drawExamTipBox(doc, chap1.examTip, y);
    }

    // Chapter 2 (or second chapter on page 1)
    const chap2 = mod.chapters[1];
    if (chap2 && y < 225) {
      y = drawSectionHeading(doc, `${chap2.chapterNumber}: ${chap2.title}`, y);
      y = drawBulletPoints(doc, chap2.keyPoints, y, 4);

      if (chap2.table && y < 235) {
        y = drawTableBox(doc, chap2.table, y);
      }
    }

    drawPageFooter(doc, mod, pageNum1, totalPages);

    // ============================================================
    // PAGE 2: Kaidah Khusus, Rumus & Panduan Strategis Tuntas 30 Soal
    // ============================================================
    doc.addPage("a4", "portrait");
    drawPageHeader(doc, mod, 2, pageNum2, totalPages);
    let y2 = MARGIN_TOP + 23;

    // Remaining Chapter(s) (Chapter 3 / Bab Lanjutan)
    const chap3 = mod.chapters[2] || mod.chapters[1];
    if (chap3 && chap3 !== chap1) {
      y2 = drawSectionHeading(doc, `${chap3.chapterNumber}: ${chap3.title}`, y2);
      y2 = drawBulletPoints(doc, chap3.keyPoints, y2, 4);

      if (chap3.table && y2 < 125) {
        y2 = drawTableBox(doc, chap3.table, y2);
      } else if (chap2 && chap2.table && !chap1.table && y2 < 125) {
        y2 = drawTableBox(doc, chap2.table, y2);
      }

      y2 = drawExamTipBox(doc, chap3.examTip, y2);
    }

    // Question Mappings Section (Explicit breakdown of all 30 questions)
    y2 = drawQuestionMappingsSection(doc, mod, y2);

    // Anti-misconception / Golden Teacher Tips
    if (y2 < 265) {
      drawAntiMisconceptionSection(doc, mod, y2);
    }

    drawPageFooter(doc, mod, pageNum2, totalPages);
  });

  return doc;
}

export function downloadCompleteMaterialsPdf(): string {
  const doc = generateCompleteStudyMaterialsPdf();
  const filename = "Buku-Materi-Lengkap-SAS-Kelas-5-SD-Mau-Pintar.pdf";
  doc.save(filename);
  return filename;
}

export function downloadSingleSubjectPdf(subjectId: string): string {
  const mod = STUDY_MODULES.find((m) => m.subjectId === subjectId);
  if (!mod) {
    throw new Error(`Modul mata pelajaran ${subjectId} tidak ditemukan.`);
  }

  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
    compress: true,
  });

  const totalPages = 2; // Exactly 2 pages for single subject!

  // Page 1
  drawPageHeader(doc, mod, 1, 1, totalPages);
  let y = MARGIN_TOP + 23;
  y = drawReferencesBox(doc, mod.officialReferences, y);

  const chap1 = mod.chapters[0];
  if (chap1) {
    y = drawSectionHeading(doc, `${chap1.chapterNumber}: ${chap1.title}`, y);
    y = drawBulletPoints(doc, chap1.keyPoints, y, 5);
    if (chap1.table) {
      y = drawTableBox(doc, chap1.table, y);
    }
    y = drawExamTipBox(doc, chap1.examTip, y);
  }

  const chap2 = mod.chapters[1];
  if (chap2 && y < 225) {
    y = drawSectionHeading(doc, `${chap2.chapterNumber}: ${chap2.title}`, y);
    y = drawBulletPoints(doc, chap2.keyPoints, y, 4);
    if (chap2.table && y < 235) {
      y = drawTableBox(doc, chap2.table, y);
    }
  }
  drawPageFooter(doc, mod, 1, totalPages);

  // Page 2
  doc.addPage("a4", "portrait");
  drawPageHeader(doc, mod, 2, 2, totalPages);
  let y2 = MARGIN_TOP + 23;

  const chap3 = mod.chapters[2] || mod.chapters[1];
  if (chap3 && chap3 !== chap1) {
    y2 = drawSectionHeading(doc, `${chap3.chapterNumber}: ${chap3.title}`, y2);
    y2 = drawBulletPoints(doc, chap3.keyPoints, y2, 4);
    if (chap3.table && y2 < 125) {
      y2 = drawTableBox(doc, chap3.table, y2);
    }
    y2 = drawExamTipBox(doc, chap3.examTip, y2);
  }

  y2 = drawQuestionMappingsSection(doc, mod, y2);
  if (y2 < 265) {
    drawAntiMisconceptionSection(doc, mod, y2);
  }
  drawPageFooter(doc, mod, 2, totalPages);

  const filename = `Materi-SAS-Kelas-5-${mod.subjectId}-Mau-Pintar.pdf`;
  doc.save(filename);
  return filename;
}
