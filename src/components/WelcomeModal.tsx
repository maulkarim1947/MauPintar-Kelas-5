import React from "react";
import { Volume2, VolumeX, Trophy } from "lucide-react";
import { SUBJECTS } from "../data/questionBank";

interface WelcomeModalProps {
  onStartWithVoice: () => void;
  onStartSilent: () => void;
}

export const WelcomeModal: React.FC<WelcomeModalProps> = ({
  onStartWithVoice,
  onStartSilent,
}) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E1B16]/85 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-title"
    >
      <div className="mc-block w-full max-w-2xl overflow-hidden bg-[#FFFDF8]">
        {/* Top Scenic Banner */}
        <div className="relative h-44 sm:h-52 w-full bg-[#2B2520] overflow-hidden border-b-2 border-[#2E2720]">
          <img
            src="/src/assets/images/hero_minecraft_banner_1795694417422.jpg"
            alt="Suasana belajar Mau Pintar bergaya Minecraft"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1E1B16]/90 via-[#1E1B16]/40 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3">
            <img
              src="/src/assets/images/logo_mau_pintar_1795694419073.jpg"
              alt="Logo Mau Pintar Bimbingan Belajar"
              referrerPolicy="no-referrer"
              className="w-14 h-14 object-cover border-2 border-[#FFFDF8] shadow-[2px_2px_0_#1E1B16] shrink-0 bg-[#0F3D24]"
            />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#FDE68A] tracking-wide">
                Mau Pintar Bimbingan Belajar · Persiapan SAS Kelas 5 SD
              </p>
              <h2 className="font-pixel text-lg sm:text-xl text-white leading-snug">
                Arena Juara SAS Kelas 5
              </h2>
            </div>
          </div>
        </div>

        {/* Main Welcome Content */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex items-start gap-4 p-4 bg-[#F7EEDF] border-2 border-[#5C3A1E]">
            <img
              src="/src/assets/images/avatar_guru_pemandu_1795694418260.jpg"
              alt="Pemandu Suara Mau Pintar"
              referrerPolicy="no-referrer"
              className="w-16 h-16 object-cover border-2 border-[#2E2720] shrink-0 bg-[#E5E0D3]"
            />
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-[#5C3A1E]">
                Pemandu Suara Guru Mau Pintar
              </p>
              <h1
                id="welcome-title"
                className="font-pixel text-xl sm:text-2xl text-[#1E1B16] leading-snug"
                style={{ textWrap: "balance" }}
              >
                Apakah kamu sudah siap menjadi juara di kelasmu???
              </h1>
              <p className="text-sm text-[#4A4338] leading-relaxed">
                Aktifkan pemandu suara berbahasa Indonesia dan efek suara blok Minecraft
                untuk membimbingmu dari mengisi nama, membaca ikrar kejujuran, membacakan
                setiap soal, hingga melihat hasil nilai.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm text-[#3F3A32] bg-[#F3EFE4] p-3.5 border-2 border-[#C9BFA9]">
            <div>
              <span className="font-bold text-[#1E1B16] block">{SUBJECTS.length} Mata Pelajaran</span>
              <span className="text-xs text-[#5A5348]">
                {SUBJECTS.reduce((sum, s) => sum + s.questions.length, 0)} soal resmi lengkap dengan bacaan
              </span>
            </div>
            <div>
              <span className="font-bold text-[#1E1B16] block">Tanpa Login Siswa</span>
              <span className="text-xs text-[#5A5348]">Cukup isi Nama Lengkap &amp; Kelas</span>
            </div>
            <div>
              <span className="font-bold text-[#1E1B16] block">Nilai Otomatis</span>
              <span className="text-xs text-[#5A5348]">Analisis KKM 75 &amp; rekap guru 24 jam</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <button
              type="button"
              onClick={onStartWithVoice}
              className="mc-btn mc-btn-emerald flex-1 py-3.5 px-5 text-sm sm:text-base"
            >
              <Trophy className="w-5 h-5 shrink-0" />
              <span>Iya, Saya Siap Jadi Juara!</span>
              <Volume2 className="w-4 h-4 shrink-0" />
            </button>
            <button
              type="button"
              onClick={onStartSilent}
              className="mc-btn mc-btn-stone py-3.5 px-5 text-sm"
            >
              <VolumeX className="w-4 h-4 shrink-0" />
              <span>Masuk Tanpa Suara</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
