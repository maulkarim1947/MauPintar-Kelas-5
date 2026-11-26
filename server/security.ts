import crypto from "crypto";
import type { Request, Response, NextFunction } from "express";
import { loadTeacherConfig } from "./storage.ts";

const IN_MEMORY_SESSION_KEY = crypto.randomBytes(32).toString("hex");

function getSigningSecret(): string {
  const envSecret = process.env.SESSION_SECRET?.trim();
  return envSecret && envSecret.length >= 16 ? envSecret : IN_MEMORY_SESSION_KEY;
}

export function hashPasscode(passcode: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(passcode, salt, 64).toString("hex");
  return `scrypt$${salt}$${derived}`;
}

export function verifyScryptHash(passcode: string, stored: string): boolean {
  const parts = stored.split("$");
  if (parts.length !== 3 || parts[0] !== "scrypt") return false;
  const [, salt, hashHex] = parts;
  const derived = crypto.scryptSync(passcode, salt, 64);
  const storedBuf = Buffer.from(hashHex, "hex");
  if (derived.length !== storedBuf.length) return false;
  return crypto.timingSafeEqual(derived, storedBuf);
}

export function verifyConstantTime(input: string, expected: string): boolean {
  const a = crypto.createHash("sha256").update(input).digest();
  const b = crypto.createHash("sha256").update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}

export function getAuthStatus() {
  const envPasscode = process.env.TEACHER_PASSCODE?.trim() || "";
  const cfg = loadTeacherConfig();
  const envPasscodeActive = envPasscode.length > 0;
  const hasStoredHash = Boolean(cfg.passcodeHash);
  return {
    passcodeConfigured: envPasscodeActive || hasStoredHash,
    bootstrapAllowed: !envPasscodeActive && !hasStoredHash,
    envPasscodeActive,
  };
}

export function verifyTeacherPasscode(candidate: string): boolean {
  const trimmed = candidate.trim();
  if (!trimmed) return false;
  const envPasscode = process.env.TEACHER_PASSCODE?.trim() || "";
  if (envPasscode.length > 0) {
    return verifyConstantTime(trimmed, envPasscode);
  }
  const cfg = loadTeacherConfig();
  if (cfg.passcodeHash) {
    return verifyScryptHash(trimmed, cfg.passcodeHash);
  }
  return false;
}

export function issueTeacherToken(): string {
  const payload = {
    role: "teacher",
    iat: Date.now(),
    exp: Date.now() + 12 * 60 * 60 * 1000, // 12 hours
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(payloadB64)
    .digest("base64url");
  return `${payloadB64}.${sig}`;
}

export function verifyTeacherToken(token: string): boolean {
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payloadB64, sig] = parts;
  const expectedSig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(payloadB64)
    .digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8"));
    return parsed?.role === "teacher" && typeof parsed.exp === "number" && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

export function requireTeacherAuth(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
  if (!token || !verifyTeacherToken(token)) {
    res.status(401).json({
      ok: false,
      error: "Sesi guru tidak valid atau telah berakhir. Silakan masukkan kode sandi guru.",
    });
    return;
  }
  next();
}

const ALLOWED_APPS_SCRIPT_HOSTS = new Set([
  "script.google.com",
  "script.googleusercontent.com",
]);

export function validateAppsScriptUrl(rawUrl: string): { valid: boolean; url?: string; error?: string } {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { valid: false, error: "URL Google Apps Script tidak boleh kosong." };
  }
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { valid: false, error: "Format URL tidak valid. Pastikan dimulai dengan https://script.google.com/macros/s/..." };
  }
  if (parsed.protocol !== "https:") {
    return { valid: false, error: "URL Apps Script wajib menggunakan protokol HTTPS." };
  }
  if (!ALLOWED_APPS_SCRIPT_HOSTS.has(parsed.hostname.toLowerCase())) {
    return {
      valid: false,
      error: "Host tidak diizinkan. Hanya URL resmi script.google.com atau script.googleusercontent.com yang diterima.",
    };
  }
  if (!parsed.pathname.includes("/macros/")) {
    return {
      valid: false,
      error: "URL harus berupa endpoint Web App Apps Script (/macros/s/.../exec).",
    };
  }
  return { valid: true, url: parsed.toString() };
}
