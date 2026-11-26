import { loadTeacherConfig } from "./storage.ts";
import { validateAppsScriptUrl } from "./security.ts";
import type { ExamResultRecord } from "./types.ts";

export function getActiveAppsScriptUrl(): string {
  const envUrl = process.env.APPS_SCRIPT_URL?.trim() || "";
  if (envUrl) {
    const check = validateAppsScriptUrl(envUrl);
    if (check.valid && check.url) return check.url;
  }
  const cfg = loadTeacherConfig();
  if (cfg.appsScriptUrl) {
    const check = validateAppsScriptUrl(cfg.appsScriptUrl);
    if (check.valid && check.url) return check.url;
  }
  return "";
}

async function fetchJsonSafe(url: string, options: RequestInit): Promise<{
  ok: boolean;
  status: number;
  isHtmlLoginPage: boolean;
  data?: Record<string, unknown>;
  rawSnippet?: string;
  error?: string;
}> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch(url, {
      ...options,
      redirect: "follow",
      signal: controller.signal,
    });
    const text = await response.text();
    const trimmed = text.trim();
    const looksLikeMissingFn =
      trimmed.includes("Script function not found") ||
      trimmed.includes("スクリプト関数が見つかりません") ||
      trimmed.includes("Fungsi skrip tidak ditemukan");

    if (looksLikeMissingFn) {
      return {
        ok: false,
        status: response.status,
        isHtmlLoginPage: false,
        rawSnippet: trimmed.slice(0, 160),
        error:
          "URL Apps Script sudah dapat diakses publik, tetapi fungsi doGet / doPost belum ada pada versi deployment ini. Salin template kode dari Panel Guru ke editor Apps Script Anda, simpan, lalu klik Deploy -> Manage deployments -> Edit -> pilih 'New version' -> Deploy.",
      };
    }

    const looksLikeHtml =
      trimmed.startsWith("<!DOCTYPE") ||
      trimmed.startsWith("<html") ||
      trimmed.includes("accounts.google.com") ||
      trimmed.includes("ServiceLogin");

    if (looksLikeHtml) {
      return {
        ok: false,
        status: response.status,
        isHtmlLoginPage: true,
        rawSnippet: trimmed.slice(0, 160),
        error:
          "Apps Script mengembalikan halaman login Google (HTML), bukan JSON. Pastikan saat Deploy Web App memilih 'Who has access: Anyone' (Siapa saja).",
      };
    }

    try {
      const json = JSON.parse(trimmed) as Record<string, unknown>;
      return {
        ok: response.ok && json.ok === true,
        status: response.status,
        isHtmlLoginPage: false,
        data: json,
        error: json.ok === true ? undefined : String(json.error || `HTTP ${response.status}`),
      };
    } catch {
      return {
        ok: false,
        status: response.status,
        isHtmlLoginPage: false,
        rawSnippet: trimmed.slice(0, 160),
        error: "Respons Apps Script bukan format JSON yang valid.",
      };
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : "Gagal menghubungi Google Apps Script.";
    return {
      ok: false,
      status: 0,
      isHtmlLoginPage: false,
      error: message.includes("aborted")
        ? "Koneksi ke Google Apps Script timeout (>12 detik)."
        : message,
    };
  } finally {
    clearTimeout(timeout);
  }
}

export async function testAppsScriptConnection(candidateUrl?: string) {
  const url = candidateUrl ? validateAppsScriptUrl(candidateUrl) : { valid: true, url: getActiveAppsScriptUrl() };
  if (!url.valid || !url.url) {
    return {
      ok: false,
      isHtmlLoginPage: false,
      error: url.error || "URL Google Apps Script belum diatur.",
    };
  }

  const pingUrl = new URL(url.url);
  pingUrl.searchParams.set("action", "ping");

  const result = await fetchJsonSafe(pingUrl.toString(), {
    method: "GET",
    headers: { Accept: "application/json" },
  });

  return result;
}

export async function pushResultToAppsScript(record: ExamResultRecord): Promise<{
  synced: boolean;
  message: string;
}> {
  const url = getActiveAppsScriptUrl();
  if (!url) {
    return {
      synced: false,
      message: "Disimpan di server lokal (Apps Script belum diatur).",
    };
  }

  const res = await fetchJsonSafe(url, {
    method: "POST",
    headers: {
      "Content-Type": "text/plain;charset=utf-8",
      Accept: "application/json",
    },
    body: JSON.stringify(record),
  });

  if (res.ok) {
    return {
      synced: true,
      message:
        res.data?.status === "duplicate"
          ? "Sudah tersimpan di Google Spreadsheet (anti-duplikat aktif)."
          : "Otomatis tersimpan ke Google Spreadsheet guru.",
    };
  }

  return {
    synced: false,
    message: res.error || "Gagal mengirim ke Apps Script; masuk antrean sinkronisasi.",
  };
}

export async function fetchResultsFromAppsScript(): Promise<{
  ok: boolean;
  records: ExamResultRecord[];
  error?: string;
}> {
  const url = getActiveAppsScriptUrl();
  if (!url) {
    return { ok: false, records: [], error: "URL Apps Script belum dikonfigurasi." };
  }

  const listUrl = new URL(url);
  listUrl.searchParams.set("action", "list");

  const res = await fetchJsonSafe(listUrl.toString(), {
    method: "GET",
    headers: { Accept: "application/json" },
  });

  if (!res.ok || !Array.isArray(res.data?.records)) {
    return {
      ok: false,
      records: [],
      error: res.error || "Gagal membaca riwayat dari Apps Script.",
    };
  }

  const records = (res.data.records as ExamResultRecord[]).map((item) => ({
    ...item,
    syncStatus: "synced" as const,
  }));

  return { ok: true, records };
}
