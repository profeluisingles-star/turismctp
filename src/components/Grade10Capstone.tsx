import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Download,
  Play,
  Printer,
  RotateCcw,
  Volume2,
  XCircle,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/content';
import { INSTITUTION } from '../data/curriculum';
import { UNIT2_QUIZ, UNIT2_VOCAB } from '../data/unit2Data';
import { UNIT3_GRADE10 } from '../data/unit3Grade10Data';
import { audioEngine } from '../utils/audio';
import { REQUIRED_PROGRESS_KEYS } from '../utils/storage';

const CAPSTONE_STORAGE_KEY = 'tea_g10_capstone_v1';

interface CapstoneQuestion {
  id: string;
  unitLabel: 'Unit 1' | 'Unit 2' | 'Unit 3';
  category: string;
  prompt: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

interface ReadingPassage {
  id: string;
  tag: string;
  title: string;
  body: string;
  questions: Array<{
    id: string;
    prompt: string;
    options: string[];
    answerIndex: number;
  }>;
}

const CAPSTONE_READINGS: ReadingPassage[] = [
  {
    id: 'g10-read-1',
    tag: 'Unit 1 & Unit 2 · Front Desk & Gastronomy',
    title: 'A Booking Day at Lake Breeze Lodge',
    body: 'On Friday morning, Camila answers a reservation call from a family traveling from Canada. They would like a twin room and a double room for two nights, checking in at 2:00 p.m. Before ending the call, Camila asks the guest to spell their surname, confirms the cancellation policy, and emails a written confirmation. That evening, the family visits Fogón Tronadora. One guest has a gluten allergy, so the server alerts the chef immediately and recommends the grilled tilapia Casado with corn tortillas. At checkout, the server politely presents the check with Costa Rica’s 10% service charge and 13% IVA tax.',
    questions: [
      {
        id: 'cr1-1',
        prompt: 'Why does Camila ask the caller to spell their surname?',
        options: [
          'To keep the booking record accurate',
          'To charge an extra fee',
          'To cancel the reservation',
        ],
        answerIndex: 0,
      },
      {
        id: 'cr1-2',
        prompt: 'How does the server protect the guest with a gluten allergy?',
        options: [
          'By guessing the ingredients silently',
          'By alerting the chef and recommending gluten-free options',
          'By serving wheat bread immediately',
        ],
        answerIndex: 1,
      },
      {
        id: 'cr1-3',
        prompt: 'Which two charges appear on the Costa Rican restaurant check?',
        options: [
          '10% service charge and 13% IVA tax',
          '25% luggage fee and 5% parking fee',
          'Only a voluntary tip in cash',
        ],
        answerIndex: 0,
      },
    ],
  },
  {
    id: 'g10-read-2',
    tag: 'Unit 3 · Special Events & Rural Tourism',
    title: 'Lake Arenal Eco-Tourism & Artisan Fair',
    body: 'This Saturday, hospitality students in Tronadora are hosting a community eco-tourism seminar and artisan fair at the open-air pavilion. Check-in opens at 8:30 a.m. at the registration desk, where attendees pick up their name badge and bilingual agenda. After a keynote talk on sustainability, visitors join a birdwatching breakout session or taste local coffee and patacones using a ten-dollar tasting pass. Unlike mass resort packages, rural community tourism welcomes small groups so local families, farmers, and artisans receive direct economic benefits. Admission to the art exhibition and marimba live music is free for all families.',
    questions: [
      {
        id: 'cr2-1',
        prompt: 'Where do attendees pick up their name badge and bilingual agenda?',
        options: [
          'At the registration desk',
          'Inside the kitchen pass',
          'At the airport gate',
        ],
        answerIndex: 0,
      },
      {
        id: 'cr2-2',
        prompt: 'What is one key difference between rural community tourism and mass tourism?',
        options: [
          'Rural tourism serves small groups with direct local benefits',
          'Rural tourism forbids meeting local artisans',
          'Mass tourism only uses open-air pavilions',
        ],
        answerIndex: 0,
      },
      {
        id: 'cr2-3',
        prompt: 'What requires a ticket at the fair?',
        options: [
          'The art exhibition',
          'The marimba music',
          'The ten-dollar food tasting pass',
        ],
        answerIndex: 2,
      },
    ],
  },
];

interface CapstoneState {
  examAnswers: Record<string, number>;
  examSubmitted: boolean;
  readingAnswers: Record<string, number>;
  readingSubmitted: Record<string, boolean>;
}

const EMPTY_STATE: CapstoneState = {
  examAnswers: {},
  examSubmitted: false,
  readingAnswers: {},
  readingSubmitted: {},
};

function loadCapstoneState(): CapstoneState {
  try {
    const raw = localStorage.getItem(CAPSTONE_STORAGE_KEY);
    if (!raw) return EMPTY_STATE;
    const parsed = JSON.parse(raw) as Partial<CapstoneState>;
    return {
      examAnswers: parsed.examAnswers ?? {},
      examSubmitted: Boolean(parsed.examSubmitted),
      readingAnswers: parsed.readingAnswers ?? {},
      readingSubmitted: parsed.readingSubmitted ?? {},
    };
  } catch {
    return EMPTY_STATE;
  }
}

interface Grade10CapstoneProps {
  onBack: () => void;
  onOpenUnit: (unitId: string) => void;
  doneFlags: Record<string, boolean>;
  masteredWords: Record<string, boolean>;
  studentName?: string;
  studentGroup?: string;
}

type CapstoneTab = 'Overview' | 'Final Exam' | 'Readings' | 'Final Report';

export function Grade10Capstone({
  onBack,
  onOpenUnit,
  doneFlags,
  masteredWords,
  studentName = '',
  studentGroup = '',
}: Grade10CapstoneProps) {
  const [tab, setTab] = useState<CapstoneTab>('Overview');
  const [state, setState] = useState<CapstoneState>(() => loadCapstoneState());

  useEffect(() => {
    try {
      localStorage.setItem(CAPSTONE_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state]);

  // 18-question cumulative exam: 6 standalone U1 + 6 U2 + 6 U3
  const finalExam: CapstoneQuestion[] = useMemo(() => {
    const u1Items = QUIZ_QUESTIONS.slice(5, 11).map((q) => ({
      id: `cap-${q.id}`,
      unitLabel: 'Unit 1' as const,
      category: q.category,
      prompt: q.prompt,
      options: q.options,
      answerIndex: q.answerIndex,
      explanation: q.explanation,
    }));
    const u2Items = [
      UNIT2_QUIZ[0],
      UNIT2_QUIZ[1],
      UNIT2_QUIZ[3],
      UNIT2_QUIZ[4],
      UNIT2_QUIZ[8],
      UNIT2_QUIZ[9],
    ]
      .filter(Boolean)
      .map((q) => ({
        id: `cap-${q.id}`,
        unitLabel: 'Unit 2' as const,
        category: q.category,
        prompt: q.prompt,
        options: q.options,
        answerIndex: q.answerIndex,
        explanation: q.explanation,
      }));
    const u3Items = [
      UNIT3_GRADE10.quiz[0],
      UNIT3_GRADE10.quiz[1],
      UNIT3_GRADE10.quiz[2],
      UNIT3_GRADE10.quiz[6],
      UNIT3_GRADE10.quiz[7],
      UNIT3_GRADE10.quiz[8],
    ]
      .filter(Boolean)
      .map((q) => ({
        id: `cap-${q.id}`,
        unitLabel: 'Unit 3' as const,
        category: q.category,
        prompt: q.prompt,
        options: q.options,
        answerIndex: q.answerIndex,
        explanation: q.explanation,
      }));
    return [...u1Items, ...u2Items, ...u3Items];
  }, []);

  // Live 10th Grade 90-hour completion across all 3 units
  const u1Done = REQUIRED_PROGRESS_KEYS.filter((k) => Boolean(doneFlags[k])).length;
  const u1Total = REQUIRED_PROGRESS_KEYS.length;
  const u1Pct = Math.round((u1Done / u1Total) * 100);

  const u2Keys = ['u2_vocab', 'u2_memory', 'u2_dlg', 'u2_menu', 'u2_reading', 'u2_quiz', 'u2_sim', 'u2_writing'];
  const u2Done = u2Keys.filter((k) => Boolean(doneFlags[k])).length;
  const u2Pct = Math.round((u2Done / u2Keys.length) * 100);

  const u3Keys = [
    'g10-u3_vocab',
    'g10-u3_memory',
    'g10-u3_dlg',
    'g10-u3_check',
    'g10-u3_quiz',
    'g10-u3_sim',
    'g10-u3_writing',
  ];
  const u3Done = u3Keys.filter((k) => Boolean(doneFlags[k])).length;
  const u3Pct = Math.round((u3Done / u3Keys.length) * 100);

  const overallDone = u1Done + u2Done + u3Done;
  const overallTotal = u1Total + u2Keys.length + u3Keys.length;
  const overallPct = Math.round((overallDone / overallTotal) * 100);

  const u2Mastered = UNIT2_VOCAB.filter((v) => masteredWords[v.id]).length;
  const u3Mastered = UNIT3_GRADE10.vocab.filter((v) => masteredWords[v.id]).length;
  const totalG10Mastered = Object.values(masteredWords).filter(Boolean).length;

  const examScore = finalExam.filter((q) => state.examAnswers[q.id] === q.answerIndex).length;
  const examPct = finalExam.length > 0 ? Math.round((examScore / finalExam.length) * 100) : 0;
  const examPassed = examPct >= 70;

  const allReadingQuestions = CAPSTONE_READINGS.flatMap((r) => r.questions);
  const readingScore = allReadingQuestions.filter(
    (q) => state.readingAnswers[q.id] === q.answerIndex
  ).length;
  const completedReadings = CAPSTONE_READINGS.filter((r) => state.readingSubmitted[r.id]).length;

  const downloadFinalReport = () => {
    const lines = [
      `${INSTITUTION.name} — ${INSTITUTION.school} (${INSTITUTION.country})`,
      `Teacher: ${INSTITUTION.teacher} | Specialty: ${INSTITUTION.specialty} | ${INSTITUTION.subarea}`,
      `10TH GRADE FINAL REVIEW & CAPSTONE REPORT (90 HOURS · NOV W3–DEC W3)`,
      `------------------------------------------------------------------`,
      `Student: ${studentName || 'Not specified'}${studentGroup ? ` (${studentGroup})` : ''}`,
      `Date: ${new Date().toLocaleDateString('en-US')}`,
      ``,
      `UNIT PROGRESS (90 CURRICULAR HOURS):`,
      `- Unit 1: Making Reservations (30 h): ${u1Done}/${u1Total} (${u1Pct}%)`,
      `- Unit 2: Foods and Drinks (30 h): ${u2Done}/${u2Keys.length} (${u2Pct}%)`,
      `- Unit 3: Special Events (30 h): ${u3Done}/${u3Keys.length} (${u3Pct}%)`,
      `- Overall 10th Grade Activities: ${overallDone}/${overallTotal} (${overallPct}%)`,
      ``,
      `VOCABULARY MASTERY:`,
      `- Unit 2 Mastered: ${u2Mastered}/${UNIT2_VOCAB.length}`,
      `- Unit 3 Mastered: ${u3Mastered}/${UNIT3_GRADE10.vocab.length}`,
      `- Total Mastered Words Marked: ${totalG10Mastered}`,
      ``,
      `ASSESSMENTS:`,
      `- 18-Question Final Review Exam: ${state.examSubmitted ? `${examScore}/${finalExam.length} (${examPct}% — ${examPassed ? 'PASS' : 'NEEDS REVIEW'})` : 'Not submitted'}`,
      `- 10th Grade Readings: ${completedReadings}/${CAPSTONE_READINGS.length} completed (${readingScore}/${allReadingQuestions.length} correct)`,
      ``,
      `MEP Benchmark Note: 70% minimum passing threshold for practice review.`,
      `Student Signature: ________________________   Teacher Signature: ________________________`,
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `10th-grade-capstone-${(studentName || 'student').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Banner */}
      <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs sm:p-8 dark:border-emerald-950/70 dark:bg-[#111C1A]">
        <div className="no-print mb-4 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3.5 text-xs font-semibold text-slate-700 hover:border-teal-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>10th Grade</span>
          </button>
          <span className="font-mono text-xs font-semibold text-teal-700 tabular-nums dark:text-teal-400">
            NOV W3–DEC W3 · MEP Review
          </span>
        </div>

        <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
          10th Grade · Review — Final Results · 90 Curricular Hours
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          10th Grade Final Review &amp; Capstone
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600 dark:text-slate-300">
          Complete the official end-of-year review covering <strong>Unit 1 (Making Reservations)</strong>,{' '}
          <strong>Unit 2 (Foods and Drinks)</strong>, and <strong>Unit 3 (Special Events)</strong>: 18-question cumulative exam, 2 rural tourism readings, and your printable 90-hour summary report.
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            ['Overall Progress', `${overallPct}%`],
            ['Final Exam', state.examSubmitted ? `${examScore}/${finalExam.length}` : 'Pending'],
            ['Readings Done', `${completedReadings}/${CAPSTONE_READINGS.length}`],
            ['Words Mastered', `${totalG10Mastered}`],
          ].map(([label, value]) => (
            <div
              key={label}
              className="rounded-2xl border border-stone-200/80 bg-stone-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50"
            >
              <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
              <p className="mt-1 font-mono text-2xl font-bold text-teal-700 tabular-nums dark:text-teal-400">
                {value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Tabs */}
      <div className="no-print no-scrollbar flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="10th Grade Capstone sections">
        {(['Overview', 'Final Exam', 'Readings', 'Final Report'] as CapstoneTab[]).map((t) => (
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
          </button>
        ))}
      </div>

      {/* Overview: 3-Unit 90-Hour Summary */}
      {tab === 'Overview' && (
        <section className="grid gap-4 md:grid-cols-3">
          {[
            {
              id: 'g10-u1',
              unit: 'Unit 1 · 30 h',
              title: 'Making Reservations',
              topics: 'Topics 1–3 · 85 studio MP3s',
              done: u1Done,
              total: u1Total,
              pct: u1Pct,
            },
            {
              id: 'g10-u2',
              unit: 'Unit 2 · 30 h',
              title: 'Foods and Drinks',
              topics: `Topics 4–6 · ${UNIT2_VOCAB.length} terms · Menu & Reading`,
              done: u2Done,
              total: u2Keys.length,
              pct: u2Pct,
            },
            {
              id: 'g10-u3',
              unit: 'Unit 3 · 30 h',
              title: 'Special Events',
              topics: `Topics 7–9 · ${UNIT3_GRADE10.vocab.length} terms · 4 Simulations`,
              done: u3Done,
              total: u3Keys.length,
              pct: u3Pct,
            },
          ].map((u) => (
            <article
              key={u.id}
              className="flex flex-col justify-between rounded-3xl border border-stone-200 bg-white p-5 shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A]"
            >
              <div>
                <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                  {u.unit}
                </p>
                <h2 className="mt-1 font-display text-xl font-semibold text-slate-900 dark:text-white">
                  {u.title}
                </h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{u.topics}</p>

                <div className="mt-4">
                  <div className="flex justify-between text-xs font-mono font-semibold tabular-nums">
                    <span className="text-slate-600 dark:text-slate-300">
                      {u.done}/{u.total} steps
                    </span>
                    <span className="text-teal-700 dark:text-teal-400">{u.pct}%</span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-teal-600 transition-all dark:bg-teal-400"
                      style={{ width: `${u.pct}%` }}
                    />
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenUnit(u.id)}
                className="mt-5 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-stone-200 bg-stone-50 text-xs font-semibold text-slate-800 hover:border-teal-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>Review {u.unit.split(' · ')[0]}</span>
              </button>
            </article>
          ))}
        </section>
      )}

      {/* 18-Question Final Review Exam */}
      {tab === 'Final Exam' && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-white p-4 dark:border-emerald-950/70 dark:bg-[#111C1A]">
            <div className="flex items-center gap-2">
              <ClipboardCheck className="h-5 w-5 text-teal-700 dark:text-teal-400" />
              <p className="text-sm font-semibold text-slate-900 tabular-nums dark:text-white">
                {state.examSubmitted
                  ? `Score: ${examScore}/${finalExam.length} (${examPct}%) — ${examPassed ? 'MEP Benchmark Passed (≥70%)' : 'Keep reviewing (Goal: ≥70%)'}`
                  : `18-Question Cumulative Review Exam (6 U1 + 6 U2 + 6 U3)`}
              </p>
            </div>
            {state.examSubmitted && (
              <button
                type="button"
                onClick={() =>
                  setState((prev) => ({ ...prev, examAnswers: {}, examSubmitted: false }))
                }
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-stone-200 px-3 text-xs font-semibold dark:border-slate-700"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Retake exam</span>
              </button>
            )}
          </div>

          {finalExam.map((q, idx) => {
            const picked = state.examAnswers[q.id];
            return (
              <article
                key={q.id}
                className="rounded-2xl border border-stone-200 bg-white p-5 dark:border-emerald-950/70 dark:bg-[#111C1A]"
              >
                <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                  Question {idx + 1} · {q.unitLabel} · {q.category}
                </p>
                <h3 className="mt-1 font-display text-base font-semibold text-slate-900 dark:text-white">
                  {q.prompt}
                </h3>
                <div className="mt-3 grid gap-2 sm:grid-cols-3">
                  {q.options.map((opt, optIdx) => {
                    const selected = picked === optIdx;
                    const right = state.examSubmitted && optIdx === q.answerIndex;
                    const wrong = state.examSubmitted && selected && optIdx !== q.answerIndex;
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={state.examSubmitted}
                        onClick={() =>
                          setState((prev) => ({
                            ...prev,
                            examAnswers: { ...prev.examAnswers, [q.id]: optIdx },
                          }))
                        }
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
                {state.examSubmitted && (
                  <p className="mt-2.5 text-xs text-slate-600 dark:text-slate-300">{q.explanation}</p>
                )}
              </article>
            );
          })}

          {!state.examSubmitted && (
            <button
              type="button"
              onClick={() => setState((prev) => ({ ...prev, examSubmitted: true }))}
              className="min-h-[48px] rounded-xl bg-teal-700 px-6 text-sm font-semibold text-white dark:bg-teal-500 dark:text-slate-950"
            >
              Submit 10th Grade Final Exam
            </button>
          )}
        </section>
      )}

      {/* 2 Reading Comprehension Passages */}
      {tab === 'Readings' && (
        <section className="space-y-6">
          {CAPSTONE_READINGS.map((passage) => {
            const submitted = Boolean(state.readingSubmitted[passage.id]);
            const score = passage.questions.filter(
              (q) => state.readingAnswers[q.id] === q.answerIndex
            ).length;
            return (
              <article
                key={passage.id}
                className="rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-7 dark:border-emerald-950/70 dark:bg-[#111C1A]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-teal-700 dark:text-teal-400" />
                    <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                      {passage.tag}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      void audioEngine.playClip({
                        id: passage.id,
                        label: passage.title,
                        fallbackText: passage.body,
                      });
                    }}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-teal-700/10 px-3 text-xs font-semibold text-teal-800 dark:bg-teal-400/15 dark:text-teal-300"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    <span>Listen (device voice)</span>
                  </button>
                </div>

                <h2 className="mt-2 font-display text-2xl font-semibold text-slate-900 dark:text-white">
                  {passage.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {passage.body}
                </p>

                <div className="mt-5 space-y-4 border-t border-stone-100 pt-5 dark:border-slate-800">
                  {passage.questions.map((q, idx) => {
                    const picked = state.readingAnswers[q.id];
                    return (
                      <div key={q.id} className="space-y-2">
                        <p className="text-sm font-semibold text-slate-900 dark:text-white">
                          {idx + 1}. {q.prompt}
                        </p>
                        <div className="grid gap-2 sm:grid-cols-3">
                          {q.options.map((opt, optIdx) => {
                            const selected = picked === optIdx;
                            const right = submitted && optIdx === q.answerIndex;
                            const wrong = submitted && selected && optIdx !== q.answerIndex;
                            return (
                              <button
                                key={opt}
                                type="button"
                                disabled={submitted}
                                onClick={() =>
                                  setState((prev) => ({
                                    ...prev,
                                    readingAnswers: { ...prev.readingAnswers, [q.id]: optIdx },
                                  }))
                                }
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
                    {submitted ? (
                      <>
                        <p className="font-mono text-sm font-bold text-teal-700 tabular-nums dark:text-teal-400">
                          Passage score: {score}/{passage.questions.length}
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            setState((prev) => ({
                              ...prev,
                              readingSubmitted: { ...prev.readingSubmitted, [passage.id]: false },
                            }))
                          }
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-stone-200 px-3 text-xs font-semibold dark:border-slate-700"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          <span>Try again</span>
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          setState((prev) => ({
                            ...prev,
                            readingSubmitted: { ...prev.readingSubmitted, [passage.id]: true },
                          }))
                        }
                        className="min-h-[44px] rounded-xl bg-teal-700 px-5 text-sm font-semibold text-white dark:bg-teal-500 dark:text-slate-950"
                      >
                        Check passage answers
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}

      {/* Printable 90-Hour Certificate / Final Report */}
      {tab === 'Final Report' && (
        <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs sm:p-8 dark:border-emerald-950/70 dark:bg-[#111C1A]">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-200 pb-5 dark:border-slate-800">
            <div>
              <div className="flex items-center gap-2 text-teal-700 dark:text-teal-400">
                <Award className="h-5 w-5" />
                <span className="text-xs font-semibold tracking-wider uppercase">
                  {INSTITUTION.school} · {INSTITUTION.country}
                </span>
              </div>
              <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
                10th Grade Completion &amp; Final Review Report
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Student: <strong className="text-slate-900 dark:text-white">{studentName || 'Enter name on Home'}</strong>
                {studentGroup ? ` · Group ${studentGroup}` : ''} · {INSTITUTION.teacher} ·{' '}
                {new Date().toLocaleDateString('en-US')}
              </p>
            </div>
            <div className="no-print flex flex-wrap gap-2">
              <button
                type="button"
                onClick={downloadFinalReport}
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

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-stone-200 bg-stone-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50">
              <p className="text-xs text-slate-500">Unit 1 · Making Reservations (30 h)</p>
              <p className="mt-1 font-mono text-xl font-bold text-teal-700 tabular-nums dark:text-teal-400">
                {u1Done}/{u1Total} ({u1Pct}%)
              </p>
            </div>
            <div className="rounded-2xl border border-stone-200 bg-stone-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50">
              <p className="text-xs text-slate-500">Unit 2 · Foods and Drinks (30 h)</p>
              <p className="mt-1 font-mono text-xl font-bold text-teal-700 tabular-nums dark:text-teal-400">
                {u2Done}/{u2Keys.length} ({u2Pct}%)
              </p>
            </div>
            <div className="rounded-2xl border border-stone-200 bg-stone-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50">
              <p className="text-xs text-slate-500">Unit 3 · Special Events (30 h)</p>
              <p className="mt-1 font-mono text-xl font-bold text-teal-700 tabular-nums dark:text-teal-400">
                {u3Done}/{u3Keys.length} ({u3Pct}%)
              </p>
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-stone-200 bg-stone-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50">
              <p className="text-xs text-slate-500">Cumulative 18-Question Final Exam</p>
              <p className="mt-1 font-mono text-xl font-bold text-slate-900 tabular-nums dark:text-white">
                {state.examSubmitted
                  ? `${examScore}/${finalExam.length} (${examPct}%) · ${examPassed ? 'Pass' : 'Needs Review'}`
                  : 'Not submitted yet'}
              </p>
            </div>
            <div className="rounded-2xl border border-stone-200 bg-stone-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/50">
              <p className="text-xs text-slate-500">Reading Comprehension Passages</p>
              <p className="mt-1 font-mono text-xl font-bold text-slate-900 tabular-nums dark:text-white">
                {completedReadings}/{CAPSTONE_READINGS.length} done · {readingScore}/{allReadingQuestions.length} correct
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-8 border-t border-stone-200 pt-6 text-xs text-slate-500 sm:grid-cols-2 dark:border-slate-800">
            <div>
              <div className="h-8 border-b border-slate-400 dark:border-slate-600" />
              <p className="mt-1.5 font-semibold">Student Signature</p>
            </div>
            <div>
              <div className="h-8 border-b border-slate-400 dark:border-slate-600" />
              <p className="mt-1.5 font-semibold">Teacher Signature — {INSTITUTION.teacher}</p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
