import React, { useEffect, useMemo, useRef, useState, useCallback } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckSquare,
  Clock,
  Send,
  ShieldAlert,
  Volume2,
} from "lucide-react";
import type { ExamSubject, OptionKey } from "../data/questionBank";
import type { ExamMode, HonestyStatus, SessionQuestion } from "../types/exam";
import { QuestionVisualAid } from "./QuestionVisualAid";

interface ExamViewProps {
  subject: ExamSubject;
  mode: ExamMode;
  studentName: string;
  studentClass: string;
  autoDubbing: boolean;
  voiceEnabled: boolean;
  onSpeak: (text: string, lang: "id-ID" | "en-US") => void;
  onPlayClick: () => void;
  onPlayAlert: () => void;
  onExitExam: () => void;
  onSubmitExam: (payload: {
    sessionId: string;
    sessionQuestions: SessionQuestion[];
    answers: Record<number, { originalKey: OptionKey; displayLetter: OptionKey }>;
    durationSeconds: number;
    focusViolations: number;
    copyShortcutViolations: number;
  }) => Promise<void>;
}

const LETTERS: OptionKey[] = ["A", "B", "C", "D"];

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildSessionQuestions(subject: ExamSubject, mode: ExamMode): SessionQuestion[] {
  const baseQuestions =
    mode === "simulasi"
      ? shuffleArray(subject.questions)
      : shuffleArray([
          ...shuffleArray(subject.questions.slice(0, 4)).slice(0, 2),
          ...shuffleArray(subject.questions.slice(4)).slice(0, 8),
        ]);

  return baseQuestions.map((q, idx) => {
    const shuffledOpts = shuffleArray(q.options);
    return {
      index: idx,
      originalNumber: q.number,
      question: q.question,
      options: shuffledOpts.map((opt, optIdx) => ({
        displayLetter: LETTERS[optIdx],
        originalKey: opt.key,
        text: opt.text,
      })),
      correctKey: q.correctKey,
      passageTitle: q.passageTitle,
      passageText: q.passageText,
    };
  });
}

function computeHonestyStatus(total: number): HonestyStatus {
  if (total <= 0) return "Jujur Penuh";
  if (total <= 2) return "Perlu Perhatian";
  return "Pelanggaran Fokus";
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export const ExamView: React.FC<ExamViewProps> = ({
  subject,
  mode,
  studentName,
  studentClass,
  autoDubbing,
  voiceEnabled,
  onSpeak,
  onPlayClick,
  onPlayAlert,
  onExitExam,
  onSubmitExam,
}) => {
  const draftKey = `mau_pintar_draft_${subject.id}_${mode}`;

  const initialDraft = useMemo(() => {
    try {
      const raw = localStorage.getItem(draftKey);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.studentName === studentName && parsed.sessionId) {
        return parsed as {
          sessionId: string;
          answers: Record<number, { originalKey: OptionKey; displayLetter: OptionKey }>;
          currentIndex?: number;
        };
      }
    } catch {
      // Ignore storage errors
    }
    return null;
  }, [draftKey, studentName]);

  const sessionId = useMemo(
    () =>
      initialDraft?.sessionId ||
      `MP-${Date.now()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
    [initialDraft]
  );

  const sessionQuestions = useMemo(
    () => buildSessionQuestions(subject, mode),
    [subject, mode]
  );

  const totalSeconds = mode === "simulasi" ? 45 * 60 : 15 * 60;
  const [currentIndex, setCurrentIndex] = useState(initialDraft?.currentIndex || 0);
  const [answers, setAnswers] = useState<
    Record<number, { originalKey: OptionKey; displayLetter: OptionKey }>
  >(initialDraft?.answers || {});
  const [lastSavedLabel, setLastSavedLabel] = useState<string>(
    initialDraft ? "Draf jawaban sebelumnya dipulihkan" : "Menyimpan otomatis tiap klik jawaban"
  );
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);
  const [focusViolations, setFocusViolations] = useState(0);
  const [copyShortcutViolations, setCopyShortcutViolations] = useState(0);
  const [proctorBanner, setProctorBanner] = useState<string>("");
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const lastFocusViolationRef = useRef<number>(0);
  const lastCopyViolationRef = useRef<number>(0);
  const submittedRef = useRef<boolean>(false);
  const focusCountRef = useRef(0);
  const copyCountRef = useRef(0);
  const answersRef = useRef(answers);
  const secondsLeftRef = useRef(secondsLeft);
  const spokenPassagesRef = useRef<Set<string>>(new Set());
  const initialViewportRef = useRef({
    width: typeof window !== "undefined" ? window.innerWidth : 1200,
    height: typeof window !== "undefined" ? window.innerHeight : 800,
  });
  const hadFullscreenRef = useRef(
    typeof document !== "undefined" && Boolean(document.fullscreenElement)
  );

  answersRef.current = answers;
  secondsLeftRef.current = secondsLeft;

  const currentQ = sessionQuestions[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const unansweredNumbers = sessionQuestions
    .filter((_, idx) => !answers[idx])
    .map((q) => q.index + 1);

  const totalViolations = focusViolations + copyShortcutViolations;
  const honestyStatus = computeHonestyStatus(totalViolations);

  const triggerFinalSubmit = useCallback(async () => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    setIsSubmitting(true);
    setShowSubmitConfirm(false);
    try {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
      try {
        localStorage.removeItem(draftKey);
      } catch {
        // Ignore storage errors
      }
      await onSubmitExam({
        sessionId,
        sessionQuestions,
        answers: answersRef.current,
        durationSeconds: Math.max(1, totalSeconds - secondsLeftRef.current),
        focusViolations: focusCountRef.current,
        copyShortcutViolations: copyCountRef.current,
      });
    } finally {
      setIsSubmitting(false);
    }
  }, [draftKey, onSubmitExam, sessionId, sessionQuestions, totalSeconds]);

  // Countdown timer
  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          triggerFinalSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [triggerFinalSubmit]);

  // Auto-dub current question when changing question number
  useEffect(() => {
    if (!voiceEnabled || !autoDubbing || !currentQ) return;
    const lang = subject.voiceLang;
    const prefix =
      lang === "en-US"
        ? `Question number ${currentQ.index + 1}. `
        : `Soal nomor ${currentQ.index + 1}. `;
    let passageIntro = "";
    if (currentQ.passageText) {
      const passageKey = currentQ.passageTitle || currentQ.passageText.slice(0, 40);
      if (!spokenPassagesRef.current.has(passageKey)) {
        spokenPassagesRef.current.add(passageKey);
        passageIntro =
          lang === "en-US"
            ? `Reading passage: ${currentQ.passageText}. `
            : `Teks bacaan: ${currentQ.passageText}. `;
      }
    }
    onSpeak(`${passageIntro}${prefix}${currentQ.question}`, lang);
  }, [currentIndex, voiceEnabled, autoDubbing, currentQ, subject.voiceLang, onSpeak]);

  // Honesty Proctor: focus/blur (1.5s debounce), copy/cut/paste/contextmenu/shortcuts, beforeunload
  useEffect(() => {
    const recordFocusViolation = (reason: string) => {
      if (submittedRef.current) return;
      const now = Date.now();
      if (now - lastFocusViolationRef.current < 1500) return;
      lastFocusViolationRef.current = now;
      focusCountRef.current += 1;
      setFocusViolations(focusCountRef.current);
      setProctorBanner(
        `Peringatan Fokus #${focusCountRef.current}: ${reason}. Tetap berada di halaman ujian!`
      );
      onPlayAlert();
      if (voiceEnabled) {
        onSpeak(
          "Peringatan kejujuran! Kamu terdeteksi berpindah tab atau keluar dari layar ujian. Harap tetap fokus pada soal.",
          "id-ID"
        );
      }
    };

    const recordCopyViolation = (reason: string) => {
      if (submittedRef.current) return;
      const now = Date.now();
      if (now - lastCopyViolationRef.current < 1500) return;
      lastCopyViolationRef.current = now;
      copyCountRef.current += 1;
      setCopyShortcutViolations(copyCountRef.current);
      setProctorBanner(
        `Pintasan Diblokir #${copyCountRef.current}: ${reason} tidak diizinkan selama ujian.`
      );
      onPlayAlert();
      if (voiceEnabled) {
        onSpeak(
          "Peringatan! Tindakan menyalin teks, klik kanan, atau pintasan keyboard dilarang selama ujian.",
          "id-ID"
        );
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        recordFocusViolation("Terdeteksi berpindah tab atau meminimalkan jendela");
      }
    };

    const onWindowBlur = () => {
      recordFocusViolation("Terdeteksi keluar fokus dari jendela ujian");
    };

    const onBlockClipboard = (e: ClipboardEvent) => {
      e.preventDefault();
      recordCopyViolation("Salin/potong/tempel teks");
    };

    const onContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      recordCopyViolation("Klik kanan");
    };

    const onDragStart = (e: DragEvent) => {
      e.preventDefault();
      recordCopyViolation("Menyeret teks soal");
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const ctrlOrMeta = e.ctrlKey || e.metaKey;

      if (e.key === "F12") {
        e.preventDefault();
        recordCopyViolation("Tombol DevTools F12");
        return;
      }

      if (ctrlOrMeta && e.shiftKey && ["i", "j", "c"].includes(key)) {
        e.preventDefault();
        recordCopyViolation("Pintasan DevTools");
        return;
      }

      if (ctrlOrMeta && ["c", "x", "v", "a", "s", "p", "u"].includes(key)) {
        e.preventDefault();
        const labelMap: Record<string, string> = {
          c: "Salin (Ctrl+C)",
          x: "Potong (Ctrl+X)",
          v: "Tempel (Ctrl+V)",
          a: "Pilih Semua (Ctrl+A)",
          s: "Simpan Halaman (Ctrl+S)",
          p: "Cetak Halaman (Ctrl+P)",
          u: "Lihat Sumber (Ctrl+U)",
        };
        recordCopyViolation(labelMap[key] || "Pintasan dibatasi");
      }
    };

    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      if (!submittedRef.current) {
        e.preventDefault();
        e.returnValue = "";
      }
    };

    const onWindowResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (w > initialViewportRef.current.width) {
        initialViewportRef.current.width = w;
      }
      if (h > initialViewportRef.current.height) {
        initialViewportRef.current.height = h;
      }
      if (
        initialViewportRef.current.width >= 640 &&
        (w < initialViewportRef.current.width * 0.68 ||
          h < initialViewportRef.current.height * 0.62)
      ) {
        recordFocusViolation("Terdeteksi mengecilkan jendela / mode layar terbagi (split-screen)");
      }
    };

    const onFullscreenChange = () => {
      if (document.fullscreenElement) {
        hadFullscreenRef.current = true;
      } else if (hadFullscreenRef.current && !submittedRef.current) {
        hadFullscreenRef.current = false;
        recordFocusViolation("Terdeteksi keluar dari mode Layar Penuh saat ujian");
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("blur", onWindowBlur);
    document.addEventListener("copy", onBlockClipboard);
    document.addEventListener("cut", onBlockClipboard);
    document.addEventListener("paste", onBlockClipboard);
    document.addEventListener("contextmenu", onContextMenu);
    document.addEventListener("dragstart", onDragStart);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("beforeunload", onBeforeUnload);
    window.addEventListener("resize", onWindowResize);
    document.addEventListener("fullscreenchange", onFullscreenChange);

    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("blur", onWindowBlur);
      document.removeEventListener("copy", onBlockClipboard);
      document.removeEventListener("cut", onBlockClipboard);
      document.removeEventListener("paste", onBlockClipboard);
      document.removeEventListener("contextmenu", onContextMenu);
      document.removeEventListener("dragstart", onDragStart);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("beforeunload", onBeforeUnload);
      window.removeEventListener("resize", onWindowResize);
      document.removeEventListener("fullscreenchange", onFullscreenChange);
    };
  }, [onPlayAlert, onSpeak, voiceEnabled]);

  const handleSelectOption = (originalKey: OptionKey, displayLetter: OptionKey) => {
    onPlayClick();
    const updatedAnswers = {
      ...answers,
      [currentIndex]: { originalKey, displayLetter },
    };
    setAnswers(updatedAnswers);

    try {
      localStorage.setItem(
        draftKey,
        JSON.stringify({
          sessionId,
          studentName,
          studentClass,
          answers: updatedAnswers,
          currentIndex,
        })
      );
    } catch {
      // Ignore storage errors
    }

    fetch("/api/sessions/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sessionId,
        studentName,
        studentClass,
        subjectId: subject.id,
        subjectName: subject.name,
        mode,
        totalQuestions: sessionQuestions.length,
        answers: updatedAnswers,
        focusViolations: focusCountRef.current,
        copyShortcutViolations: copyCountRef.current,
      }),
    })
      .then((r) => r.json())
      .then((d) => {
        if (d.ok) {
          const jam = new Date().toLocaleTimeString("id-ID", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          });
          setLastSavedLabel(`Jawaban tersimpan di web (${jam})`);
        }
      })
      .catch(() => {});
  };

  const handleClickSubmitButton = () => {
    onPlayClick();
    setShowSubmitConfirm(true);
  };

  const speakQuestion = () => {
    onSpeak(
      subject.voiceLang === "en-US"
        ? `Question number ${currentQ.index + 1}. ${currentQ.question}`
        : `Soal nomor ${currentQ.index + 1}. ${currentQ.question}`,
      subject.voiceLang
    );
  };

  const speakOptions = () => {
    const joined = currentQ.options
      .map((o) =>
        subject.voiceLang === "en-US"
          ? `Option ${o.displayLetter}: ${o.text}`
          : `Pilihan ${o.displayLetter}: ${o.text}`
      )
      .join(". ");
    onSpeak(joined, subject.voiceLang);
  };

  const speakPassage = () => {
    if (!currentQ.passageText) return;
    onSpeak(currentQ.passageText, subject.voiceLang);
  };

  const currentSelection = answers[currentIndex];

  return (
    <div className="exam-locked space-y-5">
      {/* Exam Top Status Strip */}
      <div className="mc-block p-4 bg-[#FFFDF8] flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#5A5348]">
            <span>{studentName}</span>
            <span aria-hidden="true">·</span>
            <span>Kelas {studentClass}</span>
            <span aria-hidden="true">·</span>
            <span>{mode === "simulasi" ? "Simulasi Penuh" : "Latihan Cepat"}</span>
          </div>
          <h1 className="font-pixel text-lg sm:text-xl text-[#1E1B16]">
            {subject.name}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="px-3.5 py-2 bg-[#F3EFE4] border-2 border-[#2E2720] text-center">
            <span className="block text-[11px] font-bold text-[#5A5348]">Sisa Waktu</span>
            <span
              className={`font-mono-num text-lg font-bold flex items-center gap-1.5 ${
                secondsLeft <= 180 ? "text-[#C83232]" : "text-[#1E1B16]"
              }`}
            >
              <Clock className="w-4 h-4" />
              {formatTime(secondsLeft)}
            </span>
          </div>

          <div className="px-3.5 py-2 bg-[#F3EFE4] border-2 border-[#2E2720] text-center">
            <span className="block text-[11px] font-bold text-[#5A5348]">Terjawab</span>
            <span className="font-mono-num text-lg font-bold text-[#179E4C]">
              {answeredCount}/{sessionQuestions.length}
            </span>
          </div>

          <div className="px-3.5 py-2 bg-[#F3EFE4] border-2 border-[#2E2720] text-center">
            <span className="block text-[11px] font-bold text-[#5A5348]">Status Fokus</span>
            <span
              className={`text-xs font-bold block mt-0.5 ${
                honestyStatus === "Jujur Penuh"
                  ? "text-[#179E4C]"
                  : honestyStatus === "Perlu Perhatian"
                  ? "text-[#B45309]"
                  : "text-[#C83232]"
              }`}
            >
              {honestyStatus} ({totalViolations})
            </span>
          </div>
        </div>
      </div>

      {/* Anti-Cheat Violation Warning Banner */}
      {proctorBanner && (
        <div
          role="alert"
          className="mc-block p-3.5 bg-[#FEE2E2] border-[#C83232] flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-3 text-sm font-bold text-[#8E1F1F]">
            <ShieldAlert className="w-5 h-5 shrink-0" />
            <span>
              {proctorBanner} (Pindah fokus: {focusViolations} · Salin/pintasan:{" "}
              {copyShortcutViolations})
            </span>
          </div>
          <button
            type="button"
            onClick={() => setProctorBanner("")}
            className="mc-btn mc-btn-stone px-2.5 py-1 text-xs"
          >
            Tutup
          </button>
        </div>
      )}

      {/* Main Two-Column Exam Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left/Main Stage: Passage + Question + Options */}
        <div className="lg:col-span-8 space-y-5">
          {currentQ.passageText && (
            <div className="mc-block-oak p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-bold text-sm text-[#5C3A1E]">
                  <BookOpen className="w-4 h-4" />
                  <span>{currentQ.passageTitle || "Teks Bacaan"}</span>
                </div>
                <button
                  type="button"
                  onClick={speakPassage}
                  className="mc-btn mc-btn-oak px-3 py-1.5 text-xs"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Putar Bacaan</span>
                </button>
              </div>
              <p className="text-sm sm:text-base text-[#1E1B16] leading-relaxed whitespace-pre-line">
                {currentQ.passageText}
              </p>
            </div>
          )}

          {/* Question Card */}
          <div className="mc-block p-5 sm:p-6 bg-[#FFFDF8] space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-[#E5E0D3]">
              <span className="font-pixel text-base text-[#1E1B16]">
                Soal {currentQ.index + 1} dari {sessionQuestions.length}
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={speakQuestion}
                  className="mc-btn mc-btn-emerald px-3 py-1.5 text-xs"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Putar Soal</span>
                </button>
                <button
                  type="button"
                  onClick={speakOptions}
                  className="mc-btn mc-btn-stone px-3 py-1.5 text-xs"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Putar Pilihan</span>
                </button>
              </div>
            </div>

            <div className="text-base sm:text-lg font-semibold text-[#1E1B16] leading-relaxed whitespace-pre-line">
              {currentQ.question}
            </div>

            <QuestionVisualAid
              subjectId={subject.id}
              questionNumber={currentQ.originalNumber}
            />

            {/* Shuffled Options A, B, C, D */}
            <div className="space-y-3">
              {currentQ.options.map((opt) => {
                const isSelected = currentSelection?.originalKey === opt.originalKey;
                return (
                  <button
                    key={opt.displayLetter}
                    type="button"
                    onClick={() => handleSelectOption(opt.originalKey, opt.displayLetter)}
                    className={`w-full text-left p-4 border-2 transition-transform flex items-start gap-3.5 cursor-pointer ${
                      isSelected
                        ? "bg-[#E9F7EE] border-[#179E4C] shadow-[3px_3px_0_#0F6E34] -translate-y-0.5"
                        : "bg-[#FFFDF8] border-[#2E2720] hover:bg-[#F3EFE4]"
                    }`}
                  >
                    <span
                      className={`w-8 h-8 flex items-center justify-center font-pixel text-sm border-2 shrink-0 ${
                        isSelected
                          ? "bg-[#179E4C] text-white border-[#0F6E34]"
                          : "bg-[#E5E0D3] text-[#1E1B16] border-[#2E2720]"
                      }`}
                    >
                      {opt.displayLetter}
                    </span>
                    <span className="text-sm sm:text-base font-medium text-[#1E1B16] leading-snug pt-0.5">
                      {opt.text}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Navigation Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t-2 border-[#E5E0D3]">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => {
                  onPlayClick();
                  setCurrentIndex((i) => Math.max(0, i - 1));
                }}
                className="mc-btn mc-btn-stone px-4 py-2.5 text-sm"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Sebelumnya</span>
              </button>

              {currentIndex < sessionQuestions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    onPlayClick();
                    setCurrentIndex((i) => Math.min(sessionQuestions.length - 1, i + 1));
                  }}
                  className="mc-btn mc-btn-emerald px-5 py-2.5 text-sm"
                >
                  <span>Soal Berikutnya</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleClickSubmitButton}
                  disabled={isSubmitting}
                  className="mc-btn mc-btn-gold px-5 py-2.5 text-sm"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? "Mengirim..." : "Kumpulkan Jawaban"}</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right Sidebar: Question Number Map & Submit */}
        <aside className="lg:col-span-4 mc-block p-5 bg-[#FFFDF8] space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-pixel text-sm text-[#1E1B16] flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-[#179E4C]" />
              <span>Peta Nomor Soal</span>
            </h2>
            <span className="text-xs font-mono-num font-bold text-[#5A5348]">
              {answeredCount}/{sessionQuestions.length}
            </span>
          </div>

          <div className="grid grid-cols-5 gap-2">
            {sessionQuestions.map((q, idx) => {
              const isCurrent = idx === currentIndex;
              const isAnswered = Boolean(answers[idx]);
              return (
                <button
                  key={q.index}
                  type="button"
                  onClick={() => {
                    onPlayClick();
                    setCurrentIndex(idx);
                  }}
                  className={`py-2 font-mono-num text-xs font-bold border-2 transition-colors cursor-pointer ${
                    isCurrent
                      ? "bg-[#D99B16] text-[#1E1B16] border-[#1E1B16] shadow-[2px_2px_0_#1E1B16]"
                      : isAnswered
                      ? "bg-[#179E4C] text-white border-[#0F6E34]"
                      : "bg-[#F3EFE4] text-[#1E1B16] border-[#2E2720] hover:bg-[#E5E0D3]"
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="text-xs text-[#5A5348] space-y-1 pt-2 border-t-2 border-[#E5E0D3]">
            <p className="font-semibold text-[#179E4C]">{lastSavedLabel}</p>
            <p>Hijau: Sudah dijawab · Krem: Belum dijawab · Emas: Sedang dibuka</p>
            <p>
              Pengawas Aktif · Pindah fokus:{" "}
              <strong className="font-mono-num">{focusViolations}</strong> · Salin/pintasan:{" "}
              <strong className="font-mono-num">{copyShortcutViolations}</strong>
            </p>
          </div>

          <div className="space-y-2.5 pt-2">
            <button
              type="button"
              onClick={handleClickSubmitButton}
              disabled={isSubmitting}
              className="mc-btn mc-btn-emerald w-full py-3 px-4 text-sm"
            >
              <Send className="w-4 h-4" />
              <span>{isSubmitting ? "Menyimpan Nilai..." : "Kumpulkan Ujian"}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowExitConfirm(true)}
              className="mc-btn mc-btn-stone w-full py-2.5 px-4 text-xs"
            >
              Keluar ke Beranda
            </button>
          </div>
        </aside>
      </div>

      {/* Submit Confirmation Modal (especially alerts when unanswered questions remain) */}
      {showSubmitConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E1B16]/80"
          role="dialog"
          aria-modal="true"
        >
          <div className="mc-block w-full max-w-md bg-[#FFFDF8] p-6 space-y-4">
            <div className="flex items-start gap-3">
              <AlertTriangle
                className={`w-6 h-6 shrink-0 ${
                  unansweredNumbers.length > 0 ? "text-[#D97706]" : "text-[#179E4C]"
                }`}
              />
              <div className="space-y-1.5">
                <h3 className="font-pixel text-base text-[#1E1B16]">
                  {unansweredNumbers.length > 0
                    ? "Masih Ada Soal Belum Dijawab!"
                    : "Kumpulkan Jawaban Ujian?"}
                </h3>
                {unansweredNumbers.length > 0 ? (
                  <p className="text-sm text-[#4A4338] leading-relaxed">
                    Kamu baru menjawab{" "}
                    <strong className="font-mono-num">
                      {answeredCount} dari {sessionQuestions.length}
                    </strong>{" "}
                    soal. Masih ada{" "}
                    <strong className="text-[#C83232] font-mono-num">
                      {unansweredNumbers.length} soal kosong
                    </strong>{" "}
                    (Nomor: {unansweredNumbers.join(", ")}). Yakin tetap ingin mengumpulkan?
                  </p>
                ) : (
                  <p className="text-sm text-[#4A4338] leading-relaxed">
                    Seluruh {sessionQuestions.length} soal sudah kamu jawab. Klik tombol di
                    bawah untuk menghitung nilai dan mengirim hasil ke Mau Pintar.
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-col-reverse sm:flex-row justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setShowSubmitConfirm(false)}
                className="mc-btn mc-btn-stone px-4 py-2.5 text-xs sm:text-sm"
              >
                Kembali Mengerjakan
              </button>
              <button
                type="button"
                onClick={triggerFinalSubmit}
                disabled={isSubmitting}
                className="mc-btn mc-btn-emerald px-5 py-2.5 text-xs sm:text-sm"
              >
                {isSubmitting ? "Mengirim..." : "Ya, Kumpulkan Sekarang"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Exit Confirmation Modal */}
      {showExitConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E1B16]/80"
          role="dialog"
          aria-modal="true"
        >
          <div className="mc-block w-full max-w-md bg-[#FFFDF8] p-6 space-y-4">
            <h3 className="font-pixel text-base text-[#1E1B16]">
              Batalkan Sesi Ujian?
            </h3>
            <p className="text-sm text-[#4A4338]">
              Jika keluar sekarang, jawaban yang sedang kamu kerjakan tidak akan disimpan.
            </p>
            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowExitConfirm(false)}
                className="mc-btn mc-btn-stone px-4 py-2 text-xs sm:text-sm"
              >
                Lanjut Mengerjakan
              </button>
              <button
                type="button"
                onClick={async () => {
                  if (document.fullscreenElement) {
                    await document.exitFullscreen().catch(() => {});
                  }
                  onExitExam();
                }}
                className="mc-btn mc-btn-redstone px-4 py-2 text-xs sm:text-sm"
              >
                Ya, Keluar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
