import React, { useState } from "react";
import { BookOpen, Play, Volume2, ArrowLeft } from "lucide-react";
import { STUDY_MODULES } from "../data/studyMaterials";
import { SUBJECTS, type ExamSubject } from "../data/questionBank";

interface StudyMaterialViewProps {
  initialSubjectId?: string;
  onSpeak: (text: string, lang: "id-ID" | "en-US") => void;
  onStartPractice: (subject: ExamSubject) => void;
  onBackHome: () => void;
}

export const StudyMaterialView: React.FC<StudyMaterialViewProps> = ({
  initialSubjectId,
  onSpeak,
  onStartPractice,
  onBackHome,
}) => {
  const [selectedSubjectId, setSelectedSubjectId] = useState(
    initialSubjectId || STUDY_MODULES[0].subjectId
  );

  const activeModule =
    STUDY_MODULES.find((m) => m.subjectId === selectedSubjectId) || STUDY_MODULES[0];
  const activeSubject =
    SUBJECTS.find((s) => s.id === activeModule.subjectId) || SUBJECTS[0];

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
        <div className="flex flex-wrap gap-2.5">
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
            onClick={() => onStartPractice(activeSubject)}
            className="mc-btn mc-btn-emerald px-4 py-2 text-xs sm:text-sm"
          >
            <Play className="w-4 h-4" />
            <span>Latihan Soal {activeSubject.shortName}</span>
          </button>
        </div>
      </div>

      {/* Subject Selector Tabs */}
      <div className="mc-block p-3 bg-[#FFFDF8] flex flex-wrap gap-2">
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
            Modul Pendamping Resmi · {activeModule.chapters.length} Bab Inti
          </p>
          <h2 className="font-pixel text-xl text-[#1E1B16]">
            {activeModule.subjectName}
          </h2>
          <p className="text-xs sm:text-sm text-[#3F3A32]">
            {activeModule.moduleSubtitle}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onStartPractice(activeSubject)}
          className="mc-btn mc-btn-gold px-4 py-2.5 text-xs sm:text-sm shrink-0"
        >
          <Play className="w-4 h-4" />
          <span>Mulai Ujian {activeSubject.shortName}</span>
        </button>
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

            <ul className="space-y-2.5">
              {chap.keyPoints.map((pt, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm text-[#1E1B16] leading-relaxed"
                >
                  <span className="w-6 h-6 bg-[#E9F7EE] border border-[#179E4C] text-[#0F6E34] font-mono-num text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            {chap.table && (
              <div className="p-4 bg-[#F3EFE4] border-2 border-[#2E2720] space-y-2.5">
                <p className="text-xs font-bold text-[#1E1B16] flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#8C5A32]" />
                  <span>{chap.table.title}</span>
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse bg-[#FFFDF8] border-2 border-[#2E2720] text-xs">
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
                        <tr key={rIdx} className="border-b border-[#E5E0D3] last:border-b-0">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className="py-2 px-3 text-[#1E1B16] border-r border-[#E5E0D3] last:border-r-0"
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            <div className="p-3 bg-[#FEF3C7] border-2 border-[#D99B16] text-xs sm:text-sm text-[#1E1B16]">
              <strong>Tips Menjawab Soal:</strong> {chap.examTip}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
