import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Download,
  Headphones,
  Printer,
  RotateCcw,
  Search,
  Volume2,
  XCircle,
} from 'lucide-react';
import { INSTITUTION } from '../data/curriculum';
import type { InteractiveUnitContent } from '../types/unitModule';
import { audioEngine } from '../utils/audio';
import { loadUnitSession, saveUnitSession } from '../utils/unitStateStore';
import { ImageWithFallback } from './ImageWithFallback';
import { UnitMemoryGame } from './shared/UnitMemoryGame';

type ModuleTab = 'Vocabulary' | 'Memory' | 'Dialogues' | 'Practice Lab' | 'Quiz' | 'Simulations' | 'Writing' | 'Report';

interface InteractiveUnitModuleProps {
  unit: InteractiveUnitContent;
  masteredWords: Record<string, boolean>;
  doneFlags?: Record<string, boolean>;
  studentName?: string;
  studentGroup?: string;
  onToggleMastered: (id: string) => void;
  onMarkProgress: (key: string) => void;
  onBack: () => void;
}

export function InteractiveUnitModule({
  unit,
  masteredWords,
  doneFlags = {},
  studentName = '',
  studentGroup = '',
  onToggleMastered,
  onMarkProgress,
  onBack,
}: InteractiveUnitModuleProps) {
  const [initialSession] = useState(() => loadUnitSession(unit.unitId));
  const [tab, setTab] = useState<ModuleTab>('Vocabulary');
  const [vocabCat, setVocabCat] = useState<string>(unit.vocabCategories[0] || 'All');
  const [query, setQuery] = useState('');
  const [showEs, setShowEs] = useState(true);
  const [dlgIdx, setDlgIdx] = useState(0);
  const [hideRole, setHideRole] = useState<'none' | 'staff' | 'guest'>('none');
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>(initialSession.checkedItems);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>(initialSession.quizAnswers);
  const [quizSubmitted, setQuizSubmitted] = useState(initialSession.quizSubmitted);
  const [simChoices, setSimChoices] = useState<Record<string, number>>(initialSession.simChoices);
  const [draft, setDraft] = useState(initialSession.draft);
  const [dictIdx, setDictIdx] = useState(0);
  const [dictInput, setDictInput] = useState('');
  const [dictResult, setDictResult] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [dictStreak, setDictStreak] = useState(0);
  const [dictationBest, setDictationBest] = useState(initialSession.dictationBest);

  useEffect(() => {
    saveUnitSession(unit.unitId, {
      checkedItems,
      quizAnswers,
      quizSubmitted,
      simChoices,
      draft,
      dictationBest,
    });
  }, [unit.unitId, checkedItems, quizAnswers, quizSubmitted, simChoices, draft, dictationBest]);

  const dictItem = unit.vocab[dictIdx % Math.max(1, unit.vocab.length)];

  const checkDictation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dictItem) return;
    const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, ' ').trim();
    if (norm(dictInput) === norm(dictItem.en)) {
      const nextStreak = dictStreak + 1;
      setDictStreak(nextStreak);
      setDictationBest((b) => Math.max(b, nextStreak));
      setDictResult('correct');
      onMarkProgress(`${unit.unitId}_check`);
    } else {
      setDictStreak(0);
      setDictResult('wrong');
    }
  };

  const filteredVocab = useMemo(() => {
    const q = query.trim().toLowerCase();
    return unit.vocab.filter((v) => {
      if (vocabCat !== 'All' && v.category !== vocabCat) return false;
      if (!q) return true;
      return (
        v.en.toLowerCase().includes(q) ||
        v.es.toLowerCase().includes(q) ||
        v.example.toLowerCase().includes(q)
      );
    });
  }, [unit.vocab, vocabCat, query]);

  const activeDialogue = unit.dialogues[dlgIdx] ?? unit.dialogues[0];
  const quizScore = unit.quiz.filter((q) => quizAnswers[q.id] === q.answerIndex).length;
  const completedChecks = unit.checklistTask.items.filter((i) => checkedItems[i]).length;
  const wordCount = (draft.match(/\S+/g) || []).length;
  const inGoal = wordCount >= unit.writing.minWords && wordCount <= unit.writing.maxWords;
  const masteredCount = unit.vocab.filter((v) => masteredWords[v.id]).length;
  const stepKeys: Array<[ModuleTab, string]> = [
    ['Vocabulary', `${unit.unitId}_vocab`],
    ['Memory', `${unit.unitId}_memory`],
    ['Dialogues', `${unit.unitId}_dlg`],
    ['Practice Lab', `${unit.unitId}_check`],
    ['Quiz', `${unit.unitId}_quiz`],
    ['Simulations', `${unit.unitId}_sim`],
    ['Writing', `${unit.unitId}_writing`],
  ];
  const doneCount = stepKeys.filter(([, k]) => Boolean(doneFlags[k])).length;
  const progressPct = Math.round((doneCount / stepKeys.length) * 100);

  const downloadReportTxt = () => {
    const lines = [
      `${INSTITUTION.name} — ${INSTITUTION.school} (${INSTITUTION.country})`,
      `Student: ${studentName || 'Not specified'}${studentGroup ? ` (${studentGroup})` : ''}`,
      `Date: ${new Date().toLocaleDateString('en-US')}`,
      `Level: ${unit.grade}th Grade · Unit ${unit.unitNumber}: ${unit.title} (${unit.hours} h)`,
      `--------------------------------------------------`,
      `Overall Unit Completion: ${doneCount}/${stepKeys.length} (${progressPct}%)`,
      `Mastered Vocabulary: ${masteredCount}/${unit.vocab.length}`,
      `Practice Checklist: ${completedChecks}/${unit.checklistTask.items.length}`,
      `Quiz Score: ${quizSubmitted ? `${quizScore}/${unit.quiz.length}` : 'Not submitted yet'}`,
      `Simulations Tried: ${Object.keys(simChoices).length}/${unit.simulations.length}`,
      `Writing Draft (${wordCount} words):`,
      draft.trim() || '(No draft written yet)',
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `evidence-${unit.unitId}-${(studentName || 'student').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <section className="overflow-hidden rounded-3xl border border-stone-200/80 bg-white shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A]">
        <div className="relative h-48 w-full overflow-hidden sm:h-56">
          <ImageWithFallback
            src={unit.image}
            alt={unit.imageAlt}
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
              <span>{unit.grade}th Grade</span>
            </button>
          </div>
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
            <p className="text-xs font-semibold tracking-wider text-teal-200 uppercase">
              {unit.grade}th Grade · Unit {unit.unitNumber} · {unit.hours} Hours · {unit.topicsLabel}
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
              {unit.title}
              <span className="ml-2 text-lg font-normal text-stone-200">{unit.titleEs}</span>
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-stone-200">{unit.summary}</p>
          </div>
        </div>

        <div className="space-y-2.5 border-t border-stone-100 px-5 py-3.5 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-300">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span>
              {unit.vocab.length} terms · {unit.dialogues.length} dialogues · {unit.quiz.length} quiz questions · {unit.simulations.length} simulations
            </span>
            <span className="font-mono font-semibold text-teal-700 tabular-nums dark:text-teal-400">
              Progress: {doneCount}/{stepKeys.length} ({progressPct}%)
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-slate-800">
            <div className="h-full rounded-full bg-teal-600 transition-all dark:bg-teal-400" style={{ width: `${progressPct}%` }} />
          </div>
          <p className="text-[11px] font-medium text-amber-700 dark:text-amber-400">
            Audio uses device voice practice (attach MP3s to upgrade to human studio audio)
          </p>
        </div>
      </section>

      {/* Tabs */}
      <div className="no-print no-scrollbar flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label={`${unit.title} sections`}>
        {(['Vocabulary', 'Memory', 'Dialogues', 'Practice Lab', 'Quiz', 'Simulations', 'Writing', 'Report'] as ModuleTab[]).map((t) => {
          const matchKey = stepKeys.find(([label]) => label === t)?.[1];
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

      {/* Vocabulary */}
      {tab === 'Vocabulary' && (
        <section className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {unit.vocabCategories.map((cat) => (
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
                  placeholder="Search vocabulary…"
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
            {filteredVocab.map((item) => {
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
                            id: item.id,
                            label: item.en,
                            fallbackText: `${item.en}. ${item.example}`,
                          });
                          onMarkProgress(`${unit.unitId}_vocab`);
                        }}
                        aria-label={`Listen to ${item.en} (device voice)`}
                        className="inline-flex min-h-[42px] min-w-[42px] shrink-0 items-center justify-center rounded-xl bg-teal-700/10 text-teal-800 dark:bg-teal-400/15 dark:text-teal-300"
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
                        onMarkProgress(`${unit.unitId}_vocab`);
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

      {/* Memory Match */}
      {tab === 'Memory' && (
        <UnitMemoryGame
          unitId={unit.unitId}
          items={unit.vocab.map((v) => ({ id: v.id, en: v.en, es: v.es }))}
          onComplete={() => onMarkProgress(`${unit.unitId}_memory`)}
        />
      )}

      {/* Dialogues */}
      {tab === 'Dialogues' && activeDialogue && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {unit.dialogues.map((d, i) => (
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
              <div key={idx} className={`flex ${line.role === 'guest' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`w-full max-w-xl rounded-2xl border p-4 ${
                    line.role === 'guest'
                      ? 'border-amber-200 bg-amber-50/45 dark:border-amber-900/60 dark:bg-amber-950/20'
                      : 'border-stone-200 bg-stone-50/70 dark:border-slate-800 dark:bg-slate-900/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">
                      {line.speaker}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        void audioEngine.playClip({
                          id: `${unit.unitId}-d-${dlgIdx}-${idx}`,
                          label: line.speaker,
                          fallbackText: line.text,
                        });
                        onMarkProgress(`${unit.unitId}_dlg`);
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

      {/* Practice Lab: Grammar Tip + Interactive Professional Checklist */}
      {tab === 'Practice Lab' && (
        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A]">
            <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
              Grammar & Functional Focus
            </p>
            <h2 className="mt-1 font-display text-xl font-semibold text-slate-900 dark:text-white">
              {unit.grammarTipTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {unit.grammarTipBody}
            </p>
            <ul className="mt-4 space-y-2.5">
              {unit.grammarExamples.map((ex, i) => (
                <li
                  key={ex}
                  className="flex items-center justify-between gap-3 rounded-xl bg-stone-50 px-4 py-3 text-sm font-medium text-slate-800 dark:bg-slate-900/60 dark:text-slate-100"
                >
                  <span>{ex}</span>
                  <button
                    type="button"
                    onClick={() =>
                      void audioEngine.playClip({
                        id: `${unit.unitId}-g-${i}`,
                        label: 'Grammar example',
                        fallbackText: ex,
                      })
                    }
                    aria-label="Listen example"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-700/10 text-teal-800 dark:bg-teal-400/15 dark:text-teal-300"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A]">
            <div className="flex items-center justify-between gap-2">
              <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                <ClipboardCheck className="h-4 w-4" />
                <span>Hands-on Checklist</span>
              </p>
              <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums dark:text-slate-300">
                {completedChecks}/{unit.checklistTask.items.length}
              </span>
            </div>
            <h2 className="mt-1 font-display text-xl font-semibold text-slate-900 dark:text-white">
              {unit.checklistTask.title}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
              {unit.checklistTask.instructions}
            </p>
            <div className="mt-4 space-y-2.5">
              {unit.checklistTask.items.map((item) => {
                const checked = Boolean(checkedItems[item]);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setCheckedItems((prev) => ({ ...prev, [item]: !checked }));
                      onMarkProgress(`${unit.unitId}_check`);
                    }}
                    className={`flex min-h-[48px] w-full items-center gap-3 rounded-xl border px-4 py-2.5 text-left text-sm transition ${
                      checked
                        ? 'border-emerald-500 bg-emerald-50/70 font-medium text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-100'
                        : 'border-stone-200 bg-stone-50/60 text-slate-800 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-200'
                    }`}
                  >
                    <CheckCircle2
                      className={`h-5 w-5 shrink-0 ${
                        checked ? 'text-emerald-600 dark:text-emerald-400' : 'text-stone-300 dark:text-slate-600'
                      }`}
                    />
                    <span>{item}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Listening & Spelling Dictation Trainer */}
          {dictItem && (
            <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs lg:col-span-2 dark:border-emerald-950/70 dark:bg-[#111C1A]">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                    <Headphones className="h-4 w-4" />
                    <span>Listening & Spelling Dictation</span>
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-slate-900 dark:text-white">
                    Listen, Spell & Confirm
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                    Clue (ES): <strong className="text-slate-900 dark:text-white">{dictItem.es}</strong> · Uses device voice practice.
                  </p>
                </div>
                <div className="font-mono text-xs font-semibold text-slate-600 tabular-nums dark:text-slate-300">
                  Streak: <span className="text-teal-700 dark:text-teal-400">{dictStreak}</span> · Best: {dictationBest}
                </div>
              </div>

              <form onSubmit={checkDictation} className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={() =>
                    void audioEngine.playClip({
                      id: `${unit.unitId}-dict-${dictIdx}`,
                      label: 'Dictation term',
                      fallbackText: dictItem.en,
                    })
                  }
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 text-sm font-semibold text-white hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950"
                >
                  <Volume2 className="h-4 w-4" />
                  <span>Play word</span>
                </button>
                <input
                  type="text"
                  value={dictInput}
                  onChange={(e) => {
                    setDictInput(e.target.value);
                    if (dictResult !== 'idle') setDictResult('idle');
                  }}
                  placeholder="Type the English term you hear…"
                  className="min-h-[44px] flex-1 rounded-xl border border-stone-300 bg-stone-50 px-4 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
                <button
                  type="submit"
                  className="min-h-[44px] shrink-0 rounded-xl bg-slate-900 px-5 text-sm font-semibold text-white dark:bg-white dark:text-slate-950"
                >
                  Check
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDictIdx((i) => (i + 1) % unit.vocab.length);
                    setDictInput('');
                    setDictResult('idle');
                  }}
                  className="min-h-[44px] shrink-0 rounded-xl border border-stone-200 bg-white px-4 text-sm font-semibold text-slate-700 hover:border-teal-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                >
                  Next term
                </button>
              </form>

              {dictResult === 'correct' && (
                <p className="mt-2.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  Correct! “{dictItem.en}” — {dictItem.example}
                </p>
              )}
              {dictResult === 'wrong' && (
                <p className="mt-2.5 text-xs font-semibold text-rose-700 dark:text-rose-400">
                  Not quite. Expected spelling: <strong>{dictItem.en}</strong>. Listen again and press Next term to continue.
                </p>
              )}
            </div>
          )}
        </section>
      )}

      {/* Quiz */}
      {tab === 'Quiz' && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-stone-200 bg-white p-4 dark:border-emerald-950/70 dark:bg-[#111C1A]">
            <p className="text-sm font-semibold text-slate-900 tabular-nums dark:text-white">
              {quizSubmitted ? `Score: ${quizScore}/${unit.quiz.length}` : `${unit.title} Quiz (${unit.quiz.length} questions)`}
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

          {unit.quiz.map((q, idx) => {
            const picked = quizAnswers[q.id];
            return (
              <article key={q.id} className="rounded-2xl border border-stone-200 bg-white p-5 dark:border-emerald-950/70 dark:bg-[#111C1A]">
                <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                  Question {idx + 1} · {q.category}
                </p>
                <h3 className="mt-1 font-display text-base font-semibold text-slate-900 dark:text-white">
                  {q.prompt}
                </h3>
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
                onMarkProgress(`${unit.unitId}_quiz`);
              }}
              className="min-h-[48px] rounded-xl bg-teal-700 px-6 text-sm font-semibold text-white dark:bg-teal-500 dark:text-slate-950"
            >
              Check answers
            </button>
          )}
        </section>
      )}

      {/* Simulations */}
      {tab === 'Simulations' && (
        <section className="grid gap-4 lg:grid-cols-3">
          {unit.simulations.map((sim) => {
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
                          onMarkProgress(`${unit.unitId}_sim`);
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

      {/* Writing */}
      {tab === 'Writing' && (
        <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A]">
          <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
            Unit {unit.unitNumber} · Written Task
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-slate-900 dark:text-white">
            {unit.writing.title}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            {unit.writing.instructions}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {unit.writing.starters.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setDraft((d) => (d.trim() ? `${d.trim()} ${s}` : s))}
                className="min-h-[38px] rounded-xl border border-stone-200 bg-stone-50 px-3 py-1.5 text-left text-xs font-medium text-slate-700 hover:border-teal-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                + {s}
              </button>
            ))}
          </div>
          <textarea
            rows={6}
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value);
              const wc = (e.target.value.match(/\S+/g) || []).length;
              if (wc >= unit.writing.minWords) onMarkProgress(`${unit.unitId}_writing`);
            }}
            placeholder={unit.writing.placeholder}
            className="mt-4 w-full rounded-2xl border border-stone-300 bg-stone-50/70 p-4 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
          <p className={`mt-2 font-mono text-xs font-semibold tabular-nums ${inGoal ? 'text-emerald-700 dark:text-emerald-400' : 'text-teal-700 dark:text-teal-400'}`}>
            {wordCount} words {inGoal ? `· Goal reached (${unit.writing.minWords}–${unit.writing.maxWords})` : `· Goal: ${unit.writing.minWords}–${unit.writing.maxWords} words`}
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
                Evidence Report — Unit {unit.unitNumber}: {unit.title}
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

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ['Completion', `${progressPct}%`],
              ['Mastered Terms', `${masteredCount}/${unit.vocab.length}`],
              ['Checklist', `${completedChecks}/${unit.checklistTask.items.length}`],
              ['Quiz Score', quizSubmitted ? `${quizScore}/${unit.quiz.length}` : 'Pending'],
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
              Written Task Draft ({wordCount} words)
            </p>
            <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-800 dark:text-slate-200">
              {draft.trim() || 'No writing draft submitted yet.'}
            </p>
          </div>
        </section>
      )}
    </div>
  );
}
