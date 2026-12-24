export type PlaybackRate = 0.75 | 1 | 1.15;

export interface AudioState {
  isPlaying: boolean;
  activeId: string | null;
  label: string;
  rate: PlaybackRate;
  mode: 'studio' | 'speech' | null;
}

type Listener = (state: AudioState) => void;

class AcademyAudioEngine {
  private audio: HTMLAudioElement;
  private runToken = 0;
  private listeners = new Set<Listener>();
  private state: AudioState = {
    isPlaying: false,
    activeId: null,
    label: '',
    rate: 1,
    mode: null,
  };

  constructor() {
    this.audio = new Audio();
    this.audio.preload = 'none';
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener(this.state);
    return () => {
      this.listeners.delete(listener);
    };
  }

  getState(): AudioState {
    return this.state;
  }

  private emit(partial: Partial<AudioState>): void {
    this.state = { ...this.state, ...partial };
    for (const listener of this.listeners) {
      listener(this.state);
    }
  }

  setRate(rate: PlaybackRate): void {
    this.audio.playbackRate = rate;
    this.emit({ rate });
  }

  stop(): void {
    this.runToken++;
    try {
      this.audio.pause();
      this.audio.currentTime = 0;
    } catch {
      // Safe no-op
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this.emit({ isPlaying: false, activeId: null, label: '', mode: null });
  }

  private pickEnglishVoice(): SpeechSynthesisVoice | null {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;
    return (
      voices.find((v) => v.lang === 'en-US' && /natural|samantha|google|aria|guy/i.test(v.name)) ||
      voices.find((v) => v.lang.startsWith('en-US')) ||
      voices.find((v) => v.lang.startsWith('en')) ||
      null
    );
  }

  private playMp3(url: string, token: number): Promise<boolean> {
    return new Promise((resolve) => {
      if (token !== this.runToken) return resolve(false);
      this.audio.pause();
      this.audio.src = url;
      this.audio.playbackRate = this.state.rate;

      const finish = (ok: boolean) => {
        this.audio.onended = null;
        this.audio.onerror = null;
        resolve(ok);
      };

      this.audio.onended = () => finish(true);
      this.audio.onerror = () => finish(false);

      const p = this.audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => finish(false));
      }
    });
  }

  private speakText(text: string, token: number): Promise<boolean> {
    return new Promise((resolve) => {
      if (token !== this.runToken) return resolve(false);
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        return resolve(false);
      }

      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-US';
      const voice = this.pickEnglishVoice();
      if (voice) utter.voice = voice;
      utter.rate = this.state.rate === 0.75 ? 0.76 : this.state.rate === 1.15 ? 1.1 : 0.96;

      utter.onend = () => resolve(true);
      utter.onerror = () => resolve(false);
      window.speechSynthesis.speak(utter);
    });
  }

  async playClip(options: {
    id: string;
    label: string;
    url?: string;
    fallbackText: string;
  }): Promise<void> {
    this.stop();
    const token = this.runToken;

    if (options.url) {
      this.emit({ isPlaying: true, activeId: options.id, label: options.label, mode: 'studio' });
      const ok = await this.playMp3(options.url, token);
      if (token !== this.runToken) return;
      if (ok) {
        this.emit({ isPlaying: false, activeId: null, label: '', mode: null });
        return;
      }
    }

    this.emit({ isPlaying: true, activeId: options.id, label: options.label, mode: 'speech' });
    await this.speakText(options.fallbackText, token);
    if (token === this.runToken) {
      this.emit({ isPlaying: false, activeId: null, label: '', mode: null });
    }
  }

  async playSequence(
    items: Array<{ id: string; label: string; url?: string; fallbackText: string }>,
    gapMs = 280,
    onStep?: (index: number) => void
  ): Promise<void> {
    this.stop();
    const token = this.runToken;

    for (let i = 0; i < items.length; i++) {
      if (token !== this.runToken) return;
      const item = items[i];
      onStep?.(i);
      const mode: 'studio' | 'speech' = item.url ? 'studio' : 'speech';
      this.emit({ isPlaying: true, activeId: item.id, label: item.label, mode });

      let ok = false;
      if (item.url) {
        ok = await this.playMp3(item.url, token);
      }
      if (!ok && token === this.runToken) {
        this.emit({ mode: 'speech' });
        await this.speakText(item.fallbackText, token);
      }

      if (token !== this.runToken) return;
      if (i < items.length - 1 && gapMs > 0) {
        await new Promise((r) => setTimeout(r, gapMs / this.state.rate));
      }
    }

    if (token === this.runToken) {
      onStep?.(-1);
      this.emit({ isPlaying: false, activeId: null, label: '', mode: null });
    }
  }

  async spellWord(
    word: string,
    letterAudioMap: Record<string, string>,
    idPrefix = 'spell'
  ): Promise<void> {
    const clean = word.toUpperCase().replace(/[^A-Z]/g, '');
    const items = clean.split('').map((ch, idx) => ({
      id: `${idPrefix}-${idx}`,
      label: `Spelling ${word} (${ch})`,
      url: letterAudioMap[ch],
      fallbackText: ch.toLowerCase(),
    }));
    await this.playSequence(items, 420);
  }
}

export const audioEngine = new AcademyAudioEngine();
