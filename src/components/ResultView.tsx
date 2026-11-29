import React from "react";
import {
  CheckCircle2,
  XCircle,
  BarChart3,
  Home,
  Volume2,
  ShieldCheck,
  CloudCheck,
  Clock,
  Download,
  Award,
  Share2,
  Lock,
} from "lucide-react";
import type { ExamResultRecord } from "../types/exam";
import type { ScoreCardFormat } from "../utils/scoreImageGenerator";

interface ResultViewProps {
  result: ExamResultRecord;
  scoreCardDataUrl?: string | null;
  scoreCardFilename?: string;
  scoreCardSealCode?: string;
  onRedownloadCard: (format?: ScoreCardFormat) => void;
  onShareCard?: () => void;
  onSpeakSummary: () => void;
  onGoAnalytics: () => void;
  onGoHome: () => void;
}

export const ResultView: React.FC<ResultViewProps> = ({
  result,
  scoreCardDataUrl,
  scoreCardFilename,
  scoreCardSealCode,
  onRedownloadCard,
  onShareCard,
  onSpeakSummary,
  onGoAnalytics,
  onGoHome,
}) => {
  const passed = result.analysis.kkmPassed;
  const isReadyTomorrow = result.analysis.readinessStatus === "Siap Ujian Besok";

  return (
    <div className="space-y-6">
      {/* Main Trophy & Score Card */}
      <section className="mc-block overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-4 bg-[#1E1B16] p-6 flex flex-col items-center justify-center text-center border-b-2 lg:border-b-0 lg:border-r-2 border-[#2E2720]">
          <img
            src="/src/assets/images/trophy_juara_minecraft_1795694422803.jpg"
            alt="Trofi Juara Mau Pintar Minecraft"
            referrerPolicy="no-referrer"
            className="w-44 h-44 object-cover border-2 border-[#D99B16] shadow-[4px_4px_0_#000] mb-4"
          />
          <p className="font-pixel text-xs text-[#FDE68A]">
            {passed ? "Lulus Target KKM 75" : "Ayo Berlatih Lagi"}
          </p>
          <p className="font-mono-num text-5xl font-bold text-white mt-1">
            {result.score}
          </p>
          <p className="text-xs text-[#C9BFA9] mt-1">Nilai Akhir (Skala 0–100)</p>
          <div className="mt-3 px-3 py-1.5 bg-[#2E2720] border border-[#D99B16] text-xs font-bold text-[#FDE68A] font-mono-num">
            Percobaan ke-{result.attemptNumber}
          </div>
        </div>

        <div className="lg:col-span-8 p-6 sm:p-8 bg-[#FFFDF8] flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#5A5348]">
              <span>{result.studentName}</span>
              <span aria-hidden="true">·</span>
              <span>Kelas {result.studentClass}</span>
              <span aria-hidden="true">·</span>
              <span>{result.subjectName}</span>
              <span aria-hidden="true">·</span>
              <span>{result.mode === "simulasi" ? "Simulasi Penuh" : "Latihan Cepat"}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-num font-bold text-[#1E1B16]">
                Percobaan ke-{result.attemptNumber}
              </span>
            </div>
            <h1 className="font-pixel text-2xl sm:text-3xl text-[#1E1B16]">
              {isReadyTomorrow
                ? "SUDAH SIAP UJIAN BESOK!"
                : "HARUS BELAJAR LAGI!"}
            </h1>

            {/* Readiness Verdict Box */}
            <div
              className={`p-3.5 border-2 flex items-start gap-3 ${
                isReadyTomorrow
                  ? "bg-[#E9F7EE] border-[#179E4C] text-[#0F6E34]"
                  : "bg-[#FEE2E2] border-[#C83232] text-[#8E1F1F]"
              }`}
            >
              <Award className="w-5 h-5 shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <p className="text-xs font-bold uppercase tracking-wide">
                  Keterangan Kesiapan: {result.analysis.readinessStatus}
                </p>
                <p className="text-sm font-semibold leading-relaxed">
                  {result.analysis.readinessNote}
                </p>
              </div>
            </div>

            <p className="text-sm text-[#4A4338] leading-relaxed">
              {result.analysis.readingComprehensionNote}{" "}
              {result.analysis.honestyNote}
            </p>
          </div>

          {/* 4 Metric Tiles */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 bg-[#E9F7EE] border-2 border-[#179E4C]">
              <span className="text-xs font-bold text-[#0F6E34] block">Benar</span>
              <span className="font-mono-num text-2xl font-bold text-[#1E1B16]">
                {result.correctCount}/{result.totalQuestions}
              </span>
            </div>
            <div className="p-3 bg-[#FEE2E2] border-2 border-[#C83232]">
              <span className="text-xs font-bold text-[#8E1F1F] block">Salah / Kosong</span>
              <span className="font-mono-num text-2xl font-bold text-[#1E1B16]">
                {result.wrongCount}
              </span>
            </div>
            <div className="p-3 bg-[#F3EFE4] border-2 border-[#2E2720]">
              <span className="text-xs font-bold text-[#5A5348] block">Kejujuran</span>
              <span className="text-sm font-bold text-[#1E1B16] block mt-1">
                {result.honestyStatus}
              </span>
              <span className="text-[11px] font-mono-num text-[#5A5348]">
                {result.totalViolations} kecurangan
              </span>
            </div>
            <div className="p-3 bg-[#F3EFE4] border-2 border-[#2E2720]">
              <span className="text-xs font-bold text-[#5A5348] block">Percobaan &amp; Durasi</span>
              <span className="font-mono-num text-lg font-bold text-[#1E1B16] block mt-0.5">
                Ke-{result.attemptNumber}
              </span>
              <span className="font-mono-num text-xs text-[#5A5348] flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {Math.floor(result.durationSeconds / 60)}m {result.durationSeconds % 60}d
              </span>
            </div>
          </div>

          {/* Auto-Download Photo Backup + Sync Status */}
          <div className="space-y-4">
            <div className="p-3.5 bg-[#F7EEDF] border-2 border-[#5C3A1E] space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="space-y-1">
                  <p className="text-xs font-bold text-[#5C3A1E] flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-[#0F6E34]" />
                    <span>Backup Foto Hasil Ujian Otomatis + Stempel Resmi Mau Pintar</span>
                  </p>
                  <p className="text-xs text-[#3F3A32]">
                    {scoreCardFilename
                      ? `File "${scoreCardFilename}" otomatis diunduh ke perangkat (cek folder Unduhan/Download di HP). Jika browser HP menahan unduhan otomatis, pakai tombol di bawah.`
                      : "Gunakan tombol di bawah untuk mengunduh kartu bukti hasil ujian berstempel resmi Mau Pintar."}
                  </p>
                  {scoreCardSealCode && (
                    <p className="text-[11px] font-mono-num font-bold text-[#0F6E34]">
                      Segel Anti-Edit Resmi: {scoreCardSealCode}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onRedownloadCard("png")}
                  className="mc-btn mc-btn-gold px-3.5 py-2 text-xs"
                >
                  <Download className="w-4 h-4" />
                  <span>Unduh PNG (Asli)</span>
                </button>
                <button
                  type="button"
                  onClick={() => onRedownloadCard("jpeg")}
                  className="mc-btn mc-btn-oak px-3.5 py-2 text-xs"
                >
                  <Download className="w-4 h-4" />
                  <span>Unduh JPG (Galeri HP)</span>
                </button>
                {onShareCard && (
                  <button
                    type="button"
                    onClick={onShareCard}
                    className="mc-btn mc-btn-emerald px-3.5 py-2 text-xs"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>Simpan / Bagikan ke HP</span>
                  </button>
                )}
              </div>
            </div>

            {scoreCardDataUrl && (
              <div className="border-2 border-[#2E2720] bg-[#F3EFE4] p-2.5">
                <p className="text-[11px] font-bold text-[#5A5348] mb-2">
                  Pratinjau Kartu Bukti Berstempel Mau Pintar (Di HP bisa juga tekan-tahan gambar lalu Simpan):
                </p>
                <img
                  src={scoreCardDataUrl}
                  alt="Kartu Bukti Hasil Ujian Mau Pintar Berstempel Resmi"
                  className="w-full max-w-xl border-2 border-[#2E2720]"
                />
              </div>
            )}

            <div className="p-3 bg-[#ECEAE4] border-2 border-[#3B3F45] flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#1E1B16]">
              <div className="flex items-center gap-2">
                <CloudCheck className="w-4 h-4 text-[#179E4C]" />
                <span>
                  Status Penyimpanan:{" "}
                  {result.syncStatus === "synced"
                    ? "Tersinkron Otomatis ke Google Spreadsheet Guru"
                    : result.syncMessage || "Tersimpan Lokal & Backup Foto PNG"}
                </span>
              </div>
              <span className="font-mono-num text-[#5A5348]">ID: {result.sessionId}</span>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onSpeakSummary}
                className="mc-btn mc-btn-oak px-4 py-2.5 text-sm"
              >
                <Volume2 className="w-4 h-4" />
                <span>Bacakan Ringkasan Nilai</span>
              </button>
              <button
                type="button"
                onClick={onGoAnalytics}
                className="mc-btn mc-btn-emerald px-4 py-2.5 text-sm"
              >
                <BarChart3 className="w-4 h-4" />
                <span>Lihat Analitik Nilai</span>
              </button>
              <button
                type="button"
                onClick={onGoHome}
                className="mc-btn mc-btn-stone px-4 py-2.5 text-sm"
              >
                <Home className="w-4 h-4" />
                <span>Pilih Mapel Lain</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Answer Review */}
      <section className="mc-block p-6 bg-[#FFFDF8] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-pixel text-lg text-[#1E1B16]">
              Koreksi Jawaban Per Nomor
            </h2>
            <p className="text-xs text-[#5A5348]">
              {result.analysis.wrongQuestionNumbers.length > 0
                ? `Nomor yang perlu dipelajari kembali: ${result.analysis.wrongQuestionNumbers.join(", ")}`
                : "Semua nomor dijawab dengan benar!"}
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-[#5A5348]">
            <ShieldCheck className="w-4 h-4 text-[#179E4C]" />
            <span>{result.analysis.kkmLabel}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {result.details.map((d) => (
            <div
              key={d.questionNumber}
              className={`p-3.5 border-2 flex items-start justify-between gap-3 ${
                d.isCorrect
                  ? "bg-[#F4FBF6] border-[#179E4C]"
                  : "bg-[#FEF2F2] border-[#C83232]"
              }`}
            >
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2 text-xs font-bold">
                  <span className="font-mono-num">No. {d.questionNumber}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    Jawaban Kamu: {d.selectedOriginalKey || "Kosong"} · Kunci:{" "}
                    {d.correctKey}
                  </span>
                </div>
                <p className="text-xs text-[#3F3A32] line-clamp-2">
                  {d.questionSnippet}
                </p>
              </div>
              {d.isCorrect ? (
                <CheckCircle2 className="w-5 h-5 text-[#179E4C] shrink-0" />
              ) : (
                <XCircle className="w-5 h-5 text-[#C83232] shrink-0" />
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
