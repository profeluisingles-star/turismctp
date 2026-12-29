import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CalendarDays,
  Check,
  CheckCircle2,
  Download,
  Headphones,
  Printer,
  RotateCcw,
  Search,
  Volume2,
  XCircle,
} from 'lucide-react';
import { INSTITUTION } from '../data/curriculum';
import type { Unit1SubtopicData } from '../data/unit1SubtopicsData';
import { audioEngine } from '../utils/audio';
import { loadUnitSession, saveUnitSession } from '../utils/unitStateStore';
import { ImageWithFallback } from './ImageWithFallback';
import { UnitMemoryGame } from './shared/UnitMemoryGame';
import {
  EmailFaxComposerLab,
  InPersonDeskLab,
  PhoneCallLab,
} from './unit1/Unit1DedicatedLabs';

type SubTab =
  | '10h Plan'
  | 'Vocabulary'
  | 'Memory'
  | 'Dialogues'
  | 'Practice Lab'
  | 'Reading'
  | 'Quiz'
  | 'Simulations'
  | 'Writing'
  | 'Report';

interface Unit1SubtopicModuleProps {
  data: Unit1SubtopicData;
  masteredWords: Record<string, boolean>;
  doneFlags: Record<string, boolean>;
  studentName?: string;
  studentGroup?: string;
  onToggleMastered: (id: string) => void;
  onMarkProgress: (key: string) => void;
  onBackToHub: () => void;
}

export function Unit1SubtopicModule({
  data,
  masteredWords,
  doneFlags,
  studentName = '',
  studentGroup = '',
  onToggleMastered,
  onMarkProgress,
  onBackToHub,
}: Unit1SubtopicModuleProps) {
  const storageId = `g10-u1-${data.id}`;
  const [initialSession] = useState(() => loadUnitSession(storageId));
  const [tab, setTab] = useState<SubTab>('10h Plan');
  const [vocabCat, setVocabCat] = useState<string>(data.vocabCategories[0]);
  const [query, setQuery] = useState('');
  const [showEs, setShowEs] = useState(true);

  const [dlgIdx, setDlgIdx] = useState(0);
  const [hideRole, setHideRole] = useState<'none' | 'staff' | 'guest'>('none');

  const [readingAnswers, setReadingAnswers] = useState<Record<string, number>>({});
  const [readingChecked, setReadingChecked] = useState(false);

  const [dictIdx, setDictIdx] = useState(0);
  const [dictInput, setDictInput] = useState('');
  const [dictStatus, setDictStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [dictStreak, setDictStreak] = useState(0);
  const [dictBest, setDictBest] = useState(initialSession.dictationBest);

  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>(initialSession.quizAnswers);
  const [quizSubmitted, setQuizSubmitted] = useState(initialSession.quizSubmitted);
  const [simChoices, setSimChoices] = useState<Record<string, number>>(initialSession.simChoices);
  const [draft, setDraft] = useState(initialSession.draft);
  const [selfChecks, setSelfChecks] = useState<Record<string, boolean>>(initialSession.checkedItems);

  useEffect(() => {
    saveUnitSession(storageId, {
      checkedItems: selfChecks,
      quizAnswers,
      quizSubmitted,
      simChoices,
      draft,
      dictationBest: dictBest,
    });
  }, [storageId, selfChecks, quizAnswers, quizSubmitted, simChoices, draft, dictBest]);

  const vocabItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.vocab.filter((v) => {
      if (v.category !== vocabCat) return false;
      if (!q) return true;
      return v.en.toLowerCase().includes(q) || v.es.toLowerCase().includes(q);
    });
  }, [data.vocab, vocabCat, query]);

  const activeDialogue = data.dialogues[dlgIdx] ?? data.dialogues[0];
  const activeDictTerm = data.vocab[dictIdx % data.vocab.length];
  // Give the student time to settle on a tab before requesting its first clips.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (document.hidden) return;
      if (tab === '10h Plan') {
        data.grammarExamples.slice(0, 2).forEach(ex => audioEngine.prepare(ex, 'Grammar example'));
      } else if (tab === 'Dialogues') {
        activeDialogue.lines.slice(0, 2).forEach(line => audioEngine.prepare(line.text, line.speaker));
      } else if (tab === 'Vocabulary') {
        vocabItems.slice(0, 2).forEach(item => audioEngine.prepare(item.en + '. ' + item.example, item.en));
      } else if (tab === 'Reading') {
        audioEngine.prepare(data.reading.passage, data.reading.title);
      }
    }, 550);
    return () => window.clearTimeout(timer);
  }, [tab, data, activeDialogue, vocabItems]);
  const readingScore = data.reading.questions.filter((q) => readingAnswers[q.id] === q.answerIndex).length;
  const quizScore = data.quiz.filter((q) => quizAnswers[q.id] === q.answerIndex).length;
  const masteredCount = data.vocab.filter((v) => masteredWords[v.id]).length;
  const draftWords = (draft.match(/\S+/g) || []).length;

  const stepKeys: Array<[SubTab, string]> = [
    ['Vocabulary', `${data.prefix}_vocab`],
    ['Memory', `${data.prefix}_memory`],
    ['Dialogues', `${data.prefix}_dlg`],
    ['Practice Lab', `${data.prefix}_lab`],
    ['Reading', `${data.prefix}_reading`],
    ['Quiz', `${data.prefix}_quiz`],
    ['Simulations', `${data.prefix}_sim`],
    ['Writing', `${data.prefix}_writing`],
  ];
  const doneCount = stepKeys.filter(([, k]) => Boolean(doneFlags[k])).length;
  const progressPct = Math.round((doneCount / stepKeys.length) * 100);

  const checkDictation = () => {
    const clean = dictInput.trim().toLowerCase().replace(/[’']/g, "'");
    const target = activeDictTerm.en.trim().toLowerCase().replace(/[’']/g, "'");
    if (clean === target) {
      const nextStreak = dictStreak + 1;
      setDictStreak(nextStreak);
      setDictBest((b) => Math.max(b, nextStreak));
      setDictStatus('correct');
      onMarkProgress(`${data.prefix}_reading`);
    } else {
      setDictStreak(0);
      setDictStatus('wrong');
    }
  };

  const downloadReportTxt = () => {
    const lines = [
      `${INSTITUTION.name} — ${INSTITUTION.school} (${INSTITUTION.country})`,
      `Teacher: ${INSTITUTION.teacher} | Specialty: ${INSTITUTION.specialty} | ${INSTITUTION.subarea}`,
      `10th Grade · Unit 1.${data.number}: ${data.title} (${data.hours} h · ${data.pacing})`,
      `Pacing: Day 1 (4 h) + Day 2 (4 h) + Day 3 (2 h) = 10 Hours`,
      `----------------------------------------------------------------`,
      `Student: ${studentName || 'Not specified'}${studentGroup ? ` (${studentGroup})` : ''}`,
      `Date: ${new Date().toLocaleDateString('en-US')}`,
      `Completion: ${doneCount}/${stepKeys.length} (${progressPct}%)`,
      `Mastered Vocabulary: ${masteredCount}/${data.vocab.length}`,
      `Reading Check: ${readingChecked ? `${readingScore}/${data.reading.questions.length}` : 'Not submitted'}`,
      `Dictation Best Streak: ${dictBest}`,
      `Quiz Score: ${quizSubmitted ? `${quizScore}/${data.quiz.length}` : 'Not submitted'}`,
      ``,
      `Writing Draft (${draftWords} words):`,
      draft.trim() || '(No draft submitted yet)',
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `evidence-g10-u1-${data.id}-${(studentName || 'student').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <section className="overflow-hidden rounded-3xl border border-stone-200/80 bg-white shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A]">
        <div className="relative h-44 w-full overflow-hidden sm:h-52">
          <ImageWithFallback
            src={data.image}
            alt={data.imageAlt}
            eager
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/88 via-slate-950/40 to-slate-950/20" />
          <div className="absolute inset-x-0 top-0 p-4">
            <button
              type="button"
              onClick={onBackToHub}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-slate-950/60 px-3.5 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-slate-950/80"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Unit 1 · All 3 Sub-Topics</span>
            </button>
          </div>
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
            <p className="text-xs font-semibold tracking-wider text-teal-200 uppercase">
              Unit 1.{data.number} · {data.hours} Hours (3 Days · 4h/day) · {data.pacing}
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {data.title}
            </h1>
            <p className="mt-1 max-w-3xl text-xs text-stone-200 sm:text-sm">{data.subtitle}</p>
          </div>
        </div>

        <div className="space-y-2 border-t border-stone-100 px-5 py-3.5 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-300">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span>
              {data.vocab.length} terms · {data.dialogues.length} dialogues · Dedicated lab · {data.quiz.length} quiz Qs · {data.simulations.length} simulations
            </span>
            <span className="font-mono font-semibold text-teal-700 tabular-nums dark:text-teal-400">
              Progress: {doneCount}/{stepKeys.length} ({progressPct}%)
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-slate-800">
            <div className="h-full rounded-full bg-teal-600 transition-all dark:bg-teal-400" style={{ width: `${progressPct}%` }} />
          </div>
          <p className="text-[11px] font-medium text-amber-700 dark:text-amber-400">
            Natural English audio · Frequently used clips are saved on this device · For the 85 studio MP3 recordings, open the Studio Pack in Unit 1 Hub.
          </p>
        </div>
      </section>

      {/* Tabs */}
      <div className="no-print no-scrollbar flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label={`Unit 1.${data.number} sections`}>
        {(
          [
            '10h Plan',
            'Vocabulary',
            'Memory',
            'Dialogues',
            'Practice Lab',
            'Reading',
            'Quiz',
            'Simulations',
            'Writing',
            'Report',
          ] as SubTab[]
        ).map((t) => {
          const matchKey = stepKeys.find(([label]) => label === t)?.[1];
          const isDone = matchKey ? Boolean(doneFlags[matchKey]) : false;
          return (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border px-3.5 text-sm font-semibold transition ${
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

      {/* 10-Hour / 3-Day Classroom Pacing Plan */}
      {tab === '10h Plan' && (
        <section className="space-y-5">
          <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-950/70 dark:bg-[#111C1A]">
            <div className="flex items-center gap-2 text-teal-700 dark:text-teal-400">
              <CalendarDays className="h-5 w-5" />
              <p className="text-xs font-semibold tracking-wider uppercase">
                Classroom Schedule · 4 Hours per Day ({data.hours} Hours Total)
              </p>
            </div>
            <h2 className="mt-1 font-display text-2xl font-semibold text-slate-900 dark:text-white">
              3-Day Lesson Roadmap — {data.shortTitle}
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              Structured for real 4-hour technical-college class days: Day 1 (4 h) + Day 2 (4 h) + Day 3 (2 h) = 10 curricular hours.
            </p>

            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {data.lessonPlan.map((block) => (
                <article
                  key={block.hoursLabel}
                  className="rounded-2xl border border-stone-200 bg-stone-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50"
                >
                  <p className="font-mono text-xs font-bold text-teal-700 uppercase tabular-nums dark:text-teal-400">
                    {block.hoursLabel}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-slate-900 dark:text-white">
                    {block.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    <strong>Focus:</strong> {block.focus}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    <strong>Practice:</strong> {block.activity}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl border border-stone-200 bg-white p-5 dark:border-emerald-950/70 dark:bg-[#111C1A]">
              <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                Official MEP Linguistic Achievements ({data.pacing})
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-700 dark:text-slate-300">
                {data.achievements.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-stone-200 bg-white p-5 dark:border-emerald-950/70 dark:bg-[#111C1A]">
              <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                Grammar &amp; Key Expressions
              </p>
              <h3 className="mt-1 font-display text-lg font-semibold text-slate-900 dark:text-white">
                {data.grammarTitle}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {data.grammarRule}
              </p>
              <ul className="mt-3 space-y-2">
                {data.grammarExamples.map((ex, i) => (
                  <li
                    key={ex}
                    className="flex items-start justify-between gap-2 rounded-xl bg-stone-50 px-3 py-2 text-xs text-slate-800 dark:bg-slate-900 dark:text-slate-200"
                  >
                    <span>“{ex}”</span>
                    <button
                      type="button"
                      onClick={() =>
                        void audioEngine.playClip({
                          id: `${data.prefix}-gram-${i}`,
                          label: 'Grammar example',
                          fallbackText: ex,
                        })
                      }
                      aria-label="Play grammar example"
                      className="shrink-0 text-teal-700 dark:text-teal-400"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* Vocabulary */}
      {tab === 'Vocabulary' && (
        <section className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {data.vocabCategories.map((cat) => (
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
            {vocabItems.map((item, audioIndex) => {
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
                          const following = vocabItems[audioIndex + 1];
                          if (following) audioEngine.prepare(following.en + '. ' + following.example, following.en);
                          onMarkProgress(`${data.prefix}_vocab`);
                        }}
                        aria-label={`Listen to ${item.en}`}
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
                        onMarkProgress(`${data.prefix}_vocab`);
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

      {/* Memory */}
      {tab === 'Memory' && (
        <UnitMemoryGame
          unitId={storageId}
          items={data.vocab.map((v) => ({ id: v.id, en: v.en, es: v.es }))}
          onComplete={() => onMarkProgress(`${data.prefix}_memory`)}
        />
      )}

      {/* Dialogues */}
      {tab === 'Dialogues' && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {data.dialogues.map((d, i) => (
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
                          id: `${activeDialogue.id}-${idx}`,
                          label: line.speaker,
                          fallbackText: line.text,
                        });
                        const nextLine = activeDialogue.lines[idx + 1];
                        if (nextLine) audioEngine.prepare(nextLine.text, nextLine.speaker);
                        onMarkProgress(`${data.prefix}_dlg`);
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

      {/* Dedicated Practical Lab per Sub-Topic */}
      {tab === 'Practice Lab' && (
        <section>
          {data.id === 't1' && <InPersonDeskLab onComplete={() => onMarkProgress(`${data.prefix}_lab`)} />}
          {data.id === 't2' && <PhoneCallLab onComplete={() => onMarkProgress(`${data.prefix}_lab`)} />}
          {data.id === 't3' && <EmailFaxComposerLab onComplete={() => onMarkProgress(`${data.prefix}_lab`)} />}
        </section>
      )}

      {/* Reading + Listening/Spelling Dictation */}
      {tab === 'Reading' && (
        <section className="grid gap-6 lg:grid-cols-[1.25fr_0.95fr]">
          <article className="rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-950/70 dark:bg-[#111C1A]">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-teal-700 dark:text-teal-400" />
                <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                  Reading Comprehension
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  void audioEngine.playClip({
                    id: `${data.prefix}-reading`,
                    label: data.reading.title,
                    fallbackText: data.reading.passage,
                  })
                }
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-teal-700/10 px-3 text-xs font-semibold text-teal-800 dark:bg-teal-400/15 dark:text-teal-300"
              >
                <Volume2 className="h-3.5 w-3.5" />
                <span>Listen</span>
              </button>
            </div>
            <h2 className="mt-2 font-display text-2xl font-semibold text-slate-900 dark:text-white">
              {data.reading.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {data.reading.passage}
            </p>
            <div className="mt-5 space-y-4 border-t border-stone-100 pt-5 dark:border-slate-800">
              {data.reading.questions.map((q, idx) => {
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
                            className={`flex min-h-[44px] items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left text-xs font-medium ${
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
                      Reading score: {readingScore}/{data.reading.questions.length}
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
                      onMarkProgress(`${data.prefix}_reading`);
                    }}
                    className="min-h-[44px] rounded-xl bg-teal-700 px-5 text-sm font-semibold text-white dark:bg-teal-500 dark:text-slate-950"
                  >
                    Check reading answers
                  </button>
                )}
              </div>
            </div>
          </article>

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
                onClick={() =>
                  void audioEngine.playClip({
                    id: `${data.prefix}-dict-${activeDictTerm.id}`,
                    label: 'Dictation term',
                    fallbackText: activeDictTerm.en,
                  })
                }
                className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-teal-700/10 px-4 text-sm font-semibold text-teal-800 hover:bg-teal-700/20 dark:bg-teal-400/15 dark:text-teal-300"
              >
                <Volume2 className="h-4 w-4" />
                <span>Play term</span>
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
                  placeholder="Type the English phrase…"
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
                      setDictIdx((i) => (i + 1) % data.vocab.length);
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

            <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-3 font-mono text-xs font-semibold text-slate-600 tabular-nums dark:border-slate-800 dark:text-slate-300">
              <span>Streak: {dictStreak}</span>
              <span className="text-teal-700 dark:text-teal-400">Best: {dictBest}</span>
              <span>
                {(dictIdx % data.vocab.length) + 1}/{data.vocab.length}
              </span>
            </div>
          </aside>
        </section>
      )}

      {/* Quiz */}
      {tab === 'Quiz' && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-stone-200 bg-white p-4 dark:border-emerald-950/70 dark:bg-[#111C1A]">
            <p className="text-sm font-semibold text-slate-900 tabular-nums dark:text-white">
              {quizSubmitted
                ? `Score: ${quizScore}/${data.quiz.length} (${Math.round((quizScore / data.quiz.length) * 100)}%)`
                : `Unit 1.${data.number} Focused Quiz (${data.quiz.length} questions)`}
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

          {data.quiz.map((q, idx) => {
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
                onMarkProgress(`${data.prefix}_quiz`);
              }}
              className="min-h-[48px] rounded-xl bg-teal-700 px-6 text-sm font-semibold text-white dark:bg-teal-500 dark:text-slate-950"
            >
              Check Unit 1.{data.number} quiz
            </button>
          )}
        </section>
      )}

      {/* Simulations */}
      {tab === 'Simulations' && (
        <section className="grid gap-4 md:grid-cols-2">
          {data.simulations.map((sim) => {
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
                          onMarkProgress(`${data.prefix}_sim`);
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
            Unit 1.{data.number} · Written Task
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-slate-900 dark:text-white">
            {data.writing.title}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{data.writing.instructions}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {data.writing.starters.map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setDraft((prev) => (prev ? `${prev} ${st}` : st))}
                className="rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:border-teal-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                + {st}
              </button>
            ))}
          </div>

          <textarea
            rows={6}
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value);
              const wc = (e.target.value.match(/\S+/g) || []).length;
              if (wc >= data.writing.minWords) onMarkProgress(`${data.prefix}_writing`);
            }}
            placeholder={data.writing.placeholder}
            className="mt-4 w-full rounded-2xl border border-stone-300 bg-stone-50/70 p-4 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
          <p className="mt-2 font-mono text-xs font-semibold text-teal-700 tabular-nums dark:text-teal-400">
            {draftWords} words{' '}
            {draftWords >= data.writing.minWords && draftWords <= data.writing.maxWords
              ? '· Goal reached!'
              : `· Goal: ${data.writing.minWords}–${data.writing.maxWords} words`}
          </p>

          <div className="mt-5 border-t border-stone-100 pt-4 dark:border-slate-800">
            <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
              Self-Check Rubric
            </p>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {data.writing.checklist.map((item) => {
                const checked = Boolean(selfChecks[item]);
                return (
                  <label
                    key={item}
                    className={`flex cursor-pointer items-center gap-2.5 rounded-xl border p-3 text-xs font-medium transition ${
                      checked
                        ? 'border-emerald-400 bg-emerald-50/60 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-100'
                        : 'border-stone-200 bg-stone-50 text-slate-700 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-300'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        setSelfChecks((prev) => ({ ...prev, [item]: !prev[item] }))
                      }
                      className="h-4 w-4 accent-teal-700"
                    />
                    <span>{item}</span>
                  </label>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Report */}
      {tab === 'Report' && (
        <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs sm:p-8 dark:border-emerald-950/70 dark:bg-[#111C1A]">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-200 pb-4 dark:border-slate-800">
            <div>
              <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                {INSTITUTION.school} · {INSTITUTION.subarea}
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
                Evidence Report — Unit 1.{data.number}: {data.shortTitle} (10 h)
              </h2>
              <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-300">
                Student: <strong className="text-slate-900 dark:text-white">{studentName || 'Enter name on Home'}</strong>
                {studentGroup ? ` · Group ${studentGroup}` : ''} · {data.pacing} · {new Date().toLocaleDateString('en-US')}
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
              ['Mastered Terms', `${masteredCount}/${data.vocab.length}`],
              ['Reading Check', readingChecked ? `${readingScore}/${data.reading.questions.length}` : 'Pending'],
              ['Quiz Score', quizSubmitted ? `${quizScore}/${data.quiz.length}` : 'Pending'],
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
              Written Draft ({draftWords} words)
            </p>
            <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-800 dark:text-slate-200">
              {draft.trim() || 'No written draft submitted yet.'}
            </p>
          </div>
        </section>
      )}
    </div>
  );
}
