import type { OptionKey } from "../data/questionBank";

export type ExamMode = "simulasi" | "cepat";
export type HonestyStatus = "Jujur Penuh" | "Perlu Perhatian" | "Pelanggaran Fokus";
export type SyncStatus = "synced" | "pending" | "local-only";
export type ActivePage = "home" | "materials" | "exam" | "result" | "analytics" | "teacher";
export type ReadinessStatus = "Siap Ujian Besok" | "Harus Belajar Lagi";

export interface ShuffledOption {
  displayLetter: OptionKey;
  originalKey: OptionKey;
  text: string;
}

export interface SessionQuestion {
  index: number; // 0-based index in current session
  originalNumber: number; // 1..30
  question: string;
  options: ShuffledOption[];
  correctKey: OptionKey;
  passageTitle?: string;
  passageText?: string;
}

export interface QuestionDetailRecord {
  questionNumber: number;
  selectedOriginalKey: string | null;
  selectedDisplayLetter: string | null;
  correctKey: string;
  isCorrect: boolean;
  isPassageQuestion: boolean;
  questionSnippet: string;
}

export interface LearningAnalysis {
  kkmTarget: number;
  kkmPassed: boolean;
  kkmLabel: "Tuntas KKM 75" | "Belum Tuntas KKM 75";
  passageTotal: number;
  passageCorrect: number;
  passageAccuracyPct: number;
  readingComprehensionNote: string;
  wrongQuestionNumbers: number[];
  honestyNote: string;
  readinessStatus: ReadinessStatus;
  readinessNote: string;
}

export interface ExamResultRecord {
  sessionId: string;
  submittedAt: string;
  studentName: string;
  studentClass: string;
  subjectId: string;
  subjectName: string;
  mode: ExamMode;
  attemptNumber: number;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  score: number;
  durationSeconds: number;
  focusViolations: number;
  copyShortcutViolations: number;
  totalViolations: number;
  honestyStatus: HonestyStatus;
  answerSummary: string;
  analysis: LearningAnalysis;
  details: QuestionDetailRecord[];
  syncStatus: SyncStatus;
  syncMessage?: string;
}
