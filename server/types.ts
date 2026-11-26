export type ExamMode = "simulasi" | "cepat";

export type HonestyStatus = "Jujur Penuh" | "Perlu Perhatian" | "Pelanggaran Fokus";

export type SyncStatus = "synced" | "pending" | "local-only";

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
}

export interface ExamResultRecord {
  sessionId: string;
  submittedAt: string;
  studentName: string;
  studentClass: string;
  subjectId: string;
  subjectName: string;
  mode: ExamMode;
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

export interface TeacherConfigStore {
  passcodeHash?: string; // "scrypt$saltHex$hashHex"
  appsScriptUrl?: string;
  spreadsheetId?: string;
  spreadsheetName?: string;
  updatedAt?: string;
}
