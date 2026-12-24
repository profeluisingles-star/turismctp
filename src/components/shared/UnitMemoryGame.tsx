import { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, Volume2 } from 'lucide-react';
import { audioEngine } from '../../utils/audio';

export interface MemoryPairItem {
  id: string;
  en: string;
  es: string;
}

interface Card {
  uid: string;
  pairId: string;
  lang: 'en' | 'es';
  text: string;
}

interface UnitMemoryGameProps {
  unitId: string;
  items: MemoryPairItem[];
  onComplete: () => void;
}

function buildShuffledDeck(items: MemoryPairItem[], seed: number): Card[] {
  const pool = [...items];
  // Deterministic-feeling reshuffle using seed offset + Math.random
  pool.sort(() => Math.random() - 0.5);
  const picked = pool.slice(0, Math.min(8, pool.length));
  const cards: Card[] = [];
  for (const item of picked) {
    cards.push({ uid: `${seed}-${item.id}-en`, pairId: item.id, lang: 'en', text: item.en });
    cards.push({ uid: `${seed}-${item.id}-es`, pairId: item.id, lang: 'es', text: item.es });
  }
  return cards.sort(() => Math.random() - 0.5);
}

export function UnitMemoryGame({ unitId, items, onComplete }: UnitMemoryGameProps) {
  const [round, setRound] = useState(1);
  const [flipped, setFlipped] = useState<string[]>([]);
  const [matched, setMatched] = useState<Record<string, boolean>>({});
  const [moves, setMoves] = useState(0);
  const [lockBoard, setLockBoard] = useState(false);

  const deck = useMemo(() => buildShuffledDeck(items, round), [items, round]);
  const totalPairs = Math.min(8, items.length);
  const matchedPairs = Object.keys(matched).length;
  const finished = totalPairs > 0 && matchedPairs >= totalPairs;

  const restart = () => {
    setRound((r) => r + 1);
    setFlipped([]);
    setMatched({});
    setMoves(0);
    setLockBoard(false);
  };

  const handleFlip = (card: Card) => {
    if (lockBoard || matched[card.pairId] || flipped.includes(card.uid)) return;
    if (card.lang === 'en') {
      void audioEngine.playClip({ id: `${unitId}-${card.pairId}`, label: card.text, fallbackText: card.text });
    }
    const nextFlipped = [...flipped, card.uid];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const first = deck.find((c) => c.uid === nextFlipped[0]);
      if (first && first.pairId === card.pairId && first.uid !== card.uid) {
        const nextMatched = { ...matched, [card.pairId]: true };
        setMatched(nextMatched);
        setFlipped([]);
        if (Object.keys(nextMatched).length >= totalPairs) {
          onComplete();
        }
      } else {
        setLockBoard(true);
        window.setTimeout(() => {
          setFlipped([]);
          setLockBoard(false);
        }, 700);
      }
    }
  };

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-white p-4 dark:border-emerald-950/70 dark:bg-[#111C1A]">
        <div>
          <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
            EN ↔ ES Memory Match
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Match each English hospitality term with its Spanish meaning. Tap English cards to hear device voice practice.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-semibold text-slate-700 tabular-nums dark:text-slate-200">
            {matchedPairs}/{totalPairs} pairs · {moves} moves
          </span>
          <button
            type="button"
            onClick={restart}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 text-xs font-semibold text-slate-700 hover:border-teal-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>New round</span>
          </button>
        </div>
      </div>

      {finished && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-400/60 bg-emerald-50 px-5 py-4 text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-100">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
            <p className="text-sm font-semibold">
              Great job! All {totalPairs} pairs matched in {moves} moves.
            </p>
          </div>
          <button
            type="button"
            onClick={restart}
            className="min-h-[38px] rounded-xl bg-emerald-700 px-4 text-xs font-semibold text-white dark:bg-emerald-500 dark:text-slate-950"
          >
            Play another set
          </button>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {deck.map((card) => {
          const isMatched = Boolean(matched[card.pairId]);
          const isOpen = isMatched || flipped.includes(card.uid);
          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleFlip(card)}
              disabled={isMatched}
              aria-label={isOpen ? `${card.lang.toUpperCase()}: ${card.text}` : 'Hidden memory card'}
              className={`flex min-h-[92px] flex-col items-center justify-center rounded-2xl border p-3 text-center transition active:scale-[0.98] ${
                isMatched
                  ? 'border-emerald-400 bg-emerald-50 text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/35 dark:text-emerald-100'
                  : isOpen
                    ? card.lang === 'en'
                      ? 'border-teal-600 bg-teal-50 text-teal-950 dark:border-teal-400 dark:bg-teal-950/50 dark:text-teal-100'
                      : 'border-amber-500 bg-amber-50 text-amber-950 dark:border-amber-400 dark:bg-amber-950/40 dark:text-amber-100'
                    : 'border-stone-200 bg-white text-slate-400 hover:border-teal-500/60 dark:border-slate-800 dark:bg-[#111C1A]'
              }`}
            >
              {isOpen ? (
                <>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold tracking-wider uppercase opacity-70">
                    {card.lang === 'en' && <Volume2 className="h-3 w-3" />}
                    {card.lang === 'en' ? 'EN' : 'ES'}
                  </span>
                  <span className="mt-1 text-sm font-semibold leading-snug">{card.text}</span>
                </>
              ) : (
                <span className="font-display text-xl font-bold">?</span>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
