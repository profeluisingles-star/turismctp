import { useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  HelpCircle,
  Play,
  RotateCcw,
  Square,
  Volume2,
  XCircle,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  DIALOGUES,
  LANGUAGE_EXPRESSIONS,
  LETTER_AUDIO,
  SENTENCE_BUILDERS,
  SPELLING_NAMES,
} from '../data/content';
import type { DialogueSceneId, LanguageExpression } from '../types/academy';
import type { AudioState } from '../utils/audio';
import { audioEngine } from '../utils/audio';
import { ImageWithFallback } from './ImageWithFallback';

interface LanguageViewProps {
  audioState: AudioState;
}

const LANG_CATS: Array<'All' | LanguageExpression['category']> = [
  'All',
  'Requests',
  'Questions',
  'Dates & Times',
  'Directions',
  'Clarifying',
];

export function LanguageView({ audioState }: LanguageViewProps) {
  const [cat, setCat] = useState<'All' | LanguageExpression['category']>('All');
  const [showEs, setShowEs] = useState(true);

  const items = useMemo(
    () => (cat === 'All' ? LANGUAGE_EXPRESSIONS : LANGUAGE_EXPRESSIONS.filter((e) => e.category === cat)),
    [cat]
  );

  return (
    <section className="space-y-5">
      <div className="rounded-3xl border border-stone-200/90 bg-white p-5 shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A] sm:p-7">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
              Hour 2 · Useful Language Bank
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Polite Requests, Questions & Directions
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Tap the speaker button to hear natural intonation. Use the speed selector above to practice slowly at 0.75×.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowEs((v) => !v)}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl border border-stone-200 bg-stone-50 px-3.5 text-sm font-medium text-slate-700 transition hover:bg-stone-100 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-200"
          >
            {showEs ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
            <span>{showEs ? 'Hide Spanish' : 'Show Spanish'}</span>
          </button>
        </div>

        <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-1">
          {LANG_CATS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-xl border px-3.5 text-sm font-medium transition ${
                cat === c
                  ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-400 dark:bg-teal-500 dark:text-slate-950'
                  : 'border-stone-200 bg-white text-slate-700 hover:bg-stone-50 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-200'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3.5 md:grid-cols-2">
        {items.map((expr) => {
          const isPlaying = audioState.activeId === `expr-${expr.id}` && audioState.isPlaying;
          return (
            <article
              key={expr.id}
              className={`flex flex-col justify-between rounded-2xl border p-4 shadow-xs transition sm:p-5 ${
                isPlaying
                  ? 'border-teal-500 bg-teal-50/50 dark:border-teal-400 dark:bg-teal-950/30'
                  : 'border-stone-200/90 bg-white dark:border-emerald-950/70 dark:bg-[#111C1A]'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                    {expr.category} · {expr.audioUrl ? 'Studio audio' : 'Natural voice'}
                  </p>
                  <p className="mt-1.5 font-display text-lg font-semibold leading-snug text-slate-900 dark:text-white">
                    {expr.en}
                  </p>
                  {showEs && (
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{expr.es}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    void audioEngine.playClip({
                      id: `expr-${expr.id}`,
                      label: expr.category,
                      url: expr.audioUrl,
                      fallbackText: expr.en,
                    })
                  }
                  aria-label={`Play expression: ${expr.en}`}
                  className={`inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl transition active:scale-95 ${
                    isPlaying
                      ? 'bg-teal-700 text-white dark:bg-teal-400 dark:text-slate-950'
                      : 'bg-teal-700/10 text-teal-800 hover:bg-teal-700/20 dark:bg-teal-400/15 dark:text-teal-300'
                  }`}
                >
                  <Volume2 className="h-5 w-5" />
                </button>
              </div>
              <p className="mt-3 border-t border-stone-100 pt-2.5 text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
                Tip: {expr.tip}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

interface DialoguesViewProps {
  onMarkDone: () => void;
  audioState: AudioState;
}

export function DialoguesView({ onMarkDone, audioState }: DialoguesViewProps) {
  const [sceneId, setSceneId] = useState<DialogueSceneId>('Hotel');
  const [activeLineIdx, setActiveLineIdx] = useState(-1);
  const [showEs, setShowEs] = useState(true);
  const [roleHide, setRoleHide] = useState<'none' | 'staff' | 'guest'>('none');
  const lineRefs = useRef<Array<HTMLDivElement | null>>([]);

  const scene = DIALOGUES.find((d) => d.id === sceneId) ?? DIALOGUES[0];
  const isPlayingScene = audioState.isPlaying && audioState.activeId?.startsWith(`dlg-${scene.id}-`);

  const handlePlayFull = () => {
    if (isPlayingScene) {
      audioEngine.stop();
      setActiveLineIdx(-1);
      return;
    }
    onMarkDone();
    const items = scene.lines.map((line, i) => ({
      id: `dlg-${scene.id}-${i}`,
      label: `${scene.title} · ${line.speaker}`,
      url: line.audioUrl,
      fallbackText: line.text,
    }));
    void audioEngine.playSequence(items, 320, (idx) => {
      setActiveLineIdx(idx);
      if (idx >= 0) {
        lineRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  };

  const handlePlayLine = (idx: number) => {
    const line = scene.lines[idx];
    setActiveLineIdx(idx);
    onMarkDone();
    void audioEngine.playClip({
      id: `dlg-${scene.id}-${idx}`,
      label: `${scene.title} · ${line.speaker}`,
      url: line.audioUrl,
      fallbackText: line.text,
    });
  };

  return (
    <section className="space-y-5">
      {/* Scene selector */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
        {DIALOGUES.map((d) => {
          const active = d.id === sceneId;
          return (
            <button
              key={d.id}
              type="button"
              onClick={() => {
                audioEngine.stop();
                setActiveLineIdx(-1);
                setSceneId(d.id);
              }}
              className={`min-h-[44px] shrink-0 whitespace-nowrap rounded-xl border px-4 text-sm font-semibold transition ${
                active
                  ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-400 dark:bg-teal-500 dark:text-slate-950'
                  : 'border-stone-200 bg-white text-slate-700 hover:bg-stone-50 dark:border-slate-700 dark:bg-[#111C1A] dark:text-slate-200'
              }`}
            >
              {d.id}
              {d.isBonus ? ' · Bonus' : ''}
            </button>
          );
        })}
      </div>

      {/* Main split panel */}
      <div className="overflow-hidden rounded-3xl border border-stone-200/90 bg-white shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A]">
        <div className="grid lg:grid-cols-[340px_1fr]">
          {/* Left visual context card */}
          <div className="border-b border-stone-100 lg:border-r lg:border-b-0 dark:border-slate-800/80">
            <div className="relative h-48 w-full lg:h-52">
              <ImageWithFallback src={scene.image} alt={scene.imageAlt} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                <p className="text-[11px] font-medium tracking-wider text-teal-200 uppercase">
                  {scene.setting}
                </p>
                <h2 className="font-display text-xl font-bold">{scene.title}</h2>
              </div>
            </div>

            <div className="space-y-4 p-5">
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {scene.subtitle} · <span className="font-medium text-slate-800 dark:text-slate-100">{scene.durationHint}</span>
              </p>

              <button
                type="button"
                onClick={handlePlayFull}
                className={`flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl text-sm font-semibold transition active:scale-[0.98] ${
                  isPlayingScene
                    ? 'bg-amber-600 text-white hover:bg-amber-700'
                    : 'bg-teal-700 text-white hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400'
                }`}
              >
                {isPlayingScene ? (
                  <>
                    <Square className="h-4 w-4 fill-current" />
                    <span>Stop dialogue</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4 fill-current" />
                    <span>Listen to full dialogue</span>
                  </>
                )}
              </button>

              <div className="space-y-2 border-t border-stone-100 pt-4 dark:border-slate-800/80">
                <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  Key booking details
                </p>
                <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                  {scene.keyDetails.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Controls */}
              <div className="space-y-2 border-t border-stone-100 pt-4 dark:border-slate-800/80">
                <button
                  type="button"
                  onClick={() => setShowEs((v) => !v)}
                  className="flex min-h-[42px] w-full items-center justify-between rounded-xl border border-stone-200 bg-stone-50 px-3.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-200"
                >
                  <span>Spanish subtitles</span>
                  <span>{showEs ? 'ON' : 'OFF'}</span>
                </button>

                <div>
                  <p className="mb-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                    Role-play practice (hide a speaker):
                  </p>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        ['none', 'Show all'],
                        ['staff', 'Play Staff'],
                        ['guest', 'Play Guest'],
                      ] as const
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setRoleHide(id)}
                        className={`min-h-[38px] rounded-lg px-2 text-xs font-semibold transition ${
                          roleHide === id
                            ? 'bg-slate-900 text-white dark:bg-teal-400 dark:text-slate-950'
                            : 'bg-stone-100 text-slate-600 hover:bg-stone-200 dark:bg-slate-800 dark:text-slate-300'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right interactive transcript */}
          <div className="space-y-3 p-4 sm:p-6">
            {scene.lines.map((line, i) => {
              const isCurrent =
                activeLineIdx === i || audioState.activeId === `dlg-${scene.id}-${i}`;
              const hiddenForRole = roleHide === line.role;
              const isGuest = line.role === 'guest';

              return (
                <div
                  key={`${scene.id}-${i}`}
                  ref={(el) => {
                    lineRefs.current[i] = el;
                  }}
                  className={`flex ${isGuest ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`w-full max-w-lg rounded-2xl border p-4 transition-all ${
                      isCurrent
                        ? 'border-teal-600 bg-teal-50/80 shadow-xs ring-2 ring-teal-500/20 dark:border-teal-400 dark:bg-teal-950/45'
                        : isGuest
                          ? 'border-amber-200/80 bg-amber-50/45 dark:border-amber-900/50 dark:bg-amber-950/20'
                          : 'border-stone-200 bg-stone-50/70 dark:border-slate-800 dark:bg-slate-900/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                        {line.speaker}
                      </span>
                      <button
                        type="button"
                        onClick={() => handlePlayLine(i)}
                        aria-label={`Play line by ${line.speaker}`}
                        className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold transition active:scale-95 ${
                          isCurrent
                            ? 'bg-teal-700 text-white dark:bg-teal-400 dark:text-slate-950'
                            : 'bg-white text-teal-800 hover:bg-teal-50 dark:bg-slate-800 dark:text-teal-300'
                        }`}
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                        <span>Repeat</span>
                      </button>
                    </div>

                    {hiddenForRole ? (
                      <p className="mt-2 rounded-xl border border-dashed border-slate-300 px-3 py-2 text-sm italic text-slate-500 dark:border-slate-700 dark:text-slate-400">
                        Your turn! Speak the {line.speaker.toLowerCase()} line aloud, then press Repeat to check.
                      </p>
                    ) : (
                      <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-900 sm:text-base dark:text-white">
                        {line.text}
                      </p>
                    )}

                    {showEs && !hiddenForRole && (
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{line.es}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

interface SpellingViewProps {
  streak: number;
  onSuccess: (nextStreak: number) => void;
}

export function SpellingView({ streak, onSuccess }: SpellingViewProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [typed, setTyped] = useState('');
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [revealed, setRevealed] = useState(false);

  const current = SPELLING_NAMES[currentIdx];

  const speakCurrent = (name = current.name) => {
    void audioEngine.spellWord(name, LETTER_AUDIO, `spell-${name}`);
  };

  const handleNewName = () => {
    const nextIdx = (currentIdx + 1) % SPELLING_NAMES.length;
    setCurrentIdx(nextIdx);
    setTyped('');
    setFeedback('idle');
    setRevealed(false);
    speakCurrent(SPELLING_NAMES[nextIdx].name);
  };

  const handleCheck = () => {
    const ok = typed.trim().toLowerCase() === current.name.toLowerCase();
    if (ok) {
      setFeedback('correct');
      onSuccess(streak + 1);
    } else {
      setFeedback('wrong');
    }
  };

  return (
    <section className="rounded-3xl border border-stone-200/90 bg-white p-5 shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A] sm:p-7">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
            Hour 2 · Audio Dictation
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
            Guest Surname Spelling
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Listen carefully to each letter as the guest spells their last name, then type it accurately.
          </p>
        </div>
        <p className="font-mono text-sm font-semibold text-teal-700 tabular-nums dark:text-teal-400">
          Streak: {streak} · Name {currentIdx + 1}/{SPELLING_NAMES.length}
        </p>
      </div>

      <div className="mt-6 rounded-2xl border border-stone-200/80 bg-stone-50/70 p-5 dark:border-slate-800 dark:bg-slate-900/40">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
          Booking context: <strong className="text-slate-800 dark:text-slate-200">{current.context}</strong> · {current.originHint}
        </p>

        <div className="mt-4 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => speakCurrent()}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-teal-700 px-5 text-sm font-semibold text-white transition hover:bg-teal-800 active:scale-[0.98] dark:bg-teal-500 dark:text-slate-950"
          >
            <Volume2 className="h-5 w-5" />
            <span>Play spelling</span>
          </button>

          <button
            type="button"
            onClick={handleNewName}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:bg-stone-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <ArrowRight className="h-4 w-4" />
            <span>Next name</span>
          </button>

          <button
            type="button"
            onClick={() => setRevealed((r) => !r)}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 text-sm font-medium text-slate-700 transition hover:bg-stone-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            {revealed ? <EyeOff className="h-4 w-4" /> : <HelpCircle className="h-4 w-4" />}
            <span>{revealed ? 'Hide answer' : 'Show hint'}</span>
          </button>
        </div>

        {/* Visual letter tiles when revealed or solved */}
        {(revealed || feedback === 'correct') && (
          <div className="mt-4 flex flex-wrap gap-2" aria-label="Letter tiles">
            {current.name
              .toUpperCase()
              .split('')
              .map((ch, idx) => (
                <button
                  key={`${ch}-${idx}`}
                  type="button"
                  onClick={() =>
                    void audioEngine.playClip({
                      id: `ltr-${ch}-${idx}`,
                      label: `Letter ${ch}`,
                      url: LETTER_AUDIO[ch],
                      fallbackText: ch.toLowerCase(),
                    })
                  }
                  className="flex h-12 w-11 items-center justify-center rounded-xl border border-teal-300 bg-white font-mono text-lg font-bold text-teal-800 shadow-xs transition hover:bg-teal-50 dark:border-teal-700 dark:bg-slate-900 dark:text-teal-300"
                >
                  {ch}
                </button>
              ))}
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleCheck();
          }}
          className="mt-5 flex flex-col gap-3 sm:flex-row"
        >
          <input
            type="text"
            value={typed}
            onChange={(e) => {
              setTyped(e.target.value);
              if (feedback !== 'idle') setFeedback('idle');
            }}
            autoComplete="off"
            autoCapitalize="words"
            placeholder="Type the surname you heard…"
            className="min-h-[48px] flex-1 rounded-xl border border-stone-300 bg-white px-4 text-base font-medium text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          />
          <button
            type="submit"
            className="min-h-[48px] rounded-xl bg-slate-900 px-6 text-sm font-semibold text-white transition hover:bg-slate-800 active:scale-[0.98] dark:bg-white dark:text-slate-950 dark:hover:bg-stone-200"
          >
            Check answer
          </button>
        </form>

        {feedback === 'correct' && (
          <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="h-5 w-5" />
            Correct! The surname is {current.name}.
          </p>
        )}
        {feedback === 'wrong' && (
          <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-rose-700 dark:text-rose-400">
            <XCircle className="h-5 w-5" />
            Not quite. Press Play spelling again (try 0.75× speed if needed).
          </p>
        )}
      </div>
    </section>
  );
}

interface SentencesViewProps {
  onMarkDone: () => void;
}

function shuffleWords(sentence: string): Array<{ id: string; word: string }> {
  const words = sentence.split(' ').map((word, idx) => ({ id: `${idx}-${word}`, word }));
  for (let i = words.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [words[i], words[j]] = [words[j], words[i]];
  }
  return words;
}

export function SentencesView({ onMarkDone }: SentencesViewProps) {
  const [index, setIndex] = useState(0);
  const item = SENTENCE_BUILDERS[index];
  const [bank, setBank] = useState<Array<{ id: string; word: string }>>(() =>
    shuffleWords(SENTENCE_BUILDERS[0].target)
  );
  const [chosen, setChosen] = useState<Array<{ id: string; word: string }>>([]);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [solved, setSolved] = useState<Record<number, boolean>>({});

  const goTo = (nextIdx: number) => {
    const safe = (nextIdx + SENTENCE_BUILDERS.length) % SENTENCE_BUILDERS.length;
    setIndex(safe);
    setBank(shuffleWords(SENTENCE_BUILDERS[safe].target));
    setChosen([]);
    setStatus('idle');
  };

  const addWord = (chip: { id: string; word: string }) => {
    setChosen((prev) => [...prev, chip]);
    setBank((prev) => prev.filter((c) => c.id !== chip.id));
    setStatus('idle');
  };

  const removeWord = (chip: { id: string; word: string }) => {
    setChosen((prev) => prev.filter((c) => c.id !== chip.id));
    setBank((prev) => [...prev, chip]);
    setStatus('idle');
  };

  const checkSentence = () => {
    const built = chosen.map((c) => c.word).join(' ');
    if (built === item.target) {
      setStatus('correct');
      setSolved((prev) => ({ ...prev, [index]: true }));
      onMarkDone();
      void audioEngine.playClip({
        id: `sb-${item.id}`,
        label: 'Correct sentence',
        fallbackText: item.target,
      });
    } else {
      setStatus('wrong');
    }
  };

  const resetCurrent = () => {
    setBank(shuffleWords(item.target));
    setChosen([]);
    setStatus('idle');
  };

  return (
    <section className="rounded-3xl border border-stone-200/90 bg-white p-5 shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A] sm:p-7">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
            Hour 2 · Word Order Workshop
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
            Build the Sentence
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Tap the words in the right order to form a natural tourism reservation sentence.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            aria-label="Previous sentence"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-stone-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <span className="font-mono text-sm font-semibold tabular-nums text-slate-700 dark:text-slate-200">
            {index + 1}/{SENTENCE_BUILDERS.length}
          </span>
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            aria-label="Next sentence"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-stone-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="mt-5 rounded-2xl border border-stone-200 bg-stone-50/70 p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
              {item.hint} {solved[index] ? '· Completed' : ''}
            </p>
            <p className="mt-0.5 text-base font-semibold text-slate-900 dark:text-white">
              {item.es}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              void audioEngine.playClip({
                id: `sb-hint-${item.id}`,
                label: 'Sentence audio hint',
                fallbackText: item.target,
              })
            }
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-stone-200 bg-white px-3.5 text-xs font-semibold text-teal-800 transition hover:bg-teal-50 dark:border-slate-700 dark:bg-slate-800 dark:text-teal-300"
          >
            <Volume2 className="h-4 w-4" />
            <span>Listen hint</span>
          </button>
        </div>

        {/* Built sentence slot */}
        <div className="mt-4 flex min-h-[76px] flex-wrap items-center gap-2 rounded-2xl border-2 border-dashed border-teal-500/40 bg-white p-3 dark:bg-slate-950/60">
          {chosen.length === 0 ? (
            <span className="text-sm text-slate-400 dark:text-slate-500">
              Tap words below to assemble your sentence here…
            </span>
          ) : (
            chosen.map((chip) => (
              <button
                key={chip.id}
                type="button"
                onClick={() => removeWord(chip)}
                className="min-h-[44px] rounded-xl bg-teal-700 px-3.5 text-sm font-semibold text-white shadow-xs transition hover:bg-teal-800 active:scale-95 dark:bg-teal-500 dark:text-slate-950"
              >
                {chip.word}
              </button>
            ))
          )}
        </div>

        {/* Available word bank */}
        <div className="mt-4 flex flex-wrap gap-2">
          {bank.map((chip) => (
            <button
              key={chip.id}
              type="button"
              onClick={() => addWord(chip)}
              className="min-h-[44px] rounded-xl border border-stone-300 bg-white px-3.5 text-sm font-medium text-slate-800 shadow-xs transition hover:border-teal-600 hover:text-teal-800 active:scale-95 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-teal-400"
            >
              {chip.word}
            </button>
          ))}
        </div>

        {/* Action row */}
        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={checkSentence}
            disabled={chosen.length === 0}
            className="min-h-[46px] rounded-xl bg-slate-900 px-5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-40 dark:bg-white dark:text-slate-950"
          >
            Check sentence
          </button>
          <button
            type="button"
            onClick={resetCurrent}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 text-sm font-medium text-slate-700 transition hover:bg-stone-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset</span>
          </button>
          {status === 'correct' && index < SENTENCE_BUILDERS.length - 1 && (
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              className="min-h-[46px] rounded-xl bg-teal-700 px-5 text-sm font-semibold text-white dark:bg-teal-500 dark:text-slate-950"
            >
              Next sentence
            </button>
          )}
        </div>

        {status === 'correct' && (
          <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="h-5 w-5" />
            Excellent! “{item.target}.”
          </p>
        )}
        {status === 'wrong' && (
          <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-rose-700 dark:text-rose-400">
            <XCircle className="h-5 w-5" />
            Check the word order and try again — tap any word above to move it back.
          </p>
        )}
      </div>
    </section>
  );
}
