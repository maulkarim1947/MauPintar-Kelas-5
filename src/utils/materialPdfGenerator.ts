import { jsPDF } from "jspdf";
import mauPintarLogoUrl from "../assets/images/logo_mau_pintar_1795694419073.jpg";
import {
  STUDY_MODULES,
  type StudyChapter,
  type StudyTable,
  type SubjectStudyModule,
} from "../data/studyMaterials";

// A4 at ~150 DPI (exact 210:297 ratio)
const PAGE_W_PX = 1240;
const PAGE_H_PX = 1754;
const MARGIN_X = 40;
const CONTENT_W = PAGE_W_PX - MARGIN_X * 2; // 1160px
const BODY_TOP_Y = 158;
const FOOTER_TOP_Y = 1702;

const COLOR_EMERALD = "#179E4C";
const COLOR_EMERALD_DARK = "#0F6E34";
const COLOR_EMERALD_SOFT = "#EDF9F1";
const COLOR_DARK = "#1E1B16";
const COLOR_MUTED = "#4A4338";
const COLOR_GOLD = "#D99B16";
const COLOR_AMBER_DARK = "#92400E";
const COLOR_AMBER_SOFT = "#FEF7DC";
const COLOR_OAK = "#8C5A32";
const COLOR_OAK_SOFT = "#F9F3E8";
const COLOR_BORDER = "#2E2720";
const COLOR_TABLE_HEAD = "#EBE4D5";
const COLOR_TABLE_ALT = "#FAF7F0";

let cachedLogoImg: HTMLImageElement | null = null;
let logoPromise: Promise<HTMLImageElement | null> | null = null;

function loadLogoSafe(): Promise<HTMLImageElement | null> {
  if (typeof window === "undefined") return Promise.resolve(null);
  if (cachedLogoImg && cachedLogoImg.complete && cachedLogoImg.naturalWidth > 0) {
    return Promise.resolve(cachedLogoImg);
  }
  if (!logoPromise) {
    logoPromise = new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        cachedLogoImg = img;
        resolve(img);
      };
      img.onerror = () => resolve(null);
      img.src = mauPintarLogoUrl;
    });
  }
  return logoPromise;
}

async function ensureFontsReady(): Promise<void> {
  if (typeof document === "undefined" || !("fonts" in document)) return;
  try {
    await Promise.race([
      Promise.all([
        document.fonts.ready,
        document.fonts.load('600 16px "Plus Jakarta Sans"').catch(() => undefined),
        document.fonts.load('700 16px "Plus Jakarta Sans"').catch(() => undefined),
        document.fonts.load('400 18px "Amiri"').catch(() => undefined),
      ]),
      new Promise((resolve) => setTimeout(resolve, 1800)),
    ]);
  } catch {
    // Fallback to system fonts if font API rejects
  }
}

function fontStr(weight: number | string, sizePx: number, mono = false): string {
  if (mono) {
    return `${weight} ${sizePx}px "IBM Plex Mono", monospace`;
  }
  return `${weight} ${sizePx}px "Plus Jakarta Sans", "Amiri", "Noto Naskh Arabic", system-ui, sans-serif`;
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const paragraphs = text.split(/\r?\n/);
  const lines: string[] = [];

  for (const para of paragraphs) {
    const cleaned = para.replace(/[ \t]+/g, " ").trim();
    if (!cleaned) continue;
    const words = cleaned.split(" ");
    let current = "";

    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        if (current) {
          lines.push(current);
          current = word;
        } else {
          // Hard-break an overly long single token
          let chunk = "";
          for (const ch of word) {
            if (ctx.measureText(chunk + ch).width > maxWidth && chunk) {
              lines.push(chunk);
              chunk = ch;
            } else {
              chunk += ch;
            }
          }
          current = chunk;
        }
      }
    }
    if (current) lines.push(current);
  }
  return lines;
}

function drawRoundedOrBox(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  fill?: string,
  stroke?: string,
  lineWidth = 1.5
) {
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fillRect(x, y, w, h);
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.strokeRect(x, y, w, h);
  }
}

function drawPageChrome(
  ctx: CanvasRenderingContext2D,
  logoImg: HTMLImageElement | null,
  mod: SubjectStudyModule,
  pageInSubject: 1 | 2,
  overallPage: number,
  totalPages: number
) {
  // Pure white print-friendly page
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, PAGE_W_PX, PAGE_H_PX);

  // Top Emerald Header Bar
  const headerY = 22;
  const headerH = 62;
  drawRoundedOrBox(ctx, MARGIN_X, headerY, CONTENT_W, headerH, COLOR_EMERALD, COLOR_DARK, 2);

  // Logo thumbnail inside header
  const logoSize = 48;
  const logoX = MARGIN_X + 10;
  const logoY = headerY + 7;
  drawRoundedOrBox(ctx, logoX, logoY, logoSize, logoSize, "#0F3D24", "#FFFFFF", 1.5);
  if (logoImg) {
    ctx.drawImage(logoImg, logoX + 1, logoY + 1, logoSize - 2, logoSize - 2);
  } else {
    ctx.fillStyle = "#FDE68A";
    ctx.font = fontStr(800, 18);
    ctx.fillText("MP", logoX + 12, logoY + 31);
  }

  // Brand titles
  const textStartX = logoX + logoSize + 14;
  ctx.fillStyle = "#FFFFFF";
  ctx.font = fontStr(800, 18.5);
  ctx.fillText(
    "MAU PINTAR BIMBINGAN BELAJAR · BUKU SAKU MATERI SAS KELAS 5 SD",
    textStartX,
    headerY + 26
  );

  ctx.fillStyle = "#FEF08A";
  ctx.font = fontStr(600, 13);
  ctx.fillText(
    "Acuan: Buku Kemendikbudristek, CP & ATP Fase C, Erlangga, Ruangguru, Zenius & Modul KKG Sidoarjo",
    textStartX,
    headerY + 48
  );

  // Subject Strip below header
  const stripY = headerY + headerH + 6;
  const stripH = 50;
  drawRoundedOrBox(ctx, MARGIN_X, stripY, CONTENT_W, stripH, COLOR_OAK_SOFT, COLOR_GOLD, 2);

  ctx.fillStyle = COLOR_DARK;
  ctx.font = fontStr(800, 17.5);
  ctx.fillText(
    `${mod.subjectName.toUpperCase()} — HALAMAN ${pageInSubject} DARI 2`,
    MARGIN_X + 14,
    stripY + 22
  );

  ctx.fillStyle = COLOR_MUTED;
  ctx.font = fontStr(600, 12.5);
  const subNote =
    pageInSubject === 1
      ? "Bagian 1: Rujukan CP/ATP, Pengertian, Ciri-Ciri & Tabel Pembelajaran Inti"
      : "Bagian 2: Materi Lanjutan, Pemetaan Strategis 30 Soal SAS & Catatan Anti-Miskonsepsi";
  ctx.fillText(subNote, MARGIN_X + 14, stripY + 41);

  // Page pill box on right of strip
  const pageTag = `Hal. ${overallPage} / ${totalPages}`;
  ctx.font = fontStr(700, 14, true);
  const tagW = ctx.measureText(pageTag).width + 24;
  const tagX = MARGIN_X + CONTENT_W - tagW - 12;
  drawRoundedOrBox(ctx, tagX, stripY + 10, tagW, 30, "#FFFFFF", COLOR_EMERALD, 1.5);
  ctx.fillStyle = COLOR_EMERALD_DARK;
  ctx.fillText(pageTag, tagX + 12, stripY + 30);

  // Footer
  ctx.strokeStyle = "#C9BFA9";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(MARGIN_X, FOOTER_TOP_Y);
  ctx.lineTo(MARGIN_X + CONTENT_W, FOOTER_TOP_Y);
  ctx.stroke();

  ctx.fillStyle = COLOR_MUTED;
  ctx.font = fontStr(600, 12);
  ctx.fillText(
    "Mau Pintar Bimbingan Belajar · Materi Lengkap CP/ATP Terintegrasi 30 Soal SAS Kelas 5 SD · Siap Cetak A4",
    MARGIN_X,
    FOOTER_TOP_Y + 24
  );

  const rightFooter = `${mod.subjectName} (${pageInSubject}/2) · Hal. ${overallPage} dari ${totalPages}`;
  ctx.font = fontStr(700, 12, true);
  const rfW = ctx.measureText(rightFooter).width;
  ctx.fillText(rightFooter, MARGIN_X + CONTENT_W - rfW, FOOTER_TOP_Y + 24);
}

interface LayoutScale {
  bodySize: number;
  bodyLH: number;
  pointGap: number;
  headingSize: number;
  summarySize: number;
  summaryLH: number;
  tableSize: number;
  tableLH: number;
  tablePadY: number;
  tipSize: number;
  tipLH: number;
  refSize: number;
  refLH: number;
  sectionGap: number;
  mapSize: number;
  mapLH: number;
}

const LAYOUT_PRESETS: LayoutScale[] = [
  {
    bodySize: 17.5,
    bodyLH: 19.2,
    pointGap: 2.5,
    headingSize: 18,
    summarySize: 14.5,
    summaryLH: 16.2,
    tableSize: 16.5,
    tableLH: 18.2,
    tablePadY: 3.5,
    tipSize: 14.8,
    tipLH: 16.5,
    refSize: 13.5,
    refLH: 15.2,
    sectionGap: 10,
    mapSize: 14.2,
    mapLH: 15.8,
  },
  {
    bodySize: 16.0,
    bodyLH: 17.6,
    pointGap: 2,
    headingSize: 16.8,
    summarySize: 13.5,
    summaryLH: 15.0,
    tableSize: 15.2,
    tableLH: 16.8,
    tablePadY: 3,
    tipSize: 13.8,
    tipLH: 15.4,
    refSize: 12.6,
    refLH: 14.2,
    sectionGap: 8,
    mapSize: 13.2,
    mapLH: 14.8,
  },
  {
    bodySize: 14.8,
    bodyLH: 16.4,
    pointGap: 1.8,
    headingSize: 15.6,
    summarySize: 12.6,
    summaryLH: 14.0,
    tableSize: 14.0,
    tableLH: 15.5,
    tablePadY: 2.5,
    tipSize: 12.8,
    tipLH: 14.2,
    refSize: 11.8,
    refLH: 13.2,
    sectionGap: 7,
    mapSize: 12.4,
    mapLH: 13.8,
  },
  {
    bodySize: 13.6,
    bodyLH: 15.0,
    pointGap: 1.5,
    headingSize: 14.6,
    summarySize: 11.8,
    summaryLH: 13.2,
    tableSize: 13.0,
    tableLH: 14.4,
    tablePadY: 2.2,
    tipSize: 12.0,
    tipLH: 13.4,
    refSize: 11.2,
    refLH: 12.6,
    sectionGap: 6,
    mapSize: 11.6,
    mapLH: 13.0,
  },
  {
    bodySize: 12.6,
    bodyLH: 14.0,
    pointGap: 1.2,
    headingSize: 13.6,
    summarySize: 11.2,
    summaryLH: 12.5,
    tableSize: 12.0,
    tableLH: 13.3,
    tablePadY: 2,
    tipSize: 11.2,
    tipLH: 12.5,
    refSize: 10.6,
    refLH: 11.8,
    sectionGap: 5,
    mapSize: 11.0,
    mapLH: 12.2,
  },
  {
    bodySize: 11.4,
    bodyLH: 12.8,
    pointGap: 1,
    headingSize: 12.6,
    summarySize: 10.4,
    summaryLH: 11.6,
    tableSize: 11.0,
    tableLH: 12.2,
    tablePadY: 1.8,
    tipSize: 10.5,
    tipLH: 11.8,
    refSize: 10.0,
    refLH: 11.2,
    sectionGap: 4,
    mapSize: 10.2,
    mapLH: 11.4,
  },
];

function drawReferencesBlock(
  ctx: CanvasRenderingContext2D,
  references: string[],
  y: number,
  s: LayoutScale,
  measureOnly: boolean
): number {
  ctx.font = fontStr(500, s.refSize);
  const labelW = 205;
  const wrappedRefs = references.map((ref) =>
    wrapTextLines(ctx, `• ${ref}`, CONTENT_W - labelW - 24)
  );
  const totalLines = wrappedRefs.reduce((acc, lines) => acc + Math.max(1, lines.length), 0);
  const boxH = 14 + totalLines * s.refLH;

  if (!measureOnly) {
    drawRoundedOrBox(ctx, MARGIN_X, y, CONTENT_W, boxH, COLOR_EMERALD_SOFT, COLOR_EMERALD, 1.5);
    ctx.fillStyle = COLOR_EMERALD_DARK;
    ctx.font = fontStr(800, s.refSize);
    ctx.fillText("SUMBER RUJUKAN RESMI:", MARGIN_X + 12, y + 20);

    ctx.fillStyle = COLOR_DARK;
    ctx.font = fontStr(500, s.refSize);
    let ry = y + 20;
    for (const lines of wrappedRefs) {
      for (const line of lines) {
        ctx.fillText(line, MARGIN_X + labelW, ry);
        ry += s.refLH;
      }
    }
  }

  return y + boxH + s.sectionGap;
}

function drawTableBlock(
  ctx: CanvasRenderingContext2D,
  table: StudyTable,
  y: number,
  s: LayoutScale,
  measureOnly: boolean
): number {
  let cursor = y;

  // Table Title
  ctx.font = fontStr(800, s.tableSize + 0.8);
  if (!measureOnly) {
    ctx.fillStyle = COLOR_OAK;
    ctx.fillText(`Tabel: ${table.title}`, MARGIN_X + 2, cursor + s.tableSize + 2);
  }
  cursor += s.tableSize + 8;

  const numCols = table.headers.length;
  if (numCols === 0) return cursor;

  const colWidths: number[] = [];
  if (numCols === 2) {
    colWidths.push(CONTENT_W * 0.28, CONTENT_W * 0.72);
  } else if (numCols === 3) {
    colWidths.push(CONTENT_W * 0.2, CONTENT_W * 0.4, CONTENT_W * 0.4);
  } else if (numCols === 4) {
    colWidths.push(CONTENT_W * 0.16, CONTENT_W * 0.28, CONTENT_W * 0.28, CONTENT_W * 0.28);
  } else {
    const eq = CONTENT_W / numCols;
    for (let i = 0; i < numCols; i++) colWidths.push(eq);
  }

  // Header row
  ctx.font = fontStr(700, s.tableSize);
  const headerWrapped = table.headers.map((h, i) =>
    wrapTextLines(ctx, h, colWidths[i] - 16)
  );
  const headerLines = Math.max(1, ...headerWrapped.map((l) => l.length));
  const headerH = headerLines * s.tableLH + s.tablePadY * 2;

  if (!measureOnly) {
    drawRoundedOrBox(ctx, MARGIN_X, cursor, CONTENT_W, headerH, COLOR_TABLE_HEAD, COLOR_BORDER, 1.4);
    ctx.fillStyle = COLOR_DARK;
    let cx = MARGIN_X;
    for (let c = 0; c < numCols; c++) {
      const lines = headerWrapped[c];
      lines.forEach((line, idx) => {
        ctx.fillText(line, cx + 8, cursor + s.tablePadY + s.tableSize + idx * s.tableLH);
      });
      if (c > 0) {
        ctx.beginPath();
        ctx.moveTo(cx, cursor);
        ctx.lineTo(cx, cursor + headerH);
        ctx.strokeStyle = COLOR_BORDER;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      cx += colWidths[c];
    }
  }
  cursor += headerH;

  // Data rows (ALL rows included, no truncation)
  ctx.font = fontStr(500, s.tableSize);
  for (let r = 0; r < table.rows.length; r++) {
    const row = table.rows[r];
    const cellWrapped = Array.from({ length: numCols }, (_, c) =>
      wrapTextLines(ctx, row[c] || "", colWidths[c] - 16)
    );
    const maxLines = Math.max(1, ...cellWrapped.map((l) => l.length));
    const rowH = maxLines * s.tableLH + s.tablePadY * 2;

    if (!measureOnly) {
      drawRoundedOrBox(
        ctx,
        MARGIN_X,
        cursor,
        CONTENT_W,
        rowH,
        r % 2 === 1 ? COLOR_TABLE_ALT : "#FFFFFF",
        "#B9AE99",
        1
      );
      let cx = MARGIN_X;
      for (let c = 0; c < numCols; c++) {
        const lines = cellWrapped[c];
        lines.forEach((line, idx) => {
          const isSubLabel =
            c > 0 && line.endsWith(":") && line.length <= 42 && !/^\d+\./.test(line);
          if (c === 0) {
            ctx.fillStyle = COLOR_DARK;
            ctx.font = fontStr(700, s.tableSize);
          } else if (isSubLabel) {
            ctx.fillStyle = COLOR_EMERALD_DARK;
            ctx.font = fontStr(700, s.tableSize);
          } else {
            ctx.fillStyle = "#2B2620";
            ctx.font = fontStr(500, s.tableSize);
          }
          ctx.fillText(line, cx + 8, cursor + s.tablePadY + s.tableSize + idx * s.tableLH);
        });
        if (c > 0) {
          ctx.beginPath();
          ctx.moveTo(cx, cursor);
          ctx.lineTo(cx, cursor + rowH);
          ctx.strokeStyle = "#D8D0C0";
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        cx += colWidths[c];
      }
    }
    cursor += rowH;
  }

  return cursor + s.sectionGap * 0.8;
}

function drawChapterBlock(
  ctx: CanvasRenderingContext2D,
  chap: StudyChapter,
  y: number,
  s: LayoutScale,
  measureOnly: boolean
): number {
  let cursor = y;

  // Chapter Header Bar
  const headingText = `${chap.chapterNumber}: ${chap.title}`;
  ctx.font = fontStr(800, s.headingSize);
  const headingLines = wrapTextLines(ctx, headingText, CONTENT_W - 26);
  const headH = Math.max(30, headingLines.length * (s.headingSize + 4) + 10);

  if (!measureOnly) {
    drawRoundedOrBox(ctx, MARGIN_X, cursor, CONTENT_W, headH, "#F3EFE4", COLOR_BORDER, 1.4);
    drawRoundedOrBox(ctx, MARGIN_X, cursor, 8, headH, COLOR_EMERALD);
    ctx.fillStyle = COLOR_DARK;
    ctx.font = fontStr(800, s.headingSize);
    headingLines.forEach((line, idx) => {
      ctx.fillText(line, MARGIN_X + 16, cursor + s.headingSize + 4 + idx * (s.headingSize + 4));
    });
  }
  cursor += headH + 6;

  // Summary line
  ctx.font = `italic 500 ${s.summarySize}px "Plus Jakarta Sans", "Amiri", sans-serif`;
  const summaryLines = wrapTextLines(ctx, chap.summary, CONTENT_W - 8);
  if (!measureOnly) {
    ctx.fillStyle = COLOR_MUTED;
    summaryLines.forEach((line, idx) => {
      ctx.fillText(line, MARGIN_X + 4, cursor + s.summarySize + idx * s.summaryLH);
    });
  }
  cursor += summaryLines.length * s.summaryLH + 6;

  // Table FIRST (core memorization focus)
  if (chap.table) {
    cursor = drawTableBlock(ctx, chap.table, cursor, s, measureOnly);
  }

  // Concise 1-breath memory points
  for (let i = 0; i < chap.keyPoints.length; i++) {
    const numStr = `${i + 1}.`;
    const numColW = 24;
    ctx.font = fontStr(500, s.bodySize);
    const ptLines = wrapTextLines(ctx, chap.keyPoints[i], CONTENT_W - numColW - 8);

    if (!measureOnly) {
      ctx.fillStyle = COLOR_EMERALD_DARK;
      ctx.font = fontStr(800, s.bodySize);
      ctx.fillText(numStr, MARGIN_X + 4, cursor + s.bodySize);

      ctx.fillStyle = COLOR_DARK;
      ctx.font = fontStr(500, s.bodySize);
      ptLines.forEach((line, lIdx) => {
        ctx.fillText(line, MARGIN_X + numColW, cursor + s.bodySize + lIdx * s.bodyLH);
      });
    }
    cursor += Math.max(1, ptLines.length) * s.bodyLH + s.pointGap;
  }

  cursor += 3;

  // Exam Tip Box
  ctx.font = fontStr(700, s.tipSize);
  const tipPrefix = "KUNCI SOAL: ";
  const fullTipLines = wrapTextLines(ctx, `${tipPrefix}${chap.examTip}`, CONTENT_W - 24);
  const tipH = fullTipLines.length * s.tipLH + 12;
  if (!measureOnly) {
    drawRoundedOrBox(ctx, MARGIN_X, cursor, CONTENT_W, tipH, COLOR_AMBER_SOFT, COLOR_GOLD, 1.5);
    fullTipLines.forEach((line, idx) => {
      if (idx === 0 && line.startsWith(tipPrefix)) {
        ctx.fillStyle = COLOR_AMBER_DARK;
        ctx.font = fontStr(800, s.tipSize);
        ctx.fillText(tipPrefix, MARGIN_X + 12, cursor + s.tipSize + 5);
        const pw = ctx.measureText(tipPrefix).width;
        ctx.fillStyle = COLOR_DARK;
        ctx.font = fontStr(600, s.tipSize);
        ctx.fillText(line.slice(tipPrefix.length), MARGIN_X + 12 + pw, cursor + s.tipSize + 5);
      } else {
        ctx.fillStyle = COLOR_DARK;
        ctx.font = fontStr(600, s.tipSize);
        ctx.fillText(line, MARGIN_X + 12, cursor + s.tipSize + 5 + idx * s.tipLH);
      }
    });
  }

  return cursor + tipH + s.sectionGap;
}

function drawQuestionMappingsBlock(
  ctx: CanvasRenderingContext2D,
  mod: SubjectStudyModule,
  y: number,
  s: LayoutScale,
  measureOnly: boolean
): number {
  let cursor = y;

  // Section header
  const headH = 30;
  if (!measureOnly) {
    drawRoundedOrBox(ctx, MARGIN_X, cursor, CONTENT_W, headH, COLOR_EMERALD_DARK, COLOR_DARK, 1.4);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = fontStr(800, s.headingSize - 1);
    ctx.fillText(
      "PANDUAN STRATEGIS TUNTAS 30 SOAL SAS (PEMETAAN KUNCI KONSEP)",
      MARGIN_X + 12,
      cursor + 21
    );
  }
  cursor += headH;

  // Use 2-column grid if 6+ mappings to keep vertical footprint compact & super scannable
  const useTwoCols = mod.questionMappings.length >= 6;
  const rows: number[][] = [];
  if (useTwoCols) {
    for (let i = 0; i < mod.questionMappings.length; i += 2) {
      rows.push(i + 1 < mod.questionMappings.length ? [i, i + 1] : [i]);
    }
  } else {
    for (let i = 0; i < mod.questionMappings.length; i++) {
      rows.push([i]);
    }
  }

  const colW = useTwoCols ? CONTENT_W / 2 : CONTENT_W;
  const padX = 10;
  const padY = 6;

  for (let rIdx = 0; rIdx < rows.length; rIdx++) {
    const pair = rows[rIdx];
    const heights = pair.map((mIdx) => {
      const m = mod.questionMappings[mIdx];
      ctx.font = fontStr(800, s.mapSize);
      const titleLines = wrapTextLines(ctx, `[${m.questionRange}] ${m.topic}`, colW - padX * 2);
      ctx.font = fontStr(500, s.mapSize - 0.5);
      const ruleLines = wrapTextLines(ctx, m.keyRule, colW - padX * 2);
      return (titleLines.length + ruleLines.length) * s.mapLH + padY * 2;
    });

    const rowH = Math.max(...heights);

    if (!measureOnly) {
      drawRoundedOrBox(
        ctx,
        MARGIN_X,
        cursor,
        CONTENT_W,
        rowH,
        rIdx % 2 === 1 ? COLOR_TABLE_ALT : "#FFFFFF",
        "#B9AE99",
        1
      );
      if (useTwoCols) {
        ctx.beginPath();
        ctx.moveTo(MARGIN_X + colW, cursor);
        ctx.lineTo(MARGIN_X + colW, cursor + rowH);
        ctx.strokeStyle = "#D8D0C0";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      pair.forEach((mIdx, cPos) => {
        const m = mod.questionMappings[mIdx];
        const cellX = MARGIN_X + cPos * colW;
        let ty = cursor + padY + s.mapSize;

        ctx.font = fontStr(800, s.mapSize);
        const badge = `[${m.questionRange}] `;
        const bw = ctx.measureText(badge).width;
        const titleLines = wrapTextLines(ctx, `${badge}${m.topic}`, colW - padX * 2);
        titleLines.forEach((line, lIdx) => {
          if (lIdx === 0 && line.startsWith(badge)) {
            ctx.fillStyle = COLOR_EMERALD_DARK;
            ctx.fillText(badge, cellX + padX, ty);
            ctx.fillStyle = COLOR_DARK;
            ctx.fillText(line.slice(badge.length), cellX + padX + bw, ty);
          } else {
            ctx.fillStyle = COLOR_DARK;
            ctx.fillText(line, cellX + padX, ty);
          }
          ty += s.mapLH;
        });

        ctx.font = fontStr(500, s.mapSize - 0.5);
        ctx.fillStyle = COLOR_MUTED;
        const ruleLines = wrapTextLines(ctx, m.keyRule, colW - padX * 2);
        ruleLines.forEach((line) => {
          ctx.fillText(line, cellX + padX, ty);
          ty += s.mapLH;
        });
      });
    }

    cursor += rowH;
  }

  return cursor + s.sectionGap;
}

function drawAntiMisconceptionBlock(
  ctx: CanvasRenderingContext2D,
  tips: string[],
  y: number,
  s: LayoutScale,
  measureOnly: boolean
): number {
  ctx.font = fontStr(600, s.tipSize);
  const tipLinesList = tips.map((t) => wrapTextLines(ctx, `• ${t}`, CONTENT_W - 28));
  const totalLines = tipLinesList.reduce((acc, l) => acc + l.length, 0);
  const boxH = 34 + totalLines * s.tipLH + 10;

  if (!measureOnly) {
    drawRoundedOrBox(ctx, MARGIN_X, y, CONTENT_W, boxH, COLOR_OAK_SOFT, COLOR_GOLD, 1.8);
    ctx.fillStyle = COLOR_AMBER_DARK;
    ctx.font = fontStr(800, s.tipSize + 0.5);
    ctx.fillText(
      "CATATAN EMAS GURU — HINDARI MISKONSEPSI UMUM SAAT UJIAN:",
      MARGIN_X + 12,
      y + 22
    );

    ctx.fillStyle = COLOR_DARK;
    ctx.font = fontStr(600, s.tipSize);
    let ty = y + 22 + s.tipLH + 4;
    for (const lines of tipLinesList) {
      for (const line of lines) {
        ctx.fillText(line, MARGIN_X + 14, ty);
        ty += s.tipLH;
      }
    }
  }

  return y + boxH + s.sectionGap;
}

function buildPage1Body(
  ctx: CanvasRenderingContext2D,
  mod: SubjectStudyModule,
  splitIdx: number,
  s: LayoutScale,
  measureOnly: boolean
): number {
  let y = BODY_TOP_Y;
  y = drawReferencesBlock(ctx, mod.officialReferences, y, s, measureOnly);
  for (let i = 0; i < splitIdx && i < mod.chapters.length; i++) {
    y = drawChapterBlock(ctx, mod.chapters[i], y, s, measureOnly);
  }
  return y;
}

function buildPage2Body(
  ctx: CanvasRenderingContext2D,
  mod: SubjectStudyModule,
  splitIdx: number,
  s: LayoutScale,
  measureOnly: boolean
): number {
  let y = BODY_TOP_Y;
  const remainingChapters = mod.chapters.slice(splitIdx);
  for (const chap of remainingChapters) {
    y = drawChapterBlock(ctx, chap, y, s, measureOnly);
  }
  y = drawQuestionMappingsBlock(ctx, mod, y, s, measureOnly);
  if (mod.antiMisconceptionTips.length > 0) {
    y = drawAntiMisconceptionBlock(ctx, mod.antiMisconceptionTips, y, s, measureOnly);
  }
  return y;
}

function chooseBalancedSplit(ctx: CanvasRenderingContext2D, mod: SubjectStudyModule): number {
  const defaultSplit = Math.min(mod.chapters.length, 2);
  if (mod.chapters.length <= 2) return mod.chapters.length;

  const candidateSplits = Array.from(
    new Set([defaultSplit, Math.min(mod.chapters.length, defaultSplit + 1), Math.max(1, defaultSplit - 1)])
  );

  let bestSplit = defaultSplit;
  let bestScore = -1;

  for (const split of candidateSplits) {
    let p1Idx = -1;
    let p2Idx = -1;
    for (let i = 0; i < LAYOUT_PRESETS.length; i++) {
      if (p1Idx === -1 && buildPage1Body(ctx, mod, split, LAYOUT_PRESETS[i], true) <= FOOTER_TOP_Y - 10) {
        p1Idx = i;
      }
      if (p2Idx === -1 && buildPage2Body(ctx, mod, split, LAYOUT_PRESETS[i], true) <= FOOTER_TOP_Y - 10) {
        p2Idx = i;
      }
    }
    const bothFit = p1Idx !== -1 && p2Idx !== -1;
    const score = bothFit
      ? 1000 - Math.max(p1Idx, p2Idx) * 10 - Math.abs(p1Idx - p2Idx)
      : (p1Idx !== -1 ? 100 : 0) + (p2Idx !== -1 ? 100 : 0);
    if (score > bestScore) {
      bestScore = score;
      bestSplit = split;
    }
  }
  return bestSplit;
}

function renderSubjectPage1(
  ctx: CanvasRenderingContext2D,
  logoImg: HTMLImageElement | null,
  mod: SubjectStudyModule,
  overallPage: number,
  totalPages: number
) {
  const splitIdx = chooseBalancedSplit(ctx, mod);
  let chosenScale = LAYOUT_PRESETS[LAYOUT_PRESETS.length - 1];
  for (const preset of LAYOUT_PRESETS) {
    if (buildPage1Body(ctx, mod, splitIdx, preset, true) <= FOOTER_TOP_Y - 10) {
      chosenScale = preset;
      break;
    }
  }

  drawPageChrome(ctx, logoImg, mod, 1, overallPage, totalPages);
  buildPage1Body(ctx, mod, splitIdx, chosenScale, false);
}

function renderSubjectPage2(
  ctx: CanvasRenderingContext2D,
  logoImg: HTMLImageElement | null,
  mod: SubjectStudyModule,
  overallPage: number,
  totalPages: number
) {
  const splitIdx = chooseBalancedSplit(ctx, mod);
  let chosenScale = LAYOUT_PRESETS[LAYOUT_PRESETS.length - 1];
  for (const preset of LAYOUT_PRESETS) {
    if (buildPage2Body(ctx, mod, splitIdx, preset, true) <= FOOTER_TOP_Y - 10) {
      chosenScale = preset;
      break;
    }
  }

  drawPageChrome(ctx, logoImg, mod, 2, overallPage, totalPages);
  buildPage2Body(ctx, mod, splitIdx, chosenScale, false);
}

function triggerPdfBlobDownload(blob: Blob, filename: string): boolean {
  try {
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = blobUrl;
    link.download = filename;
    link.rel = "noopener";
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    // Keep object URL alive for 60s so slower mobile download managers can finish reading
    window.setTimeout(() => {
      try {
        URL.revokeObjectURL(blobUrl);
      } catch {
        // Ignore cleanup errors
      }
    }, 60000);
    return true;
  } catch {
    return false;
  }
}

export interface PdfGenerationProgress {
  currentPage: number;
  totalPages: number;
  subjectName: string;
}

export async function generateCompleteStudyMaterialsPdfBlob(
  onProgress?: (progress: PdfGenerationProgress) => void
): Promise<{ blob: Blob; filename: string; totalPages: number }> {
  await ensureFontsReady();
  const logoImg = await loadLogoSafe();

  const canvas = document.createElement("canvas");
  canvas.width = PAGE_W_PX;
  canvas.height = PAGE_H_PX;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Browser tidak mendukung pembuatan kanvas PDF.");
  }

  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
    compress: true,
  });

  const totalPages = STUDY_MODULES.length * 2; // Strictly 2 pages per subject (28 pages total for 14 subjects)

  for (let idx = 0; idx < STUDY_MODULES.length; idx++) {
    const mod = STUDY_MODULES[idx];
    const page1 = idx * 2 + 1;
    const page2 = idx * 2 + 2;

    if (idx > 0) {
      doc.addPage("a4", "portrait");
    }

    onProgress?.({ currentPage: page1, totalPages, subjectName: mod.subjectName });
    renderSubjectPage1(ctx, logoImg, mod, page1, totalPages);
    const imgData1 = canvas.toDataURL("image/jpeg", 0.9);
    doc.addImage(imgData1, "JPEG", 0, 0, 210, 297, undefined, "FAST");

    // Yield briefly so mobile browser UI remains responsive
    await new Promise((r) => setTimeout(r, 0));

    onProgress?.({ currentPage: page2, totalPages, subjectName: mod.subjectName });
    doc.addPage("a4", "portrait");
    renderSubjectPage2(ctx, logoImg, mod, page2, totalPages);
    const imgData2 = canvas.toDataURL("image/jpeg", 0.9);
    doc.addImage(imgData2, "JPEG", 0, 0, 210, 297, undefined, "FAST");

    await new Promise((r) => setTimeout(r, 0));
  }

  const blob = doc.output("blob");
  const filename = "Buku-Materi-Lengkap-SAS-Kelas-5-SD-Mau-Pintar.pdf";
  return { blob, filename, totalPages };
}

export async function generateSingleSubjectPdfBlob(
  subjectId: string
): Promise<{ blob: Blob; filename: string; totalPages: number }> {
  const mod = STUDY_MODULES.find((m) => m.subjectId === subjectId);
  if (!mod) {
    throw new Error(`Modul mata pelajaran ${subjectId} tidak ditemukan.`);
  }

  await ensureFontsReady();
  const logoImg = await loadLogoSafe();

  const canvas = document.createElement("canvas");
  canvas.width = PAGE_W_PX;
  canvas.height = PAGE_H_PX;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Browser tidak mendukung pembuatan kanvas PDF.");
  }

  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
    compress: true,
  });

  const totalPages = 2; // Strictly 2 pages per subject
  renderSubjectPage1(ctx, logoImg, mod, 1, totalPages);
  doc.addImage(canvas.toDataURL("image/jpeg", 0.92), "JPEG", 0, 0, 210, 297, undefined, "FAST");

  doc.addPage("a4", "portrait");
  renderSubjectPage2(ctx, logoImg, mod, 2, totalPages);
  doc.addImage(canvas.toDataURL("image/jpeg", 0.92), "JPEG", 0, 0, 210, 297, undefined, "FAST");

  const blob = doc.output("blob");
  const filename = `Materi-SAS-Kelas-5-${mod.subjectId}-Mau-Pintar.pdf`;
  return { blob, filename, totalPages };
}

export async function downloadCompleteMaterialsPdf(
  onProgress?: (progress: PdfGenerationProgress) => void
): Promise<string> {
  const { blob, filename } = await generateCompleteStudyMaterialsPdfBlob(onProgress);
  triggerPdfBlobDownload(blob, filename);
  return filename;
}

export async function downloadSingleSubjectPdf(subjectId: string): Promise<string> {
  const { blob, filename } = await generateSingleSubjectPdfBlob(subjectId);
  triggerPdfBlobDownload(blob, filename);
  return filename;
}
