import fs from "fs";
import path from "path";
import type { ExamResultRecord, TeacherConfigStore } from "./types.ts";

let resolvedDataDir: string | null = null;
let storageMode: "disk" | "tmp" | "memory" = "disk";

const memoryResults: ExamResultRecord[] = [];
let memoryTeacherConfig: TeacherConfigStore = {};

function ensureWritableDir(dirPath: string): boolean {
  try {
    fs.mkdirSync(dirPath, { recursive: true });
    const probe = path.join(dirPath, ".write-probe");
    fs.writeFileSync(probe, "ok", "utf8");
    fs.unlinkSync(probe);
    return true;
  } catch {
    return false;
  }
}

function getDataDir(): string | null {
  if (resolvedDataDir !== null) {
    return storageMode === "memory" ? null : resolvedDataDir;
  }

  const localDir = path.resolve(process.cwd(), "data");
  if (ensureWritableDir(localDir)) {
    resolvedDataDir = localDir;
    storageMode = "disk";
    return resolvedDataDir;
  }

  const tmpDir = path.resolve("/tmp", "mau-pintar-sas5-data");
  if (ensureWritableDir(tmpDir)) {
    resolvedDataDir = tmpDir;
    storageMode = "tmp";
    return resolvedDataDir;
  }

  resolvedDataDir = "";
  storageMode = "memory";
  return null;
}

export function getStorageMode(): "disk" | "tmp" | "memory" {
  getDataDir();
  return storageMode;
}

function safeReadJson<T>(fileName: string, fallback: T): T {
  const dir = getDataDir();
  if (!dir) return fallback;
  const fullPath = path.resolve(dir, fileName);
  if (!fullPath.startsWith(dir + path.sep)) {
    return fallback;
  }
  try {
    if (!fs.existsSync(fullPath)) return fallback;
    const raw = fs.readFileSync(fullPath, "utf8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWriteJson<T>(fileName: string, data: T): boolean {
  const dir = getDataDir();
  if (!dir) return false;
  const fullPath = path.resolve(dir, fileName);
  if (!fullPath.startsWith(dir + path.sep)) {
    return false;
  }
  try {
    fs.writeFileSync(fullPath, JSON.stringify(data, null, 2), "utf8");
    return true;
  } catch {
    return false;
  }
}

export function loadResults(): ExamResultRecord[] {
  const fromDisk = safeReadJson<ExamResultRecord[]>("exam-results.json", []);
  if (fromDisk.length > 0) {
    // Sync into memory cache as well
    const seen = new Set(memoryResults.map((r) => r.sessionId));
    for (const item of fromDisk) {
      if (!seen.has(item.sessionId)) {
        memoryResults.push(item);
        seen.add(item.sessionId);
      }
    }
  }
  return [...memoryResults].sort(
    (a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
  );
}

export function upsertResult(record: ExamResultRecord): ExamResultRecord[] {
  const existing = loadResults();
  const idx = existing.findIndex((r) => r.sessionId === record.sessionId);
  if (idx >= 0) {
    existing[idx] = record;
  } else {
    existing.unshift(record);
  }
  memoryResults.length = 0;
  memoryResults.push(...existing);
  safeWriteJson("exam-results.json", memoryResults);
  return [...memoryResults];
}

export function mergeExternalResults(external: ExamResultRecord[]): ExamResultRecord[] {
  const existing = loadResults();
  const byId = new Map<string, ExamResultRecord>();
  for (const r of external) {
    if (r && r.sessionId) byId.set(r.sessionId, r);
  }
  for (const r of existing) {
    if (r && r.sessionId) byId.set(r.sessionId, r);
  }
  const merged = Array.from(byId.values()).sort(
    (a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
  );
  memoryResults.length = 0;
  memoryResults.push(...merged);
  safeWriteJson("exam-results.json", memoryResults);
  return merged;
}

export function loadTeacherConfig(): TeacherConfigStore {
  const fromDisk = safeReadJson<TeacherConfigStore>("teacher-config.json", {});
  memoryTeacherConfig = { ...fromDisk, ...memoryTeacherConfig };
  // Prefer disk values if memory is empty
  if (!memoryTeacherConfig.passcodeHash && fromDisk.passcodeHash) {
    memoryTeacherConfig.passcodeHash = fromDisk.passcodeHash;
  }
  if (!memoryTeacherConfig.appsScriptUrl && fromDisk.appsScriptUrl) {
    memoryTeacherConfig.appsScriptUrl = fromDisk.appsScriptUrl;
  }
  if (!memoryTeacherConfig.spreadsheetId && fromDisk.spreadsheetId) {
    memoryTeacherConfig.spreadsheetId = fromDisk.spreadsheetId;
  }
  if (!memoryTeacherConfig.spreadsheetName && fromDisk.spreadsheetName) {
    memoryTeacherConfig.spreadsheetName = fromDisk.spreadsheetName;
  }
  return { ...memoryTeacherConfig };
}

export interface InProgressSession {
  sessionId: string;
  updatedAt: string;
  studentName: string;
  studentClass: string;
  subjectId: string;
  subjectName: string;
  mode: "simulasi" | "cepat";
  answeredCount: number;
  totalQuestions: number;
  answers: Record<string, { originalKey: string; displayLetter: string }>;
  focusViolations: number;
  copyShortcutViolations: number;
}

const memorySessions: InProgressSession[] = [];

export function loadProgressSessions(): InProgressSession[] {
  const fromDisk = safeReadJson<InProgressSession[]>("active-sessions.json", []);
  if (fromDisk.length > 0) {
    const seen = new Set(memorySessions.map((s) => s.sessionId));
    for (const s of fromDisk) {
      if (!seen.has(s.sessionId)) {
        memorySessions.push(s);
        seen.add(s.sessionId);
      }
    }
  }
  return [...memorySessions].sort(
    (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  );
}

export function upsertProgressSession(session: InProgressSession): InProgressSession[] {
  const existing = loadProgressSessions();
  const idx = existing.findIndex((s) => s.sessionId === session.sessionId);
  if (idx >= 0) {
    existing[idx] = session;
  } else {
    existing.unshift(session);
  }
  memorySessions.length = 0;
  memorySessions.push(...existing.slice(0, 100));
  safeWriteJson("active-sessions.json", memorySessions);
  return [...memorySessions];
}

export function removeProgressSession(sessionId: string): void {
  const remaining = loadProgressSessions().filter((s) => s.sessionId !== sessionId);
  memorySessions.length = 0;
  memorySessions.push(...remaining);
  safeWriteJson("active-sessions.json", memorySessions);
}

export function saveTeacherConfig(patch: Partial<TeacherConfigStore>): TeacherConfigStore {
  const current = loadTeacherConfig();
  const updated: TeacherConfigStore = {
    ...current,
    ...patch,
    updatedAt: new Date().toISOString(),
  };
  memoryTeacherConfig = updated;
  safeWriteJson("teacher-config.json", updated);
  return { ...updated };
}
