import { useCallback, useEffect, useState } from "react";
import { SUBJECTS, type ExamSubject, type OptionKey } from "./data/questionBank";
import { WelcomeModal } from "./components/WelcomeModal";
import { VoiceGuideBanner } from "./components/VoiceGuideBanner";
import { SubjectGrid } from "./components/SubjectGrid";
import { HonestyPledgeModal } from "./components/HonestyPledgeModal";
import { ExamView } from "./components/ExamView";
import { ResultView } from "./components/ResultView";
import { AnalyticsView } from "./components/AnalyticsView";
import { TeacherPanelView } from "./components/TeacherPanelView";
import { StudyMaterialView } from "./components/StudyMaterialView";
import { PrintMaterialModal } from "./components/PrintMaterialModal";
import {
  autoDownloadScoreCard,
  generateScoreCardBlob,
  preloadScoreCardAssets,
  shareScoreCardImage,
  type ScoreCardFormat,
} from "./utils/scoreImageGenerator";
import {
  playBlockClick,
  playEmeraldChime,
  playLevelUp,
  playRedstoneAlert,
  speakText,
  stopSpeaking,
  type VoiceSettings,
} from "./utils/soundEngine";
import type {
  ActivePage,
  ExamMode,
  ExamResultRecord,
  HonestyStatus,
  QuestionDetailRecord,
  ReadinessStatus,
  SessionQuestion,
} from "./types/exam";

const LOCAL_RESULTS_KEY = "mau_pintar_local_results_v1";

function loadLocalResults(): ExamResultRecord[] {
  try {
    const raw = localStorage.getItem(LOCAL_RESULTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveLocalResult(rec: ExamResultRecord) {
  try {
    const existing = loadLocalResults();
    const merged = [rec, ...existing.filter((r) => r.sessionId !== rec.sessionId)].slice(
      0,
      100
    );
    localStorage.setItem(LOCAL_RESULTS_KEY, JSON.stringify(merged));
  } catch {
    // Ignore storage errors
  }
}

export default function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [activePage, setActivePage] = useState<ActivePage>("home");
  const [selectedMode, setSelectedMode] = useState<ExamMode>("simulasi");
  const [studentName, setStudentName] = useState("");
  const [studentClass, setStudentClass] = useState("5A");

  // Pledge modal & active exam state
  const [pledgeSubject, setPledgeSubject] = useState<ExamSubject | null>(null);
  const [activeExam, setActiveExam] = useState<{
    subject: ExamSubject;
    mode: ExamMode;
    studentName: string;
    studentClass: string;
  } | null>(null);
  const [latestResult, setLatestResult] = useState<ExamResultRecord | null>(null);
  const [materialSubjectId, setMaterialSubjectId] = useState<string>(SUBJECTS[0].id);
  const [showPrintModal, setShowPrintModal] = useState(false);
  const [scoreCardBackup, setScoreCardBackup] = useState<{
    dataUrl: string;
    filename: string;
    sealCode: string;
  } | null>(null);

  // Results state for Analytics & Teacher Panel
  const [results, setResults] = useState<ExamResultRecord[]>(() => loadLocalResults());
  const [resultsLoading, setResultsLoading] = useState(false);

  // Voice & SFX state — ON by default when entering web
  const [voiceSettings, setVoiceSettings] = useState<VoiceSettings>({
    voiceEnabled: true,
    autoDubbing: true,
    speed: "normal",
    sfxMuted: false,
  });
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentScript, setCurrentScript] = useState(
    "Halo juara kelas lima! Apakah kamu sudah siap menjadi juara di kelasmu? Silakan isi Nama Lengkap, Kelas, lalu pilih mata pelajaran."
  );
  const [lastSpeechLang, setLastSpeechLang] = useState<"id-ID" | "en-US">("id-ID");

  const runSpeak = useCallback(
    (text: string, lang: "id-ID" | "en-US" = "id-ID", force = false) => {
      setCurrentScript(text);
      setLastSpeechLang(lang);
      if (!force && !voiceSettings.voiceEnabled) return;
      speakText(text, {
        lang,
        speed: voiceSettings.speed,
        onStart: () => setIsSpeaking(true),
        onEnd: () => setIsSpeaking(false),
      });
    },
    [voiceSettings.speed, voiceSettings.voiceEnabled]
  );

  const fetchResults = useCallback(async (refreshRemote = false) => {
    setResultsLoading(true);
    const local = loadLocalResults();
    try {
      const res = await fetch(`/api/results${refreshRemote ? "?refresh=1" : ""}`);
      const contentType = res.headers.get("content-type") || "";
      if (res.ok && contentType.includes("application/json")) {
        const data = await res.json();
        if (data.ok && Array.isArray(data.results)) {
          const map = new Map<string, ExamResultRecord>();
          for (const r of [...data.results, ...local]) {
            if (!map.has(r.sessionId)) map.set(r.sessionId, r);
          }
          setResults(
            Array.from(map.values()).sort(
              (a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
            )
          );
          return;
        }
      }
      setResults(local);
    } catch {
      setResults(local);
    } finally {
      setResultsLoading(false);
    }
  }, []);

  useEffect(() => {
    preloadScoreCardAssets();
    fetchResults(false);
  }, [fetchResults]);

  // Auto-play welcome voice guide right when entering the web
  useEffect(() => {
    if (!showWelcome || !voiceSettings.voiceEnabled) return;
    const welcomeSpeech =
      "Selamat datang di Mau Pintar Bimbingan Belajar! Apakah kamu sudah siap menjadi juara di kelasmu? Klik tombol Iya, Saya Siap Jadi Juara untuk mulai belajar.";

    let started = false;
    const trySpeakWelcome = () => {
      if (started) return;
      speakText(welcomeSpeech, {
        lang: "id-ID",
        speed: "normal",
        onStart: () => {
          started = true;
          setIsSpeaking(true);
        },
        onEnd: () => setIsSpeaking(false),
      });
    };

    trySpeakWelcome();

    const unlockOnGesture = () => {
      if (!started && showWelcome) {
        trySpeakWelcome();
      }
      window.removeEventListener("pointerdown", unlockOnGesture);
      window.removeEventListener("keydown", unlockOnGesture);
    };

    window.addEventListener("pointerdown", unlockOnGesture, { once: true });
    window.addEventListener("keydown", unlockOnGesture, { once: true });
    return () => {
      window.removeEventListener("pointerdown", unlockOnGesture);
      window.removeEventListener("keydown", unlockOnGesture);
    };
  }, [showWelcome, voiceSettings.voiceEnabled]);

  // Welcome actions
  const handleStartWithVoice = () => {
    setShowWelcome(false);
    setVoiceSettings((prev) => ({
      ...prev,
      voiceEnabled: true,
      autoDubbing: true,
      sfxMuted: false,
    }));
    playEmeraldChime(false);
    const intro =
      "Halo juara kelas lima! Selamat datang di Mau Pintar Bimbingan Belajar. Langkah pertama, silakan isi Nama Lengkap dan Kelas kamu, lalu pilih mata pelajaran yang ingin kamu kerjakan.";
    setCurrentScript(intro);
    setLastSpeechLang("id-ID");
    speakText(intro, {
      lang: "id-ID",
      speed: voiceSettings.speed,
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
    });
  };

  const handleStartSilent = () => {
    setShowWelcome(false);
    setVoiceSettings((prev) => ({
      ...prev,
      voiceEnabled: false,
      sfxMuted: true,
    }));
    stopSpeaking();
  };

  // Selecting a subject opens Honesty Pledge Modal
  const handleSelectSubject = (subject: ExamSubject) => {
    playBlockClick(voiceSettings.sfxMuted);
    setPledgeSubject(subject);
    const msg = `Kamu memilih mata pelajaran ${subject.name}. Sebelum soal terbuka, pastikan Nama Lengkap dan Kelas sudah terisi, lalu centang ketiga ikrar kejujuran dengan sungguh-sungguh.`;
    if (voiceSettings.voiceEnabled) {
      runSpeak(msg, "id-ID");
    } else {
      setCurrentScript(msg);
    }
  };

  // Starting the exam after pledge confirmation
  const handleConfirmStartExam = async (payload: {
    studentName: string;
    studentClass: string;
    mode: ExamMode;
    useFullscreen: boolean;
  }) => {
    if (!pledgeSubject) return;
    playEmeraldChime(voiceSettings.sfxMuted);
    setStudentName(payload.studentName);
    setStudentClass(payload.studentClass);
    setSelectedMode(payload.mode);

    if (payload.useFullscreen && document.documentElement.requestFullscreen) {
      try {
        await document.documentElement.requestFullscreen();
      } catch {
        // Ignore if browser/iframe restricts fullscreen
      }
    }

    setActiveExam({
      subject: pledgeSubject,
      mode: payload.mode,
      studentName: payload.studentName,
      studentClass: payload.studentClass,
    });
    setPledgeSubject(null);
    setActivePage("exam");
  };

  // Submitting completed exam
  const handleSubmitExam = async (payload: {
    sessionId: string;
    sessionQuestions: SessionQuestion[];
    answers: Record<number, { originalKey: OptionKey; displayLetter: OptionKey }>;
    durationSeconds: number;
    focusViolations: number;
    copyShortcutViolations: number;
  }) => {
    if (!activeExam) return;

    const details: QuestionDetailRecord[] = payload.sessionQuestions.map((sq, idx) => {
      const chosen = payload.answers[idx];
      const isCorrect = chosen ? chosen.originalKey === sq.correctKey : false;
      return {
        questionNumber: sq.originalNumber,
        selectedOriginalKey: chosen ? chosen.originalKey : null,
        selectedDisplayLetter: chosen ? chosen.displayLetter : null,
        correctKey: sq.correctKey,
        isCorrect,
        isPassageQuestion: Boolean(sq.passageText),
        questionSnippet: sq.question.slice(0, 110),
      };
    });

    const sessionId = payload.sessionId;
    const submittedAt = new Date().toISOString();

    // 1. Compute score & attemptNumber immediately so auto-download triggers inside the user's tap gesture!
    const totalQuestions = details.length;
    const correctCount = details.filter((d) => d.isCorrect).length;
    const unansweredCount = details.filter((d) => !d.selectedOriginalKey).length;
    const wrongCount = totalQuestions - correctCount;
    const score = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
    const totalViolations = payload.focusViolations + payload.copyShortcutViolations;
    const honestyStatus: HonestyStatus =
      totalViolations <= 0
        ? "Jujur Penuh"
        : totalViolations <= 2
        ? "Perlu Perhatian"
        : "Pelanggaran Fokus";

    const normalizedStudent = activeExam.studentName.trim().toLowerCase();
    const knownAttempts = new Set<string>();
    for (const r of [...results, ...loadLocalResults()]) {
      if (
        r.studentName.trim().toLowerCase() === normalizedStudent &&
        r.subjectId === activeExam.subject.id &&
        r.sessionId !== sessionId
      ) {
        knownAttempts.add(r.sessionId);
      }
    }
    const attemptNumber = knownAttempts.size + 1;

    const kkmPassed = score >= 75;
    const readinessStatus: ReadinessStatus =
      score >= 75 && honestyStatus !== "Pelanggaran Fokus"
        ? "Siap Ujian Besok"
        : "Harus Belajar Lagi";
    const readinessNote =
      readinessStatus === "Siap Ujian Besok"
        ? `Nilai ${score} melampaui KKM 75 dengan status ${honestyStatus}. Kamu sudah siap menghadapi ujian besok!`
        : !kkmPassed
        ? `Nilai ${score} belum mencapai target KKM 75. Ayo pelajari kembali modul materi per bab dan ulangi latihan!`
        : "Nilai sudah tuntas, namun terdeteksi terlalu sering meninggalkan layar ujian. Ulangi latihan dengan fokus penuh agar benar-benar siap!";

    const passageQs = details.filter((d) => d.isPassageQuestion);
    const passageCorrect = passageQs.filter((d) => d.isCorrect).length;
    const passageTotal = passageQs.length;
    const passageAccuracyPct =
      passageTotal > 0 ? Math.round((passageCorrect / passageTotal) * 100) : 100;
    const answerSummary = details
      .map(
        (d) =>
          `${d.questionNumber}:${d.selectedDisplayLetter || "-"}${d.isCorrect ? "✓" : "✗"}`
      )
      .join(" | ");

    const clientRecord: ExamResultRecord = {
      sessionId,
      submittedAt,
      studentName: activeExam.studentName,
      studentClass: activeExam.studentClass,
      subjectId: activeExam.subject.id,
      subjectName: activeExam.subject.name,
      mode: activeExam.mode,
      attemptNumber,
      totalQuestions,
      correctCount,
      wrongCount,
      unansweredCount,
      score,
      durationSeconds: payload.durationSeconds,
      focusViolations: payload.focusViolations,
      copyShortcutViolations: payload.copyShortcutViolations,
      totalViolations,
      honestyStatus,
      answerSummary,
      details,
      analysis: {
        kkmTarget: 75,
        kkmPassed,
        kkmLabel: kkmPassed ? "Tuntas KKM 75" : "Belum Tuntas KKM 75",
        readinessStatus,
        readinessNote,
        passageCorrect,
        passageTotal,
        passageAccuracyPct,
        readingComprehensionNote:
          passageTotal > 0
            ? `Pemahaman bacaan: benar ${passageCorrect} dari ${passageTotal} soal bacaan.`
            : "Semua soal berbentuk pemahaman konsep.",
        honestyNote:
          totalViolations === 0
            ? "Mengerjakan dengan fokus penuh tanpa pelanggaran."
            : `Tercatat ${totalViolations} kali pelanggaran fokus/pintasan selama ujian.`,
        wrongQuestionNumbers: details
          .filter((d) => !d.isCorrect)
          .map((d) => d.questionNumber),
      },
      syncStatus: "pending",
      syncMessage: "Menyinkronkan ke Google Spreadsheet Guru & backup foto PNG otomatis...",
    };

    // 2. Immediately generate & trigger PNG download while user gesture is still active (critical for mobile HP)
    let downloadedCard: {
      dataUrl: string;
      filename: string;
      sealCode: string;
    } | null = null;
    try {
      const card = await autoDownloadScoreCard(clientRecord, "png");
      downloadedCard = {
        dataUrl: card.dataUrl,
        filename: card.filename,
        sealCode: card.sealCode,
      };
    } catch {
      // Non-blocking fallback
    }

    saveLocalResult(clientRecord);
    setLatestResult(clientRecord);
    setScoreCardBackup(downloadedCard);
    setActiveExam(null);
    setActivePage("result");
    playLevelUp(voiceSettings.sfxMuted);

    const readinessText =
      clientRecord.analysis.readinessStatus === "Siap Ujian Besok"
        ? "Keterangan: kamu sudah siap ujian besok!"
        : "Keterangan: kamu harus belajar lagi ya!";
    const summarySpeech = `Selamat ${clientRecord.studentName}! Kamu telah menyelesaikan ujian ${clientRecord.subjectName}, percobaan ke-${clientRecord.attemptNumber}, dengan nilai ${clientRecord.score}. Jawaban benar ${clientRecord.correctCount} dari ${clientRecord.totalQuestions} soal. ${readinessText} Gambar bukti nilai berstempel resmi Mau Pintar juga sudah otomatis diunduh sebagai cadangan.`;

    if (voiceSettings.voiceEnabled) {
      runSpeak(summarySpeech, "id-ID");
    } else {
      setCurrentScript(summarySpeech);
    }

    // 3. Persist to server & sync to Google Sheets / Drive without delaying mobile download
    try {
      const res = await fetch("/api/results", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId,
          submittedAt,
          studentName: clientRecord.studentName,
          studentClass: clientRecord.studentClass,
          subjectId: clientRecord.subjectId,
          subjectName: clientRecord.subjectName,
          mode: clientRecord.mode,
          attemptNumber: clientRecord.attemptNumber,
          durationSeconds: payload.durationSeconds,
          focusViolations: payload.focusViolations,
          copyShortcutViolations: payload.copyShortcutViolations,
          details,
        }),
      });
      const contentType = res.headers.get("content-type") || "";
      if (res.ok && contentType.includes("application/json")) {
        const data = await res.json();
        if (data.ok && data.result) {
          const syncedRecord = data.result as ExamResultRecord;
          saveLocalResult(syncedRecord);
          setLatestResult(syncedRecord);
          if (syncedRecord.attemptNumber !== clientRecord.attemptNumber) {
            const updatedCard = await generateScoreCardBlob(syncedRecord, "png").catch(
              () => null
            );
            if (updatedCard) {
              setScoreCardBackup({
                dataUrl: updatedCard.dataUrl,
                filename: updatedCard.filename,
                sealCode: updatedCard.sealCode,
              });
            }
          }
        }
      }
    } catch {
      const offlineRecord: ExamResultRecord = {
        ...clientRecord,
        syncMessage: "Tersimpan Lokal & Backup Foto PNG Berstempel Resmi.",
      };
      saveLocalResult(offlineRecord);
      setLatestResult(offlineRecord);
    }

    await fetchResults(false);
  };

  const navigateTo = (page: ActivePage) => {
    if (activePage === "exam") return; // Block nav switching during active exam
    playBlockClick(voiceSettings.sfxMuted);
    stopSpeaking();
    setIsSpeaking(false);
    setActivePage(page);
    if (page === "analytics") {
      fetchResults(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {showWelcome && (
        <WelcomeModal
          onStartWithVoice={handleStartWithVoice}
          onStartSilent={handleStartSilent}
        />
      )}

      {pledgeSubject && (
        <HonestyPledgeModal
          subject={pledgeSubject}
          initialName={studentName}
          initialClass={studentClass}
          initialMode={selectedMode}
          onSpeakPledge={(text) => runSpeak(text, "id-ID", true)}
          onCancel={() => {
            playBlockClick(voiceSettings.sfxMuted);
            stopSpeaking();
            setPledgeSubject(null);
          }}
          onConfirmStart={handleConfirmStartExam}
        />
      )}

      <PrintMaterialModal
        isOpen={showPrintModal}
        onClose={() => {
          playBlockClick(voiceSettings.sfxMuted);
          setShowPrintModal(false);
        }}
        activeSubjectId={materialSubjectId}
      />

      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="bg-[#FFFDF8] border-b-2 border-[#2E2720] sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-8">
          {/* Zone 1: Brand lockup */}
          <button
            type="button"
            onClick={() => navigateTo("home")}
            className="flex items-center gap-3 text-left whitespace-nowrap shrink-0 cursor-pointer"
          >
            <img
              src="/src/assets/images/logo_mau_pintar_1795694419073.jpg"
              alt="Logo Mau Pintar"
              referrerPolicy="no-referrer"
              className="w-10 h-10 object-cover border-2 border-[#2E2720] bg-[#0F3D24] shrink-0"
            />
            <span className="font-pixel text-sm sm:text-base text-[#1E1B16] whitespace-nowrap shrink-0">
              Mau Pintar · SAS Kelas 5
            </span>
          </button>

          {/* Zone 2: Clean single-line navigation links */}
          {activePage !== "exam" && (
            <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-[#4A4338]">
              <button
                type="button"
                onClick={() => navigateTo("home")}
                className={`whitespace-nowrap shrink-0 cursor-pointer hover:text-[#1E1B16] hover:underline underline-offset-4 ${
                  activePage === "home" ? "text-[#179E4C] underline font-bold" : ""
                }`}
              >
                Beranda
              </button>
              <button
                type="button"
                onClick={() => navigateTo("materials")}
                className={`whitespace-nowrap shrink-0 cursor-pointer hover:text-[#1E1B16] hover:underline underline-offset-4 ${
                  activePage === "materials" ? "text-[#179E4C] underline font-bold" : ""
                }`}
              >
                Materi Bab
              </button>
              <button
                type="button"
                onClick={() => {
                  playBlockClick(voiceSettings.sfxMuted);
                  setShowPrintModal(true);
                }}
                className="whitespace-nowrap shrink-0 cursor-pointer hover:text-[#1E1B16] hover:underline underline-offset-4"
              >
                Print Materi
              </button>
              <button
                type="button"
                onClick={() => navigateTo("analytics")}
                className={`whitespace-nowrap shrink-0 cursor-pointer hover:text-[#1E1B16] hover:underline underline-offset-4 ${
                  activePage === "analytics" ? "text-[#179E4C] underline font-bold" : ""
                }`}
              >
                Analitik Nilai
              </button>
              <button
                type="button"
                onClick={() => navigateTo("teacher")}
                className={`whitespace-nowrap shrink-0 cursor-pointer hover:text-[#1E1B16] hover:underline underline-offset-4 ${
                  activePage === "teacher" ? "text-[#179E4C] underline font-bold" : ""
                }`}
              >
                Panel Guru
              </button>
            </nav>
          )}

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            {activePage === "exam" ? (
              <span className="text-xs font-bold text-[#C83232] whitespace-nowrap">
                Mode Ujian Terkunci
              </span>
            ) : (
              <button
                type="button"
                onClick={() => {
                  if (activePage !== "home") {
                    navigateTo("home");
                  } else {
                    const el = document.getElementById("subjects-heading");
                    el?.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="mc-btn mc-btn-emerald px-4 py-2 text-xs sm:text-sm"
              >
                Pilih Mapel
              </button>
            )}
          </div>
        </div>

        {/* Mobile Nav Row when not in exam */}
        {activePage !== "exam" && (
          <div className="flex md:hidden border-t border-[#E5E0D3] px-3 py-2 gap-3 text-xs font-semibold justify-center flex-wrap bg-[#F3EFE4]">
            <button
              type="button"
              onClick={() => navigateTo("home")}
              className={activePage === "home" ? "text-[#179E4C] font-bold underline" : "text-[#4A4338]"}
            >
              Beranda
            </button>
            <button
              type="button"
              onClick={() => navigateTo("materials")}
              className={activePage === "materials" ? "text-[#179E4C] font-bold underline" : "text-[#4A4338]"}
            >
              Materi Bab
            </button>
            <button
              type="button"
              onClick={() => {
                playBlockClick(voiceSettings.sfxMuted);
                setShowPrintModal(true);
              }}
              className="text-[#4A4338] hover:text-[#179E4C]"
            >
              Print Materi
            </button>
            <button
              type="button"
              onClick={() => navigateTo("analytics")}
              className={activePage === "analytics" ? "text-[#179E4C] font-bold underline" : "text-[#4A4338]"}
            >
              Analitik Nilai
            </button>
            <button
              type="button"
              onClick={() => navigateTo("teacher")}
              className={activePage === "teacher" ? "text-[#179E4C] font-bold underline" : "text-[#4A4338]"}
            >
              Panel Guru
            </button>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Voice Guide Banner with full controls */}
        <VoiceGuideBanner
          settings={voiceSettings}
          isSpeaking={isSpeaking}
          currentScript={currentScript}
          onPlay={() => {
            setVoiceSettings((prev) => ({ ...prev, voiceEnabled: true }));
            speakText(currentScript, {
              lang: lastSpeechLang,
              speed: voiceSettings.speed,
              onStart: () => setIsSpeaking(true),
              onEnd: () => setIsSpeaking(false),
            });
          }}
          onStop={() => {
            stopSpeaking();
            setIsSpeaking(false);
          }}
          onToggleAutoDubbing={() => {
            playBlockClick(voiceSettings.sfxMuted);
            setVoiceSettings((prev) => ({
              ...prev,
              voiceEnabled: true,
              autoDubbing: !prev.autoDubbing,
            }));
          }}
          onToggleSpeed={() => {
            playBlockClick(voiceSettings.sfxMuted);
            setVoiceSettings((prev) => ({
              ...prev,
              speed: prev.speed === "normal" ? "pelan" : "normal",
            }));
          }}
          onToggleSfxMute={() => {
            setVoiceSettings((prev) => ({
              ...prev,
              sfxMuted: !prev.sfxMuted,
            }));
          }}
        />

        {activePage === "home" && (
          <SubjectGrid
            subjects={SUBJECTS}
            selectedMode={selectedMode}
            onChangeMode={(m) => {
              playBlockClick(voiceSettings.sfxMuted);
              setSelectedMode(m);
            }}
            onSelectSubject={handleSelectSubject}
            onOpenMaterial={(subj) => {
              playBlockClick(voiceSettings.sfxMuted);
              setMaterialSubjectId(subj.id);
              navigateTo("materials");
            }}
            onOpenAllMaterials={() => {
              playBlockClick(voiceSettings.sfxMuted);
              navigateTo("materials");
            }}
            onOpenPrintMaterials={() => {
              playBlockClick(voiceSettings.sfxMuted);
              setShowPrintModal(true);
            }}
            studentName={studentName}
            studentClass={studentClass}
            onChangeStudentName={setStudentName}
            onChangeStudentClass={setStudentClass}
          />
        )}

        {activePage === "materials" && (
          <StudyMaterialView
            initialSubjectId={materialSubjectId}
            onSpeak={(text, lang) => runSpeak(text, lang, true)}
            onStartPractice={(subj) => handleSelectSubject(subj)}
            onOpenPrintMaterials={(subjId) => {
              playBlockClick(voiceSettings.sfxMuted);
              if (subjId) setMaterialSubjectId(subjId);
              setShowPrintModal(true);
            }}
            onBackHome={() => navigateTo("home")}
          />
        )}

        {activePage === "exam" && activeExam && (
          <ExamView
            subject={activeExam.subject}
            mode={activeExam.mode}
            studentName={activeExam.studentName}
            studentClass={activeExam.studentClass}
            autoDubbing={voiceSettings.autoDubbing}
            voiceEnabled={voiceSettings.voiceEnabled}
            onSpeak={(text, lang) => runSpeak(text, lang)}
            onPlayClick={() => playBlockClick(voiceSettings.sfxMuted)}
            onPlayAlert={() => playRedstoneAlert(voiceSettings.sfxMuted)}
            onExitExam={() => {
              stopSpeaking();
              setIsSpeaking(false);
              setActiveExam(null);
              setActivePage("home");
            }}
            onSubmitExam={handleSubmitExam}
          />
        )}

        {activePage === "result" && latestResult && (
          <ResultView
            result={latestResult}
            scoreCardDataUrl={scoreCardBackup?.dataUrl}
            scoreCardFilename={scoreCardBackup?.filename}
            scoreCardSealCode={scoreCardBackup?.sealCode}
            onRedownloadCard={async (format: ScoreCardFormat = "png") => {
              playBlockClick(voiceSettings.sfxMuted);
              const card = await autoDownloadScoreCard(latestResult, format);
              setScoreCardBackup({
                dataUrl: card.dataUrl,
                filename: card.filename,
                sealCode: card.sealCode,
              });
            }}
            onShareCard={async () => {
              playBlockClick(voiceSettings.sfxMuted);
              await shareScoreCardImage(latestResult, "png");
            }}
            onSpeakSummary={() => {
              const summarySpeech = `Ringkasan hasil ujian ${latestResult.subjectName} atas nama ${latestResult.studentName}, percobaan ke-${latestResult.attemptNumber}. Nilai kamu ${latestResult.score}, benar ${latestResult.correctCount} dari ${latestResult.totalQuestions} soal. ${latestResult.analysis.readinessStatus}. ${latestResult.analysis.honestyNote}`;
              runSpeak(summarySpeech, "id-ID", true);
            }}
            onGoAnalytics={() => navigateTo("analytics")}
            onGoHome={() => navigateTo("home")}
          />
        )}

        {activePage === "analytics" && (
          <AnalyticsView
            results={results}
            isLoading={resultsLoading}
            onRefresh={() => fetchResults(true)}
          />
        )}

        {activePage === "teacher" && (
          <TeacherPanelView
            results={results}
            onRefreshResults={() => fetchResults(true)}
          />
        )}
      </main>

      {/* Quiet Clean Footer */}
      <footer className="bg-[#FFFDF8] border-t-2 border-[#2E2720] mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#5A5348]">
          <span>Mau Pintar Bimbingan Belajar · Persiapan Ujian SAS Kelas 5 SD</span>
          <span>{SUBJECTS.length} Mata Pelajaran · Target Ketuntasan KKM 75</span>
        </div>
      </footer>
    </div>
  );
}
