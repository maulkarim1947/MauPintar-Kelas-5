import React from "react";
import {
  Shield,
  Globe,
  ScrollText,
  BookOpen,
  BookMarked,
  Compass,
  Calculator,
  Star,
  Activity,
  Palette,
  Music,
  Footprints,
  Drama,
  Cpu,
  Play,
  Clock,
  Layers,
  Printer,
} from "lucide-react";
import type { ExamSubject } from "../data/questionBank";
import type { ExamMode } from "../types/exam";

interface SubjectGridProps {
  subjects: ExamSubject[];
  selectedMode: ExamMode;
  onChangeMode: (mode: ExamMode) => void;
  onSelectSubject: (subject: ExamSubject) => void;
  onOpenMaterial: (subject: ExamSubject) => void;
  onOpenAllMaterials: () => void;
  onOpenPrintMaterials: () => void;
  studentName: string;
  studentClass: string;
  onChangeStudentName: (val: string) => void;
  onChangeStudentClass: (val: string) => void;
}

function SubjectIcon({ iconKey }: { iconKey: string }) {
  const cls = "w-6 h-6 text-white";
  switch (iconKey) {
    case "shield":
      return <Shield className={cls} />;
    case "globe":
      return <Globe className={cls} />;
    case "scroll":
      return <ScrollText className={cls} />;
    case "book":
      return <BookMarked className={cls} />;
    case "bookOpen":
      return <BookOpen className={cls} />;
    case "compass":
      return <Compass className={cls} />;
    case "calculator":
      return <Calculator className={cls} />;
    case "star":
      return <Star className={cls} />;
    case "activity":
      return <Activity className={cls} />;
    case "palette":
      return <Palette className={cls} />;
    case "music":
      return <Music className={cls} />;
    case "dance":
      return <Footprints className={cls} />;
    case "theater":
      return <Drama className={cls} />;
    case "cpu":
      return <Cpu className={cls} />;
    default:
      return <BookOpen className={cls} />;
  }
}

export const SubjectGrid: React.FC<SubjectGridProps> = ({
  subjects,
  selectedMode,
  onChangeMode,
  onSelectSubject,
  onOpenMaterial,
  onOpenAllMaterials,
  onOpenPrintMaterials,
  studentName,
  studentClass,
  onChangeStudentName,
  onChangeStudentClass,
}) => {
  return (
    <div className="space-y-8">
      {/* Hero Banner Split */}
      <section className="mc-block overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6 bg-[#FFFDF8]">
          <div className="space-y-3">
            <p className="text-xs font-bold text-[#179E4C] tracking-wide">
              Mau Pintar Bimbingan Belajar · Persiapan SAS Kelas 5 SD
            </p>
            <h1
              className="font-pixel text-2xl sm:text-3xl lg:text-4xl text-[#1E1B16] leading-tight"
              style={{ textWrap: "balance" }}
            >
              Taklukkan Semua Mapel SAS Kelas 5 Jadi Juara!
            </h1>
            <p className="text-sm sm:text-base text-[#4A4338] leading-relaxed max-w-2xl">
              Isi Nama Lengkap dan Kelas kamu di bawah ini, pilih mode latihan, lalu klik
              kartu mata pelajaran untuk memulai ujian tanpa perlu login akun apa pun.
            </p>
          </div>

          {/* Quick Student Identity Bar + Mode Selector */}
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 bg-[#F3EFE4] border-2 border-[#2E2720]">
              <div className="sm:col-span-2">
                <label
                  htmlFor="home-student-name"
                  className="block text-xs font-bold text-[#1E1B16] mb-1"
                >
                  Nama Lengkap Peserta
                </label>
                <input
                  id="home-student-name"
                  type="text"
                  value={studentName}
                  onChange={(e) => onChangeStudentName(e.target.value)}
                  placeholder="Ketik nama lengkap kamu..."
                  className="w-full px-3 py-2 bg-white border-2 border-[#2E2720] text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#179E4C]"
                />
              </div>
              <div>
                <label
                  htmlFor="home-student-class"
                  className="block text-xs font-bold text-[#1E1B16] mb-1"
                >
                  Kelas
                </label>
                <input
                  id="home-student-class"
                  type="text"
                  value={studentClass}
                  onChange={(e) => onChangeStudentClass(e.target.value)}
                  placeholder="5A / 5B"
                  className="w-full px-3 py-2 bg-white border-2 border-[#2E2720] text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#179E4C]"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-bold text-[#5A5348]">Mode Latihan:</span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onChangeMode("simulasi")}
                  className={`mc-btn px-4 py-2 text-xs sm:text-sm ${
                    selectedMode === "simulasi" ? "mc-btn-emerald" : "mc-btn-stone"
                  }`}
                >
                  <Layers className="w-4 h-4" />
                  <span>Simulasi Penuh (30 Soal · 45 Menit)</span>
                </button>
                <button
                  type="button"
                  onClick={() => onChangeMode("cepat")}
                  className={`mc-btn px-4 py-2 text-xs sm:text-sm ${
                    selectedMode === "cepat" ? "mc-btn-gold" : "mc-btn-stone"
                  }`}
                >
                  <Clock className="w-4 h-4" />
                  <span>Latihan Cepat (10 Soal · 15 Menit)</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenAllMaterials}
                  className="mc-btn mc-btn-oak px-4 py-2 text-xs sm:text-sm"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Modul Materi Per Bab</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenPrintMaterials}
                  className="mc-btn mc-btn-stone px-4 py-2 text-xs sm:text-sm"
                >
                  <Printer className="w-4 h-4 text-[#179E4C]" />
                  <span>Print Out Materi (PDF)</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-full bg-[#2B2520] border-t-2 lg:border-t-0 lg:border-l-2 border-[#2E2720]">
          <img
            src="/src/assets/images/hero_minecraft_banner_1795694417422.jpg"
            alt="Ilustrasi arena belajar Mau Pintar bergaya Minecraft"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1E1B16]/75 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <p className="text-xs font-semibold text-[#FDE68A]">
              Target Ketuntasan KKM 75 · Pengawas Kejujuran Aktif
            </p>
            <p className="font-pixel text-base">
              {subjects.length} Mapel · {subjects.reduce((sum, s) => sum + s.questions.length, 0)} Soal Terkurasi
            </p>
          </div>
        </div>
      </section>

      {/* Subject Grid */}
      <section aria-labelledby="subjects-heading" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 id="subjects-heading" className="font-pixel text-xl sm:text-2xl text-[#1E1B16]">
              Pilih Mata Pelajaran
            </h2>
            <p className="text-sm text-[#5A5348]">
              Klik salah satu kartu mapel untuk membaca Ikrar Kejujuran dan mulai mengerjakan.
            </p>
          </div>
          <p className="text-xs font-semibold text-[#5A5348] font-mono-num">
            {selectedMode === "simulasi" ? "Mode Aktif: 30 Soal / 45 Menit" : "Mode Aktif: 10 Soal / 15 Menit"}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {subjects.map((subj) => (
            <div
              key={subj.id}
              className="mc-block flex flex-col justify-between bg-[#FFFDF8] hover:-translate-y-0.5 transition-transform"
            >
              <div>
                {/* Top block bar */}
                <div
                  className="p-3.5 border-b-2 border-[#2E2720] flex items-center justify-between"
                  style={{ backgroundColor: subj.blockColor }}
                >
                  <div className="w-10 h-10 bg-black/20 border-2 border-black/30 flex items-center justify-center">
                    <SubjectIcon iconKey={subj.iconKey} />
                  </div>
                  <span className="text-xs font-bold text-white/95 font-mono-num">
                    {selectedMode === "simulasi" ? "30 Soal" : "10 Soal"}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-4 space-y-2">
                  <div className="text-xs font-medium text-[#5A5348]">
                    <span>Kelas 5 SD</span>
                    <span aria-hidden="true"> · </span>
                    <span>{subj.voiceLang === "en-US" ? "Audio en-US" : "Audio id-ID"}</span>
                  </div>
                  <h3 className="font-bold text-base text-[#1E1B16] leading-snug">
                    {subj.name}
                  </h3>
                  <p className="text-xs text-[#5A5348] leading-relaxed">
                    {subj.desc}
                  </p>
                </div>
              </div>

              <div className="p-4 pt-0 space-y-2">
                <button
                  type="button"
                  onClick={() => onSelectSubject(subj)}
                  className="mc-btn mc-btn-emerald w-full py-2.5 px-3 text-xs sm:text-sm"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>Mulai Latihan</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenMaterial(subj)}
                  className="mc-btn mc-btn-stone w-full py-2 px-3 text-xs"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Pelajari Materi Bab</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
