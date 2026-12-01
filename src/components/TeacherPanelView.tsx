import React, { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  CloudUpload,
  Copy,
  KeyRound,
  Lock,
  LogOut,
  Map as MapIcon,
  RefreshCw,
  Search,
  Server,
  ShieldAlert,
  Wifi,
} from "lucide-react";
import type { User } from "firebase/auth";
import { SUBJECTS } from "../data/questionBank";
import { getExplanation } from "../data/questionExplanations";
import { QuestionVisualAid } from "./QuestionVisualAid";
import { APPS_SCRIPT_TEMPLATE } from "../utils/appsScriptTemplate";
import {
  checkDriveAndSheetsAccess,
  createOrGetSpreadsheet,
  initGoogleWorkspaceAuth,
  signInTeacherWithGoogle,
  signOutTeacherGoogle,
  writeResultsToGoogleSheet,
} from "../services/firebaseGoogleAuth";
import type { ExamResultRecord } from "../types/exam";

interface TeacherPanelViewProps {
  results: ExamResultRecord[];
  onRefreshResults: () => Promise<void>;
}

interface AuthStatusResponse {
  passcodeConfigured: boolean;
  bootstrapAllowed: boolean;
  envPasscodeActive: boolean;
  appsScriptConfigured: boolean;
  storageMode: string;
}

export const TeacherPanelView: React.FC<TeacherPanelViewProps> = ({
  results,
  onRefreshResults,
}) => {
  // Teacher passcode auth state (token kept strictly in React state memory)
  const [teacherToken, setTeacherToken] = useState<string | null>(null);
  const [authStatus, setAuthStatus] = useState<AuthStatusResponse | null>(null);
  const [passcodeInput, setPasscodeInput] = useState("");
  const [confirmPasscodeInput, setConfirmPasscodeInput] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  // Apps Script config state
  const [appsScriptUrl, setAppsScriptUrl] = useState("");
  const [envAppsScriptActive, setEnvAppsScriptActive] = useState(false);
  const [spreadsheetId, setSpreadsheetId] = useState("");
  const [pendingCount, setPendingCount] = useState(0);
  const [storageMode, setStorageMode] = useState("disk");
  const [scriptStatusMsg, setScriptStatusMsg] = useState<{
    type: "success" | "error" | "info";
    text: string;
  } | null>(null);
  const [scriptBusy, setScriptBusy] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  // Google Workspace OAuth state (token in memory via firebaseGoogleAuth)
  const [googleUser, setGoogleUser] = useState<User | null>(null);
  const [googleToken, setGoogleToken] = useState<string | null>(null);
  const [googleBusy, setGoogleBusy] = useState(false);
  const [googleStatusMsg, setGoogleStatusMsg] = useState<{
    type: "success" | "error" | "info";
    text: string;
  } | null>(null);
  const [createdSheetUrl, setCreatedSheetUrl] = useState("");
  const [showWriteConfirm, setShowWriteConfirm] = useState(false);

  // Teacher panel tabs & mapped explanations state
  const [teacherTab, setTeacherTab] = useState<"explanations" | "sync">("explanations");
  const [mapSubjectId, setMapSubjectId] = useState<string>(SUBJECTS[0].id);
  const [mapBabFilter, setMapBabFilter] = useState<string>("ALL");
  const [mapSearch, setMapSearch] = useState<string>("");
  const [focusedQuestionNum, setFocusedQuestionNum] = useState<number | null>(null);

  const selectedMapSubject = useMemo(
    () => SUBJECTS.find((s) => s.id === mapSubjectId) || SUBJECTS[0],
    [mapSubjectId]
  );

  const availableBabs = useMemo(() => {
    const babs = new Set<string>();
    for (const q of selectedMapSubject.questions) {
      babs.add(getExplanation(selectedMapSubject.id, q.number).bab);
    }
    return Array.from(babs);
  }, [selectedMapSubject]);

  const filteredQuestions = useMemo(() => {
    const kw = mapSearch.trim().toLowerCase();
    return selectedMapSubject.questions.filter((q) => {
      const exp = getExplanation(selectedMapSubject.id, q.number);
      if (mapBabFilter !== "ALL" && exp.bab !== mapBabFilter) return false;
      if (focusedQuestionNum !== null && q.number !== focusedQuestionNum) return false;
      if (!kw) return true;
      return (
        q.question.toLowerCase().includes(kw) ||
        exp.pembahasan.toLowerCase().includes(kw) ||
        exp.bab.toLowerCase().includes(kw) ||
        String(q.number) === kw
      );
    });
  }, [selectedMapSubject, mapBabFilter, mapSearch, focusedQuestionNum]);

  const loadAuthStatus = async () => {
    try {
      const res = await fetch("/api/teacher/auth-status");
      const data = (await res.json()) as AuthStatusResponse;
      setAuthStatus(data);
    } catch {
      setAuthError("Gagal memeriksa status keamanan guru di server.");
    }
  };

  useEffect(() => {
    loadAuthStatus();
    const unsub = initGoogleWorkspaceAuth(
      (user, token) => {
        setGoogleUser(user);
        setGoogleToken(token);
      },
      () => {
        setGoogleUser(null);
        setGoogleToken(null);
      }
    );
    return () => unsub();
  }, []);

  const loadTeacherConfig = async (token: string) => {
    const res = await fetch("/api/teacher/config", {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.status === 401) {
      setTeacherToken(null);
      return;
    }
    const data = await res.json();
    if (data.ok) {
      setAppsScriptUrl(data.appsScriptUrl || "");
      setEnvAppsScriptActive(Boolean(data.envAppsScriptActive));
      setSpreadsheetId(data.spreadsheetId || "");
      setPendingCount(Number(data.pendingCount || 0));
      setStorageMode(data.storageMode || "disk");
    }
  };

  const handleBootstrapPasscode = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    if (passcodeInput.trim().length < 4) {
      setAuthError("Kode sandi guru minimal 4 karakter.");
      return;
    }
    if (passcodeInput !== confirmPasscodeInput) {
      setAuthError("Konfirmasi kode sandi tidak cocok.");
      return;
    }
    setAuthLoading(true);
    try {
      const res = await fetch("/api/teacher/bootstrap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode: passcodeInput.trim() }),
      });
      const data = await res.json();
      if (!data.ok || !data.token) {
        setAuthError(data.error || "Gagal menyimpan kode sandi awal.");
        return;
      }
      setTeacherToken(data.token);
      setPasscodeInput("");
      setConfirmPasscodeInput("");
      await loadAuthStatus();
      await loadTeacherConfig(data.token);
    } catch {
      setAuthError("Gagal menghubungi server.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleTeacherLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setAuthLoading(true);
    try {
      const res = await fetch("/api/teacher/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode: passcodeInput.trim() }),
      });
      const data = await res.json();
      if (!data.ok || !data.token) {
        setAuthError(data.error || "Kode sandi guru salah.");
        return;
      }
      setTeacherToken(data.token);
      setPasscodeInput("");
      await loadTeacherConfig(data.token);
    } catch {
      setAuthError("Gagal menghubungi server.");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSaveAppsScriptConfig = async () => {
    if (!teacherToken) return;
    setScriptBusy(true);
    setScriptStatusMsg(null);
    try {
      const res = await fetch("/api/teacher/config", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${teacherToken}`,
        },
        body: JSON.stringify({ appsScriptUrl, spreadsheetId }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setScriptStatusMsg({
          type: "error",
          text: data.error || "Gagal menyimpan konfigurasi.",
        });
        return;
      }
      setScriptStatusMsg({
        type: "success",
        text: "URL Apps Script dan ID Spreadsheet tersimpan di server.",
      });
    } finally {
      setScriptBusy(false);
    }
  };

  const handleTestAppsScript = async () => {
    if (!teacherToken) return;
    setScriptBusy(true);
    setScriptStatusMsg(null);
    try {
      const res = await fetch("/api/teacher/test-apps-script", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${teacherToken}`,
        },
        body: JSON.stringify({ appsScriptUrl }),
      });
      const data = await res.json();
      if (data.ok) {
        setScriptStatusMsg({
          type: "success",
          text: `Uji Koneksi Berhasil! Apps Script merespons JSON valid ({ ok: true }). Siap simpan otomatis 24 jam.`,
        });
      } else {
        setScriptStatusMsg({
          type: "error",
          text: data.error || "Uji koneksi gagal.",
        });
      }
    } finally {
      setScriptBusy(false);
    }
  };

  const handleSyncPending = async () => {
    if (!teacherToken) return;
    setScriptBusy(true);
    setScriptStatusMsg(null);
    try {
      const res = await fetch("/api/teacher/sync-pending", {
        method: "POST",
        headers: { Authorization: `Bearer ${teacherToken}` },
      });
      const data = await res.json();
      await onRefreshResults();
      await loadTeacherConfig(teacherToken);
      if (data.ok) {
        setScriptStatusMsg({
          type: "success",
          text: `Sinkronisasi selesai: ${data.syncedCount} data berhasil dikirim ke Google Spreadsheet.`,
        });
      } else {
        setScriptStatusMsg({
          type: "error",
          text: data.error || `Tersinkron ${data.syncedCount}, gagal ${data.failedCount}.`,
        });
      }
    } finally {
      setScriptBusy(false);
    }
  };

  const handlePullFromAppsScript = async () => {
    if (!teacherToken) return;
    setScriptBusy(true);
    setScriptStatusMsg(null);
    try {
      const res = await fetch("/api/teacher/pull-apps-script", {
        method: "POST",
        headers: { Authorization: `Bearer ${teacherToken}` },
      });
      const data = await res.json();
      if (!data.ok) {
        setScriptStatusMsg({
          type: "error",
          text: data.error || "Gagal mengambil riwayat dari Apps Script.",
        });
        return;
      }
      await onRefreshResults();
      setScriptStatusMsg({
        type: "success",
        text: `Berhasil membaca ${data.importedCount} catatan dari Google Spreadsheet (total ${data.totalRecords} sesi).`,
      });
    } finally {
      setScriptBusy(false);
    }
  };

  const handleCopyTemplate = async () => {
    try {
      await navigator.clipboard.writeText(APPS_SCRIPT_TEMPLATE);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2500);
    } catch {
      setCopiedCode(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setGoogleBusy(true);
    setGoogleStatusMsg(null);
    try {
      const { user, accessToken } = await signInTeacherWithGoogle();
      setGoogleUser(user);
      setGoogleToken(accessToken);

      const driveCheck = await checkDriveAndSheetsAccess(accessToken);
      if (driveCheck.ok) {
        setGoogleStatusMsg({ type: "success", text: driveCheck.message });
      } else {
        setGoogleStatusMsg({ type: "error", text: driveCheck.message });
      }
    } catch (err) {
      setGoogleStatusMsg({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : "Login Google dibatalkan atau gagal.",
      });
    } finally {
      setGoogleBusy(false);
    }
  };

  const handleConfirmWriteToGoogleSheets = async () => {
    if (!googleToken) return;
    setShowWriteConfirm(false);
    setGoogleBusy(true);
    setGoogleStatusMsg(null);
    try {
      const sheet = await createOrGetSpreadsheet(googleToken, spreadsheetId);
      setSpreadsheetId(sheet.spreadsheetId);
      setCreatedSheetUrl(sheet.spreadsheetUrl);

      if (teacherToken) {
        await fetch("/api/teacher/config", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${teacherToken}`,
          },
          body: JSON.stringify({
            spreadsheetId: sheet.spreadsheetId,
            spreadsheetName: sheet.title,
          }),
        });
      }

      const writeRes = await writeResultsToGoogleSheet(
        googleToken,
        sheet.spreadsheetId,
        results
      );

      if (teacherToken && results.length > 0) {
        await fetch("/api/teacher/mark-synced", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${teacherToken}`,
          },
          body: JSON.stringify({ sessionIds: results.map((r) => r.sessionId) }),
        });
        await onRefreshResults();
      }

      setGoogleStatusMsg({
        type: "success",
        text: `Berhasil menulis ${writeRes.appendedCount} data baru ke "${sheet.title}" (${writeRes.skippedDuplicates} duplikat dilewati).`,
      });
    } catch (err) {
      setGoogleStatusMsg({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : "Gagal menulis ke Google Sheets.",
      });
    } finally {
      setGoogleBusy(false);
    }
  };

  // Locked View (Passcode Login or First-Run Setup)
  if (!teacherToken) {
    return (
      <div className="max-w-lg mx-auto py-6">
        <div className="mc-block p-6 sm:p-8 bg-[#FFFDF8] space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#8C5A32] border-2 border-[#2E2720] flex items-center justify-center text-white shrink-0">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#5A5348]">
                Area Terproteksi Server
              </p>
              <h1 className="font-pixel text-xl text-[#1E1B16]">
                Panel Guru &amp; Google Drive
              </h1>
            </div>
          </div>

          {authStatus?.bootstrapAllowed ? (
            <form onSubmit={handleBootstrapPasscode} className="space-y-4">
              <div className="p-3.5 bg-[#FEF3C7] border-2 border-[#D99B16] text-xs sm:text-sm text-[#1E1B16]">
                <strong>Pengaturan Awal Sandi Guru:</strong> Variabel{" "}
                <code className="font-mono-num font-bold">TEACHER_PASSCODE</code> belum
                diisi di server. Buat kode sandi guru terenkripsi pertama Anda sekarang
                (atau atur langsung di Environment Variables saat deploy Vercel).
              </div>

              <div>
                <label
                  htmlFor="bootstrap-pass"
                  className="block text-sm font-bold text-[#1E1B16] mb-1.5"
                >
                  Buat Kode Sandi Guru Baru
                </label>
                <input
                  id="bootstrap-pass"
                  type="password"
                  value={passcodeInput}
                  onChange={(e) => setPasscodeInput(e.target.value)}
                  placeholder="Minimal 4 karakter..."
                  className="w-full px-3.5 py-2.5 bg-white border-2 border-[#2E2720] text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="bootstrap-pass-confirm"
                  className="block text-sm font-bold text-[#1E1B16] mb-1.5"
                >
                  Ulangi Kode Sandi Guru
                </label>
                <input
                  id="bootstrap-pass-confirm"
                  type="password"
                  value={confirmPasscodeInput}
                  onChange={(e) => setConfirmPasscodeInput(e.target.value)}
                  placeholder="Ketik ulang kode sandi..."
                  className="w-full px-3.5 py-2.5 bg-white border-2 border-[#2E2720] text-sm"
                />
              </div>

              {authError && (
                <div className="p-3 bg-[#FEE2E2] border-2 border-[#C83232] text-xs font-bold text-[#8E1F1F]">
                  {authError}
                </div>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="mc-btn mc-btn-emerald w-full py-3 text-sm"
              >
                <KeyRound className="w-4 h-4" />
                <span>{authLoading ? "Menyimpan..." : "Simpan & Buka Panel Guru"}</span>
              </button>
            </form>
          ) : (
            <form onSubmit={handleTeacherLogin} className="space-y-4">
              <p className="text-sm text-[#4A4338] leading-relaxed">
                Masukkan kode sandi guru untuk mengatur Google Apps Script 24 jam,
                menguji koneksi spreadsheet, dan menyinkronkan data nilai siswa. Siswa
                tidak memerlukan kode sandi ini untuk mengerjakan ujian.
              </p>

              <div>
                <label
                  htmlFor="teacher-pass-login"
                  className="block text-sm font-bold text-[#1E1B16] mb-1.5"
                >
                  Kode Sandi Guru
                </label>
                <input
                  id="teacher-pass-login"
                  type="password"
                  value={passcodeInput}
                  onChange={(e) => setPasscodeInput(e.target.value)}
                  placeholder="Masukkan kode sandi guru..."
                  className="w-full px-3.5 py-2.5 bg-white border-2 border-[#2E2720] text-sm"
                />
              </div>

              {authError && (
                <div className="p-3 bg-[#FEE2E2] border-2 border-[#C83232] text-xs font-bold text-[#8E1F1F]">
                  {authError}
                </div>
              )}

              <button
                type="submit"
                disabled={authLoading}
                className="mc-btn mc-btn-emerald w-full py-3 text-sm"
              >
                <KeyRound className="w-4 h-4" />
                <span>{authLoading ? "Memeriksa..." : "Buka Panel Guru"}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-pixel text-2xl sm:text-3xl text-[#1E1B16]">
            Panel Guru &amp; Google Drive
          </h1>
          <p className="text-sm text-[#5A5348]">
            Penyimpanan server:{" "}
            <strong className="font-mono-num">{storageMode}</strong> · Data tertunda:{" "}
            <strong className="font-mono-num">{pendingCount}</strong> sesi
          </p>
        </div>
        <button
          type="button"
          onClick={() => setTeacherToken(null)}
          className="mc-btn mc-btn-stone px-4 py-2 text-xs sm:text-sm"
        >
          <LogOut className="w-4 h-4" />
          <span>Kunci Panel Guru</span>
        </button>
      </div>

      {/* Tab Switcher */}
      <div className="mc-block p-3 bg-[#FFFDF8] flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => setTeacherTab("explanations")}
          className={`mc-btn px-4 py-2.5 text-xs sm:text-sm ${
            teacherTab === "explanations" ? "mc-btn-emerald" : "mc-btn-stone"
          }`}
        >
          <MapIcon className="w-4 h-4" />
          <span>
            Peta Soal &amp; Pembahasan Lengkap ({SUBJECTS.reduce((sum, s) => sum + s.questions.length, 0)} Soal)
          </span>
        </button>
        <button
          type="button"
          onClick={() => setTeacherTab("sync")}
          className={`mc-btn px-4 py-2.5 text-xs sm:text-sm ${
            teacherTab === "sync" ? "mc-btn-oak" : "mc-btn-stone"
          }`}
        >
          <Server className="w-4 h-4" />
          <span>Sinkronisasi Nilai Google Sheet &amp; Drive</span>
        </button>
      </div>

      {/* TAB 1: Mapped Questions & Complete Explanations */}
      {teacherTab === "explanations" && (
        <section className="space-y-5">
          <div className="mc-block p-5 bg-[#FFFDF8] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-pixel text-lg text-[#1E1B16] flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#179E4C]" />
                  <span>Peta Pembahasan Soal — {selectedMapSubject.name}</span>
                </h2>
                <p className="text-xs text-[#5A5348]">
                  Pilih mata pelajaran, filter per bab, atau klik nomor pada peta di bawah untuk melihat kunci jawaban dan pembahasan lengkapnya.
                </p>
              </div>
              {focusedQuestionNum !== null && (
                <button
                  type="button"
                  onClick={() => setFocusedQuestionNum(null)}
                  className="mc-btn mc-btn-gold px-3 py-1.5 text-xs"
                >
                  Tampilkan Semua Soal ({selectedMapSubject.questions.length})
                </button>
              )}
            </div>

            {/* 10 Subjects Selector */}
            <div className="flex flex-wrap gap-2">
              {SUBJECTS.map((subj) => {
                const active = subj.id === selectedMapSubject.id;
                return (
                  <button
                    key={subj.id}
                    type="button"
                    onClick={() => {
                      setMapSubjectId(subj.id);
                      setMapBabFilter("ALL");
                      setFocusedQuestionNum(null);
                    }}
                    className={`mc-btn px-3 py-1.5 text-xs ${
                      active ? "mc-btn-emerald" : "mc-btn-stone"
                    }`}
                  >
                    {subj.shortName}
                  </button>
                );
              })}
            </div>

            {/* Bab Filter + Search */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="bab-filter"
                  className="block text-xs font-bold text-[#1E1B16] mb-1"
                >
                  Filter Bab Materi
                </label>
                <select
                  id="bab-filter"
                  value={mapBabFilter}
                  onChange={(e) => {
                    setMapBabFilter(e.target.value);
                    setFocusedQuestionNum(null);
                  }}
                  className="w-full px-3 py-2 bg-white border-2 border-[#2E2720] text-xs sm:text-sm font-medium"
                >
                  <option value="ALL">Semua Bab (30 Soal)</option>
                  {availableBabs.map((bab) => (
                    <option key={bab} value={bab}>
                      {bab}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="search-pembahasan"
                  className="block text-xs font-bold text-[#1E1B16] mb-1"
                >
                  Cari Nomor / Kata Kunci / Pembahasan
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-[#5A5348] absolute left-3 top-2.5" />
                  <input
                    id="search-pembahasan"
                    type="text"
                    value={mapSearch}
                    onChange={(e) => {
                      setMapSearch(e.target.value);
                      setFocusedQuestionNum(null);
                    }}
                    placeholder="Contoh: 12, BPUPKI, luas persegi..."
                    className="w-full pl-9 pr-3 py-2 bg-white border-2 border-[#2E2720] text-xs sm:text-sm"
                  />
                </div>
              </div>
            </div>

            {/* Visual 1-30 Question Map Grid */}
            <div className="p-3.5 bg-[#F3EFE4] border-2 border-[#2E2720] space-y-2.5">
              <p className="text-xs font-bold text-[#1E1B16]">
                Peta Pemetaan Nomor Soal (Klik nomor untuk fokus 1 soal):
              </p>
              <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
                {selectedMapSubject.questions.map((q) => {
                  const exp = getExplanation(selectedMapSubject.id, q.number);
                  const babShort = exp.bab.split("·")[0].trim();
                  const isFocused = focusedQuestionNum === q.number;
                  const matchesBab = mapBabFilter === "ALL" || exp.bab === mapBabFilter;
                  return (
                    <button
                      key={q.number}
                      type="button"
                      onClick={() =>
                        setFocusedQuestionNum(isFocused ? null : q.number)
                      }
                      className={`p-1.5 border-2 text-center transition-colors cursor-pointer ${
                        isFocused
                          ? "bg-[#D99B16] text-[#1E1B16] border-[#1E1B16] shadow-[2px_2px_0_#1E1B16]"
                          : matchesBab
                          ? "bg-[#FFFDF8] text-[#1E1B16] border-[#2E2720] hover:bg-[#E9F7EE]"
                          : "bg-[#E5E0D3] text-[#7A7164] border-[#ACA496] opacity-60"
                      }`}
                    >
                      <span className="block font-mono-num text-xs font-bold">
                        #{q.number}
                      </span>
                      <span className="block text-[10px] font-semibold truncate">
                        {babShort}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mapped Question + Explanation Cards */}
          <div className="space-y-4">
            {filteredQuestions.map((q) => {
              const exp = getExplanation(selectedMapSubject.id, q.number);
              return (
                <article
                  key={q.number}
                  className="mc-block p-5 bg-[#FFFDF8] space-y-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b-2 border-[#E5E0D3]">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-1 bg-[#1E1B16] text-[#FDE68A] font-mono-num text-xs font-bold">
                        Soal #{q.number}
                      </span>
                      <span className="px-2.5 py-1 bg-[#F7EEDF] border border-[#5C3A1E] text-xs font-bold text-[#5C3A1E]">
                        {exp.bab}
                      </span>
                    </div>
                    <span className="px-2.5 py-1 bg-[#E9F7EE] border border-[#179E4C] text-xs font-bold text-[#0F6E34] font-mono-num">
                      Kunci: {q.correctKey}
                    </span>
                  </div>

                  {q.passageText && (
                    <div className="p-3 bg-[#F3EFE4] border-2 border-[#2E2720] text-xs text-[#3F3A32] leading-relaxed">
                      <strong className="block text-[#5C3A1E] mb-1">
                        {q.passageTitle || "Teks Bacaan"}:
                      </strong>
                      {q.passageText}
                    </div>
                  )}

                  <p className="text-sm sm:text-base font-semibold text-[#1E1B16] leading-relaxed whitespace-pre-line">
                    {q.question}
                  </p>

                  <QuestionVisualAid
                    subjectId={selectedMapSubject.id}
                    questionNumber={q.number}
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt) => {
                      const isCorrect = opt.key === q.correctKey;
                      return (
                        <div
                          key={opt.key}
                          className={`p-2.5 border-2 text-xs sm:text-sm flex items-start gap-2 ${
                            isCorrect
                              ? "bg-[#E9F7EE] border-[#179E4C] font-bold text-[#0F6E34]"
                              : "bg-[#F3EFE4] border-[#2E2720] text-[#3F3A32]"
                          }`}
                        >
                          <span className="font-mono-num shrink-0">{opt.key}.</span>
                          <span className="flex-1">{opt.text}</span>
                          {isCorrect && (
                            <CheckCircle2 className="w-4 h-4 text-[#179E4C] shrink-0 mt-0.5" />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="p-3.5 bg-[#FEF3C7] border-2 border-[#D99B16] text-xs sm:text-sm text-[#1E1B16] leading-relaxed">
                    <strong className="block text-[#92400E] mb-0.5">
                      Pembahasan Lengkap:
                    </strong>
                    {exp.pembahasan}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* TAB 2: Sync Settings */}
      {teacherTab === "sync" && (
        <div className="space-y-6">
          {/* Section 1: 24/7 Google Apps Script Integration */}
          <section className="mc-block p-6 bg-[#FFFDF8] space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <h2 className="font-pixel text-lg text-[#1E1B16] flex items-center gap-2">
              <Server className="w-5 h-5 text-[#179E4C]" />
              <span>Simpan Otomatis 24 Jam via Google Apps Script</span>
            </h2>
            <p className="text-sm text-[#4A4338] max-w-3xl">
              Dengan Web App Google Apps Script (<code className="font-mono-num">APPS_SCRIPT_URL</code>),
              setiap jawaban siswa langsung tertulis otomatis ke tab <strong>Rekap Nilai</strong> dan{" "}
              <strong>Detail Jawaban</strong> di Google Spreadsheet Anda 24 jam penuh walaupun Anda
              sedang offline dan tanpa perlu login siswa.
            </p>
          </div>
          {envAppsScriptActive && (
            <span className="text-xs font-bold text-[#179E4C]">
              Aktif via Env APPS_SCRIPT_URL
            </span>
          )}
        </div>

        <div className="space-y-3">
          <label
            htmlFor="apps-script-url"
            className="block text-sm font-bold text-[#1E1B16]"
          >
            Web App URL Google Apps Script (/exec)
          </label>
          <input
            id="apps-script-url"
            type="url"
            value={appsScriptUrl}
            onChange={(e) => setAppsScriptUrl(e.target.value)}
            placeholder="https://script.google.com/macros/s/AKfycb.../exec"
            className="w-full px-3.5 py-2.5 bg-white border-2 border-[#2E2720] text-sm font-mono-num"
          />

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleSaveAppsScriptConfig}
              disabled={scriptBusy}
              className="mc-btn mc-btn-oak px-4 py-2 text-xs sm:text-sm"
            >
              Simpan URL
            </button>
            <button
              type="button"
              onClick={handleTestAppsScript}
              disabled={scriptBusy}
              className="mc-btn mc-btn-emerald px-4 py-2 text-xs sm:text-sm"
            >
              <Wifi className="w-4 h-4" />
              <span>Uji Koneksi</span>
            </button>
            <button
              type="button"
              onClick={handleSyncPending}
              disabled={scriptBusy}
              className="mc-btn mc-btn-gold px-4 py-2 text-xs sm:text-sm"
            >
              <CloudUpload className="w-4 h-4" />
              <span>Sinkronkan Data Tertunda ({pendingCount})</span>
            </button>
            <button
              type="button"
              onClick={handlePullFromAppsScript}
              disabled={scriptBusy}
              className="mc-btn mc-btn-stone px-4 py-2 text-xs sm:text-sm"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Tarik Riwayat Spreadsheet</span>
            </button>
          </div>

          {scriptStatusMsg && (
            <div
              className={`p-3.5 border-2 text-xs sm:text-sm font-semibold flex items-start gap-2.5 ${
                scriptStatusMsg.type === "success"
                  ? "bg-[#E9F7EE] border-[#179E4C] text-[#0F6E34]"
                  : "bg-[#FEE2E2] border-[#C83232] text-[#8E1F1F]"
              }`}
            >
              {scriptStatusMsg.type === "success" ? (
                <CheckCircle2 className="w-5 h-5 shrink-0" />
              ) : (
                <ShieldAlert className="w-5 h-5 shrink-0" />
              )}
              <span>{scriptStatusMsg.text}</span>
            </div>
          )}
        </div>

        {/* Copyable Apps Script Code Template */}
        <div className="p-4 bg-[#F3EFE4] border-2 border-[#2E2720] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-bold text-sm text-[#1E1B16]">
                Template Kode Google Apps Script (Anti-Duplikat · Rekap Nilai &amp; Detail Jawaban)
              </h3>
              <p className="text-xs text-[#5A5348]">
                Salin kode ini ke Ekstensi &rarr; Apps Script di Google Spreadsheet Anda, lalu Deploy sebagai Web App (Who has access: Anyone).
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopyTemplate}
              className="mc-btn mc-btn-emerald px-3.5 py-2 text-xs"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>{copiedCode ? "Tersalin!" : "Salin Kode Script"}</span>
            </button>
          </div>
          <pre className="p-3 bg-[#1E1B16] text-[#F3EFE4] text-xs font-mono-num overflow-x-auto max-h-64 border-2 border-[#2E2720]">
            {APPS_SCRIPT_TEMPLATE}
          </pre>
        </div>
      </section>

      {/* Section 2: Google Account Teacher Connection (OAuth) */}
      <section className="mc-block p-6 bg-[#FFFDF8] space-y-5">
        <div className="space-y-1">
          <h2 className="font-pixel text-lg text-[#1E1B16]">
            Koneksi Langsung Akun Google Guru (Google Drive &amp; Sheets)
          </h2>
          <p className="text-sm text-[#4A4338] max-w-3xl">
            Opsional untuk guru: hubungkan akun Google Anda untuk membuat Spreadsheet
            baru otomatis atau menulis rekap nilai langsung dari browser dengan
            konfirmasi sebelum menulis data.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {!googleToken ? (
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={googleBusy}
              className="gsi-material-button"
            >
              <div className="gsi-material-button-content-wrapper">
                <div className="gsi-material-button-icon">
                  <svg
                    version="1.1"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 48 48"
                    style={{ display: "block" }}
                  >
                    <path
                      fill="#EA4335"
                      d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                    />
                    <path
                      fill="#4285F4"
                      d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                    />
                    <path
                      fill="#34A853"
                      d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                    />
                  </svg>
                </div>
                <span className="gsi-material-button-contents">
                  {googleBusy ? "Menghubungkan..." : "Sign in with Google"}
                </span>
              </div>
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              <div className="px-3.5 py-2 bg-[#E9F7EE] border-2 border-[#179E4C] text-xs font-bold text-[#0F6E34]">
                Terhubung sebagai {googleUser?.email || googleUser?.displayName || "Akun Google Guru"}
              </div>
              <button
                type="button"
                onClick={async () => {
                  await signOutTeacherGoogle();
                  setGoogleUser(null);
                  setGoogleToken(null);
                  setGoogleStatusMsg(null);
                }}
                className="mc-btn mc-btn-stone px-3 py-2 text-xs"
              >
                Putuskan Akun Google
              </button>
            </div>
          )}
        </div>

        {googleToken && (
          <div className="p-4 bg-[#F3EFE4] border-2 border-[#2E2720] space-y-3">
            <div>
              <label
                htmlFor="spreadsheet-id-input"
                className="block text-xs font-bold text-[#1E1B16] mb-1"
              >
                ID Google Spreadsheet (Kosongkan untuk membuat Spreadsheet baru otomatis)
              </label>
              <input
                id="spreadsheet-id-input"
                type="text"
                value={spreadsheetId}
                onChange={(e) => setSpreadsheetId(e.target.value)}
                placeholder="Contoh: 1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms"
                className="w-full px-3 py-2 bg-white border-2 border-[#2E2720] text-sm font-mono-num"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                disabled={googleBusy}
                onClick={() => setShowWriteConfirm(true)}
                className="mc-btn mc-btn-emerald px-4 py-2.5 text-xs sm:text-sm"
              >
                <CloudUpload className="w-4 h-4" />
                <span>
                  {googleBusy
                    ? "Menulis ke Google Sheets..."
                    : `Tulis ${results.length} Data Nilai ke Google Sheets`}
                </span>
              </button>

              {createdSheetUrl && (
                <a
                  href={createdSheetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-[#179E4C] underline"
                >
                  Buka Spreadsheet di Tab Baru
                </a>
              )}
            </div>
          </div>
        )}

        {googleStatusMsg && (
          <div
            className={`p-3.5 border-2 text-xs sm:text-sm font-semibold flex items-start gap-2.5 ${
              googleStatusMsg.type === "success"
                ? "bg-[#E9F7EE] border-[#179E4C] text-[#0F6E34]"
                : "bg-[#FEE2E2] border-[#C83232] text-[#8E1F1F]"
            }`}
          >
            {googleStatusMsg.type === "success" ? (
              <CheckCircle2 className="w-5 h-5 shrink-0" />
            ) : (
              <ShieldAlert className="w-5 h-5 shrink-0" />
            )}
            <span>{googleStatusMsg.text}</span>
          </div>
        )}
      </section>
        </div>
      )}

      {/* Mandatory Confirmation Dialog before mutating/writing to Google Sheets */}
      {showWriteConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E1B16]/80"
          role="dialog"
          aria-modal="true"
        >
          <div className="mc-block w-full max-w-md bg-[#FFFDF8] p-6 space-y-4">
            <h3 className="font-pixel text-base text-[#1E1B16]">
              Konfirmasi Tulis ke Google Sheets
            </h3>
            <p className="text-sm text-[#4A4338] leading-relaxed">
              Aplikasi akan menulis atau menambahkan hingga{" "}
              <strong className="font-mono-num">{results.length} sesi nilai siswa</strong>{" "}
              ke Google Spreadsheet{" "}
              <strong>
                {spreadsheetId.trim()
                  ? `(ID: ${spreadsheetId.trim()})`
                  : '"Mau Pintar - Rekap SAS Kelas 5 SD" (akan dibuat baru di Google Drive Anda)'}
              </strong>
              . Data dengan ID Sesi yang sama otomatis dilewati agar tidak ganda.
            </p>
            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowWriteConfirm(false)}
                className="mc-btn mc-btn-stone px-4 py-2 text-xs sm:text-sm"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleConfirmWriteToGoogleSheets}
                className="mc-btn mc-btn-emerald px-4 py-2 text-xs sm:text-sm"
              >
                Ya, Tulis ke Google Sheets
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
