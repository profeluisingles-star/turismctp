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

function splitLongText(text: string, maxLen = 520): string[] {
  const clean = text.trim();
  if (clean.length <= 240) return [clean];
  const sentences = clean.split(/(?<=[.!?])\s+(?=[A-Z0-9“"'])/);
  const chunks: string[] = [];
  let current = '';
  for (const s of sentences) {
    if (current && current.length + s.length > (chunks.length ? maxLen : 170) && !/(?:\b(?:Mr|Mrs|Ms|Dr)|[ap]\.m|\b[ap])\.\s*$/i.test(current)) {
      chunks.push(current.trim());
      current = s;
    } else {
      current += (current ? ' ' : '') + s;
    }
  }
  if (current.trim()) chunks.push(current.trim());
  return chunks;
}

class AcademyAudioEngine {
  private audio: HTMLAudioElement;
  private runToken = 0;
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

  private pending = new Map<string, Promise<{url?: string; error?: string}>>();
  private readonly defaultStyle = 'Warm, natural, clear English hospitality teacher speaking smoothly at a natural human pace';

  private fetchNeuralAudioUrl(text: string, voice: NeuralVoiceName, style: string, _token: number) {
    const key = JSON.stringify([voice, style, text]);
    const url = this.getCachedUrl(key);
    if (url) return Promise.resolve({url, error: undefined});
    const active = this.pending.get(key);
    if (active) return active;
    const job = this.loadVoice(text, voice, style, key).finally(() => this.pending.delete(key));
    this.pending.set(key, job);
    return job;
  }

  // Warm only the beginning of the visible lesson, then stay one line ahead.
  prepare(text: string, label: string, voice?: NeuralVoiceName, style?: string) {
    const first = splitLongText(text.trim())[0];
    if (!first || this.pending.size >= 2) return;
    void this.fetchNeuralAudioUrl(first, pickVoiceForLabel(label, voice), style || this.defaultStyle, this.runToken);
  }

  private async loadVoice(text: string, voice: NeuralVoiceName, style: string, key: string): Promise<{url?: string; error?: string}> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 30000);
    try {
      let cache: Cache | undefined;
      let id = '';
      let blob: Blob | undefined;
      try {
        const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(key));
        id = location.origin + '/lesson-audio/' + Array.from(new Uint8Array(digest), n => n.toString(16).padStart(2,'0')).join('');
        cache = await caches.open('tourism-voice-v1');
        const saved = await cache.match(id);
        if (saved && Date.now() - Number(saved.headers.get('X-Saved')) < 7 * 86400000) blob = await saved.blob();
      } catch { /* Private browsing: keep the in-memory cache. */ }
      if (!blob?.size) {
        const res = await fetch('/api/tts', {
          method:'POST', headers:{'Content-Type':'application/json'},
          body:JSON.stringify({text, voice, style}), signal:controller.signal
        });
        if (!res.ok) {
          const data = await res.json().catch(()=>null);
          return {error:data?.error || 'No se pudo cargar la voz natural. Intente de nuevo.'};
        }
        blob = await res.blob();
        if (!blob.size || !blob.type.startsWith('audio/')) return {error:'El servicio no devolvió audio.'};
        if (cache && id && blob.size < 2000000) {
          const store = cache;
          void store.put(id, new Response(blob, {headers:{'X-Saved':String(Date.now())}})).then(async () => {
            const keys = await store.keys();
            for (const k of keys.slice(0, Math.max(0,keys.length-100))) await store.delete(k);
          }).catch(()=>{});
        }
      }
      const url = URL.createObjectURL(blob);
      this.setCachedUrl(key,url);
      return {url};
    } catch { return {error:'No se pudo cargar el audio. Revise la conexión e intente de nuevo.'}; }
    finally { clearTimeout(timer); }
  }

  private async playNeuralText(
    text: string,
    label: string,
    token: number,
    voice?: NeuralVoiceName,
    style?: string
  ): Promise<{ ok: boolean; error?: string }> {
    const chosenVoice = pickVoiceForLabel(label, voice);
    const chosenStyle = style || this.defaultStyle;
    const chunks = splitLongText(text);

    for (let i = 0; i < chunks.length; i++) {
      if (token !== this.runToken) return { ok: false };
      this.emit({ isLoading: true, isPlaying: false, mode: 'neural', error: null });
      const fetched = await this.fetchNeuralAudioUrl(chunks[i], chosenVoice, chosenStyle, token);
      if (token !== this.runToken) return { ok: false };
      if (!fetched.url) {
        return { ok: false, error: fetched.error || 'No se pudo reproducir la voz natural.' };
      }
      this.emit({ isLoading: false, isPlaying: true, mode: 'neural', error: null });
      if (chunks[i+1]) this.prepare(chunks[i+1], label, chosenVoice, chosenStyle);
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
      const next = items[i+1];
      if (next && !next.url) this.prepare(next.fallbackText, next.label, next.voice, next.style);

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
