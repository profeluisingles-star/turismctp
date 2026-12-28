import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Eye,
  EyeOff,
  RotateCw,
  Search,
  Sparkles,
  Volume2,
  Trophy,
  RefreshCw,
} from 'lucide-react';
import { VOCABULARY, VOCAB_CATEGORY_META } from '../data/content';
import type { VocabCategory, VocabItem } from '../types/academy';
import type { AudioState } from '../utils/audio';
import { audioEngine } from '../utils/audio';
import { ImageWithFallback } from './ImageWithFallback';

interface VocabularyViewProps {
  masteredWords: Record<string, boolean>;
  onToggleMastered: (id: string) => void;
  onMarkDone: () => void;
  audioState: AudioState;
}

export function VocabularyView({
  masteredWords,
  onToggleMastered,
  onMarkDone,
  audioState,
}: VocabularyViewProps) {
  const [category, setCategory] = useState<VocabCategory>('Hotel');
  const [query, setQuery] = useState('');
  const [showEsByDefault, setShowEsByDefault] = useState(true);
  const [onlyUnmastered, setOnlyUnmastered] = useState(false);
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [listenedCount, setListenedCount] = useState(0);

  const meta = VOCAB_CATEGORY_META[category];

  const categoryItems = useMemo(
    () => VOCABULARY.filter((item) => item.category === category),
    [category]
  );

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return categoryItems.filter((item) => {
      if (onlyUnmastered && masteredWords[item.id]) return false;
      if (!q) return true;
      return (
        item.en.toLowerCase().includes(q) ||
        item.es.toLowerCase().includes(q) ||
        item.example.toLowerCase().includes(q)
      );
    });
  }, [categoryItems, query, onlyUnmastered, masteredWords]);

  const masteredInCategory = categoryItems.filter((i) => masteredWords[i.id]).length;
  const totalMastered = VOCABULARY.filter((i) => masteredWords[i.id]).length;

  const handlePlayWord = (item: VocabItem) => {
    void audioEngine.playClip({
      id: `vocab-${item.id}`,
      label: item.en,
      url: item.audioUrl,
      fallbackText: item.en,
    });
    const nextCount = listenedCount + 1;
    setListenedCount(nextCount);
    if (nextCount >= 3 || totalMastered >= 3) {
      onMarkDone();
    }
  };

  const handlePlayExample = (item: VocabItem) => {
    void audioEngine.playClip({
      id: `vocab-ex-${item.id}`,
      label: item.en,
      fallbackText: item.example,
    });
    onMarkDone();
  };

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6">
      {/* Visual category header */}
      <div className="overflow-hidden rounded-3xl border border-stone-200/80 bg-white shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A]">
        <div className="grid md:grid-cols-[1.25fr_1fr]">
          <div className="p-5 sm:p-6">
            <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
              Hour 1 · Visual Vocabulary Deck
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
              {meta.label} Terms ({categoryItems.length})
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
              {meta.description}. Tap any card to flip between English and Spanish, listen to pronunciation, and mark mastered words.
            </p>

            {/* Category selector */}
            <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Vocabulary categories">
              {(['Hotel', 'Restaurant', 'Travel'] as VocabCategory[]).map((cat) => {
                const count = VOCABULARY.filter((v) => v.category === cat).length;
                const active = cat === category;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(cat)}
                    className={`min-h-[44px] rounded-xl border px-4 text-sm font-semibold transition active:scale-[0.98] ${
                      active
                        ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-400 dark:bg-teal-500 dark:text-slate-950'
                        : 'border-stone-200 bg-stone-50 text-slate-700 hover:border-teal-500/50 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-200'
                    }`}
                  >
                    {cat} <span className="ml-1 font-mono text-xs opacity-80">{count}</span>
                  </button>
                );
              })}
            </div>

            <p className="mt-4 text-xs text-slate-500 tabular-nums dark:text-slate-400">
              Mastered in {category}: <strong className="text-slate-800 dark:text-slate-100">{masteredInCategory}/{categoryItems.length}</strong> · Total mastered: <strong className="text-teal-700 dark:text-teal-400">{totalMastered}/{VOCABULARY.length}</strong>
            </p>
          </div>

          <div className="relative h-44 w-full md:h-auto">
            <ImageWithFallback
              src={meta.image}
              alt={meta.alt}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search English or Spanish word…"
            className="min-h-[44px] w-full rounded-xl border border-stone-200 bg-white pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-[#111C1A] dark:text-white dark:placeholder:text-slate-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowEsByDefault((v) => !v)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-stone-200 bg-white px-3.5 text-sm font-medium text-slate-700 transition hover:bg-stone-50 dark:border-slate-700 dark:bg-[#111C1A] dark:text-slate-200 dark:hover:bg-slate-900"
          >
            {showEsByDefault ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
            <span>{showEsByDefault ? 'Spanish visible' : 'Quiz yourself (hide ES)'}</span>
          </button>

          <button
            type="button"
            onClick={() => setOnlyUnmastered((v) => !v)}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-3.5 text-sm font-medium transition ${
              onlyUnmastered
                ? 'border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-400 dark:bg-teal-950/60 dark:text-teal-200'
                : 'border-stone-200 bg-white text-slate-700 hover:bg-stone-50 dark:border-slate-700 dark:bg-[#111C1A] dark:text-slate-200 dark:hover:bg-slate-900'
            }`}
          >
            <Sparkles className="h-4 w-4" />
            <span>To review only</span>
          </button>
        </div>
      </div>

      {/* Flashcard grid */}
      {filteredItems.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-stone-300 bg-white/70 p-8 text-center dark:border-slate-700 dark:bg-[#111C1A]/60">
          <p className="font-medium text-slate-700 dark:text-slate-200">
            No matching words in this filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setOnlyUnmastered(false);
            }}
            className="mt-3 min-h-[44px] rounded-xl bg-teal-700 px-4 text-sm font-semibold text-white dark:bg-teal-500 dark:text-slate-950"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => {
            const mastered = Boolean(masteredWords[item.id]);
            const isFlipped = Boolean(flippedIds[item.id]);
            const showEs = showEsByDefault ? !isFlipped : isFlipped;
            const isPlayingWord = audioState.activeId === `vocab-${item.id}` && audioState.isPlaying;
            const isPlayingEx = audioState.activeId === `vocab-ex-${item.id}` && audioState.isPlaying;

            return (
              <article
                key={item.id}
                className={`card-flip flex flex-col justify-between rounded-2xl border p-4 shadow-xs ${
                  mastered
                    ? 'border-emerald-300 bg-emerald-50/45 dark:border-emerald-800/80 dark:bg-emerald-950/25'
                    : 'border-stone-200/90 bg-white dark:border-emerald-950/70 dark:bg-[#111C1A]'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
                        {item.en}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        {item.audioUrl ? 'Studio audio' : 'Natural voice'}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handlePlayWord(item)}
                      aria-label={`Listen to ${item.en}`}
                      className={`inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl transition active:scale-95 ${
                        isPlayingWord
                          ? 'bg-teal-700 text-white dark:bg-teal-400 dark:text-slate-950'
                          : 'bg-teal-700/10 text-teal-800 hover:bg-teal-700/20 dark:bg-teal-400/15 dark:text-teal-300 dark:hover:bg-teal-400/25'
                      }`}
                    >
                      <Volume2 className="h-5 w-5" />
                    </button>
                  </div>

                  {/* Flip translation panel */}
                  <button
                    type="button"
                    onClick={() => toggleFlip(item.id)}
                    className="mt-3 flex min-h-[46px] w-full items-center justify-between rounded-xl bg-stone-100/80 px-3.5 py-2 text-left text-sm transition hover:bg-stone-200/70 dark:bg-slate-900/60 dark:hover:bg-slate-800/80"
                  >
                    <span
                      className={
                        showEs
                          ? 'font-medium text-slate-800 dark:text-slate-100'
                          : 'italic text-slate-500 dark:text-slate-400'
                      }
                    >
                      {showEs ? item.es : 'Tap to reveal Spanish'}
                    </span>
                    <RotateCw className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
                  </button>

                  {/* Example sentence */}
                  <div className="mt-3 border-t border-stone-100 pt-2.5 dark:border-slate-800/80">
                    <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      “{item.example}”
                    </p>
                    {showEs && (
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        {item.exampleEs}
                      </p>
                    )}
                  </div>
                </div>

                {/* Card footer actions */}
                <div className="mt-3 flex items-center justify-between gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => handlePlayExample(item)}
                    className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium transition ${
                      isPlayingEx
                        ? 'bg-amber-100 text-amber-900 dark:bg-amber-900/40 dark:text-amber-200'
                        : 'text-slate-600 hover:bg-stone-100 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    <span>Example</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onToggleMastered(item.id);
                      onMarkDone();
                    }}
                    className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3 text-xs font-semibold transition active:scale-[0.97] ${
                      mastered
                        ? 'bg-emerald-700 text-white dark:bg-emerald-500 dark:text-slate-950'
                        : 'border border-stone-200 bg-white text-slate-700 hover:border-emerald-500 hover:text-emerald-700 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:border-emerald-400'
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" />
                    <span>{mastered ? 'Mastered' : 'Got it'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

interface MemoryCard {
  uid: string;
  pairId: string;
  label: string;
  lang: 'en' | 'es';
  audioUrl?: string;
}

function buildDeck(deckCat: VocabCategory | 'Mixed', pairCount: number): MemoryCard[] {
  const pool =
    deckCat === 'Mixed'
      ? VOCABULARY
      : VOCABULARY.filter((item) => item.category === deckCat);

  const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, pairCount);
  const cards: MemoryCard[] = [];
  for (const item of shuffled) {
    cards.push({
      uid: `${item.id}-en`,
      pairId: item.id,
      label: item.en,
      lang: 'en',
      audioUrl: item.audioUrl,
    });
    cards.push({
      uid: `${item.id}-es`,
      pairId: item.id,
      label: item.es,
      lang: 'es',
    });
  }
  return cards.sort(() => Math.random() - 0.5);
}

interface MemoryViewProps {
  bestMoves?: number;
  onComplete: (moves: number) => void;
}

export function MemoryView({ bestMoves, onComplete }: MemoryViewProps) {
  const [deckCat, setDeckCat] = useState<VocabCategory | 'Mixed'>('Mixed');
  const [cards, setCards] = useState<MemoryCard[]>(() => buildDeck('Mixed', 6));
  const [flipped, setFlipped] = useState<string[]>([]);
  const [matched, setMatched] = useState<Record<string, boolean>>({});
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [locked, setLocked] = useState(false);

  const pairCount = 6;
  const matchedPairs = Object.keys(matched).length;
  const isWon = matchedPairs === pairCount;

  useEffect(() => {
    if (isWon || moves === 0) return;
    const timer = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(timer);
  }, [isWon, moves]);

  const startNewGame = (nextCat: VocabCategory | 'Mixed' = deckCat) => {
    setDeckCat(nextCat);
    setCards(buildDeck(nextCat, pairCount));
    setFlipped([]);
    setMatched({});
    setMoves(0);
    setSeconds(0);
    setLocked(false);
  };

  const handleCardTap = (card: MemoryCard) => {
    if (locked || flipped.includes(card.uid) || matched[card.pairId]) return;

    if (card.lang === 'en') {
      void audioEngine.playClip({
        id: `mem-${card.uid}`,
        label: card.label,
        url: card.audioUrl,
        fallbackText: card.label,
      });
    }

    const nextFlipped = [...flipped, card.uid];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      const nextMoves = moves + 1;
      setMoves(nextMoves);
      const first = cards.find((c) => c.uid === nextFlipped[0]);
      if (first && first.pairId === card.pairId) {
        const nextMatched = { ...matched, [card.pairId]: true };
        setMatched(nextMatched);
        setFlipped([]);
        if (Object.keys(nextMatched).length === pairCount) {
          onComplete(nextMoves);
        }
      } else {
        setLocked(true);
        window.setTimeout(() => {
          setFlipped([]);
          setLocked(false);
        }, 780);
      }
    }
  };

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  return (
    <section className="rounded-3xl border border-stone-200/90 bg-white p-5 shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A] sm:p-7">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
            Hour 1 · Interactive Matching Game
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
            EN ↔ ES Memory Match
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Match each English hospitality term with its Spanish meaning. Audio plays automatically when you tap an English card.
          </p>
        </div>

        <button
          type="button"
          onClick={() => startNewGame(deckCat)}
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 text-sm font-semibold text-white transition hover:bg-teal-800 active:scale-[0.98] dark:bg-teal-500 dark:text-slate-950"
        >
          <RefreshCw className="h-4 w-4" />
          <span>New round</span>
        </button>
      </div>

      {/* Deck filter & stats */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-y border-stone-100 py-3 dark:border-slate-800/80">
        <div className="flex flex-wrap gap-1.5">
          {(['Mixed', 'Hotel', 'Restaurant', 'Travel'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => startNewGame(cat)}
              className={`min-h-[38px] rounded-lg px-3 text-xs font-semibold transition ${
                deckCat === cat
                  ? 'bg-slate-900 text-white dark:bg-teal-400 dark:text-slate-950'
                  : 'bg-stone-100 text-slate-700 hover:bg-stone-200 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600 tabular-nums dark:text-slate-300">
          <span>Matches: <strong className="text-slate-900 dark:text-white">{matchedPairs}/{pairCount}</strong></span>
          <span>Moves: <strong className="text-slate-900 dark:text-white">{moves}</strong></span>
          <span>Time: <strong className="text-slate-900 dark:text-white">{formatTime(seconds)}</strong></span>
          {typeof bestMoves === 'number' && (
            <span className="text-teal-700 dark:text-teal-400">Best: {bestMoves} moves</span>
          )}
        </div>
      </div>

      {isWon && (
        <div className="mt-5 flex flex-col items-start justify-between gap-3 rounded-2xl border border-emerald-300 bg-emerald-50 p-4 sm:flex-row sm:items-center dark:border-emerald-800 dark:bg-emerald-950/50">
          <div className="flex items-center gap-3">
            <Trophy className="h-6 w-6 shrink-0 text-emerald-700 dark:text-emerald-400" />
            <div>
              <p className="font-semibold text-emerald-950 dark:text-emerald-100">
                Round complete in {moves} moves ({formatTime(seconds)})!
              </p>
              <p className="text-xs text-emerald-800 dark:text-emerald-300">
                Progress saved. Try another category deck to master all 51 terms.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => startNewGame(deckCat)}
            className="min-h-[44px] rounded-xl bg-emerald-700 px-4 text-sm font-semibold text-white dark:bg-emerald-500 dark:text-slate-950"
          >
            Play again
          </button>
        </div>
      )}

      {/* Responsive card board */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {cards.map((card) => {
          const isRevealed = flipped.includes(card.uid) || Boolean(matched[card.pairId]);
          const isMatched = Boolean(matched[card.pairId]);

          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleCardTap(card)}
              disabled={isMatched}
              aria-label={isRevealed ? card.label : 'Hidden matching card'}
              className={`flex min-h-[96px] flex-col items-center justify-center rounded-2xl border p-3 text-center transition-all active:scale-[0.97] sm:min-h-[108px] ${
                isMatched
                  ? 'border-emerald-400 bg-emerald-50/80 text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-100'
                  : isRevealed
                    ? card.lang === 'en'
                      ? 'border-teal-600 bg-teal-50 text-teal-950 dark:border-teal-400 dark:bg-teal-950/50 dark:text-teal-100'
                      : 'border-amber-500 bg-amber-50 text-amber-950 dark:border-amber-400 dark:bg-amber-950/40 dark:text-amber-100'
                    : 'border-stone-200 bg-stone-100 text-slate-500 hover:border-teal-500/60 hover:bg-stone-50 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-400 dark:hover:border-teal-400/50'
              }`}
            >
              {isRevealed ? (
                <>
                  <span className="text-[11px] font-semibold tracking-wider uppercase opacity-65">
                    {card.lang === 'en' ? 'English' : 'Español'}
                  </span>
                  <span className="mt-1 font-display text-sm font-semibold leading-snug sm:text-base">
                    {card.label}
                  </span>
                </>
              ) : (
                <span className="font-display text-2xl font-bold text-stone-300 dark:text-slate-700">
                  ?
                </span>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
