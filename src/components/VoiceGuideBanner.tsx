import React from "react";
import { Play, Square, Volume2, VolumeX, Gauge, Sparkles } from "lucide-react";
import type { VoiceSettings } from "../utils/soundEngine";

interface VoiceGuideBannerProps {
  settings: VoiceSettings;
  isSpeaking: boolean;
  currentScript: string;
  onPlay: () => void;
  onStop: () => void;
  onToggleAutoDubbing: () => void;
  onToggleSpeed: () => void;
  onToggleSfxMute: () => void;
}

export const VoiceGuideBanner: React.FC<VoiceGuideBannerProps> = ({
  settings,
  isSpeaking,
  currentScript,
  onPlay,
  onStop,
  onToggleAutoDubbing,
  onToggleSpeed,
  onToggleSfxMute,
}) => {
  return (
    <section
      aria-label="Kontrol Pemandu Suara"
      className="mc-block-oak p-3.5 sm:p-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3.5"
    >
      <div className="flex items-center gap-3 min-w-0">
        <div className="relative shrink-0">
          <img
            src="/src/assets/images/avatar_guru_pemandu_1795694418260.jpg"
            alt="Avatar Pemandu Suara"
            referrerPolicy="no-referrer"
            className="w-12 h-12 object-cover border-2 border-[#2E2720] bg-[#E5E0D3]"
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C3A1E] font-bold">
            <span>Pemandu Suara Mau Pintar</span>
            <span aria-hidden="true">·</span>
            <span>{isSpeaking ? "Sedang Membacakan" : settings.voiceEnabled ? "Siap Membimbing" : "Mode Senyap"}</span>
          </div>
          <p className="text-sm text-[#1E1B16] font-medium truncate sm:whitespace-normal sm:line-clamp-2">
            {currentScript}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onPlay}
          className="mc-btn mc-btn-emerald px-3 py-2 text-xs"
          title="Putar suara pemandu"
        >
          <Play className="w-3.5 h-3.5" />
          <span>Putar</span>
        </button>

        <button
          type="button"
          onClick={onStop}
          className="mc-btn mc-btn-redstone px-3 py-2 text-xs"
          title="Hentikan suara pemandu"
        >
          <Square className="w-3.5 h-3.5" />
          <span>Hentikan</span>
        </button>

        <button
          type="button"
          onClick={onToggleAutoDubbing}
          className={`mc-btn px-3 py-2 text-xs ${
            settings.autoDubbing && settings.voiceEnabled ? "mc-btn-gold" : "mc-btn-stone"
          }`}
          title="Aktifkan atau matikan dubbing otomatis saat berpindah soal"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Dubbing Otomatis: {settings.autoDubbing && settings.voiceEnabled ? "Aktif" : "Mati"}</span>
        </button>

        <button
          type="button"
          onClick={onToggleSpeed}
          className="mc-btn mc-btn-stone px-3 py-2 text-xs"
          title="Ubah kecepatan suara pemandu"
        >
          <Gauge className="w-3.5 h-3.5" />
          <span>Kecepatan: {settings.speed === "normal" ? "Normal" : "Pelan"}</span>
        </button>

        <button
          type="button"
          onClick={onToggleSfxMute}
          className={`mc-btn px-3 py-2 text-xs ${
            settings.sfxMuted ? "mc-btn-stone" : "mc-btn-oak"
          }`}
          title="Matikan atau nyalakan efek suara blok Minecraft"
        >
          {settings.sfxMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          <span>Efek Suara: {settings.sfxMuted ? "Mati" : "Aktif"}</span>
        </button>
      </div>
    </section>
  );
};
