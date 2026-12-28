import { ArrowLeft, Layers, Lock, Play } from 'lucide-react';
import type { ExtendedSubtopicData, ExtendedSubtopicId } from '../data/unit2SubtopicsData';
import { ImageWithFallback } from './ImageWithFallback';

interface UnitSubtopicHubProps {
  unitLabel: string;
  title: string;
  subtitle: string;
  backLabel?: string;
  hoursBanner?: string;
  subtopics: ExtendedSubtopicData[];
  doneFlags: Record<string, boolean>;
  lockedActivityIds?: Record<string, boolean>;
  overviewPackTitle: string;
  overviewPackDescription: string;
  onSelectSubtopic: (id: ExtendedSubtopicId) => void;
  onOpenOverviewPack: () => void;
  onBackToGrade: () => void;
}

const STEP_SUFFIXES = ['vocab', 'memory', 'dlg', 'lab', 'reading', 'quiz', 'sim', 'writing'];

export function UnitSubtopicHub({
  unitLabel,
  title,
  subtitle,
  backLabel = '10th Grade',
  hoursBanner = '30 Curricular Hours · 4 Hours per Class Day',
  subtopics,
  doneFlags,
  lockedActivityIds = {},
  overviewPackTitle,
  overviewPackDescription,
  onSelectSubtopic,
  onOpenOverviewPack,
  onBackToGrade,
}: UnitSubtopicHubProps) {
  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs sm:p-8 dark:border-emerald-950/70 dark:bg-[#111C1A]">
        <button
          type="button"
          onClick={onBackToGrade}
          className="mb-4 inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 text-xs font-semibold text-slate-700 hover:border-teal-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{backLabel}</span>
        </button>

        <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
          {unitLabel} · {hoursBanner}
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {title}
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600 dark:text-slate-300">{subtitle}</p>
      </section>

      <section className="grid gap-5 md:grid-cols-3">
        {subtopics.map((sub) => {
          const done = STEP_SUFFIXES.filter((s) => Boolean(doneFlags[`${sub.prefix}_${s}`])).length;
          const pct = Math.round((done / STEP_SUFFIXES.length) * 100);
          return (
            <article
              key={sub.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-xs transition hover:border-teal-500/60 dark:border-emerald-950/70 dark:bg-[#111C1A]"
            >
              <div className="relative h-40 w-full overflow-hidden">
                <ImageWithFallback src={sub.image} alt={sub.imageAlt} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-transparent" />
                <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between text-white">
                  <span className="rounded-lg bg-slate-950/65 px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm">
                    Topic {sub.number} · {sub.hours} h
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-teal-200">{sub.pacing}</span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                    {sub.scheduleNote ?? 'Day 1 (4h) · Day 2 (4h) · Day 3 (2h)'}
                  </p>
                  <h2 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                    {sub.shortTitle}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {sub.subtitle}
                  </p>
                </div>

                <div className="mt-5">
                  <div className="flex justify-between font-mono text-xs font-semibold tabular-nums">
                    <span className="text-slate-600 dark:text-slate-300">
                      {done}/{STEP_SUFFIXES.length} completed
                    </span>
                    <span className="text-teal-700 dark:text-teal-400">{pct}%</span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-slate-800">
                    <div className="h-full rounded-full bg-teal-600 transition-all dark:bg-teal-400" style={{ width: `${pct}%` }} />
                  </div>
                  {lockedActivityIds[sub.id] ? (
                    <div className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 text-xs font-semibold text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
                      <Lock className="h-4 w-4" />
                      <span>Bloqueada por el docente</span>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onSelectSubtopic(sub.id)}
                      className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 text-sm font-semibold text-white transition hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950"
                    >
                      <Play className="h-4 w-4 fill-current" />
                      <span>Open {sub.hours}h Practice</span>
                    </button>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <section className="flex flex-col gap-4 rounded-3xl border border-stone-200 bg-stone-50/80 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6 dark:border-emerald-950/70 dark:bg-[#111C1A]">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-900 text-teal-300 dark:bg-teal-500 dark:text-slate-950">
            <Layers className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
              Full Integrated Unit Pack
            </p>
            <h2 className="mt-0.5 font-display text-lg font-bold text-slate-900 dark:text-white">
              {overviewPackTitle}
            </h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{overviewPackDescription}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onOpenOverviewPack}
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-5 text-sm font-semibold text-slate-900 hover:border-teal-600 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
        >
          <Play className="h-4 w-4 fill-current" />
          <span>Open Full Pack</span>
        </button>
      </section>
    </div>
  );
}
