import React, { useEffect, useState } from "react";
import {
  BookOpen,
  Play,
  Volume2,
  ArrowLeft,
  Printer,
  Download,
  CheckSquare,
  AlertTriangle,
  Library,
} from "lucide-react";
import { STUDY_MODULES } from "../data/studyMaterials";
import { SUBJECTS, type ExamSubject } from "../data/questionBank";
import { downloadSingleSubjectPdf } from "../utils/materialPdfGenerator";

interface StudyMaterialViewProps {
  initialSubjectId?: string;
  onSpeak: (text: string, lang: "id-ID" | "en-US") => void;
  onStartPractice: (subject: ExamSubject) => void;
  onOpenPrintMaterials: (subjectId?: string) => void;
  onBackHome: () => void;
}

const renderStructuredCell = (cell: string, isFirstCol: boolean) => {
  const lines = cell
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length <= 1) {
    return <span>{cell}</span>;
  }

  return (
    <div className="space-y-0.5">
      {lines.map((line, idx) => {
        const isLabel =
          line.endsWith(":") && line.length <= 42 && !/^\d+\./.test(line);
        const isListItem = /^(\d+\.|[-•▪])\s/.test(line);
        if (isLabel) {
          return (
            <div
              key={idx}
              className={`font-bold text-[11px] sm:text-xs uppercase tracking-wide ${
                idx > 0 ? "pt-1" : ""
              } ${isFirstCol ? "text-[#0F6E34]" : "text-[#8C5A32]"}`}
            >
              {line}
            </div>
          );
        }
        return (
          <div
            key={idx}
            className={isListItem ? "pl-2 text-[#1E1B16]" : "text-[#1E1B16]"}
          >
            {line}
          </div>
        );
      })}
    </div>
  );
};

export const StudyMaterialView: React.FC<StudyMaterialViewProps> = ({
  initialSubjectId,
  onSpeak,
  onStartPractice,
  onOpenPrintMaterials,
  onBackHome,
}) => {
  const [selectedSubjectId, setSelectedSubjectId] = useState(
    initialSubjectId || STUDY_MODULES[0].subjectId
  );
  const [isDownloadingSingle, setIsDownloadingSingle] = useState(false);

  useEffect(() => {
    if (initialSubjectId) {
      setSelectedSubjectId(initialSubjectId);
    }
  }, [initialSubjectId]);

  const activeModule =
    STUDY_MODULES.find((m) => m.subjectId === selectedSubjectId) || STUDY_MODULES[0];
  const activeSubject =
    SUBJECTS.find((s) => s.id === activeModule.subjectId) || SUBJECTS[0];

  const handleDownloadThisSubject = async () => {
    setIsDownloadingSingle(true);
    try {
      await downloadSingleSubjectPdf(activeModule.subjectId);
    } finally {
      setIsDownloadingSingle(false);
    }
  };

  const handleSpeakChapter = (chapterTitle: string, summary: string, points: string[]) => {
    const text = `${chapterTitle}. ${summary}. Poin penting: ${points.join(". ")}`;
    onSpeak(text, activeModule.voiceLang);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-pixel text-2xl sm:text-3xl text-[#1E1B16]">
            Modul Buku Pendamping Materi
          </h1>
          <p className="text-sm text-[#5A5348]">
            Pelajari materi lengkap per bab agar siap menjawab seluruh variasi soal ujian SAS Kelas 5 SD.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5 no-print">
          <button
            type="button"
            onClick={onBackHome}
            className="mc-btn mc-btn-stone px-4 py-2 text-xs sm:text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali</span>
          </button>
          <button
            type="button"
            onClick={() => onOpenPrintMaterials(activeModule.subjectId)}
            className="mc-btn mc-btn-oak px-4 py-2 text-xs sm:text-sm"
          >
            <Printer className="w-4 h-4" />
            <span>Print Out Materi (PDF)</span>
          </button>
          <button
            type="button"
            onClick={() => onStartPractice(activeSubject)}
            className="mc-btn mc-btn-emerald px-4 py-2 text-xs sm:text-sm"
          >
            <Play className="w-4 h-4" />
            <span>Latihan Soal {activeSubject.shortName}</span>
          </button>
        </div>
      </div>

      {/* Subject Selector Tabs */}
      <div className="mc-block p-3 bg-[#FFFDF8] flex flex-wrap gap-2 no-print">
        {STUDY_MODULES.map((mod) => {
          const isCurrent = mod.subjectId === activeModule.subjectId;
          return (
            <button
              key={mod.subjectId}
              type="button"
              onClick={() => setSelectedSubjectId(mod.subjectId)}
              className={`mc-btn px-3 py-2 text-xs ${
                isCurrent ? "mc-btn-emerald" : "mc-btn-stone"
              }`}
            >
              {mod.subjectName}
            </button>
          );
        })}
      </div>

      {/* Active Subject Header */}
      <section className="mc-block-oak p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-bold text-[#5C3A1E]">
            Modul Pendamping Resmi · {activeModule.chapters.length} Bab Inti · Terintegrasi 30 Soal SAS
          </p>
          <h2 className="font-pixel text-xl text-[#1E1B16]">
            {activeModule.subjectName}
          </h2>
          <p className="text-xs sm:text-sm text-[#3F3A32]">
            {activeModule.moduleSubtitle}
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5 shrink-0 no-print">
          <button
            type="button"
            disabled={isDownloadingSingle}
            onClick={handleDownloadThisSubject}
            className="mc-btn mc-btn-stone px-3.5 py-2.5 text-xs sm:text-sm"
          >
            <Download className="w-4 h-4" />
            <span>{isDownloadingSingle ? "Menyiapkan..." : "Unduh Mapel Ini (2 Hal PDF)"}</span>
          </button>
          <button
            type="button"
            onClick={() => onStartPractice(activeSubject)}
            className="mc-btn mc-btn-gold px-4 py-2.5 text-xs sm:text-sm"
          >
            <Play className="w-4 h-4" />
            <span>Mulai Ujian {activeSubject.shortName}</span>
          </button>
        </div>
      </section>

      {/* Official Curriculum References */}
      <section className="mc-block p-4 sm:p-5 bg-[#EDF9F1] border-[#179E4C] space-y-2">
        <p className="text-xs font-bold text-[#0F6E34] flex items-center gap-2">
          <Library className="w-4 h-4 shrink-0" />
          <span>Sumber Rujukan Resmi Penyusunan Materi &amp; Soal</span>
        </p>
        <ul className="space-y-1 text-xs sm:text-sm text-[#1E1B16]">
          {activeModule.officialReferences.map((ref, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="font-bold text-[#179E4C]">•</span>
              <span>{ref}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Chapters List */}
      <div className="space-y-5">
        {activeModule.chapters.map((chap) => (
          <article key={chap.chapterNumber} className="mc-block p-5 sm:p-6 bg-[#FFFDF8] space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b-2 border-[#E5E0D3]">
              <div className="space-y-1">
                <span className="text-xs font-bold text-[#179E4C]">
                  {chap.chapterNumber}
                </span>
                <h3 className="font-pixel text-lg text-[#1E1B16]">
                  {chap.title}
                </h3>
                <p className="text-sm text-[#5A5348]">{chap.summary}</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleSpeakChapter(
                    `${chap.chapterNumber}: ${chap.title}`,
                    chap.summary,
                    chap.keyPoints
                  )
                }
                className="mc-btn mc-btn-oak px-3.5 py-2 text-xs shrink-0"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Bacakan Bab</span>
              </button>
            </div>

            {chap.table && (
              <div className="p-3.5 sm:p-4 bg-[#F3EFE4] border-2 border-[#2E2720] space-y-2">
                <p className="text-xs sm:text-sm font-bold text-[#1E1B16] flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#8C5A32] shrink-0" />
                  <span>{chap.table.title}</span>
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse bg-[#FFFDF8] border-2 border-[#2E2720] text-xs sm:text-[13px] leading-snug">
                    <thead>
                      <tr className="bg-[#E5E0D3] border-b-2 border-[#2E2720]">
                        {chap.table.headers.map((h, i) => (
                          <th
                            key={i}
                            className="py-2 px-3 font-bold text-[#1E1B16] border-r border-[#C9BFA9] last:border-r-0"
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {chap.table.rows.map((row, rIdx) => (
                        <tr
                          key={rIdx}
                          className={`border-b border-[#E5E0D3] last:border-b-0 ${
                            rIdx % 2 === 1 ? "bg-[#FAF7F0]" : "bg-[#FFFDF8]"
                          }`}
                        >
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`py-2 px-3 text-[#1E1B16] border-r border-[#E5E0D3] last:border-r-0 align-top ${
                                cIdx === 0 ? "font-bold text-[#0F6E34]" : ""
                              }`}
                            >
                              {renderStructuredCell(cell, cIdx === 0)}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {chap.keyPoints.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-bold text-[#0F6E34] uppercase tracking-wide">
                  Hafalan Cepat (1 Tarikan Napas):
                </p>
                <ul className="space-y-1.5">
                  {chap.keyPoints.map((pt, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#1E1B16] leading-snug"
                    >
                      <span className="w-5 h-5 bg-[#E9F7EE] border border-[#179E4C] text-[#0F6E34] font-mono-num text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="p-3 bg-[#FEF3C7] border-2 border-[#D99B16] text-xs sm:text-sm text-[#1E1B16] leading-snug">
              <strong>Kunci Jawab Ujian:</strong> {chap.examTip}
            </div>
          </article>
        ))}
      </div>

      {/* Integrated 30-Question Mastery Mapping */}
      <section className="mc-block p-5 sm:p-6 bg-[#FFFDF8] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-[#E5E0D3]">
          <div className="space-y-0.5">
            <h3 className="font-pixel text-lg text-[#1E1B16] flex items-center gap-2">
              <CheckSquare className="w-5 h-5 text-[#179E4C]" />
              <span>Panduan Tuntas 30 Soal SAS ({activeModule.subjectName})</span>
            </h3>
            <p className="text-xs sm:text-sm text-[#5A5348]">
              Pemetaan konsep wajib agar siswa mampu menjawab seluruh variasi 30 soal pada mata pelajaran ini.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenPrintMaterials(activeModule.subjectId)}
            className="mc-btn mc-btn-emerald px-3.5 py-2 text-xs no-print"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Cetak Semua {STUDY_MODULES.length} Mapel (PDF)</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {activeModule.questionMappings.map((item, idx) => (
            <div
              key={idx}
              className="p-3.5 bg-[#F3EFE4] border-2 border-[#2E2720] space-y-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-num text-xs font-bold text-[#0F6E34] bg-[#E9F7EE] border border-[#179E4C] px-2 py-0.5">
                  {item.questionRange}
                </span>
                <span className="text-xs font-bold text-[#1E1B16] text-right">
                  {item.topic}
                </span>
              </div>
              <p className="text-xs text-[#3F3A32] leading-relaxed">{item.keyRule}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Anti-Misconception Golden Teacher Tips */}
      <section className="mc-block-oak p-5 space-y-3">
        <h3 className="font-pixel text-base sm:text-lg text-[#92400E] flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-[#D99B16] shrink-0" />
          <span>Catatan Emas Guru — Hindari Miskonsepsi Umum</span>
        </h3>
        <ul className="space-y-2 text-xs sm:text-sm text-[#1E1B16]">
          {activeModule.antiMisconceptionTips.map((tip, idx) => (
            <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
              <span className="font-bold text-[#8C5A32]">•</span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};
