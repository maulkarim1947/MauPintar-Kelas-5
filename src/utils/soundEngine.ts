// Web Speech API voice guide + Web Audio API Minecraft-inspired block sound synthesizer

export type SpeechSpeed = "normal" | "pelan";

export interface VoiceSettings {
  voiceEnabled: boolean;
  autoDubbing: boolean;
  speed: SpeechSpeed;
  sfxMuted: boolean;
}

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioContextCtor =
      window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AudioContextCtor) {
      audioCtx = new AudioContextCtor();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  durationSec: number,
  type: OscillatorType = "square",
  gainPeak = 0.08,
  delaySec = 0
) {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime + delaySec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.001, now + durationSec);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + durationSec + 0.02);
}

export function playBlockClick(sfxMuted: boolean) {
  if (sfxMuted) return;
  // Crisp Minecraft stone/wood block tap
  playTone(220, 0.045, "triangle", 0.09, 0);
  playTone(330, 0.035, "square", 0.04, 0.02);
}

export function playEmeraldChime(sfxMuted: boolean) {
  if (sfxMuted) return;
  // XP orb pickup / emerald chime
  playTone(587.33, 0.09, "sine", 0.09, 0);
  playTone(880, 0.14, "sine", 0.09, 0.07);
}

export function playRedstoneAlert(sfxMuted: boolean) {
  if (sfxMuted) return;
  // Redstone warning buzz
  playTone(185, 0.12, "sawtooth", 0.08, 0);
  playTone(146.83, 0.18, "sawtooth", 0.08, 0.11);
}

export function playLevelUp(sfxMuted: boolean) {
  if (sfxMuted) return;
  // Level up arpeggio
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, idx) => {
    playTone(n, 0.16, "triangle", 0.09, idx * 0.085);
  });
}

export function stopSpeaking() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore browser speech errors
  }
}

export function cleanTextForSpeech(raw: string): string {
  return raw
    .replace(/\.\.\.\./g, " titik titik ")
    .replace(/\.\.\./g, " titik titik ")
    .replace(/(\d+)\^(\d+)/g, "$1 pangkat $2")
    .replace(/(\d+)\s*x\s*(\d+)/gi, "$1 kali $2")
    .replace(/:/g, " dibagi ")
    .replace(/\s+/g, " ")
    .trim();
}

function pickVoice(lang: "id-ID" | "en-US"): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  const prefix = lang.toLowerCase().slice(0, 2);
  const exact = voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase());
  if (exact) return exact;
  const partial = voices.find((v) => v.lang.toLowerCase().startsWith(prefix));
  return partial || null;
}

export function speakText(
  text: string,
  options: {
    lang?: "id-ID" | "en-US";
    speed?: SpeechSpeed;
    onStart?: () => void;
    onEnd?: () => void;
  } = {}
): boolean {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    options.onEnd?.();
    return false;
  }

  const trimmed = text.trim();
  if (!trimmed) {
    options.onEnd?.();
    return false;
  }

  stopSpeaking();

  const lang = options.lang || "id-ID";
  const utterance = new SpeechSynthesisUtterance(cleanTextForSpeech(trimmed));
  utterance.lang = lang;
  utterance.rate = options.speed === "pelan" ? 0.8 : 1.0;
  utterance.pitch = 1.03;

  const matchedVoice = pickVoice(lang);
  if (matchedVoice) {
    utterance.voice = matchedVoice;
  }

  utterance.onstart = () => {
    options.onStart?.();
  };
  utterance.onend = () => {
    options.onEnd?.();
  };
  utterance.onerror = () => {
    options.onEnd?.();
  };

  try {
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    options.onEnd?.();
    return false;
  }
}
