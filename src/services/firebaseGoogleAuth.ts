import { initializeApp, getApps } from "firebase/app";
import {
  getAuth,
  signInWithPopup,
  GoogleAuthProvider,
  onAuthStateChanged,
  type User,
} from "firebase/auth";
import firebaseConfig from "../../firebase-applet-config.json";
import type { ExamResultRecord } from "../types/exam";

export const WORKSPACE_SCOPES = [
  "https://www.googleapis.com/auth/spreadsheets",
  "https://www.googleapis.com/auth/drive.file",
];

const app = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
const auth = getAuth(app);

const provider = new GoogleAuthProvider();
for (const scope of WORKSPACE_SCOPES) {
  provider.addScope(scope);
}

// Strict in-memory token cache (never stored in localStorage/sessionStorage)
let isSigningIn = false;
let cachedAccessToken: string | null = null;

export function initGoogleWorkspaceAuth(
  onAuthSuccess?: (user: User, token: string) => void,
  onAuthCleared?: () => void
) {
  return onAuthStateChanged(auth, (user) => {
    if (user && cachedAccessToken) {
      onAuthSuccess?.(user, cachedAccessToken);
    } else if (!isSigningIn) {
      cachedAccessToken = null;
      onAuthCleared?.();
    }
  });
}

export async function signInTeacherWithGoogle(): Promise<{
  user: User;
  accessToken: string;
}> {
  isSigningIn = true;
  try {
    const result = await signInWithPopup(auth, provider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error("Token akses Google tidak diterima. Silakan coba masuk kembali.");
    }
    cachedAccessToken = credential.accessToken;
    return { user: result.user, accessToken: cachedAccessToken };
  } finally {
    isSigningIn = false;
  }
}

export async function signOutTeacherGoogle(): Promise<void> {
  await auth.signOut();
  cachedAccessToken = null;
}

export function getCachedGoogleToken(): string | null {
  return cachedAccessToken;
}

export function parseFriendlyGoogleApiError(status: number, body: Record<string, unknown>): string {
  const errObj = (body?.error as Record<string, unknown>) || {};
  const msg = String(errObj.message || body?.message || "");
  const reasons = Array.isArray(errObj.errors)
    ? errObj.errors.map((e: Record<string, unknown>) => String(e.reason || ""))
    : [];

  if (
    status === 403 &&
    (reasons.includes("accessNotConfigured") ||
      msg.includes("API has not been used in project") ||
      msg.includes("has not been enabled"))
  ) {
    if (msg.toLowerCase().includes("drive")) {
      return "Google Drive API belum diaktifkan di project Google Cloud ini. Buka Google Cloud Console -> APIs & Services -> Library, lalu aktifkan 'Google Drive API' dan 'Google Sheets API', kemudian tunggu 1-2 menit sebelum mencoba lagi. Sementara itu, Anda tetap dapat menggunakan URL Google Apps Script untuk simpan otomatis 24 jam.";
    }
    return "Google Sheets API atau Google Drive API belum diaktifkan di project Google Cloud ini. Aktifkan 'Google Sheets API' dan 'Google Drive API' di Google Cloud Console, atau gunakan integrasi Google Apps Script di atas.";
  }

  if (status === 401) {
    cachedAccessToken = null;
    return "Sesi token Google Guru telah berakhir. Silakan klik tombol 'Sign in with Google' lagi untuk memperbarui izin akses.";
  }

  if (status === 403) {
    return `Akses ditolak oleh Google (${msg || "Pastikan Anda memberi izin Google Sheets & Google Drive saat login"}).`;
  }

  if (status === 404) {
    return "Spreadsheet tidak ditemukan atau Anda tidak memiliki akses ke ID Spreadsheet tersebut.";
  }

  return msg || `Terjadi kendala saat menghubungi Google API (HTTP ${status}).`;
}

export async function checkDriveAndSheetsAccess(accessToken: string): Promise<{
  ok: boolean;
  message: string;
}> {
  const res = await fetch(
    "https://www.googleapis.com/drive/v3/files?pageSize=1&fields=files(id,name)",
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );
  const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  if (!res.ok) {
    return {
      ok: false,
      message: parseFriendlyGoogleApiError(res.status, data),
    };
  }
  return {
    ok: true,
    message: "Koneksi akun Google Guru & Google Drive API aktif siap digunakan.",
  };
}

export async function createOrGetSpreadsheet(
  accessToken: string,
  existingSpreadsheetId?: string
): Promise<{ spreadsheetId: string; spreadsheetUrl: string; title: string }> {
  if (existingSpreadsheetId && existingSpreadsheetId.trim()) {
    const check = await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(existingSpreadsheetId.trim())}?fields=spreadsheetId,spreadsheetUrl,properties.title,sheets.properties.title`,
      {
        headers: { Authorization: `Bearer ${accessToken}` },
      }
    );
    const data = (await check.json().catch(() => ({}))) as Record<string, unknown>;
    if (!check.ok) {
      throw new Error(parseFriendlyGoogleApiError(check.status, data));
    }
    const props = (data.properties as Record<string, unknown>) || {};
    return {
      spreadsheetId: String(data.spreadsheetId),
      spreadsheetUrl: String(data.spreadsheetUrl || `https://docs.google.com/spreadsheets/d/${data.spreadsheetId}`),
      title: String(props.title || "Rekap Nilai Mau Pintar"),
    };
  }

  const createRes = await fetch("https://sheets.googleapis.com/v4/spreadsheets", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      properties: { title: "Mau Pintar - Rekap SAS Kelas 5 SD" },
      sheets: [
        { properties: { title: "Rekap Nilai" } },
        { properties: { title: "Detail Jawaban" } },
      ],
    }),
  });

  const created = (await createRes.json().catch(() => ({}))) as Record<string, unknown>;
  if (!createRes.ok) {
    throw new Error(parseFriendlyGoogleApiError(createRes.status, created));
  }

  const spreadsheetId = String(created.spreadsheetId);
  const spreadsheetUrl = String(
    created.spreadsheetUrl || `https://docs.google.com/spreadsheets/d/${spreadsheetId}`
  );

  // Add header row to Rekap Nilai
  await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent("Rekap Nilai!A1:U1")}?valueInputOption=USER_ENTERED`,
    {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        values: [
          [
            "ID Sesi",
            "Waktu Kirim",
            "Nama Siswa",
            "Kelas",
            "Mata Pelajaran",
            "Mode",
            "Nilai",
            "Benar",
            "Salah",
            "Kosong",
            "Total Soal",
            "Durasi (Detik)",
            "Pelanggaran Fokus",
            "Pelanggaran Salin",
            "Total Kecurangan",
            "Status Kejujuran",
            "Ketuntasan KKM 75",
            "Analisis Bacaan",
            "Nomor Soal Salah",
            "Ringkasan Jawaban",
            "JSON Payload",
          ],
        ],
      }),
    }
  );

  return {
    spreadsheetId,
    spreadsheetUrl,
    title: "Mau Pintar - Rekap SAS Kelas 5 SD",
  };
}

export async function writeResultsToGoogleSheet(
  accessToken: string,
  spreadsheetId: string,
  records: ExamResultRecord[]
): Promise<{ appendedCount: number; skippedDuplicates: number }> {
  // Fetch spreadsheet metadata first (avoid hardcoding sheet names blindly)
  const metaRes = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}?fields=sheets.properties.title`,
    { headers: { Authorization: `Bearer ${accessToken}` } }
  );
  const meta = (await metaRes.json().catch(() => ({}))) as {
    sheets?: Array<{ properties?: { title?: string } }>;
  };
  if (!metaRes.ok) {
    throw new Error(parseFriendlyGoogleApiError(metaRes.status, meta as Record<string, unknown>));
  }

  const sheetTitles = (meta.sheets || []).map((s) => s.properties?.title || "");
  const targetTab = sheetTitles.includes("Rekap Nilai") ? "Rekap Nilai" : sheetTitles[0] || "Sheet1";

  // Read column A to prevent duplicate sessionId writes
  const existingRes = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values/${encodeURIComponent(`${targetTab}!A:A`)}`,
    { headers: { Authorization: `Bearer ${accessToken}` } }
  );
  const existingData = (await existingRes.json().catch(() => ({}))) as { values?: string[][] };
  const existingIds = new Set((existingData.values || []).flat());

  const newRecords = records.filter((r) => !existingIds.has(r.sessionId));
  if (newRecords.length === 0) {
    return { appendedCount: 0, skippedDuplicates: records.length };
  }

  const rows = newRecords.map((r) => [
    r.sessionId,
    r.submittedAt,
    r.studentName,
    r.studentClass,
    r.subjectName,
    r.mode === "cepat" ? "Latihan Cepat" : "Simulasi Penuh",
    r.score,
    r.correctCount,
    r.wrongCount,
    r.unansweredCount,
    r.totalQuestions,
    r.durationSeconds,
    r.focusViolations,
    r.copyShortcutViolations,
    r.totalViolations,
    r.honestyStatus,
    r.analysis.kkmLabel,
    r.analysis.readingComprehensionNote,
    r.analysis.wrongQuestionNumbers.join(", "),
    r.answerSummary,
    JSON.stringify(r),
  ]);

  const appendRes = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values/${encodeURIComponent(`${targetTab}!A1`)}:append?valueInputOption=USER_ENTERED`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ values: rows }),
    }
  );
  const appendJson = (await appendRes.json().catch(() => ({}))) as Record<string, unknown>;
  if (!appendRes.ok) {
    throw new Error(parseFriendlyGoogleApiError(appendRes.status, appendJson));
  }

  return {
    appendedCount: newRecords.length,
    skippedDuplicates: records.length - newRecords.length,
  };
}
