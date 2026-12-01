import React, { useEffect, useState } from "react";
import {
  Printer,
  Download,
  BookOpen,
  CheckCircle2,
  X,
  FileText,
  Layers,
  Sparkles,
  Share2,
} from "lucide-react";
import { STUDY_MODULES } from "../data/studyMaterials";
import {
  downloadCompleteMaterialsPdf,
  downloadSingleSubjectPdf,
  generateCompleteStudyMaterialsPdfBlob,
  type PdfGenerationProgress,
} from "../utils/materialPdfGenerator";

interface PrintMaterialModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeSubjectId?: string;
}

export const PrintMaterialModal: React.FC<PrintMaterialModalProps> = ({
  isOpen,
  onClose,
  activeSubjectId,
}) => {
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState<PdfGenerationProgress | null>(null);
  const [selectedSubjId, setSelectedSubjId] = useState<string>(
    activeSubjectId || STUDY_MODULES[0].subjectId
  );

  useEffect(() => {
    if (isOpen && activeSubjectId) {
      setSelectedSubjId(activeSubjectId);
    }
    if (isOpen) {
      setStatusMessage(null);
      setProgress(null);
    }
  }, [isOpen, activeSubjectId]);

  if (!isOpen) return null;

  const totalModules = STUDY_MODULES.length;
  const totalPages = totalModules * 2;
  const totalQuestions = totalModules * 30;

  const activeModule =
    STUDY_MODULES.find((m) => m.subjectId === selectedSubjId) || STUDY_MODULES[0];

  const handleDownloadComplete = async () => {
    setIsGenerating(true);
    setStatusMessage(null);
    setProgress({ currentPage: 1, totalPages, subjectName: STUDY_MODULES[0].subjectName });
    try {
      const filename = await downloadCompleteMaterialsPdf((p) => setProgress(p));
      setStatusMessage({
        type: "success",
        text: `Berhasil! File "${filename}" (${totalPages} Halaman, tepat 2 halaman per mapel untuk ${totalModules} mapel) sudah mulai terunduh di perangkat Anda.`,
      });
    } catch (err) {
      setStatusMessage({
        type: "error",
        text: `Terjadi kendala saat membuat PDF: ${err instanceof Error ? err.message : "Gagal mengunduh."}`,
      });
    } finally {
      setIsGenerating(false);
      setProgress(null);
    }
  };

  const handleShareComplete = async () => {
    setIsGenerating(true);
    setStatusMessage(null);
    setProgress({ currentPage: 1, totalPages, subjectName: STUDY_MODULES[0].subjectName });
    try {
      const { blob, filename } = await generateCompleteStudyMaterialsPdfBlob((p) =>
        setProgress(p)
      );
      if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
        const file = new File([blob], filename, { type: "application/pdf" });
        if (!navigator.canShare || navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: "Buku Saku Materi SAS Kelas 5 SD — Mau Pintar",
            text: `Materi lengkap ${totalModules} mata pelajaran (${totalPages} halaman, maks. 2 halaman per mapel) terintegrasi 30 soal SAS.`,
            files: [file],
          });
          setStatusMessage({
            type: "success",
            text: "File PDF berhasil dibagikan / disimpan melalui menu bagikan perangkat Anda.",
          });
          return;
        }
      }
      // Fallback to direct download if Web Share with files isn't supported
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(() => URL.revokeObjectURL(url), 60000);
      setStatusMessage({
        type: "success",
        text: `File "${filename}" langsung diunduh ke perangkat Anda.`,
      });
    } catch (err) {
      if (!(err instanceof Error && err.name === "AbortError")) {
        setStatusMessage({
          type: "error",
          text: `Gagal membagikan file: ${err instanceof Error ? err.message : "Silakan gunakan tombol Unduh 1 File PDF."}`,
        });
      }
    } finally {
      setIsGenerating(false);
      setProgress(null);
    }
  };

  const handleDownloadSingle = async () => {
    setIsGenerating(true);
    setStatusMessage(null);
    try {
      const filename = await downloadSingleSubjectPdf(activeModule.subjectId);
      setStatusMessage({
        type: "success",
        text: `Berhasil! File "${filename}" (2 Halaman) untuk ${activeModule.subjectName} sudah terunduh.`,
      });
    } catch (err) {
      setStatusMessage({
        type: "error",
        text: `Terjadi kendala saat membuat PDF: ${err instanceof Error ? err.message : "Gagal mengunduh."}`,
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleNativePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#1E1B16]/80 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="print-modal-title"
    >
      <div className="mc-block w-full max-w-2xl bg-[#FFFDF8] p-5 sm:p-7 space-y-5 my-auto max-h-[92vh] overflow-y-auto">
        {/* Header Strip */}
        <div className="flex items-start justify-between gap-3 pb-3 border-b-2 border-[#E5E0D3]">
          <div className="space-y-1">
            <span className="text-xs font-bold text-[#179E4C] flex items-center gap-1.5">
              <Printer className="w-4 h-4 text-[#179E4C]" />
              <span>Print Out Materi Resmi Mau Pintar</span>
            </span>
            <h2
              id="print-modal-title"
              className="font-pixel text-xl sm:text-2xl text-[#1E1B16]"
            >
              Cetak &amp; Unduh Buku Saku SAS
            </h2>
            <p className="text-xs sm:text-sm text-[#4A4338]">
              Satu file PDF siap cetak A4 (maksimal 2 halaman per mata pelajaran) disusun dari Buku Paket Kemendikbudristek, Modul KKG Sidoarjo, dan terintegrasi langsung dengan 30 soal ujian.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-[#4A4338] hover:text-[#1E1B16] hover:bg-[#E5E0D3] border border-transparent hover:border-[#2E2720] transition-colors cursor-pointer"
            aria-label="Tutup modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 bg-[#E9F7EE] border-2 border-[#179E4C] space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-[#0F6E34]">
              <FileText className="w-4 h-4 shrink-0" />
              <span>1 File Terpadu ({totalPages} Hal)</span>
            </div>
            <p className="text-[#3F3A32]">
              Satu kali klik langsung mengunduh 1 file PDF lengkap mencakup seluruh {totalModules} mata pelajaran.
            </p>
          </div>

          <div className="p-3 bg-[#F7EEDF] border-2 border-[#5C3A1E] space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-[#5C3A1E]">
              <Layers className="w-4 h-4 shrink-0" />
              <span>Maks 2 Hal / Mapel</span>
            </div>
            <p className="text-[#3F3A32]">
              Hal 1 rujukan resmi, teori baku &amp; tabel; Hal 2 materi lanjutan, peta 30 soal &amp; anti-miskonsepsi.
            </p>
          </div>

          <div className="p-3 bg-[#FEF3C7] border-2 border-[#D99B16] space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-[#92400E]">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>Huruf Arab &amp; Rumus Jelas</span>
            </div>
            <p className="text-[#3F3A32]">
              Dirender beresolusi tinggi sehingga ayat Al-Qur&apos;an, tajwid, tabel, dan rumus terbaca sempurna.
            </p>
          </div>
        </div>

        {/* Progress Bar during generation */}
        {isGenerating && progress && (
          <div className="p-3.5 bg-[#F3EFE4] border-2 border-[#2E2720] space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-[#1E1B16]">
              <span>Menyiapkan: {progress.subjectName}...</span>
              <span className="font-mono-num">
                Hal. {progress.currentPage} / {progress.totalPages}
              </span>
            </div>
            <div className="w-full h-3 bg-[#E5E0D3] border border-[#2E2720]">
              <div
                className="h-full bg-[#179E4C] transition-all duration-150"
                style={{
                  width: `${Math.round((progress.currentPage / progress.totalPages) * 100)}%`,
                }}
              />
            </div>
          </div>
        )}

        {/* Success / Error Banner */}
        {statusMessage && (
          <div
            className={`p-3.5 border-2 text-xs sm:text-sm font-medium flex items-start gap-2.5 ${
              statusMessage.type === "success"
                ? "bg-[#E9F7EE] border-[#179E4C] text-[#0F6E34]"
                : "bg-[#FEE2E2] border-[#C83232] text-[#8E1F1F]"
            }`}
          >
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
            <p>{statusMessage.text}</p>
          </div>
        )}

        {/* Primary Action Box: 1 File Download */}
        <div className="p-4 bg-[#F3EFE4] border-2 border-[#2E2720] space-y-3">
          <div className="space-y-1">
            <p className="text-sm font-bold text-[#1E1B16] flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-[#8C5A32]" />
              <span>Unduh Seluruh Materi {totalModules} Mata Pelajaran (1 File PDF)</span>
            </p>
            <p className="text-xs text-[#4A4338]">
              Buku-Materi-Lengkap-SAS-Kelas-5-SD-Mau-Pintar.pdf · {totalPages} Halaman A4 Siap Cetak
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              disabled={isGenerating}
              onClick={handleDownloadComplete}
              className="mc-btn mc-btn-emerald px-5 py-3 text-sm flex-1 sm:flex-initial"
            >
              <Download className="w-4 h-4" />
              <span>{isGenerating ? "Menyiapkan PDF..." : "Unduh 1 File PDF Lengkap"}</span>
            </button>
            <button
              type="button"
              disabled={isGenerating}
              onClick={handleShareComplete}
              className="mc-btn mc-btn-stone px-4 py-3 text-xs sm:text-sm"
            >
              <Share2 className="w-4 h-4" />
              <span>Bagikan / Simpan ke HP</span>
            </button>
          </div>
        </div>

        {/* Secondary Options: Single Subject Download & Native Print */}
        <div className="space-y-3 pt-2 border-t-2 border-[#E5E0D3]">
          <p className="text-xs font-bold text-[#1E1B16]">
            Pilihan Tambahan Unduh Satuan per Mata Pelajaran (2 Halaman):
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
            <div className="flex-1">
              <label htmlFor="select-print-subject" className="sr-only">
                Pilih Mata Pelajaran
              </label>
              <select
                id="select-print-subject"
                value={selectedSubjId}
                onChange={(e) => setSelectedSubjId(e.target.value)}
                disabled={isGenerating}
                className="w-full text-xs font-semibold p-2.5 bg-[#FFFDF8] border-2 border-[#2E2720] text-[#1E1B16]"
              >
                {STUDY_MODULES.map((m) => (
                  <option key={m.subjectId} value={m.subjectId}>
                    {m.subjectName} (2 Halaman)
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              disabled={isGenerating}
              onClick={handleDownloadSingle}
              className="mc-btn mc-btn-gold px-4 py-2.5 text-xs shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Unduh Mapel Ini (2 Hal)</span>
            </button>

            <button
              type="button"
              disabled={isGenerating}
              onClick={handleNativePrint}
              className="mc-btn mc-btn-oak px-4 py-2.5 text-xs shrink-0"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Cetak Halaman Web</span>
            </button>
          </div>

          <p className="text-xs text-[#5A5348]">
            Seluruh rangkuman sudah diselaraskan dengan Buku Paket Kemendikbudristek, Modul KKG SD Sidoarjo, dan {totalQuestions} soal ujian SAS di aplikasi ini.
          </p>
        </div>

        {/* Footer Buttons */}
        <div className="flex justify-end pt-1">
          <button
            type="button"
            onClick={onClose}
            className="mc-btn mc-btn-stone px-5 py-2 text-xs sm:text-sm"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
