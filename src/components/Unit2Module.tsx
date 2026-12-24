import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  Download,
  Headphones,
  Minus,
  Plus,
  Printer,
  RotateCcw,
  Search,
  ShoppingBag,
  Utensils,
  Volume2,
  XCircle,
} from 'lucide-react';
import { EXTENDED_IMAGES, INSTITUTION } from '../data/curriculum';
import {
  UNIT2_DIALOGUES,
  UNIT2_MENU,
  UNIT2_MENU_COMPARISON,
  UNIT2_QUIZ,
  UNIT2_READING,
  UNIT2_SIMS,
  UNIT2_VOCAB,
} from '../data/unit2Data';
import type { Unit2VocabCategory } from '../data/unit2Data';
import { audioEngine } from '../utils/audio';
import { loadUnitSession, saveUnitSession } from '../utils/unitStateStore';
import { ImageWithFallback } from './ImageWithFallback';
import { UnitMemoryGame } from './shared/UnitMemoryGame';

type Unit2Tab = 'Vocabulary' | 'Memory' | 'Dialogues' | 'Menu & Billing' | 'Reading' | 'Quiz' | 'Simulations' | 'Writing' | 'Report';

interface Unit2ModuleProps {
  onBack: () => void;
  masteredWords: Record<string, boolean>;
  doneFlags?: Record<string, boolean>;
  studentName?: string;
  studentGroup?: string;
  onToggleMastered: (id: string) => void;
  onMarkUnit2Progress: (key: string) => void;
}

export function Unit2Module({
  onBack,
  masteredWords,
  doneFlags = {},
  studentName = '',
  studentGroup = '',
  onToggleMastered,
  onMarkUnit2Progress,
}: Unit2ModuleProps) {
  const [initialSession] = useState(() => loadUnitSession('g10-u2'));
  const [tab, setTab] = useState<Unit2Tab>('Vocabulary');
  const [vocabCat, setVocabCat] = useState<Unit2VocabCategory>('Procedures');
  const [query, setQuery] = useState('');
  const [showEs, setShowEs] = useState(true);

  // Interactive Menu & Billing state
  const [dietFilter, setDietFilter] = useState<'All' | 'Local Specialty' | 'Vegetarian' | 'Gluten-Free' | 'Dairy-Free'>('All');
  const [cart, setCart] = useState<Record<string, number>>(initialSession.cart ?? {});
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  // Dialogues state
  const [dlgIdx, setDlgIdx] = useState(0);
  const [hideRole, setHideRole] = useState<'none' | 'staff' | 'guest'>('none');

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>(initialSession.quizAnswers);
  const [quizSubmitted, setQuizSubmitted] = useState(initialSession.quizSubmitted);

  // Sim state
  const [simChoices, setSimChoices] = useState<Record<string, number>>(initialSession.simChoices);

  // Writing state
  const [menuDraft, setMenuDraft] = useState(initialSession.draft);

  // Reading & Dictation state
  const [readingAnswers, setReadingAnswers] = useState<Record<string, number>>({});
  const [readingChecked, setReadingChecked] = useState(false);
  const [dictIdx, setDictIdx] = useState(0);
  const [dictInput, setDictInput] = useState('');
  const [dictStatus, setDictStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [dictStreak, setDictStreak] = useState(0);
  const [dictBest, setDictBest] = useState(initialSession.dictationBest);

  useEffect(() => {
    saveUnitSession('g10-u2', {
      checkedItems: {},
      quizAnswers,
      quizSubmitted,
      simChoices,
      draft: menuDraft,
      dictationBest: dictBest,
      cart,
    });
  }, [quizAnswers, quizSubmitted, simChoices, menuDraft, cart, dictBest]);

  const vocabItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return UNIT2_VOCAB.filter((v) => {
      if (v.category !== vocabCat) return false;
      if (!q) return true;
      return v.en.toLowerCase().includes(q) || v.es.toLowerCase().includes(q);
    });
  }, [vocabCat, query]);

  const filteredMenu = useMemo(
    () => (dietFilter === 'All' ? UNIT2_MENU : UNIT2_MENU.filter((m) => m.tags.includes(dietFilter))),
    [dietFilter]
  );

  const subtotal = UNIT2_MENU.reduce((acc, m) => acc + (cart[m.id] || 0) * m.price, 0);
  const serviceCharge = subtotal * 0.1;
  const ivaTax = subtotal * 0.13;
  const grandTotal = subtotal + serviceCharge + ivaTax;

  const updateCart = (id: string, delta: number) => {
    setOrderConfirmed(false);
    setCart((prev) => {
      const next = Math.max(0, (prev[id] || 0) + delta);
      if (next === 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: next };
    });
  };

  const activeDialogue = UNIT2_DIALOGUES[dlgIdx];
  const quizScore = UNIT2_QUIZ.filter((q) => quizAnswers[q.id] === q.answerIndex).length;
  const readingScore = UNIT2_READING.questions.filter((q) => readingAnswers[q.id] === q.answerIndex).length;
  const activeDictTerm = UNIT2_VOCAB[dictIdx % UNIT2_VOCAB.length];
  const draftWords = (menuDraft.match(/\S+/g) || []).length;
  const masteredCount = UNIT2_VOCAB.filter((v) => masteredWords[v.id]).length;
  const u2Steps: Array<[Unit2Tab, string]> = [
    ['Vocabulary', 'u2_vocab'],
    ['Memory', 'u2_memory'],
    ['Dialogues', 'u2_dlg'],
    ['Menu & Billing', 'u2_menu'],
    ['Reading', 'u2_reading'],
    ['Quiz', 'u2_quiz'],
    ['Simulations', 'u2_sim'],
    ['Writing', 'u2_writing'],
  ];
  const doneCount = u2Steps.filter(([, k]) => Boolean(doneFlags[k])).length;
  const progressPct = Math.round((doneCount / u2Steps.length) * 100);

  const checkDictation = () => {
    const clean = dictInput.trim().toLowerCase().replace(/[’']/g, "'");
    const target = activeDictTerm.en.trim().toLowerCase().replace(/[’']/g, "'");
    if (clean === target) {
      const nextStreak = dictStreak + 1;
      setDictStreak(nextStreak);
      setDictBest((b) => Math.max(b, nextStreak));
      setDictStatus('correct');
      onMarkUnit2Progress('u2_reading');
    } else {
      setDictStreak(0);
      setDictStatus('wrong');
    }
  };

  const downloadReportTxt = () => {
    const lines = [
      `${INSTITUTION.name} — ${INSTITUTION.school} (${INSTITUTION.country})`,
      `Student: ${studentName || 'Not specified'}${studentGroup ? ` (${studentGroup})` : ''}`,
      `Date: ${new Date().toLocaleDateString('en-US')}`,
      `Level: 10th Grade · Unit 2: Foods and Drinks (30 h)`,
      `--------------------------------------------------`,
      `Completion: ${doneCount}/${u2Steps.length} (${progressPct}%)`,
      `Mastered Vocabulary: ${masteredCount}/${UNIT2_VOCAB.length}`,
      `Reading Check: ${readingChecked ? `${readingScore}/${UNIT2_READING.questions.length}` : 'Not submitted'}`,
      `Dictation Best Streak: ${dictBest}`,
      `Quiz Score: ${quizSubmitted ? `${quizScore}/${UNIT2_QUIZ.length}` : 'Not submitted'}`,
      `Current Menu Check: $${grandTotal.toFixed(2)} (incl. 10% service + 13% IVA)`,
      `Writing Draft (${draftWords} words):`,
      menuDraft.trim() || '(No draft written yet)',
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `evidence-g10-u2-${(studentName || 'student').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <section className="overflow-hidden rounded-3xl border border-stone-200/80 bg-white shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A]">
        <div className="relative h-48 w-full overflow-hidden sm:h-56">
          <ImageWithFallback
            src={EXTENDED_IMAGES.unit2Gastronomy}
            alt="Traditional Costa Rican casado lunch with grilled fish, rice, beans, plantains, and fresh juice"
            eager
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-slate-950/15" />
          <div className="absolute inset-x-0 top-0 p-4">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-slate-950/60 px-3.5 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-slate-950/80"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>10th Grade</span>
            </button>
          </div>
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
            <p className="text-xs font-semibold tracking-wider text-teal-200 uppercase">
              10th Grade · Unit 2 · 30 Hours · Topics 4–6
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
              Foods and Drinks
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-stone-200">
              Restaurant procedures, Costa Rican gastronomy, dietary restrictions, interactive menu billing, and guest service simulations.
            </p>
          </div>
        </div>

        <div className="space-y-2.5 border-t border-stone-100 px-5 py-3.5 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-300">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span>{UNIT2_VOCAB.length} hospitality terms · {UNIT2_DIALOGUES.length} service dialogues · {UNIT2_QUIZ.length} quiz questions · Menu comparison &amp; reading</span>
            <span className="font-mono font-semibold text-teal-700 tabular-nums dark:text-teal-400">
              Progress: {doneCount}/{u2Steps.length} ({progressPct}%)
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-slate-800">
            <div className="h-full rounded-full bg-teal-600 transition-all dark:bg-teal-400" style={{ width: `${progressPct}%` }} />
          </div>
          <p className="text-[11px] font-medium text-amber-700 dark:text-amber-400">
            Audio uses device voice practice (not human studio recordings)
          </p>
        </div>
      </section>

      {/* Sub-navigation */}
      <div className="no-print no-scrollbar flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Unit 2 sections">
        {(['Vocabulary', 'Memory', 'Dialogues', 'Menu & Billing', 'Reading', 'Quiz', 'Simulations', 'Writing', 'Report'] as Unit2Tab[]).map((t) => {
          const matchKey = u2Steps.find(([label]) => label === t)?.[1];
          const isDone = matchKey ? Boolean(doneFlags[matchKey]) : false;
          return (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border px-4 text-sm font-semibold transition ${
                tab === t
                  ? 'border-slate-900 bg-slate-900 text-white dark:border-teal-400 dark:bg-teal-500 dark:text-slate-950'
                  : 'border-stone-200 bg-white text-slate-700 hover:border-teal-500/60 dark:border-emerald-950/70 dark:bg-[#111C1A] dark:text-slate-200'
              }`}
            >
              <span>{t}</span>
              {isDone && (
                <CheckCircle2
                  className={`h-3.5 w-3.5 shrink-0 ${
                    tab === t ? 'text-emerald-300 dark:text-slate-950' : 'text-emerald-600 dark:text-emerald-400'
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Memory Match */}
      {tab === 'Memory' && (
        <UnitMemoryGame
          unitId="g10-u2"
          items={UNIT2_VOCAB.map((v) => ({ id: v.id, en: v.en, es: v.es }))}
          onComplete={() => onMarkUnit2Progress('u2_memory')}
        />
      )}

      {/* Vocabulary */}
      {tab === 'Vocabulary' && (
        <section className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {(['Procedures', 'Foods & Drinks', 'Menus & Diets'] as Unit2VocabCategory[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setVocabCat(cat)}
                  className={`min-h-[42px] rounded-xl border px-4 text-sm font-semibold transition ${
                    vocabCat === cat
                      ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-400 dark:bg-teal-500 dark:text-slate-950'
                      : 'border-stone-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-[#111C1A] dark:text-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <div className="relative flex-1 sm:w-56">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search terms…"
                  className="min-h-[42px] w-full rounded-xl border border-stone-200 bg-white pr-3 pl-9 text-sm text-slate-900 dark:border-slate-700 dark:bg-[#111C1A] dark:text-white"
                />
              </div>
              <button
                type="button"
                onClick={() => setShowEs((v) => !v)}
                className="min-h-[42px] rounded-xl border border-stone-200 bg-white px-3 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-[#111C1A] dark:text-slate-200"
              >
                {showEs ? 'Hide ES' : 'Show ES'}
              </button>
            </div>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {vocabItems.map((item) => {
              const mastered = Boolean(masteredWords[item.id]);
              return (
                <article
                  key={item.id}
                  className={`flex flex-col justify-between rounded-2xl border p-4 shadow-xs ${
                    mastered
                      ? 'border-emerald-300 bg-emerald-50/45 dark:border-emerald-800 dark:bg-emerald-950/25'
                      : 'border-stone-200/90 bg-white dark:border-emerald-950/70 dark:bg-[#111C1A]'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                          {item.en}
                        </h3>
                        {showEs && (
                          <p className="text-sm font-medium text-teal-700 dark:text-teal-400">
                            {item.es}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          void audioEngine.playClip({
                            id: `u2-${item.id}`,
                            label: item.en,
                            fallbackText: `${item.en}. ${item.example}`,
                          });
                          onMarkUnit2Progress('u2_vocab');
                        }}
                        aria-label={`Listen to ${item.en} (device voice)`}
                        className="inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-xl bg-teal-700/10 text-teal-800 dark:bg-teal-400/15 dark:text-teal-300"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      “{item.example}”
                    </p>
                    {showEs && (
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        {item.exampleEs}
                      </p>
                    )}
                  </div>
                  <div className="mt-3 flex justify-end border-t border-stone-100 pt-2.5 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => {
                        onToggleMastered(item.id);
                        onMarkUnit2Progress('u2_vocab');
                      }}
                      className={`inline-flex min-h-[38px] items-center gap-1 rounded-xl px-3 text-xs font-semibold ${
                        mastered
                          ? 'bg-emerald-700 text-white dark:bg-emerald-500 dark:text-slate-950'
                          : 'border border-stone-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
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
        </section>
      )}

      {/* Dialogues */}
      {tab === 'Dialogues' && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {UNIT2_DIALOGUES.map((d, i) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDlgIdx(i)}
                  className={`min-h-[42px] rounded-xl border px-4 text-sm font-semibold ${
                    dlgIdx === i
                      ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-400 dark:bg-teal-500 dark:text-slate-950'
                      : 'border-stone-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-[#111C1A] dark:text-slate-200'
                  }`}
                >
                  {d.title}
                </button>
              ))}
            </div>
            <div className="flex gap-1.5">
              {(['none', 'staff', 'guest'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setHideRole(r)}
                  className={`min-h-[38px] rounded-lg px-3 text-xs font-semibold ${
                    hideRole === r
                      ? 'bg-slate-900 text-white dark:bg-teal-400 dark:text-slate-950'
                      : 'bg-stone-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {r === 'none' ? 'Show all' : `Hide ${r}`}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3 rounded-3xl border border-stone-200/90 bg-white p-5 shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A]">
            <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
              {activeDialogue.setting}
            </p>
            {activeDialogue.lines.map((line, idx) => (
              <div
                key={idx}
                className={`flex ${line.role === 'guest' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`w-full max-w-xl rounded-2xl border p-4 ${
                    line.role === 'guest'
                      ? 'border-amber-200 bg-amber-50/45 dark:border-amber-900/60 dark:bg-amber-950/20'
                      : 'border-stone-200 bg-stone-50/70 dark:border-slate-800 dark:bg-slate-900/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">
                      {line.speaker}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        void audioEngine.playClip({
                          id: `u2d-${idx}`,
                          label: line.speaker,
                          fallbackText: line.text,
                        });
                        onMarkUnit2Progress('u2_dlg');
                      }}
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-white px-2.5 text-xs font-semibold text-teal-800 dark:bg-slate-800 dark:text-teal-300"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      <span>Play</span>
                    </button>
                  </div>
                  {hideRole === line.role ? (
                    <p className="mt-2 rounded-xl border border-dashed border-slate-300 px-3 py-2 text-sm italic text-slate-500 dark:border-slate-700">
                      Your turn — say the {line.speaker.toLowerCase()} line aloud, then press Play to check.
                    </p>
                  ) : (
                    <>
                      <p className="mt-1.5 text-sm font-medium text-slate-900 dark:text-white">{line.text}</p>
                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{line.es}</p>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Interactive Menu & Costa Rican Billing Calculator */}
      {tab === 'Menu & Billing' && (
        <section className="grid gap-6 lg:grid-cols-[1.4fr_0.9fr]">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Utensils className="h-5 w-5 text-teal-700 dark:text-teal-400" />
                <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                  Fogón Tronadora Interactive Menu
                </h2>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(['All', 'Local Specialty', 'Vegetarian', 'Gluten-Free', 'Dairy-Free'] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setDietFilter(f)}
                    className={`min-h-[36px] rounded-lg border px-2.5 text-xs font-semibold ${
                      dietFilter === f
                        ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-400 dark:bg-teal-500 dark:text-slate-950'
                        : 'border-stone-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-[#111C1A] dark:text-slate-200'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {filteredMenu.map((item) => {
                const qty = cart[item.id] || 0;
                return (
                  <article
                    key={item.id}
                    className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-4 shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A]"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[11px] font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                            {item.section}
                          </p>
                          <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                            {item.name}
                          </h3>
                        </div>
                        <span className="font-mono text-base font-bold text-slate-900 tabular-nums dark:text-white">
                          ${item.price.toFixed(2)}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">
                        {item.description}
                      </p>
                      <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
                        {item.tags.join(' · ')}
                      </p>
                    </div>
                    <div className="mt-3 flex items-center justify-end gap-2">
                      {qty > 0 && (
                        <>
                          <button
                            type="button"
                            onClick={() => updateCart(item.id, -1)}
                            aria-label={`Remove one ${item.name}`}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 text-slate-700 dark:border-slate-700 dark:text-slate-200"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="w-6 text-center font-mono text-sm font-bold tabular-nums">
                            {qty}
                          </span>
                        </>
                      )}
                      <button
                        type="button"
                        onClick={() => updateCart(item.id, 1)}
                        className="inline-flex min-h-[40px] items-center gap-1 rounded-xl bg-teal-700 px-3 text-xs font-semibold text-white dark:bg-teal-500 dark:text-slate-950"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Add</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <aside className="rounded-3xl border border-stone-200 bg-white p-5 shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A]">
            <div className="flex items-center gap-2">
              <ShoppingBag className="h-5 w-5 text-teal-700 dark:text-teal-400" />
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                Guest Order Ticket
              </h3>
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Practice reading back the check with authentic Costa Rican taxes.
            </p>

            <div className="mt-4 space-y-2 border-y border-stone-100 py-4 text-sm dark:border-slate-800">
              {Object.keys(cart).length === 0 ? (
                <p className="text-xs text-slate-400">Add dishes from the menu to build an order.</p>
              ) : (
                UNIT2_MENU.filter((m) => cart[m.id]).map((m) => (
                  <div key={m.id} className="flex justify-between tabular-nums">
                    <span className="text-slate-700 dark:text-slate-300">
                      {cart[m.id]}× {m.name}
                    </span>
                    <span className="font-mono font-medium">
                      ${(cart[m.id] * m.price).toFixed(2)}
                    </span>
                  </div>
                ))
              )}
            </div>

            <dl className="mt-4 space-y-1.5 text-sm tabular-nums">
              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                <dt>Subtotal</dt>
                <dd className="font-mono">${subtotal.toFixed(2)}</dd>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                <dt>Service charge (10%)</dt>
                <dd className="font-mono">${serviceCharge.toFixed(2)}</dd>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                <dt>IVA tax (13%)</dt>
                <dd className="font-mono">${ivaTax.toFixed(2)}</dd>
              </div>
              <div className="flex justify-between border-t border-stone-100 pt-2 text-base font-bold text-slate-900 dark:border-slate-800 dark:text-white">
                <dt>Total due</dt>
                <dd className="font-mono text-teal-700 dark:text-teal-400">${grandTotal.toFixed(2)}</dd>
              </div>
            </dl>

            <button
              type="button"
              disabled={subtotal === 0}
              onClick={() => {
                setOrderConfirmed(true);
                onMarkUnit2Progress('u2_menu');
              }}
              className="mt-5 min-h-[46px] w-full rounded-xl bg-teal-700 text-sm font-semibold text-white disabled:opacity-40 dark:bg-teal-500 dark:text-slate-950"
            >
              Present check politely
            </button>
            {orderConfirmed && (
              <p className="mt-3 rounded-xl bg-emerald-50 p-3 text-xs font-medium text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200">
                Check ready! Practice saying: “Your total is ${grandTotal.toFixed(2)}, including the 10% service charge and 13% IVA tax.”
              </p>
            )}
          </aside>

          {/* Official MEP Topic 6: Menu Formats Comparison */}
          <div className="lg:col-span-2 rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-950/70 dark:bg-[#111C1A]">
            <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
              Topic 6 · Menu Types &amp; Comparison
            </p>
            <h3 className="mt-1 font-display text-xl font-semibold text-slate-900 dark:text-white">
              Comparing Restaurant Menu Formats
            </h3>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              Use these similarities and differences to recommend the best menu format for solo travelers, families, or tour groups.
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-stone-200 text-[11px] font-semibold tracking-wider text-slate-500 uppercase dark:border-slate-800 dark:text-slate-400">
                    <th className="py-2.5 pr-4">Menu Format</th>
                    <th className="py-2.5 pr-4">Pricing Structure</th>
                    <th className="py-2.5 pr-4">Best For</th>
                    <th className="py-2.5">Key Feature</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 dark:divide-slate-800/70">
                  {UNIT2_MENU_COMPARISON.map((row) => (
                    <tr key={row.format} className="align-top">
                      <td className="py-3 pr-4 font-semibold text-slate-900 dark:text-white">{row.format}</td>
                      <td className="py-3 pr-4 text-teal-700 dark:text-teal-400">{row.pricing}</td>
                      <td className="py-3 pr-4 text-slate-700 dark:text-slate-300">{row.bestFor}</td>
                      <td className="py-3 text-slate-600 dark:text-slate-300">{row.keyFeature}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* Reading Comprehension & Listening/Spelling Dictation */}
      {tab === 'Reading' && (
        <section className="grid gap-6 lg:grid-cols-[1.25fr_0.95fr]">
          <article className="rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-950/70 dark:bg-[#111C1A]">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-teal-700 dark:text-teal-400" />
                <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                  Reading Comprehension · Topics 4–6
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  void audioEngine.playClip({
                    id: 'u2-reading-passage',
                    label: UNIT2_READING.title,
                    fallbackText: UNIT2_READING.passage,
                  });
                }}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-teal-700/10 px-3 text-xs font-semibold text-teal-800 dark:bg-teal-400/15 dark:text-teal-300"
              >
                <Volume2 className="h-3.5 w-3.5" />
                <span>Listen</span>
              </button>
            </div>
            <h2 className="mt-2 font-display text-2xl font-semibold text-slate-900 dark:text-white">
              {UNIT2_READING.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {UNIT2_READING.passage}
            </p>

            <div className="mt-5 space-y-4 border-t border-stone-100 pt-5 dark:border-slate-800">
              {UNIT2_READING.questions.map((q, idx) => {
                const picked = readingAnswers[q.id];
                return (
                  <div key={q.id} className="space-y-2">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {idx + 1}. {q.prompt}
                    </p>
                    <div className="grid gap-2 sm:grid-cols-3">
                      {q.options.map((opt, optIdx) => {
                        const selected = picked === optIdx;
                        const right = readingChecked && optIdx === q.answerIndex;
                        const wrong = readingChecked && selected && optIdx !== q.answerIndex;
                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={readingChecked}
                            onClick={() => setReadingAnswers((p) => ({ ...p, [q.id]: optIdx }))}
                            className={`flex min-h-[44px] items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-xs font-medium transition ${
                              right
                                ? 'border-emerald-600 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/60 dark:text-emerald-100'
                                : wrong
                                  ? 'border-rose-500 bg-rose-50 text-rose-950 dark:bg-rose-950/50 dark:text-rose-100'
                                  : selected
                                    ? 'border-teal-700 bg-teal-700 text-white dark:bg-teal-500 dark:text-slate-950'
                                    : 'border-stone-200 bg-stone-50 text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                            }`}
                          >
                            <span>{opt}</span>
                            {right && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />}
                            {wrong && <XCircle className="h-4 w-4 shrink-0 text-rose-600" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                {readingChecked ? (
                  <>
                    <p className="font-mono text-sm font-bold text-teal-700 tabular-nums dark:text-teal-400">
                      Reading score: {readingScore}/{UNIT2_READING.questions.length}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setReadingAnswers({});
                        setReadingChecked(false);
                      }}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-stone-200 px-3 text-xs font-semibold dark:border-slate-700"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Try again</span>
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setReadingChecked(true);
                      onMarkUnit2Progress('u2_reading');
                    }}
                    className="min-h-[44px] rounded-xl bg-teal-700 px-5 text-sm font-semibold text-white dark:bg-teal-500 dark:text-slate-950"
                  >
                    Check reading answers
                  </button>
                )}
              </div>
            </div>
          </article>

          {/* Listening & Spelling Dictation Trainer */}
          <aside className="flex flex-col justify-between rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-950/70 dark:bg-[#111C1A]">
            <div>
              <div className="flex items-center gap-2">
                <Headphones className="h-5 w-5 text-teal-700 dark:text-teal-400" />
                <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                  Listening &amp; Spelling Dictation
                </p>
              </div>
              <h3 className="mt-2 font-display text-xl font-semibold text-slate-900 dark:text-white">
                Type What You Hear
              </h3>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                Spanish clue: <strong className="text-slate-900 dark:text-white">{activeDictTerm.es}</strong>
              </p>

              <button
                type="button"
                onClick={() => {
                  void audioEngine.playClip({
                    id: `u2-dict-${activeDictTerm.id}`,
                    label: 'Unit 2 Dictation',
                    fallbackText: activeDictTerm.en,
                  });
                }}
                className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-teal-700/10 px-4 text-sm font-semibold text-teal-800 hover:bg-teal-700/20 dark:bg-teal-400/15 dark:text-teal-300"
              >
                <Volume2 className="h-4 w-4" />
                <span>Play term (device voice)</span>
              </button>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  checkDictation();
                }}
                className="mt-4 space-y-3"
              >
                <input
                  type="text"
                  value={dictInput}
                  onChange={(e) => {
                    setDictInput(e.target.value);
                    if (dictStatus !== 'idle') setDictStatus('idle');
                  }}
                  placeholder="Type the English term…"
                  className="min-h-[46px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="min-h-[44px] flex-1 rounded-xl bg-teal-700 text-sm font-semibold text-white dark:bg-teal-500 dark:text-slate-950"
                  >
                    Check spelling
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDictIdx((i) => (i + 1) % UNIT2_VOCAB.length);
                      setDictInput('');
                      setDictStatus('idle');
                    }}
                    className="min-h-[44px] rounded-xl border border-stone-200 px-4 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
                  >
                    Next word
                  </button>
                </div>
              </form>

              {dictStatus === 'correct' && (
                <p className="mt-3 rounded-xl bg-emerald-50 p-3 text-xs font-semibold text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200">
                  Correct! “{activeDictTerm.en}” — {activeDictTerm.example}
                </p>
              )}
              {dictStatus === 'wrong' && (
                <p className="mt-3 rounded-xl bg-rose-50 p-3 text-xs font-semibold text-rose-900 dark:bg-rose-950/50 dark:text-rose-200">
                  Not quite. Expected spelling: <strong>{activeDictTerm.en}</strong>
                </p>
              )}
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-3 text-xs font-mono font-semibold text-slate-600 tabular-nums dark:border-slate-800 dark:text-slate-300">
              <span>Streak: {dictStreak}</span>
              <span className="text-teal-700 dark:text-teal-400">Best: {dictBest}</span>
              <span>Word {(dictIdx % UNIT2_VOCAB.length) + 1}/{UNIT2_VOCAB.length}</span>
            </div>
          </aside>
        </section>
      )}

      {/* Quiz */}
      {tab === 'Quiz' && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-stone-200 bg-white p-4 dark:border-emerald-950/70 dark:bg-[#111C1A]">
            <p className="text-sm font-semibold text-slate-900 tabular-nums dark:text-white">
              {quizSubmitted ? `Score: ${quizScore}/${UNIT2_QUIZ.length}` : 'Foods & Drinks Comprehension Quiz'}
            </p>
            {quizSubmitted && (
              <button
                type="button"
                onClick={() => {
                  setQuizAnswers({});
                  setQuizSubmitted(false);
                }}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-stone-200 px-3 text-xs font-semibold dark:border-slate-700"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Restart</span>
              </button>
            )}
          </div>

          {UNIT2_QUIZ.map((q, idx) => {
            const picked = quizAnswers[q.id];
            return (
              <article key={q.id} className="rounded-2xl border border-stone-200 bg-white p-5 dark:border-emerald-950/70 dark:bg-[#111C1A]">
                <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                  Question {idx + 1} · {q.category}
                </p>
                <h3 className="mt-1 font-display text-base font-semibold text-slate-900 dark:text-white">{q.prompt}</h3>
                <div className="mt-3 grid gap-2 sm:grid-cols-3">
                  {q.options.map((opt, optIdx) => {
                    const selected = picked === optIdx;
                    const right = quizSubmitted && optIdx === q.answerIndex;
                    const wrong = quizSubmitted && selected && optIdx !== q.answerIndex;
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={quizSubmitted}
                        onClick={() => setQuizAnswers((p) => ({ ...p, [q.id]: optIdx }))}
                        className={`flex min-h-[46px] items-center justify-between gap-2 rounded-xl border px-3.5 py-2 text-left text-sm font-medium ${
                          right
                            ? 'border-emerald-600 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/60 dark:text-emerald-100'
                            : wrong
                              ? 'border-rose-500 bg-rose-50 text-rose-950 dark:bg-rose-950/50 dark:text-rose-100'
                              : selected
                                ? 'border-teal-700 bg-teal-700 text-white dark:bg-teal-500 dark:text-slate-950'
                                : 'border-stone-200 bg-stone-50 text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                        }`}
                      >
                        <span>{opt}</span>
                        {right && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />}
                        {wrong && <XCircle className="h-4 w-4 shrink-0 text-rose-600" />}
                      </button>
                    );
                  })}
                </div>
                {quizSubmitted && (
                  <p className="mt-2.5 text-xs text-slate-600 dark:text-slate-300">{q.explanation}</p>
                )}
              </article>
            );
          })}

          {!quizSubmitted && (
            <button
              type="button"
              onClick={() => {
                setQuizSubmitted(true);
                onMarkUnit2Progress('u2_quiz');
              }}
              className="min-h-[48px] rounded-xl bg-teal-700 px-6 text-sm font-semibold text-white dark:bg-teal-500 dark:text-slate-950"
            >
              Check Unit 2 quiz
            </button>
          )}
        </section>
      )}

      {/* Service Simulations */}
      {tab === 'Simulations' && (
        <section className="grid gap-4 lg:grid-cols-3">
          {UNIT2_SIMS.map((sim) => {
            const pick = simChoices[sim.id];
            const pickedOpt = typeof pick === 'number' ? sim.options[pick] : null;
            return (
              <article key={sim.id} className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 dark:border-emerald-950/70 dark:bg-[#111C1A]">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                    {sim.context}
                  </p>
                  <blockquote className="mt-2 rounded-xl bg-stone-100 p-3 text-sm font-medium text-slate-900 dark:bg-slate-900 dark:text-white">
                    {sim.guestLine}
                  </blockquote>
                  <div className="mt-3 space-y-2">
                    {sim.options.map((opt, idx) => (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => {
                          setSimChoices((p) => ({ ...p, [sim.id]: idx }));
                          onMarkUnit2Progress('u2_sim');
                        }}
                        className={`min-h-[44px] w-full rounded-xl border px-3 py-2 text-left text-xs font-medium ${
                          pick === idx
                            ? opt.isCorrect
                              ? 'border-emerald-600 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/50 dark:text-emerald-100'
                              : 'border-rose-500 bg-rose-50 text-rose-950 dark:bg-rose-950/40 dark:text-rose-100'
                            : 'border-stone-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-200'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
                {pickedOpt && (
                  <p className="mt-3 text-xs font-medium text-slate-700 dark:text-slate-300">
                    {pickedOpt.feedback}
                  </p>
                )}
              </article>
            );
          })}
        </section>
      )}

      {/* Menu Description Writing */}
      {tab === 'Writing' && (
        <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A]">
          <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
            Unit 2 · Written Task
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-slate-900 dark:text-white">
            Describe a Traditional Dish for Foreign Visitors
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Write 40–70 words presenting one Costa Rican dish or drink: main ingredients, cooking method, dietary labels (vegetarian / gluten-free), and price.
          </p>
          <textarea
            rows={5}
            value={menuDraft}
            onChange={(e) => {
              setMenuDraft(e.target.value);
              const wc = (e.target.value.match(/\S+/g) || []).length;
              if (wc >= 40) onMarkUnit2Progress('u2_writing');
            }}
            placeholder="Our Casado Lake Breeze is a traditional Costa Rican lunch featuring grilled tilapia…"
            className="mt-4 w-full rounded-2xl border border-stone-300 bg-stone-50/70 p-4 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
          <p className="mt-2 font-mono text-xs font-semibold text-teal-700 tabular-nums dark:text-teal-400">
            {draftWords} words {draftWords >= 40 && draftWords <= 70 ? '· Goal reached!' : '· Goal: 40–70 words'}
          </p>
        </section>
      )}

      {/* Evidence Report */}
      {tab === 'Report' && (
        <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs sm:p-8 dark:border-emerald-950/70 dark:bg-[#111C1A]">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-200 pb-4 dark:border-slate-800">
            <div>
              <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                {INSTITUTION.school} · {INSTITUTION.subarea}
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
                Evidence Report — Unit 2: Foods and Drinks
              </h2>
              <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">
                Student: <strong className="text-slate-900 dark:text-white">{studentName || 'Enter name on Home'}</strong>
                {studentGroup ? ` · Group ${studentGroup}` : ''} · {new Date().toLocaleDateString('en-US')}
              </p>
            </div>
            <div className="no-print flex flex-wrap gap-2">
              <button
                type="button"
                onClick={downloadReportTxt}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-stone-300 bg-stone-50 px-4 text-xs font-semibold text-slate-800 hover:border-teal-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                <Download className="h-4 w-4" />
                <span>Download .TXT</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-teal-700 px-4 text-xs font-semibold text-white hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950"
              >
                <Printer className="h-4 w-4" />
                <span>Print / PDF</span>
              </button>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {[
              ['Completion', `${progressPct}%`],
              ['Mastered Terms', `${masteredCount}/${UNIT2_VOCAB.length}`],
              ['Reading', readingChecked ? `${readingScore}/${UNIT2_READING.questions.length}` : 'Pending'],
              ['Menu Order', `$${grandTotal.toFixed(2)}`],
              ['Quiz Score', quizSubmitted ? `${quizScore}/${UNIT2_QUIZ.length}` : 'Pending'],
            ].map(([label, val]) => (
              <div key={label} className="rounded-2xl border border-stone-200 bg-stone-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50">
                <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
                <p className="mt-1 font-mono text-xl font-bold text-teal-700 tabular-nums dark:text-teal-400">
                  {val}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-2xl border border-stone-200 bg-stone-50/50 p-4 dark:border-slate-800 dark:bg-slate-900/40">
            <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
              Dish Description Draft ({draftWords} words)
            </p>
            <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-800 dark:text-slate-200">
              {menuDraft.trim() || 'No dish description submitted yet.'}
            </p>
          </div>
        </section>
      )}
    </div>
  );
}
