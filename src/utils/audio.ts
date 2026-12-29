export type PlaybackRate = 0.75 | 1 | 1.15;
export type NeuralVoiceName = 'Kore' | 'Puck' | 'Charon' | 'Fenrir' | 'Zephyr';

export interface AudioState {
  isPlaying: boolean;
  isLoading: boolean;
  activeId: string | null;
  label: string;
  rate: PlaybackRate;
  mode: 'studio' | 'neural' | null;
  error: string | null;
}

type Listener = (state: AudioState) => void;

const MAX_CLIENT_CACHE = 80;

function pickVoiceForLabel(label: string, explicitVoice?: NeuralVoiceName): NeuralVoiceName {
  if (explicitVoice) return explicitVoice;
  const normalized = label.trim().toLowerCase();
  if (
    /\b(carlos|david|john|mark|tom|alex|luis|mateo|daniel|robert|mr\.|waiter|chef|driver|guide|officer|captain|mechanic|bellboy|pilot|bartender|father|husband|brother|boy|man|host)\b/.test(
      normalized
    )
  ) {
    return 'Puck';
  }
  if (/\b(manager|director|inspector|supervisor|judge|auditor|professor)\b/.test(normalized)) {
    return 'Charon';
  }
  if (/\b(guest|tourist|client|customer|visitor|traveler|passenger|caller)\b/.test(normalized)) {
    return 'Zephyr';
  }
  return 'Kore';
}

function splitLongText(text: string, maxLen = 2200): string[] {
  const clean = text.trim();
  if (clean.length <= maxLen) return [clean];
  const sentences = clean.match(/[^.!?]+[.!?]*\s*/g) || [clean];
  const chunks: string[] = [];
  let current = '';
  for (const s of sentences) {
    if ((current + s).length > maxLen && current) {
      chunks.push(current.trim());
      current = s;
    } else {
      current += s;
    }
  }
  if (current.trim()) chunks.push(current.trim());
  return chunks;
}

class AcademyAudioEngine {
  private audio: HTMLAudioElement;
  private runToken = 0;
  private abortController: AbortController | null = null;
  private listeners = new Set<Listener>();
  private urlCache = new Map<string, string>();
  private state: AudioState = {
    isPlaying: false,
    isLoading: false,
    activeId: null,
    label: '',
    rate: 1,
    mode: null,
    error: null,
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

  clearError(): void {
    if (this.state.error) {
      this.emit({ error: null });
    }
  }

  setRate(rate: PlaybackRate): void {
    this.audio.playbackRate = rate;
    this.emit({ rate });
  }

  stop(): void {
    this.runToken++;
    if (this.abortController) {
      this.abortController.abort();
      this.abortController = null;
    }
    try {
      this.audio.pause();
      this.audio.currentTime = 0;
    } catch {
      // Safe no-op
    }
    this.emit({
      isPlaying: false,
      isLoading: false,
      activeId: null,
      label: '',
      mode: null,
      error: null,
    });
  }

  private getCachedUrl(key: string): string | null {
    const url = this.urlCache.get(key);
    if (!url) return null;
    this.urlCache.delete(key);
    this.urlCache.set(key, url);
    return url;
  }

  private setCachedUrl(key: string, url: string): void {
    const existing = this.urlCache.get(key);
    if (existing) {
      if (existing !== url) URL.revokeObjectURL(existing);
      this.urlCache.delete(key);
    }
    while (this.urlCache.size >= MAX_CLIENT_CACHE) {
      const oldestKey = this.urlCache.keys().next().value;
      if (!oldestKey) break;
      const oldestUrl = this.urlCache.get(oldestKey);
      if (oldestUrl) URL.revokeObjectURL(oldestUrl);
      this.urlCache.delete(oldestKey);
    }
    this.urlCache.set(key, url);
  }

  private playAudioSrc(url: string, token: number): Promise<boolean> {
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

  private async fetchNeuralAudioUrl(
    text: string,
    voice: NeuralVoiceName,
    style: string,
    token: number
  ): Promise<{ url?: string; error?: string; aborted?: boolean }> {
    const cacheKey = `${voice}|${style}|${text}`;
    const cached = this.getCachedUrl(cacheKey);
    if (cached) return { url: cached };

    const controller = new AbortController();
    this.abortController = controller;

    try {
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, voice, style }),
        signal: controller.signal,
      });

      if (token !== this.runToken) return { aborted: true };

      if (!res.ok) {
        let message = 'No se pudo cargar la voz natural en este momento.';
        try {
          const data = (await res.json()) as { error?: string; detail?: string };
          if (data?.error) {
            message = data.detail ? `${data.error} (${data.detail})` : data.error;
          }
        } catch {
          // keep default message
        }
        return { error: message };
      }

      const contentType = (res.headers.get('content-type') || '').toLowerCase();
      if (!contentType.startsWith('audio/')) {
        return {
          error:
            'El servidor de voz natural aún no está activo en Netlify. Revise GEMINI_API_KEY y vuelva a desplegar.',
        };
      }

      const blob = await res.blob();
      if (token !== this.runToken) return { aborted: true };
      const objectUrl = URL.createObjectURL(blob);
      this.setCachedUrl(cacheKey, objectUrl);
      return { url: objectUrl };
    } catch (err) {
      if ((err as { name?: string })?.name === 'AbortError' || token !== this.runToken) {
        return { aborted: true };
      }
      return { error: 'Sin conexión para cargar el audio con voz natural. Verifique su red.' };
    } finally {
      if (this.abortController === controller) {
        this.abortController = null;
      }
    }
  }

  private async playNeuralText(
    text: string,
    label: string,
    token: number,
    voice?: NeuralVoiceName,
    style?: string
  ): Promise<{ ok: boolean; error?: string }> {
    const chosenVoice = pickVoiceForLabel(label, voice);
    const chosenStyle =
      style ||
      'Warm, natural, clear English hospitality teacher speaking smoothly at a natural human pace';
    const chunks = splitLongText(text);

    for (let i = 0; i < chunks.length; i++) {
      if (token !== this.runToken) return { ok: false };
      this.emit({ isLoading: true, isPlaying: false, mode: 'neural', error: null });
      const fetched = await this.fetchNeuralAudioUrl(chunks[i], chosenVoice, chosenStyle, token);
      if (fetched.aborted || token !== this.runToken) return { ok: false };
      if (!fetched.url) {
        return { ok: false, error: fetched.error || 'No se pudo reproducir la voz natural.' };
      }
      this.emit({ isLoading: false, isPlaying: true, mode: 'neural', error: null });
      const ok = await this.playAudioSrc(fetched.url, token);
      if (!ok || token !== this.runToken) return { ok: false };
    }

    return { ok: true };
  }

  async playClip(options: {
    id: string;
    label: string;
    url?: string;
    fallbackText: string;
    voice?: NeuralVoiceName;
    style?: string;
  }): Promise<void> {
    this.stop();
    const token = this.runToken;

    if (options.url) {
      this.emit({
        isPlaying: true,
        isLoading: false,
        activeId: options.id,
        label: options.label,
        mode: 'studio',
        error: null,
      });
      const ok = await this.playAudioSrc(options.url, token);
      if (token !== this.runToken) return;
      if (ok) {
        this.emit({ isPlaying: false, isLoading: false, activeId: null, label: '', mode: null });
        return;
      }
    }

    const cleanText = options.fallbackText.trim();
    if (!cleanText) {
      this.emit({ isPlaying: false, isLoading: false, activeId: null, label: '', mode: null });
      return;
    }

    this.emit({
      isPlaying: false,
      isLoading: true,
      activeId: options.id,
      label: options.label,
      mode: 'neural',
      error: null,
    });
    const res = await this.playNeuralText(
      cleanText,
      options.label,
      token,
      options.voice,
      options.style
    );
    if (token !== this.runToken) return;
    if (res.error) {
      this.emit({
        isPlaying: false,
        isLoading: false,
        activeId: null,
        label: options.label,
        mode: 'neural',
        error: res.error,
      });
      return;
    }
    this.emit({ isPlaying: false, isLoading: false, activeId: null, label: '', mode: null });
  }

  async playSequence(
    items: Array<{
      id: string;
      label: string;
      url?: string;
      fallbackText: string;
      voice?: NeuralVoiceName;
      style?: string;
    }>,
    gapMs = 260,
    onStep?: (index: number) => void
  ): Promise<void> {
    this.stop();
    const token = this.runToken;

    for (let i = 0; i < items.length; i++) {
      if (token !== this.runToken) return;
      const item = items[i];
      onStep?.(i);

      let ok = false;
      if (item.url) {
        this.emit({
          isPlaying: true,
          isLoading: false,
          activeId: item.id,
          label: item.label,
          mode: 'studio',
          error: null,
        });
        ok = await this.playAudioSrc(item.url, token);
      }
      if (!ok && token === this.runToken) {
        this.emit({
          isPlaying: false,
          isLoading: true,
          activeId: item.id,
          label: item.label,
          mode: 'neural',
          error: null,
        });
        const res = await this.playNeuralText(
          item.fallbackText,
          item.label,
          token,
          item.voice,
          item.style
        );
        if (res.error && token === this.runToken) {
          onStep?.(-1);
          this.emit({
            isPlaying: false,
            isLoading: false,
            activeId: null,
            label: item.label,
            mode: 'neural',
            error: res.error,
          });
          return;
        }
      }

      if (token !== this.runToken) return;
      if (i < items.length - 1 && gapMs > 0) {
        await new Promise((r) => setTimeout(r, gapMs / this.state.rate));
      }
    }

    if (token === this.runToken) {
      onStep?.(-1);
      this.emit({ isPlaying: false, isLoading: false, activeId: null, label: '', mode: null });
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
      fallbackText: `The letter ${ch}`,
      style: 'Clear, slow, friendly English teacher pronouncing one letter',
    }));
    await this.playSequence(items, 420);
  }
}

export const audioEngine = new AcademyAudioEngine();
