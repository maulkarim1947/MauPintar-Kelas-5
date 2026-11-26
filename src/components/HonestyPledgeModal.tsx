import React, { useEffect, useState } from "react";
import { ShieldCheck, Maximize2, Volume2, X, Play } from "lucide-react";
import type { ExamSubject } from "../data/questionBank";
import type { ExamMode } from "../types/exam";

interface HonestyPledgeModalProps {
  subject: ExamSubject;
  initialName: string;
  initialClass: string;
  initialMode: ExamMode;
  onSpeakPledge: (text: string) => void;
  onCancel: () => void;
  onConfirmStart: (payload: {
    studentName: string;
    studentClass: string;
    mode: ExamMode;
    useFullscreen: boolean;
  }) => void;
}

export const HONESTY_PLEDGES = [
  "Saya berjanji mengerjakan seluruh soal ujian SAS Kelas 5 SD ini secara mandiri tanpa menyontek buku, catatan, atau bertanya kepada orang lain.",
  "Saya berjanji tidak membuka tab lain, tidak mencari jawaban di internet, dan tidak menyalin teks soal selama ujian berlangsung.",
  "Saya siap menerima penilaian jujur serta catatan fokus dari sistem pengawas ujian untuk kemajuan belajar saya di Mau Pintar.",
];

export const HonestyPledgeModal: React.FC<HonestyPledgeModalProps> = ({
  subject,
  initialName,
  initialClass,
  initialMode,
  onSpeakPledge,
  onCancel,
  onConfirmStart,
}) => {
  const [studentName, setStudentName] = useState(initialName);
  const [studentClass, setStudentClass] = useState(initialClass || "5A");
  const [mode, setMode] = useState<ExamMode>(initialMode);
  const [pledges, setPledges] = useState<[boolean, boolean, boolean]>([false, false, false]);
  const [useFullscreen, setUseFullscreen] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  // Reset checkboxes every time the subject changes
  useEffect(() => {
    setPledges([false, false, false]);
    setErrorMsg("");
  }, [subject.id]);

  const allChecked = pledges[0] && pledges[1] && pledges[2];

  const handleReadPledge = () => {
    const text = `Persiapan ujian ${subject.name}. Silakan isi Nama Lengkap dan Kelas kamu terlebih dahulu. Kemudian bacalah tiga ikrar kejujuran berikut: Pertama, ${HONESTY_PLEDGES[0]} Kedua, ${HONESTY_PLEDGES[1]} Ketiga, ${HONESTY_PLEDGES[2]}`;
    onSpeakPledge(text);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim()) {
      setErrorMsg("Isi Nama Lengkap kamu terlebih dahulu sebelum memulai ujian.");
      return;
    }
    if (!studentClass.trim()) {
      setErrorMsg("Isi Kelas kamu terlebih dahulu (contoh: 5A).");
      return;
    }
    if (!allChecked) {
      setErrorMsg("Centang ketiga janji Ikrar Kejujuran terlebih dahulu untuk membuka soal.");
      return;
    }
    onConfirmStart({
      studentName: studentName.trim(),
      studentClass: studentClass.trim(),
      mode,
      useFullscreen,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E1B16]/80 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pledge-title"
    >
      <div className="mc-block w-full max-w-2xl bg-[#FFFDF8] overflow-hidden my-4">
        {/* Header Bar */}
        <div
          className="px-5 py-4 flex items-center justify-between border-b-2 border-[#2E2720] text-white"
          style={{ backgroundColor: subject.blockColor }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <ShieldCheck className="w-6 h-6 shrink-0" />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white/90">
                Ikrar Kejujuran &amp; Identitas Peserta
              </p>
              <h2 id="pledge-title" className="font-pixel text-base sm:text-lg truncate">
                {subject.name}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onCancel}
            className="mc-btn mc-btn-stone px-2.5 py-1.5 text-xs"
            aria-label="Tutup modal ikrar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-5">
          {/* Student Identity (No Login Required) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label
                htmlFor="student-name-input"
                className="block text-sm font-bold text-[#1E1B16] mb-1.5"
              >
                Nama Lengkap Siswa
              </label>
              <input
                id="student-name-input"
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Contoh: Nadia Putri Pratama"
                maxLength={80}
                className="w-full px-3.5 py-2.5 bg-white border-2 border-[#2E2720] text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#179E4C]"
              />
            </div>

            <div>
              <label
                htmlFor="student-class-input"
                className="block text-sm font-bold text-[#1E1B16] mb-1.5"
              >
                Kelas
              </label>
              <input
                id="student-class-input"
                type="text"
                value={studentClass}
                onChange={(e) => setStudentClass(e.target.value)}
                placeholder="Contoh: 5A"
                maxLength={20}
                className="w-full px-3.5 py-2.5 bg-white border-2 border-[#2E2720] text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#179E4C]"
              />
            </div>
          </div>

          {/* Mode Selection */}
          <div>
            <p className="text-sm font-bold text-[#1E1B16] mb-2">Pilih Mode Latihan</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setMode("simulasi")}
                className={`p-3 text-left border-2 transition-colors ${
                  mode === "simulasi"
                    ? "bg-[#E9F7EE] border-[#179E4C] shadow-[3px_3px_0_#0F6E34]"
                    : "bg-[#F3EFE4] border-[#2E2720]"
                }`}
              >
                <span className="block font-bold text-sm text-[#1E1B16]">
                  Simulasi Penuh
                </span>
                <span className="block text-xs text-[#5A5348] font-mono-num">
                  30 Soal · 45 Menit · Nilai SAS Lengkap
                </span>
              </button>

              <button
                type="button"
                onClick={() => setMode("cepat")}
                className={`p-3 text-left border-2 transition-colors ${
                  mode === "cepat"
                    ? "bg-[#E9F7EE] border-[#179E4C] shadow-[3px_3px_0_#0F6E34]"
                    : "bg-[#F3EFE4] border-[#2E2720]"
                }`}
              >
                <span className="block font-bold text-sm text-[#1E1B16]">
                  Latihan Cepat
                </span>
                <span className="block text-xs text-[#5A5348] font-mono-num">
                  10 Soal · 15 Menit · Pemanasan Kilat
                </span>
              </button>
            </div>
          </div>

          {/* 3 Honesty Checkboxes */}
          <div className="p-4 bg-[#F7EEDF] border-2 border-[#5C3A1E] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-bold text-[#5C3A1E]">
                Ikrar Kejujuran Siswa (Wajib Dicentang Semua)
              </p>
              <button
                type="button"
                onClick={handleReadPledge}
                className="mc-btn mc-btn-oak px-3 py-1.5 text-xs"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Bacakan Ikrar</span>
              </button>
            </div>

            <div className="space-y-2.5">
              {HONESTY_PLEDGES.map((text, idx) => (
                <label
                  key={idx}
                  className="flex items-start gap-3 p-2.5 bg-[#FFFDF8] border border-[#C9BFA9] cursor-pointer hover:border-[#2E2720]"
                >
                  <input
                    type="checkbox"
                    checked={pledges[idx]}
                    onChange={(e) => {
                      const next: [boolean, boolean, boolean] = [...pledges] as [
                        boolean,
                        boolean,
                        boolean
                      ];
                      next[idx] = e.target.checked;
                      setPledges(next);
                    }}
                    className="mt-0.5 w-5 h-5 accent-[#179E4C] shrink-0"
                  />
                  <span className="text-xs sm:text-sm text-[#1E1B16] leading-snug">
                    {text}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Fullscreen Option */}
          <label className="flex items-center gap-3 p-3 bg-[#ECEAE4] border-2 border-[#3B3F45] cursor-pointer">
            <input
              type="checkbox"
              checked={useFullscreen}
              onChange={(e) => setUseFullscreen(e.target.checked)}
              className="w-5 h-5 accent-[#179E4C] shrink-0"
            />
            <Maximize2 className="w-4 h-4 text-[#1E1B16] shrink-0" />
            <span className="text-xs sm:text-sm font-semibold text-[#1E1B16]">
              Aktifkan Mode Layar Penuh saat ujian berlangsung agar lebih fokus
            </span>
          </label>

          {errorMsg && (
            <div className="p-3 bg-[#FEE2E2] border-2 border-[#C83232] text-xs sm:text-sm font-semibold text-[#8E1F1F]">
              {errorMsg}
            </div>
          )}

          <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-1">
            <button
              type="button"
              onClick={onCancel}
              className="mc-btn mc-btn-stone px-4 py-2.5 text-sm"
            >
              Batal
            </button>
            <button
              type="submit"
              className="mc-btn mc-btn-emerald px-6 py-2.5 text-sm"
            >
              <Play className="w-4 h-4" />
              <span>Mulai Ujian Sekarang</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
