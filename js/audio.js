/**
 * AudioCoach — Voice Narration (Web Speech API) + Subtle Board Sound Effects (Web Audio API)
 * 100% offline, zero external audio files required.
 */

const AUDIO_PREFS_KEY = 'chess_mastery_audio_v1';

const PIECE_NAMES = {
  K: 'King',
  Q: 'Queen',
  R: 'Rook',
  B: 'Bishop',
  N: 'Knight',
};

/**
 * Convert chess algebraic notation & abbreviations into natural spoken English
 * so Web Speech TTS reads chess commentary clearly.
 */
export function formatChessForSpeech(text) {
  if (!text) return '';
  let s = text;

  // Common endgame abbreviations
  s = s.replace(/\bK\+P\s+vs\s+K\b/gi, 'King and Pawn versus King');
  s = s.replace(/\bK\+R\s+vs\s+K\b/gi, 'King and Rook versus King');
  s = s.replace(/\bK\+Q\s+vs\s+K\b/gi, 'King and Queen versus King');
  s = s.replace(/\bR\+P\s+vs\s+R\b/gi, 'Rook and Pawn versus Rook');
  s = s.replace(/\bR\+P\s+vs\s+Q\b/gi, 'Rook and Pawn versus Queen');
  s = s.replace(/\bB\+P\s+vs\s+B\b/gi, 'Bishop and Pawn versus Bishop');
  s = s.replace(/\bK\s+vs\s+K\+P\b/gi, 'King versus King and Pawn');
  s = s.replace(/\bvs\b/gi, 'versus');

  // Castling
  s = s.replace(/\bO-O-O\b/g, 'castles queenside');
  s = s.replace(/\bO-O\b/g, 'castles kingside');

  // Move numbers like "1..." or "2."
  s = s.replace(/\b(\d+)\.\.\.\s*/g, '');
  s = s.replace(/\b(\d+)\.\s+/g, '');

  // Strip annotation symbols (!, ?, ??, !!)
  s = s.replace(/[!?]{1,2}/g, '');

  // Promotion moves like a8=Q# or e8=Q+
  s = s.replace(/\b([a-h][18])=([QRBN])([+#])?/g, (_, sq, promo, chk) => {
    const suffix = chk === '#' ? ', checkmate' : chk === '+' ? ', check' : '';
    return `${sq[0]} ${sq[1]} promotes to ${PIECE_NAMES[promo]}${suffix}`;
  });

  // Piece moves like Rxe7+, Nf5+, Qb7#, Kd6, Rad1
  s = s.replace(/\b([KQRBN])([a-h1-8])?(x)?([a-h][1-8])([+#])?/g, (_, p, dis, cap, sq, chk) => {
    const piece = PIECE_NAMES[p];
    const disStr = dis ? ` ${dis}` : '';
    const action = cap ? ' takes ' : ' to ';
    const suffix = chk === '#' ? ', checkmate' : chk === '+' ? ', check' : '';
    return `${piece}${disStr}${action}${sq[0]} ${sq[1]}${suffix}`;
  });

  // Pawn captures like bxa6 or hxg5
  s = s.replace(/\b([a-h])x([a-h][1-8])([+#])?/g, (_, f, sq, chk) => {
    const suffix = chk === '#' ? ', checkmate' : chk === '+' ? ', check' : '';
    return `${f} takes ${sq[0]} ${sq[1]}${suffix}`;
  });

  // Arrows / symbols
  s = s.replace(/→/g, ' to ');
  s = s.replace(/—/g, ', ');
  s = s.replace(/[✓✕★💡]/g, '');

  return s.replace(/\s+/g, ' ').trim();
}

export class AudioCoach {
  constructor(onStateChange = null) {
    this.supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
    this.synth = this.supported ? window.speechSynthesis : null;
    this.onStateChange = onStateChange;

    this.prefs = this.loadPrefs();
    this.isSpeaking = false;
    this.isPaused = false;
    this.currentId = null;
    this.voices = [];
    this.audioCtx = null;

    if (this.supported) {
      this.loadVoices();
      if (this.synth.onvoiceschanged !== undefined) {
        this.synth.onvoiceschanged = () => this.loadVoices();
      }
    }
  }

  loadPrefs() {
    const defaults = {
      autoRead: true,
      sfx: true,
      rate: 1.0,
      voiceName: '',
    };
    try {
      const raw = localStorage.getItem(AUDIO_PREFS_KEY);
      return raw ? { ...defaults, ...JSON.parse(raw) } : defaults;
    } catch {
      return defaults;
    }
  }

  savePrefs() {
    try {
      localStorage.setItem(AUDIO_PREFS_KEY, JSON.stringify(this.prefs));
    } catch {
      // ignore
    }
  }

  loadVoices() {
    if (!this.synth) return;
    const all = this.synth.getVoices();
    if (!all || all.length === 0) return;
    // Prefer English voices first
    this.voices = all.filter((v) => v.lang && v.lang.toLowerCase().startsWith('en'));
    if (this.voices.length === 0) this.voices = all;

    if (!this.prefs.voiceName && this.voices.length > 0) {
      const preferred =
        this.voices.find((v) => /Google US English|Samantha|Natural|Daniel/i.test(v.name)) ||
        this.voices[0];
      this.prefs.voiceName = preferred.name;
    }
    this.notify();
  }

  setAutoRead(enabled) {
    this.prefs.autoRead = !!enabled;
    this.savePrefs();
    if (!enabled) this.stop();
    this.notify();
  }

  setSfx(enabled) {
    this.prefs.sfx = !!enabled;
    this.savePrefs();
    this.notify();
  }

  setRate(rate) {
    this.prefs.rate = parseFloat(rate) || 1.0;
    this.savePrefs();
    this.notify();
  }

  setVoice(name) {
    this.prefs.voiceName = name;
    this.savePrefs();
    this.notify();
  }

  notify() {
    if (this.onStateChange) this.onStateChange(this);
  }

  stop() {
    if (this.synth) {
      this.synth.cancel();
    }
    this.isSpeaking = false;
    this.isPaused = false;
    this.currentId = null;
    this.notify();
  }

  pauseOrResume() {
    if (!this.synth || !this.isSpeaking) return;
    if (this.isPaused) {
      this.synth.resume();
      this.isPaused = false;
    } else {
      this.synth.pause();
      this.isPaused = true;
    }
    this.notify();
  }

  /**
   * Speak text aloud. Cancels any in-progress speech unless queue=true.
   * Returns a Promise that resolves when speech finishes (or is cancelled).
   */
  speak(text, { id = null, queue = false, onEnd = null } = {}) {
    if (!this.supported || !text) {
      if (onEnd) onEnd();
      return Promise.resolve();
    }

    if (!queue) {
      this.synth.cancel();
    }

    const spoken = formatChessForSpeech(text);
    if (!spoken) {
      if (onEnd) onEnd();
      return Promise.resolve();
    }

    return new Promise((resolve) => {
      const utter = new SpeechSynthesisUtterance(spoken);
      utter.rate = this.prefs.rate;
      utter.pitch = 1.0;

      if (this.prefs.voiceName && this.voices.length > 0) {
        const match = this.voices.find((v) => v.name === this.prefs.voiceName);
        if (match) utter.voice = match;
      }

      utter.onstart = () => {
        this.isSpeaking = true;
        this.isPaused = false;
        this.currentId = id;
        this.notify();
      };

      const finish = () => {
        if (!this.synth.speaking && !this.synth.pending) {
          this.isSpeaking = false;
          this.isPaused = false;
          this.currentId = null;
          this.notify();
        }
        if (onEnd) onEnd();
        resolve();
      };

      utter.onend = finish;
      utter.onerror = finish;

      this.synth.speak(utter);
    });
  }

  /**
   * Speak a sequence of text chunks smoothly (avoids browser utterance length limits).
   */
  speakSequence(chunks, { id = null, onComplete = null } = {}) {
    if (!this.supported || !chunks || chunks.length === 0) {
      if (onComplete) onComplete();
      return;
    }
    this.synth.cancel();
    const cleaned = chunks.map((c) => formatChessForSpeech(c)).filter(Boolean);
    if (cleaned.length === 0) {
      if (onComplete) onComplete();
      return;
    }

    cleaned.forEach((chunk, idx) => {
      const utter = new SpeechSynthesisUtterance(chunk);
      utter.rate = this.prefs.rate;
      utter.pitch = 1.0;
      if (this.prefs.voiceName && this.voices.length > 0) {
        const match = this.voices.find((v) => v.name === this.prefs.voiceName);
        if (match) utter.voice = match;
      }

      if (idx === 0) {
        utter.onstart = () => {
          this.isSpeaking = true;
          this.isPaused = false;
          this.currentId = id;
          this.notify();
        };
      }

      if (idx === cleaned.length - 1) {
        const done = () => {
          this.isSpeaking = false;
          this.isPaused = false;
          this.currentId = null;
          this.notify();
          if (onComplete) onComplete();
        };
        utter.onend = done;
        utter.onerror = done;
      }

      this.synth.speak(utter);
    });
  }

  // =========================================================================
  // Subtle Synthesized Chess Board Sound Effects (Web Audio API)
  // =========================================================================
  ensureAudioCtx() {
    if (!this.prefs.sfx) return null;
    if (!this.audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) this.audioCtx = new Ctx();
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
    return this.audioCtx;
  }

  playTone(freq, duration, type = 'sine', gainVal = 0.08, delay = 0) {
    const ctx = this.ensureAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  playMove() {
    this.playTone(220, 0.06, 'triangle', 0.07);
  }

  playCorrect() {
    this.playTone(523.25, 0.11, 'sine', 0.08, 0);     // C5
    this.playTone(659.25, 0.16, 'sine', 0.08, 0.09);  // E5
  }

  playSolved() {
    this.playTone(523.25, 0.12, 'sine', 0.08, 0);     // C5
    this.playTone(659.25, 0.12, 'sine', 0.08, 0.1);   // E5
    this.playTone(783.99, 0.24, 'sine', 0.09, 0.2);   // G5
  }

  playWrong() {
    this.playTone(195, 0.14, 'sawtooth', 0.045, 0);
    this.playTone(155, 0.18, 'sawtooth', 0.045, 0.11);
  }
}
