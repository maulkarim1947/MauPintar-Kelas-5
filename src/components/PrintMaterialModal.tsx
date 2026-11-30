import React, { useState } from "react";
import {
  Printer,
  Download,
  BookOpen,
  CheckCircle2,
  X,
  FileText,
  Layers,
  Sparkles,
} from "lucide-react";
import { STUDY_MODULES, type SubjectStudyModule } from "../data/studyMaterials";
import {
  downloadCompleteMaterialsPdf,
  downloadSingleSubjectPdf,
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
  const [downloadSuccessMsg, setDownloadSuccessMsg] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedSubjId, setSelectedSubjId] = useState<string>(
    activeSubjectId || STUDY_MODULES[0].subjectId
  );

  if (!isOpen) return null;

  const activeModule =
    STUDY_MODULES.find((m) => m.subjectId === selectedSubjId) || STUDY_MODULES[0];

  const handleDownloadComplete = async () => {
    setIsGenerating(true);
    setDownloadSuccessMsg(null);
    try {
      // Small timeout to allow UI update
      await new Promise((r) => setTimeout(r, 60));
      const filename = downloadCompleteMaterialsPdf();
      setDownloadSuccessMsg(
        `Berhasil! File "${filename}" (20 Halaman, Maks. 2 Halaman per Mapel) sudah mulai terunduh di HP/Komputer Anda.`
      );
    } catch (err) {
      setDownloadSuccessMsg(
        `Terjadi kendala saat membuat PDF: ${err instanceof Error ? err.message : "Gagal mengunduh."}`
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownloadSingle = async () => {
    setIsGenerating(true);
    setDownloadSuccessMsg(null);
    try {
      await new Promise((r) => setTimeout(r, 60));
      const filename = downloadSingleSubjectPdf(activeModule.subjectId);
      setDownloadSuccessMsg(
        `Berhasil! File "${filename}" (2 Halaman) mata pelajaran ${activeModule.subjectName} sudah terunduh.`
      );
    } catch (err) {
      setDownloadSuccessMsg(
        `Terjadi kendala saat membuat PDF: ${err instanceof Error ? err.message : "Gagal mengunduh."}`
      );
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
    >
      <div className="mc-block w-full max-w-2xl bg-[#FFFDF8] p-5 sm:p-7 space-y-5 my-auto max-h-[92vh] overflow-y-auto">
        {/* Header Strip */}
        <div className="flex items-start justify-between gap-3 pb-3 border-b-2 border-[#E5E0D3]">
          <div className="space-y-1">
            <span className="text-xs font-bold text-[#179E4C] flex items-center gap-1.5">
              <Printer className="w-4 h-4 text-[#179E4C]" />
              <span>Print Out Materi Resmi Mau Pintar</span>
            </span>
            <h2 className="font-pixel text-xl sm:text-2xl text-[#1E1B16]">
              Cetak &amp; Unduh Buku Saku SAS
            </h2>
            <p className="text-xs sm:text-sm text-[#5A5348]">
              Format terkompresi PDF standar tinggi (maksimal 2 halaman per mata pelajaran) yang terintegrasi langsung dengan 30 soal ujian di sekolah.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-[#5A5348] hover:text-[#1E1B16] hover:bg-[#E5E0D3] rounded transition-colors"
            aria-label="Tutup modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 bg-[#E9F7EE] border-2 border-[#179E4C] space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-[#0F6E34]">
              <FileText className="w-4 h-4" />
              <span>1 File Terpadu</span>
            </div>
            <p className="text-[#3F3A32]">
              Satu kali klik langsung mengunduh 1 file PDF lengkap 20 halaman mencakup seluruh 10 mapel.
            </p>
          </div>

          <div className="p-3 bg-[#F7EEDF] border-2 border-[#5C3A1E] space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-[#5C3A1E]">
              <Layers className="w-4 h-4" />
              <span>Maks 2 Hal / Mapel</span>
            </div>
            <p className="text-[#3F3A32]">
              Didesain padat &amp; rapi: Hal 1 ringkasan teori baku &amp; tabel; Hal 2 kaidah &amp; peta kunci 30 soal.
            </p>
          </div>

          <div className="p-3 bg-[#FEF3C7] border-2 border-[#D99B16] space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-[#92400E]">
              <Sparkles className="w-4 h-4" />
              <span>Standar Tinggi</span>
            </div>
            <p className="text-[#3F3A32]">
              Buku Paket Kemendikbud, Modul KKG Sidoarjo &amp; catatan emas anti-miskonsepsi guru.
            </p>
          </div>
        </div>

        {/* Success / Status Banner */}
        {downloadSuccessMsg && (
          <div className="p-3.5 bg-[#E9F7EE] border-2 border-[#179E4C] text-[#0F6E34] text-xs sm:text-sm font-medium flex items-start gap-2.5">
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-[#179E4C]" />
            <p>{downloadSuccessMsg}</p>
          </div>
        )}

        {/* Primary Action Button: 1 File Download */}
        <div className="p-4 bg-[#F3EFE4] border-2 border-[#2E2720] space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <p className="text-sm font-bold text-[#1E1B16] flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-[#8C5A32]" />
                <span>Unduh Seluruh Materi 10 Mata Pelajaran (1 File PDF)</span>
              </p>
              <p className="text-xs text-[#5A5348]">
                Buku-Materi-Lengkap-SAS-Kelas-5-SD-Mau-Pintar.pdf · Tepat 20 Halaman (2 Hal/Mapel)
              </p>
            </div>
            <button
              type="button"
              disabled={isGenerating}
              onClick={handleDownloadComplete}
              className="mc-btn mc-btn-emerald px-5 py-3 text-sm shrink-0"
            >
              <Download className="w-4 h-4" />
              <span>{isGenerating ? "Menyiapkan PDF..." : "Unduh 1 File PDF Lengkap"}</span>
            </button>
          </div>
        </div>

        {/* Secondary Options: Single Subject Download & Native Print Preview */}
        <div className="space-y-3 pt-2 border-t-2 border-[#E5E0D3]">
          <p className="text-xs font-bold text-[#1E1B16]">
            Pilihan Tambahan Cetak / Unduh Satuan:
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex-1">
              <label htmlFor="select-print-subject" className="sr-only">
                Pilih Mata Pelajaran
              </label>
              <select
                id="select-print-subject"
                value={selectedSubjId}
                onChange={(e) => setSelectedSubjId(e.target.value)}
                className="w-full text-xs font-semibold p-2.5 bg-[#FFFDF8] border-2 border-[#2E2720]"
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
              <span>Unduh PDF Mapel Ini (2 Hal)</span>
            </button>

            <button
              type="button"
              onClick={handleNativePrint}
              className="mc-btn mc-btn-oak px-4 py-2.5 text-xs shrink-0"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Browser (A4)</span>
            </button>
          </div>

          <p className="text-[11px] text-[#5A5348] italic">
            * Seluruh materi sudah disinkronkan dengan 30 soal ujian di web ini dan buku paket resmi sekolah. Siswa yang menguasai materi ini dipastikan siap menghadapi ujian SAS di sekolahnya.
          </p>
        </div>

        {/* Footer Buttons */}
        <div className="flex justify-end pt-2">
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
