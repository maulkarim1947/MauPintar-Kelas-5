import mauPintarLogoUrl from "../assets/images/logo_mau_pintar_1795694419073.jpg";
import type { ExamResultRecord } from "../types/exam";

export type ScoreCardFormat = "png" | "jpeg";

let cachedLogoImg: HTMLImageElement | null = null;
let logoLoadPromise: Promise<HTMLImageElement | null> | null = null;

function loadImageSafe(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      cachedLogoImg = img;
      resolve(img);
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export function preloadScoreCardAssets(): void {
  if (typeof window === "undefined") return;
  if (cachedLogoImg && cachedLogoImg.complete && cachedLogoImg.naturalWidth > 0) return;
  if (!logoLoadPromise) {
    logoLoadPromise = loadImageSafe(mauPintarLogoUrl);
  }
}

// Preload immediately so logo is already decoded in memory when student clicks Selesai
preloadScoreCardAssets();

async function getReadyLogoImage(): Promise<HTMLImageElement | null> {
  if (cachedLogoImg && cachedLogoImg.complete && cachedLogoImg.naturalWidth > 0) {
    return cachedLogoImg;
  }
  if (!logoLoadPromise) {
    logoLoadPromise = loadImageSafe(mauPintarLogoUrl);
  }
  return logoLoadPromise;
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const w of words) {
    const test = current ? `${current} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = w;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function fnv1a32(input: string, seed = 2166136261): number {
  let hash = seed >>> 0;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619) >>> 0;
  }
  return hash >>> 0;
}

export function computeVerificationSeal(result: ExamResultRecord): string {
  const payload = [
    result.sessionId,
    result.submittedAt,
    result.studentName.trim().toUpperCase(),
    result.studentClass.trim().toUpperCase(),
    result.subjectId,
    String(result.score),
    String(result.correctCount),
    String(result.wrongCount),
    String(result.totalViolations),
    String(result.attemptNumber),
    result.analysis.readinessStatus,
  ].join("|");

  const h1 = fnv1a32(payload, 0x811c9dc5).toString(16).toUpperCase().padStart(8, "0");
  const h2 = fnv1a32(`${payload}#MP_SEAL_V2`, 0x9e3779b9)
    .toString(16)
    .toUpperCase()
    .padStart(8, "0");
  return `MP-${h1.slice(0, 4)}-${h2.slice(0, 4)}`;
}

function drawCurvedArcText(
  ctx: CanvasRenderingContext2D,
  text: string,
  radius: number,
  startAngle: number,
  endAngle: number,
  inward = false
) {
  const chars = text.split("");
  if (chars.length === 0) return;
  const totalSpan = endAngle - startAngle;
  const step = chars.length > 1 ? totalSpan / (chars.length - 1) : 0;

  ctx.save();
  for (let i = 0; i < chars.length; i++) {
    const angle = startAngle + step * i;
    ctx.save();
    ctx.rotate(angle);
    ctx.translate(0, inward ? radius : -radius);
    if (inward) {
      ctx.rotate(Math.PI);
    }
    ctx.fillText(chars[i], 0, 0);
    ctx.restore();
  }
  ctx.restore();
}

function drawPixelSecurityMatrix(
  ctx: CanvasRenderingContext2D,
  sealCode: string,
  x: number,
  y: number,
  size: number
) {
  const grid = 7;
  const cell = size / grid;
  const seedA = fnv1a32(sealCode, 0x12345678);
  const seedB = fnv1a32(`${sealCode}_MATRIX`, 0x87654321);

  ctx.save();
  ctx.fillStyle = "#FFFDF8";
  ctx.fillRect(x - 4, y - 4, size + 8, size + 8);
  ctx.strokeStyle = "#1E1B16";
  ctx.lineWidth = 2;
  ctx.strokeRect(x - 4, y - 4, size + 8, size + 8);

  for (let r = 0; r < grid; r++) {
    for (let c = 0; c < grid; c++) {
      // Corner finder anchors like micro-QR
      const isCorner =
        (r < 2 && c < 2) ||
        (r < 2 && c >= grid - 2) ||
        (r >= grid - 2 && c < 2);
      const bitIndex = r * grid + c;
      const bit =
        bitIndex < 32
          ? (seedA >> bitIndex) & 1
          : (seedB >> (bitIndex - 32)) & 1;

      if (isCorner || bit === 1) {
        ctx.fillStyle = isCorner ? "#0F6E34" : "#1E1B16";
        ctx.fillRect(
          x + c * cell + 0.5,
          y + r * cell + 0.5,
          cell - 1,
          cell - 1
        );
      }
    }
  }
  ctx.restore();
}

function drawMauPintarSecurityStamp(
  ctx: CanvasRenderingContext2D,
  logoImg: HTMLImageElement | null,
  result: ExamResultRecord,
  sealCode: string,
  cx: number,
  cy: number
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((-14 * Math.PI) / 180);

  const outerR = 104;
  const midR = 92;
  const innerR = 64;

  // Soft translucent ink halo so stamp overlaps cleanly without hiding key text
  ctx.fillStyle = "rgba(255, 253, 248, 0.78)";
  ctx.beginPath();
  ctx.arc(0, 0, outerR + 4, 0, Math.PI * 2);
  ctx.fill();

  // Serrated / notched outer security edge
  const teeth = 44;
  ctx.strokeStyle = "rgba(15, 110, 52, 0.92)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let i = 0; i <= teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    const r = i % 2 === 0 ? outerR : outerR - 4;
    const px = Math.cos(a) * r;
    const py = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.stroke();

  // Solid emerald outer ring + gold dashed guilloche ring
  ctx.strokeStyle = "rgba(15, 110, 52, 0.95)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(0, 0, midR, 0, Math.PI * 2);
  ctx.stroke();

  ctx.save();
  ctx.setLineDash([5, 4]);
  ctx.strokeStyle = "#D99B16";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(0, 0, innerR + 4, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Curved top & bottom official Mau Pintar stamp text
  ctx.fillStyle = "#0F6E34";
  ctx.font = "bold 12px 'Plus Jakarta Sans', system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  drawCurvedArcText(
    ctx,
    "★ MAU PINTAR BIMBINGAN BELAJAR ★",
    78,
    (-142 * Math.PI) / 180,
    (142 * Math.PI) / 180,
    false
  );

  ctx.fillStyle = "#92400E";
  ctx.font = "bold 11px 'IBM Plex Mono', monospace";
  drawCurvedArcText(
    ctx,
    `SAH · ${sealCode}`,
    79,
    (132 * Math.PI) / 180,
    (48 * Math.PI) / 180,
    true
  );

  // Center circular gold-rimmed emblem with Mau Pintar logo inside
  const logoRadius = 42;
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, -6, logoRadius, 0, Math.PI * 2);
  ctx.closePath();
  ctx.clip();

  if (logoImg) {
    ctx.drawImage(
      logoImg,
      -logoRadius,
      -6 - logoRadius,
      logoRadius * 2,
      logoRadius * 2
    );
    // Slight stamp ink wash over emblem so it merges natively into stamp
    ctx.fillStyle = "rgba(15, 110, 52, 0.14)";
    ctx.fillRect(-logoRadius, -6 - logoRadius, logoRadius * 2, logoRadius * 2);
  } else {
    ctx.fillStyle = "#179E4C";
    ctx.fillRect(-logoRadius, -6 - logoRadius, logoRadius * 2, logoRadius * 2);
    ctx.fillStyle = "#FDE68A";
    ctx.font = "bold 24px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("MP", 0, -6);
  }
  ctx.restore();

  ctx.strokeStyle = "#D99B16";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, -6, logoRadius, 0, Math.PI * 2);
  ctx.stroke();

  // Overlapping verification ribbon across lower stamp with baked score & violations
  ctx.fillStyle = "#0F6E34";
  ctx.fillRect(-86, 22, 172, 28);
  ctx.strokeStyle = "#FDE68A";
  ctx.lineWidth = 2;
  ctx.strokeRect(-86, 22, 172, 28);

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "bold 12px 'IBM Plex Mono', monospace";
  ctx.fillText(
    `NILAI ${result.score} · KE-${result.attemptNumber} · ${result.totalViolations}X`,
    0,
    36
  );

  // Deterministic rubber-ink grain speckles so AI retouching breaks texture continuity
  const grainSeed = fnv1a32(sealCode, 0xabcdef01);
  ctx.fillStyle = "rgba(255, 253, 248, 0.35)";
  for (let i = 0; i < 42; i++) {
    const g = fnv1a32(`${grainSeed}:${i}`);
    const gx = ((g % 180) - 90);
    const gy = (((g >> 8) % 180) - 90);
    if (gx * gx + gy * gy <= outerR * outerR) {
      ctx.fillRect(gx, gy, 2, 2);
    }
  }

  ctx.restore();
}

function drawMicroWatermarkLayer(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  result: ExamResultRecord,
  sealCode: string,
  alpha: number
) {
  const nameTag = result.studentName.trim().toUpperCase().slice(0, 18) || "SISWA";
  const watermarkLine = `MAU PINTAR · ${nameTag} · NILAI:${result.score} · CURANG:${result.totalViolations}X · ${sealCode}`;

  ctx.save();
  ctx.translate(W / 2, H / 2);
  ctx.rotate((-22 * Math.PI) / 180);
  ctx.fillStyle = `rgba(15, 110, 52, ${alpha})`;
  ctx.font = "bold 14px 'IBM Plex Mono', monospace";

  for (let y = -H; y <= H; y += 72) {
    for (let x = -W; x <= W; x += 580) {
      const offsetX = ((Math.round(y / 72) % 2) * 260);
      ctx.fillText(watermarkLine, x + offsetX, y);
    }
  }
  ctx.restore();
}

function dataUrlToBlob(dataUrl: string): Blob {
  const parts = dataUrl.split(",");
  const mimeMatch = parts[0].match(/:(.*?);/);
  const mime = mimeMatch ? mimeMatch[1] : "image/png";
  const binary = atob(parts[1] || "");
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mime });
}

export function triggerFileDownload(blob: Blob, filename: string): boolean {
  try {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.rel = "noopener";
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    // Keep object URL alive for 60s so slower mobile download managers finish reading it
    window.setTimeout(() => URL.revokeObjectURL(url), 60000);
    return true;
  } catch {
    return false;
  }
}

export async function generateScoreCardBlob(
  result: ExamResultRecord,
  format: ScoreCardFormat = "png"
): Promise<{ blob: Blob; dataUrl: string; filename: string; sealCode: string }> {
  const W = 1200;
  const H = 850;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Canvas 2D tidak didukung browser.");
  }

  const sealCode = computeVerificationSeal(result);
  const logoImg = await getReadyLogoImage();

  // Background cream canvas with subtle pixel grid
  ctx.fillStyle = "#F3EFE4";
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = "rgba(46, 39, 32, 0.06)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= W; x += 30) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  for (let y = 0; y <= H; y += 30) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }

  // Outer Minecraft block frame shadow + card
  ctx.fillStyle = "#2E2720";
  ctx.fillRect(48, 48, W - 84, H - 84);
  ctx.fillStyle = "#FFFDF8";
  ctx.fillRect(40, 40, W - 84, H - 84);
  ctx.strokeStyle = "#2E2720";
  ctx.lineWidth = 4;
  ctx.strokeRect(40, 40, W - 84, H - 84);

  // Diagonal anti-AI micro-watermark layer across card body
  ctx.save();
  ctx.beginPath();
  ctx.rect(42, 174, W - 88, H - 220);
  ctx.clip();
  drawMicroWatermarkLayer(ctx, W, H, result, sealCode, 0.055);
  ctx.restore();

  // Header Emerald Banner
  ctx.fillStyle = "#179E4C";
  ctx.fillRect(40, 40, W - 84, 132);
  ctx.strokeStyle = "#2E2720";
  ctx.lineWidth = 4;
  ctx.strokeRect(40, 40, W - 84, 132);

  // Institution Logo inside header
  if (logoImg) {
    ctx.fillStyle = "#0F3D24";
    ctx.fillRect(68, 62, 88, 88);
    ctx.drawImage(logoImg, 68, 62, 88, 88);
    ctx.strokeStyle = "#FFFDF8";
    ctx.lineWidth = 3;
    ctx.strokeRect(68, 62, 88, 88);
  } else {
    ctx.fillStyle = "#D99B16";
    ctx.fillRect(68, 62, 88, 88);
    ctx.strokeStyle = "#FFFDF8";
    ctx.lineWidth = 3;
    ctx.strokeRect(68, 62, 88, 88);
    ctx.fillStyle = "#1E1B16";
    ctx.font = "bold 28px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("MP", 90, 116);
  }

  // Header Titles
  ctx.fillStyle = "#FDE68A";
  ctx.font = "bold 20px 'Plus Jakarta Sans', system-ui, sans-serif";
  ctx.fillText("MAU PINTAR BIMBINGAN BELAJAR · BUKTI HASIL UJIAN RESMI", 180, 92);

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "bold 36px 'Plus Jakarta Sans', system-ui, sans-serif";
  ctx.fillText("UJIAN MAU PINTAR — SAS KELAS 5 SD", 180, 140);

  // Attempt Badge on right of header
  ctx.fillStyle = "#D99B16";
  ctx.fillRect(W - 290, 74, 210, 64);
  ctx.strokeStyle = "#1E1B16";
  ctx.lineWidth = 3;
  ctx.strokeRect(W - 290, 74, 210, 64);
  ctx.fillStyle = "#1E1B16";
  ctx.font = "bold 15px 'Plus Jakarta Sans', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("PERCOBAAN KE-", W - 185, 98);
  ctx.font = "bold 26px 'IBM Plex Mono', monospace";
  ctx.fillText(`#${result.attemptNumber}`, W - 185, 127);
  ctx.textAlign = "left";

  // Student Info Strip
  ctx.fillStyle = "rgba(247, 238, 223, 0.92)";
  ctx.fillRect(68, 198, W - 140, 118);
  ctx.strokeStyle = "#5C3A1E";
  ctx.lineWidth = 2;
  ctx.strokeRect(68, 198, W - 140, 118);

  const dateLabel = new Date(result.submittedAt).toLocaleString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  ctx.fillStyle = "#5C3A1E";
  ctx.font = "bold 15px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText("NAMA PESERTA", 92, 230);
  ctx.fillText("KELAS", 490, 230);
  ctx.fillText("MATA PELAJARAN", 650, 230);

  ctx.fillStyle = "#1E1B16";
  ctx.font = "bold 24px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText(result.studentName.slice(0, 26), 92, 262);
  ctx.fillText(result.studentClass, 490, 262);
  ctx.fillText(result.subjectName.slice(0, 28), 650, 262);

  ctx.fillStyle = "#5A5348";
  ctx.font = "600 15px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText(
    `Mode: ${result.mode === "cepat" ? "Latihan Cepat (10 Soal)" : "Simulasi Penuh (30 Soal)"}  ·  Waktu: ${dateLabel}  ·  ID: ${result.sessionId}`,
    92,
    296
  );

  // 3 Main Metric Cards: Nilai, Kecurangan, Percobaan & Durasi
  const cardY = 342;
  const cardH = 190;

  // Card 1: Score
  const isPassed = result.score >= 75;
  ctx.fillStyle = isPassed ? "rgba(233, 247, 238, 0.92)" : "rgba(254, 243, 199, 0.92)";
  ctx.fillRect(68, cardY, 330, cardH);
  ctx.strokeStyle = isPassed ? "#179E4C" : "#D99B16";
  ctx.lineWidth = 3;
  ctx.strokeRect(68, cardY, 330, cardH);

  ctx.fillStyle = isPassed ? "#0F6E34" : "#92400E";
  ctx.font = "bold 17px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText("NILAI AKHIR (KKM 75)", 92, cardY + 36);

  ctx.fillStyle = "#1E1B16";
  ctx.font = "bold 76px 'IBM Plex Mono', monospace";
  ctx.fillText(String(result.score), 92, cardY + 122);

  ctx.fillStyle = "#3F3A32";
  ctx.font = "bold 18px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText(
    `Benar ${result.correctCount} · Salah ${result.wrongCount} (dari ${result.totalQuestions})`,
    92,
    cardY + 164
  );

  // Card 2: Kecurangan / Kejujuran
  const cleanHonesty = result.totalViolations === 0;
  ctx.fillStyle = cleanHonesty ? "rgba(233, 247, 238, 0.92)" : "rgba(254, 226, 226, 0.92)";
  ctx.fillRect(422, cardY, 370, cardH);
  ctx.strokeStyle = cleanHonesty ? "#179E4C" : "#C83232";
  ctx.lineWidth = 3;
  ctx.strokeRect(422, cardY, 370, cardH);

  ctx.fillStyle = cleanHonesty ? "#0F6E34" : "#8E1F1F";
  ctx.font = "bold 17px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText("DETEKSI KECURANGAN", 446, cardY + 36);

  ctx.fillStyle = "#1E1B16";
  ctx.font = "bold 46px 'IBM Plex Mono', monospace";
  ctx.fillText(`${result.totalViolations}x`, 446, cardY + 96);

  ctx.fillStyle = cleanHonesty ? "#0F6E34" : "#8E1F1F";
  ctx.font = "bold 20px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText(result.honestyStatus, 540, cardY + 92);

  ctx.fillStyle = "#3F3A32";
  ctx.font = "600 16px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText(`Keluar tab / split-screen: ${result.focusViolations}x`, 446, cardY + 136);
  ctx.fillText(`Salin / tempel / pintasan: ${result.copyShortcutViolations}x`, 446, cardY + 164);

  // Card 3: Percobaan & Ketuntasan
  ctx.fillStyle = "rgba(236, 234, 228, 0.92)";
  ctx.fillRect(816, cardY, 312, cardH);
  ctx.strokeStyle = "#2E2720";
  ctx.lineWidth = 3;
  ctx.strokeRect(816, cardY, 312, cardH);

  ctx.fillStyle = "#1E1B16";
  ctx.font = "bold 17px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText("RIWAYAT PENGERJAAN", 840, cardY + 36);

  ctx.font = "bold 36px 'IBM Plex Mono', monospace";
  ctx.fillText(`Ke-${result.attemptNumber}`, 840, cardY + 94);

  ctx.fillStyle = "#3F3A32";
  ctx.font = "600 16px 'Plus Jakarta Sans', sans-serif";
  const mins = Math.floor(result.durationSeconds / 60);
  const secs = result.durationSeconds % 60;
  ctx.fillText(`Durasi: ${mins} menit ${secs} detik`, 840, cardY + 136);
  ctx.fillText(`Bacaan: ${result.analysis.passageAccuracyPct}% tepat`, 840, cardY + 164);

  // Bottom Readiness Verdict Box
  const ready = result.analysis.readinessStatus === "Siap Ujian Besok";
  ctx.fillStyle = ready ? "#179E4C" : "#C83232";
  ctx.fillRect(68, 558, W - 140, 170);
  ctx.strokeStyle = "#1E1B16";
  ctx.lineWidth = 4;
  ctx.strokeRect(68, 558, W - 140, 170);

  ctx.fillStyle = "#FDE68A";
  ctx.font = "bold 17px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText("KETERANGAN KESIAPAN UJIAN", 94, 594);

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "bold 34px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText(
    ready ? "SUDAH SIAP UJIAN BESOK!" : "HARUS BELAJAR LAGI!",
    94,
    638
  );

  ctx.fillStyle = "#FFFDF8";
  ctx.font = "600 18px 'Plus Jakarta Sans', sans-serif";
  // Wrap shorter on right so official Mau Pintar Stamp never obscures readiness note
  const noteLines = wrapLines(ctx, result.analysis.readinessNote, W - 400);
  noteLines.slice(0, 2).forEach((line, idx) => {
    ctx.fillText(line, 94, 676 + idx * 26);
  });

  // Top-most subtle verification watermark across metric boxes (anti-inpainting)
  drawMicroWatermarkLayer(ctx, W, H, result, sealCode, 0.032);

  // Official Mau Pintar Security Stamp overlapping Card 3 bottom & Readiness Box right edge!
  drawMauPintarSecurityStamp(ctx, logoImg, result, sealCode, 1002, 566);

  // Bottom Anti-Edit Security Seal Footer + Pixel Matrix
  drawPixelSecurityMatrix(ctx, sealCode, 68, 744, 49);

  ctx.fillStyle = "#1E1B16";
  ctx.font = "bold 14px 'IBM Plex Mono', monospace";
  ctx.fillText(
    `SEGEL PENGAMAN MAU PINTAR: ${sealCode}  ·  TIDAK SAH JIKA DIEDIT / DIPOTONG`,
    132,
    764
  );

  ctx.fillStyle = "#5A5348";
  ctx.font = "600 13px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText(
    "Bukti resmi & cadangan nilai Mau Pintar Bimbingan Belajar · Dilengkapi stempel logo & kode verifikasi unik.",
    132,
    787
  );

  const safeName = result.studentName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const ext = format === "jpeg" ? "jpg" : "png";
  const mime = format === "jpeg" ? "image/jpeg" : "image/png";
  const filename = `Hasil-Ujian-Mau-Pintar-${safeName || "siswa"}-${result.subjectId}-ke${result.attemptNumber}.${ext}`;

  const dataUrl =
    format === "jpeg"
      ? canvas.toDataURL(mime, 0.94)
      : canvas.toDataURL(mime);
  const blob = dataUrlToBlob(dataUrl);

  return { blob, dataUrl, filename, sealCode };
}

export async function autoDownloadScoreCard(
  result: ExamResultRecord,
  format: ScoreCardFormat = "png"
): Promise<{
  dataUrl: string;
  filename: string;
  sealCode: string;
  downloadTriggered: boolean;
}> {
  const { blob, dataUrl, filename, sealCode } = await generateScoreCardBlob(
    result,
    format
  );
  const downloadTriggered = triggerFileDownload(blob, filename);
  return { dataUrl, filename, sealCode, downloadTriggered };
}

export async function shareScoreCardImage(
  result: ExamResultRecord,
  format: ScoreCardFormat = "png"
): Promise<{ shared: boolean; downloaded: boolean; filename: string }> {
  const { blob, filename } = await generateScoreCardBlob(result, format);
  const mime = format === "jpeg" ? "image/jpeg" : "image/png";

  if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
    try {
      const file = new File([blob], filename, { type: mime });
      if (!navigator.canShare || navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: `Hasil Ujian Mau Pintar - ${result.studentName}`,
          text: `Nilai ${result.subjectName}: ${result.score} (${result.analysis.readinessStatus})`,
          files: [file],
        });
        return { shared: true, downloaded: false, filename };
      }
    } catch (err) {
      // User cancelled native share sheet — do not force duplicate download if cancelled
      if (err instanceof Error && err.name === "AbortError") {
        return { shared: false, downloaded: false, filename };
      }
    }
  }

  const downloaded = triggerFileDownload(blob, filename);
  return { shared: false, downloaded, filename };
}
