import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  PhoneCall,
  RefreshCw,
  RotateCcw,
  Volume2,
  XCircle,
  Award,
} from 'lucide-react';
import { QUIZ_QUESTIONS, SIMULATIONS } from '../data/content';
import { audioEngine } from '../utils/audio';

interface QuizViewProps {
  bestScore?: number;
  onComplete: (score: number, total: number) => void;
}

export function QuizView({ bestScore, onComplete }: QuizViewProps) {
  const [activeIds, setActiveIds] = useState<string[]>(() => QUIZ_QUESTIONS.map((q) => q.id));
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const visibleQuestions = useMemo(
    () => QUIZ_QUESTIONS.filter((q) => activeIds.includes(q.id)),
    [activeIds]
  );

  const answeredCount = visibleQuestions.filter((q) => typeof answers[q.id] === 'number').length;
  const correctCount = visibleQuestions.filter((q) => answers[q.id] === q.answerIndex).length;
  const missedIds = visibleQuestions
    .filter((q) => answers[q.id] !== q.answerIndex)
    .map((q) => q.id);

  const handleSelect = (qId: string, optionIdx: number) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qId]: optionIdx }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
    const totalCorrect = QUIZ_QUESTIONS.filter((q) => answers[q.id] === q.answerIndex).length;
    onComplete(totalCorrect, QUIZ_QUESTIONS.length);
  };

  const handleRetryMissed = () => {
    const nextAnswers = { ...answers };
    for (const id of missedIds) delete nextAnswers[id];
    setAnswers(nextAnswers);
    setActiveIds(missedIds);
    setSubmitted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRestartAll = () => {
    setActiveIds(QUIZ_QUESTIONS.map((q) => q.id));
    setAnswers({});
    setSubmitted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="space-y-5">
      <div className="rounded-3xl border border-stone-200/90 bg-white p-5 shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A] sm:p-7">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
              Hour 3 · Comprehension Check
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Reservations Quiz ({visibleQuestions.length} Questions)
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Test your listening, polite forms, prepositions, and booking vocabulary.
            </p>
          </div>
          <div className="text-sm font-medium text-slate-600 tabular-nums dark:text-slate-300">
            Answered: <strong className="text-slate-900 dark:text-white">{answeredCount}/{visibleQuestions.length}</strong>
            {typeof bestScore === 'number' && (
              <span className="ml-3 text-teal-700 dark:text-teal-400">
                Best: {bestScore}/{QUIZ_QUESTIONS.length}
              </span>
            )}
          </div>
        </div>

        {submitted && (
          <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-teal-200 bg-teal-50/70 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-teal-800/80 dark:bg-teal-950/40">
            <div className="flex items-center gap-3">
              <Award className="h-7 w-7 shrink-0 text-teal-700 dark:text-teal-400" />
              <div>
                <p className="font-display text-lg font-bold text-slate-900 tabular-nums dark:text-white">
                  Score: {correctCount}/{visibleQuestions.length} ({Math.round((correctCount / visibleQuestions.length) * 100)}%)
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {missedIds.length === 0
                    ? 'Perfect score! Your progress is recorded for your evidence report.'
                    : `Review the explanations below, then retry only the ${missedIds.length} missed question(s).`}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {missedIds.length > 0 && (
                <button
                  type="button"
                  onClick={handleRetryMissed}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-amber-600 px-4 text-sm font-semibold text-white hover:bg-amber-700"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Retry missed ({missedIds.length})</span>
                </button>
              )}
              <button
                type="button"
                onClick={handleRestartAll}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-stone-300 bg-white px-4 text-sm font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                <RefreshCw className="h-4 w-4" />
                <span>Restart all</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Question list */}
      <div className="space-y-4">
        {visibleQuestions.map((q, idx) => {
          const picked = answers[q.id];
          const isRight = submitted && picked === q.answerIndex;
          const isWrong = submitted && picked !== q.answerIndex;

          return (
            <article
              key={q.id}
              className={`rounded-2xl border p-5 shadow-xs transition dark:bg-[#111C1A] ${
                isRight
                  ? 'border-emerald-400 bg-emerald-50/40 dark:border-emerald-700 dark:bg-emerald-950/20'
                  : isWrong
                    ? 'border-rose-300 bg-rose-50/35 dark:border-rose-800 dark:bg-rose-950/20'
                    : 'border-stone-200/90 bg-white dark:border-emerald-950/70'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase tabular-nums dark:text-teal-400">
                    Question {idx + 1} · {q.category}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-slate-900 dark:text-white">
                    {q.prompt}
                  </h3>
                </div>
                {q.listenText && (
                  <button
                    type="button"
                    onClick={() =>
                      void audioEngine.playClip({
                        id: `quiz-${q.id}`,
                        label: 'Listening clip',
                        fallbackText: q.listenText!,
                      })
                    }
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-teal-700/10 px-3 text-xs font-semibold text-teal-800 dark:bg-teal-400/15 dark:text-teal-300"
                  >
                    <Volume2 className="h-4 w-4" />
                    <span>Listen</span>
                  </button>
                )}
              </div>

              <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
                {q.options.map((opt, optIdx) => {
                  const selected = picked === optIdx;
                  const showCorrect = submitted && optIdx === q.answerIndex;
                  const showWrongPick = submitted && selected && optIdx !== q.answerIndex;

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleSelect(q.id, optIdx)}
                      disabled={submitted}
                      className={`flex min-h-[48px] items-center justify-between gap-2 rounded-xl border px-4 py-2.5 text-left text-sm font-medium transition active:scale-[0.98] ${
                        showCorrect
                          ? 'border-emerald-600 bg-emerald-100 text-emerald-950 dark:border-emerald-400 dark:bg-emerald-950/60 dark:text-emerald-100'
                          : showWrongPick
                            ? 'border-rose-500 bg-rose-100 text-rose-950 dark:border-rose-400 dark:bg-rose-950/50 dark:text-rose-100'
                            : selected
                              ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-400 dark:bg-teal-500 dark:text-slate-950'
                              : 'border-stone-200 bg-stone-50/70 text-slate-800 hover:border-teal-500/60 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-200'
                      }`}
                    >
                      <span>{opt}</span>
                      {showCorrect && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-300" />}
                      {showWrongPick && <XCircle className="h-4 w-4 shrink-0 text-rose-700 dark:text-rose-300" />}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <p className="mt-3 text-xs font-medium text-slate-700 dark:text-slate-300">
                  {isRight ? 'Correct — ' : 'Explanation — '}
                  {q.explanation}
                </p>
              )}
            </article>
          );
        })}
      </div>

      {!submitted && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleSubmit}
            disabled={answeredCount === 0}
            className="min-h-[50px] w-full rounded-2xl bg-teal-700 px-7 text-sm font-semibold text-white shadow-xs transition hover:bg-teal-800 disabled:opacity-40 sm:w-auto dark:bg-teal-500 dark:text-slate-950"
          >
            Check answers ({answeredCount}/{visibleQuestions.length})
          </button>
        </div>
      )}
    </section>
  );
}

interface SimulationViewProps {
  onComplete: () => void;
}

export function SimulationView({ onComplete }: SimulationViewProps) {
  const [chosen, setChosen] = useState<Record<string, number>>({});

  const completedCount = Object.keys(chosen).length;
  const politeScore = SIMULATIONS.reduce((acc, s) => {
    const idx = chosen[s.id];
    return acc + (typeof idx === 'number' && s.options[idx]?.isCorrect ? 1 : 0);
  }, 0);

  const handleChoose = (simId: string, optIdx: number) => {
    const next = { ...chosen, [simId]: optIdx };
    setChosen(next);
    if (Object.keys(next).length >= Math.min(4, SIMULATIONS.length)) {
      onComplete();
    }
  };

  return (
    <section className="space-y-5">
      <div className="rounded-3xl border border-stone-200/90 bg-white p-5 shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A] sm:p-7">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
              Hour 3 · Call Handling Lab
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Hospitality Call Simulation
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Read or listen to each caller line, then pick the most polite and effective staff response.
            </p>
          </div>
          <div className="text-sm font-medium text-slate-600 tabular-nums dark:text-slate-300">
            Answered: <strong className="text-slate-900 dark:text-white">{completedCount}/{SIMULATIONS.length}</strong> · Polite choices: <strong className="text-emerald-700 dark:text-emerald-400">{politeScore}</strong>
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {SIMULATIONS.map((sim, idx) => {
          const pickedIdx = chosen[sim.id];
          const pickedOpt = typeof pickedIdx === 'number' ? sim.options[pickedIdx] : null;

          return (
            <article
              key={sim.id}
              className="flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-5 shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A]"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                      <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Call {idx + 1} · {sim.context}</span>
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{sim.roleLabel}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      void audioEngine.playClip({
                        id: `sim-${sim.id}`,
                        label: sim.roleLabel,
                        fallbackText: sim.callerLine.replace(/[“”"]/g, ''),
                      })
                    }
                    aria-label="Listen to caller"
                    className="inline-flex min-h-[40px] min-w-[40px] shrink-0 items-center justify-center rounded-xl bg-teal-700/10 text-teal-800 dark:bg-teal-400/15 dark:text-teal-300"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>

                <blockquote className="mt-3 rounded-xl bg-stone-100/80 px-4 py-3 font-display text-base font-medium text-slate-900 dark:bg-slate-900/70 dark:text-white">
                  {sim.callerLine}
                </blockquote>

                <div className="mt-4 space-y-2">
                  {sim.options.map((opt, optIdx) => {
                    const selected = pickedIdx === optIdx;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => handleChoose(sim.id, optIdx)}
                        className={`flex min-h-[48px] w-full items-center justify-between gap-2 rounded-xl border px-4 py-2.5 text-left text-sm font-medium transition active:scale-[0.98] ${
                          selected
                            ? opt.isCorrect
                              ? 'border-emerald-600 bg-emerald-50 text-emerald-950 dark:border-emerald-400 dark:bg-emerald-950/50 dark:text-emerald-100'
                              : 'border-rose-500 bg-rose-50 text-rose-950 dark:border-rose-400 dark:bg-rose-950/40 dark:text-rose-100'
                            : 'border-stone-200 bg-white text-slate-800 hover:border-teal-500/60 dark:border-slate-700 dark:bg-slate-900/40 dark:text-slate-200'
                        }`}
                      >
                        <span>{opt.label}</span>
                        {selected && (opt.isCorrect ? <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" /> : <XCircle className="h-4 w-4 shrink-0 text-rose-600" />)}
                      </button>
                    );
                  })}
                </div>
              </div>

              {pickedOpt && (
                <p
                  className={`mt-3 rounded-xl px-3.5 py-2.5 text-xs font-medium ${
                    pickedOpt.isCorrect
                      ? 'bg-emerald-100/70 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200'
                      : 'bg-rose-100/70 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200'
                  }`}
                >
                  {pickedOpt.feedback}
                </p>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
