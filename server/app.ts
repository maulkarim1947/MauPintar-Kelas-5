import express from "express";
import {
  getStorageMode,
  loadProgressSessions,
  loadResults,
  loadTeacherConfig,
  mergeExternalResults,
  removeProgressSession,
  saveTeacherConfig,
  upsertProgressSession,
  upsertResult,
} from "./storage.ts";
import {
  getAuthStatus,
  hashPasscode,
  issueTeacherToken,
  requireTeacherAuth,
  validateAppsScriptUrl,
  verifyTeacherPasscode,
} from "./security.ts";
import {
  fetchResultsFromAppsScript,
  getActiveAppsScriptUrl,
  pushResultToAppsScript,
  testAppsScriptConnection,
} from "./appsScript.ts";
import type { ExamResultRecord, HonestyStatus } from "./types.ts";

function computeHonestyStatus(totalViolations: number): HonestyStatus {
  if (totalViolations <= 0) return "Jujur Penuh";
  if (totalViolations <= 2) return "Perlu Perhatian";
  return "Pelanggaran Fokus";
}

function sanitizeText(val: unknown, maxLen: number): string {
  return String(val ?? "")
    .replace(/[\r\n\t]+/g, " ")
    .trim()
    .slice(0, maxLen);
}

export function createApp() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({
      ok: true,
      storageMode: getStorageMode(),
      appsScriptConfigured: Boolean(getActiveAppsScriptUrl()),
    });
  });

  // Live student answer progress (auto-saved as student answers each question)
  app.get("/api/sessions/progress", (_req, res) => {
    res.json({ ok: true, sessions: loadProgressSessions() });
  });

  app.post("/api/sessions/progress", (req, res) => {
    try {
      const b = req.body || {};
      const sessionId = sanitizeText(b.sessionId, 64);
      const studentName = sanitizeText(b.studentName, 80);
      const studentClass = sanitizeText(b.studentClass, 30);
      const subjectId = sanitizeText(b.subjectId, 40);
      const subjectName = sanitizeText(b.subjectName, 80);
      if (!sessionId || !studentName || !subjectId) {
        res.status(400).json({ ok: false, error: "Data progres sesi tidak lengkap." });
        return;
      }
      const answersObj =
        b.answers && typeof b.answers === "object" ? b.answers : {};
      const answeredCount = Object.keys(answersObj).length;
      upsertProgressSession({
        sessionId,
        updatedAt: new Date().toISOString(),
        studentName,
        studentClass: studentClass || "5A",
        subjectId,
        subjectName: subjectName || subjectId,
        mode: b.mode === "cepat" ? "cepat" : "simulasi",
        answeredCount,
        totalQuestions: Math.max(1, Math.min(60, Number(b.totalQuestions) || 30)),
        answers: answersObj,
        focusViolations: Math.max(0, Number(b.focusViolations) || 0),
        copyShortcutViolations: Math.max(0, Number(b.copyShortcutViolations) || 0),
      });
      res.json({ ok: true, savedAt: new Date().toISOString(), answeredCount });
    } catch {
      res.status(500).json({ ok: false, error: "Gagal menyimpan progres jawaban." });
    }
  });

  // Public exam results feed for Analytics page (no sensitive secrets)
  app.get("/api/results", async (req, res) => {
    const refreshRemote = req.query.refresh === "1";
    let local = loadResults();
    if ((local.length === 0 || refreshRemote) && getActiveAppsScriptUrl()) {
      const remote = await fetchResultsFromAppsScript();
      if (remote.ok && remote.records.length > 0) {
        local = mergeExternalResults(remote.records);
      }
    }
    res.json({ ok: true, results: local });
  });

  // No student login required: students submit directly after finishing exam
  app.post("/api/results", async (req, res) => {
    try {
      const body = req.body as Partial<ExamResultRecord>;
      const studentName = sanitizeText(body.studentName, 80);
      const studentClass = sanitizeText(body.studentClass, 30);
      const subjectId = sanitizeText(body.subjectId, 40);
      const subjectName = sanitizeText(body.subjectName, 80);

      if (!studentName || !studentClass || !subjectId || !subjectName) {
        res.status(400).json({
          ok: false,
          error: "Nama lengkap, kelas, dan mata pelajaran wajib diisi.",
        });
        return;
      }

      const details = Array.isArray(body.details) ? body.details.slice(0, 60) : [];
      if (details.length === 0) {
        res.status(400).json({
          ok: false,
          error: "Detail jawaban ujian tidak valid.",
        });
        return;
      }

      const totalQuestions = details.length;
      const correctCount = details.filter((d) => Boolean(d.isCorrect)).length;
      const unansweredCount = details.filter((d) => !d.selectedOriginalKey).length;
      const wrongCount = totalQuestions - correctCount;
      const score = Math.round((correctCount / totalQuestions) * 100);

      const focusViolations = Math.max(0, Math.min(999, Number(body.focusViolations) || 0));
      const copyShortcutViolations = Math.max(
        0,
        Math.min(999, Number(body.copyShortcutViolations) || 0)
      );
      const totalViolations = focusViolations + copyShortcutViolations;
      const honestyStatus = computeHonestyStatus(totalViolations);

      const passageQuestions = details.filter((d) => d.isPassageQuestion);
      const passageCorrect = passageQuestions.filter((d) => d.isCorrect).length;
      const passageAccuracyPct =
        passageQuestions.length > 0
          ? Math.round((passageCorrect / passageQuestions.length) * 100)
          : 100;

      const wrongQuestionNumbers = details
        .filter((d) => !d.isCorrect)
        .map((d) => Number(d.questionNumber));

      const kkmPassed = score >= 75;
      const kkmLabel = kkmPassed ? "Tuntas KKM 75" : "Belum Tuntas KKM 75";

      const readingComprehensionNote =
        passageQuestions.length === 0
          ? "Sesi latihan tidak memuat soal bacaan."
          : passageAccuracyPct >= 75
          ? `Pemahaman teks bacaan sangat baik (${passageCorrect}/${passageQuestions.length} benar · ${passageAccuracyPct}%).`
          : `Perlu latihan ketelitian membaca teks bacaan (${passageCorrect}/${passageQuestions.length} benar · ${passageAccuracyPct}%).`;

      const honestyNote =
        honestyStatus === "Jujur Penuh"
          ? "Siswa mengerjakan ujian dengan fokus penuh tanpa pelanggaran."
          : honestyStatus === "Perlu Perhatian"
          ? `Tercatat ${totalViolations} peringatan (${focusViolations} pindah fokus, ${copyShortcutViolations} salin/pintasan).`
          : `Tercatat ${totalViolations} pelanggaran (${focusViolations} pindah fokus, ${copyShortcutViolations} salin/pintasan) — perlu pendampingan guru.`;

      const answerSummary = details
        .map(
          (d) =>
            `${d.questionNumber}:${d.selectedDisplayLetter || "-"}${d.isCorrect ? "✓" : "✗"}`
        )
        .join(" | ");

      const sessionId =
        sanitizeText(body.sessionId, 64) ||
        `MP-${Date.now()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;

      const existingResults = loadResults();
      const normalizedStudent = studentName.toLowerCase();
      const priorAttempts = existingResults.filter(
        (r) =>
          r.studentName.trim().toLowerCase() === normalizedStudent &&
          r.subjectId === subjectId &&
          r.sessionId !== sessionId
      ).length;
      const attemptNumber = Math.max(
        priorAttempts + 1,
        Number(body.attemptNumber) || 1
      );

      const readinessPassed = score >= 75 && honestyStatus !== "Pelanggaran Fokus";
      const readinessStatus = readinessPassed
        ? "Siap Ujian Besok"
        : "Harus Belajar Lagi";
      const readinessNote =
        score >= 75 && honestyStatus === "Pelanggaran Fokus"
          ? "Nilai mencapai KKM 75, namun tercatat banyak pelanggaran fokus. Ulangi latihan dengan jujur agar benar-benar siap ujian besok."
          : score >= 75
          ? `Nilai ${score} melampaui KKM 75 dengan status ${honestyStatus}. Kamu sudah siap menghadapi ujian besok!`
          : `Nilai ${score} belum mencapai KKM 75. Pelajari kembali modul materi bab dan ulangi latihan agar siap ujian besok.`;

      const record: ExamResultRecord = {
        sessionId,
        submittedAt: body.submittedAt || new Date().toISOString(),
        studentName,
        studentClass,
        subjectId,
        subjectName,
        mode: body.mode === "cepat" ? "cepat" : "simulasi",
        attemptNumber,
        totalQuestions,
        correctCount,
        wrongCount,
        unansweredCount,
        score,
        durationSeconds: Math.max(0, Math.min(7200, Number(body.durationSeconds) || 0)),
        focusViolations,
        copyShortcutViolations,
        totalViolations,
        honestyStatus,
        answerSummary,
        analysis: {
          kkmTarget: 75,
          kkmPassed,
          kkmLabel,
          passageTotal: passageQuestions.length,
          passageCorrect,
          passageAccuracyPct,
          readingComprehensionNote,
          wrongQuestionNumbers,
          honestyNote,
          readinessStatus,
          readinessNote,
        },
        details,
        syncStatus: getActiveAppsScriptUrl() ? "pending" : "local-only",
      };

      upsertResult(record);
      removeProgressSession(sessionId);

      // Auto-sync 24/7 to teacher's Google Sheet via Apps Script if configured
      if (getActiveAppsScriptUrl()) {
        const pushRes = await pushResultToAppsScript(record);
        record.syncStatus = pushRes.synced ? "synced" : "pending";
        record.syncMessage = pushRes.message;
        upsertResult(record);
      } else {
        record.syncMessage = "Tersimpan di server lokal (Apps Script belum diatur).";
      }

      res.json({ ok: true, result: record });
    } catch (err) {
      res.status(500).json({
        ok: false,
        error: err instanceof Error ? err.message : "Gagal menyimpan hasil ujian.",
      });
    }
  });

  // Teacher auth status
  app.get("/api/teacher/auth-status", (_req, res) => {
    const auth = getAuthStatus();
    res.json({
      ok: true,
      ...auth,
      appsScriptConfigured: Boolean(getActiveAppsScriptUrl()),
      storageMode: getStorageMode(),
    });
  });

  // One-time initial passcode setup when TEACHER_PASSCODE env var is unset
  app.post("/api/teacher/bootstrap", (req, res) => {
    const auth = getAuthStatus();
    if (!auth.bootstrapAllowed) {
      res.status(409).json({
        ok: false,
        error: "Kode sandi guru sudah dikonfigurasi. Silakan masuk dengan kode sandi yang ada.",
      });
      return;
    }
    const passcode = String(req.body?.passcode ?? "").trim();
    if (passcode.length < 4 || passcode.length > 64) {
      res.status(400).json({
        ok: false,
        error: "Kode sandi guru minimal 4 karakter.",
      });
      return;
    }
    const passcodeHash = hashPasscode(passcode);
    saveTeacherConfig({ passcodeHash });
    const token = issueTeacherToken();
    res.json({ ok: true, token });
  });

  app.post("/api/teacher/login", (req, res) => {
    const auth = getAuthStatus();
    if (!auth.passcodeConfigured) {
      res.status(400).json({
        ok: false,
        error: "Kode sandi guru belum dibuat. Silakan atur kode sandi awal terlebih dahulu.",
      });
      return;
    }
    const passcode = String(req.body?.passcode ?? "").trim();
    if (!verifyTeacherPasscode(passcode)) {
      res.status(401).json({
        ok: false,
        error: "Kode sandi guru salah. Periksa kembali kode sandi Anda.",
      });
      return;
    }
    const token = issueTeacherToken();
    res.json({ ok: true, token });
  });

  // Protected Teacher Panel routes
  app.get("/api/teacher/config", requireTeacherAuth, (_req, res) => {
    const cfg = loadTeacherConfig();
    const envAppsScript = process.env.APPS_SCRIPT_URL?.trim() || "";
    const results = loadResults();
    const pendingCount = results.filter((r) => r.syncStatus !== "synced").length;
    res.json({
      ok: true,
      appsScriptUrl: envAppsScript || cfg.appsScriptUrl || "",
      envAppsScriptActive: Boolean(envAppsScript),
      spreadsheetId: cfg.spreadsheetId || "",
      spreadsheetName: cfg.spreadsheetName || "",
      pendingCount,
      totalRecords: results.length,
      storageMode: getStorageMode(),
    });
  });

  app.post("/api/teacher/config", requireTeacherAuth, (req, res) => {
    const rawUrl = typeof req.body?.appsScriptUrl === "string" ? req.body.appsScriptUrl.trim() : undefined;
    const spreadsheetId =
      typeof req.body?.spreadsheetId === "string" ? req.body.spreadsheetId.trim().slice(0, 120) : undefined;
    const spreadsheetName =
      typeof req.body?.spreadsheetName === "string" ? req.body.spreadsheetName.trim().slice(0, 120) : undefined;

    const patch: Record<string, string> = {};
    if (rawUrl !== undefined) {
      if (rawUrl === "") {
        patch.appsScriptUrl = "";
      } else {
        const check = validateAppsScriptUrl(rawUrl);
        if (!check.valid || !check.url) {
          res.status(400).json({ ok: false, error: check.error });
          return;
        }
        patch.appsScriptUrl = check.url;
      }
    }
    if (spreadsheetId !== undefined) patch.spreadsheetId = spreadsheetId;
    if (spreadsheetName !== undefined) patch.spreadsheetName = spreadsheetName;

    const updated = saveTeacherConfig(patch);
    res.json({
      ok: true,
      appsScriptUrl: process.env.APPS_SCRIPT_URL?.trim() || updated.appsScriptUrl || "",
      spreadsheetId: updated.spreadsheetId || "",
      spreadsheetName: updated.spreadsheetName || "",
    });
  });

  app.post("/api/teacher/test-apps-script", requireTeacherAuth, async (req, res) => {
    const candidateUrl =
      typeof req.body?.appsScriptUrl === "string" && req.body.appsScriptUrl.trim()
        ? req.body.appsScriptUrl.trim()
        : undefined;
    const result = await testAppsScriptConnection(candidateUrl);
    res.status(result.ok ? 200 : 400).json(result);
  });

  app.post("/api/teacher/sync-pending", requireTeacherAuth, async (_req, res) => {
    if (!getActiveAppsScriptUrl()) {
      res.status(400).json({
        ok: false,
        error: "URL Google Apps Script belum diatur. Simpan URL terlebih dahulu.",
      });
      return;
    }

    const results = loadResults();
    const pending = results.filter((r) => r.syncStatus !== "synced");
    let syncedCount = 0;
    let failedCount = 0;
    let lastError = "";

    for (const item of pending) {
      const pushRes = await pushResultToAppsScript(item);
      if (pushRes.synced) {
        item.syncStatus = "synced";
        item.syncMessage = pushRes.message;
        upsertResult(item);
        syncedCount++;
      } else {
        item.syncStatus = "pending";
        item.syncMessage = pushRes.message;
        upsertResult(item);
        failedCount++;
        lastError = pushRes.message;
      }
    }

    res.json({
      ok: failedCount === 0,
      syncedCount,
      failedCount,
      remainingPending: loadResults().filter((r) => r.syncStatus !== "synced").length,
      error: lastError || undefined,
    });
  });

  app.post("/api/teacher/pull-apps-script", requireTeacherAuth, async (_req, res) => {
    const remote = await fetchResultsFromAppsScript();
    if (!remote.ok) {
      res.status(400).json({ ok: false, error: remote.error });
      return;
    }
    const merged = mergeExternalResults(remote.records);
    res.json({ ok: true, importedCount: remote.records.length, totalRecords: merged.length });
  });

  app.post("/api/teacher/mark-synced", requireTeacherAuth, (req, res) => {
    const sessionIds = Array.isArray(req.body?.sessionIds) ? (req.body.sessionIds as string[]) : [];
    const results = loadResults();
    let updated = 0;
    for (const r of results) {
      if (sessionIds.includes(r.sessionId)) {
        r.syncStatus = "synced";
        r.syncMessage = "Disinkronkan ke Google Sheets via akun Google Guru.";
        upsertResult(r);
        updated++;
      }
    }
    res.json({ ok: true, updated });
  });

  return app;
}
