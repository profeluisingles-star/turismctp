import { Moon, Sun, Type, Volume2, BookOpen, CheckCircle2 } from 'lucide-react';
import { HOUR_META, IMAGES } from '../data/content';
import type { HourNumber } from '../types/academy';
import type { PlaybackRate } from '../utils/audio';
import { ImageWithFallback } from './ImageWithFallback';

interface HeroBannerProps {
  activeHour: HourNumber;
  studentName: string;
  onNameChange: (name: string) => void;
  completedCount: number;
  totalSteps: number;
  darkMode: boolean;
  onToggleDark: () => void;
  largeText: boolean;
  onToggleLargeText: () => void;
  audioRate: PlaybackRate;
  onAudioRateChange: (rate: PlaybackRate) => void;
  onJumpToHour: (hour: HourNumber) => void;
  completedHours: Record<HourNumber, boolean>;
}

export function HeroBanner({
  activeHour,
  studentName,
  onNameChange,
  completedCount,
  totalSteps,
  darkMode,
  onToggleDark,
  largeText,
  onToggleLargeText,
  audioRate,
  onAudioRateChange,
  onJumpToHour,
  completedHours,
}: HeroBannerProps) {
  const pct = Math.round((completedCount / totalSteps) * 100);

  return (
    <section className="no-print mb-6 overflow-hidden rounded-3xl border border-stone-200/80 bg-white shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A]">
      {/* Visual editorial banner */}
      <div className="relative h-48 w-full overflow-hidden sm:h-56 md:h-64">
        <ImageWithFallback
          src={IMAGES.heroLodge}
          alt="Boutique eco-lodge terrace overlooking Lake Arenal and green volcanic mountains at sunrise"
          eager
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-slate-950/15" />

        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
          <p className="text-xs font-medium tracking-wider text-teal-200 uppercase">
            CTP Tronadora · 10th Grade · Topic 1 · 4-Hour Route
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
            Making Reservations
          </h1>
          <p className="mt-1 max-w-xl text-sm text-stone-200 sm:text-base">
            Hotel rooms, restaurant tables, and Arenal Volcano tours — listen, practice, and confirm like a hospitality pro.
          </p>
        </div>
      </div>

      {/* Workspace Utility Bar (Student Name, Audio Speed, A+, Theme, Progress) */}
      <div className="grid gap-4 p-4 sm:p-5 lg:grid-cols-[1fr_auto] lg:items-center">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex-1">
            <label htmlFor="student-name" className="sr-only">
              Student full name
            </label>
            <input
              id="student-name"
              type="text"
              value={studentName}
              onChange={(e) => onNameChange(e.target.value)}
              placeholder="Write your full name for your evidence report…"
              className="min-h-[44px] w-full rounded-xl border border-stone-200 bg-stone-50/70 px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-slate-900/50 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-teal-400"
            />
          </div>

          <div className="flex min-w-[170px] flex-col gap-1">
            <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-300">
              <span>Course progress</span>
              <span className="font-mono font-semibold text-teal-700 tabular-nums dark:text-teal-400">
                {completedCount}/{totalSteps} ({pct}%)
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-slate-800">
              <div
                className="h-full rounded-full bg-teal-600 transition-all duration-300 dark:bg-teal-400"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Accessible Reading & Audio Speed Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <div
            className="inline-flex items-center rounded-xl border border-stone-200 bg-stone-50/80 p-1 dark:border-slate-700 dark:bg-slate-900/60"
            role="group"
            aria-label="Audio playback speed"
          >
            <Volume2 className="mx-2 h-4 w-4 text-slate-500 dark:text-slate-400" aria-hidden="true" />
            {([0.75, 1, 1.15] as PlaybackRate[]).map((rate) => (
              <button
                key={rate}
                type="button"
                onClick={() => onAudioRateChange(rate)}
                className={`min-h-[34px] rounded-lg px-2.5 font-mono text-xs font-semibold tabular-nums transition ${
                  audioRate === rate
                    ? 'bg-white text-teal-700 shadow-xs dark:bg-slate-800 dark:text-teal-300'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {rate === 0.75 ? '0.75×' : rate === 1 ? '1×' : '1.15×'}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onToggleLargeText}
            aria-pressed={largeText}
            title="Toggle larger text size"
            className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-xl border px-3 text-sm font-semibold transition ${
              largeText
                ? 'border-teal-600 bg-teal-50 text-teal-800 dark:border-teal-400 dark:bg-teal-950/60 dark:text-teal-200'
                : 'border-stone-200 bg-white text-slate-700 hover:bg-stone-50 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            <Type className="h-4 w-4" aria-hidden="true" />
            <span>A+</span>
          </button>

          <button
            type="button"
            onClick={onToggleDark}
            aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-stone-200 bg-white text-slate-700 transition hover:bg-stone-50 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Compact 4-Hour Route Overview Strip */}
      <div className="grid grid-cols-2 border-t border-stone-100 sm:grid-cols-4 dark:border-slate-800/80">
        {([1, 2, 3, 4] as HourNumber[]).map((h) => {
          const meta = HOUR_META[h];
          const isCurrent = activeHour === h;
          return (
            <button
              key={h}
              type="button"
              onClick={() => onJumpToHour(h)}
              className={`flex min-h-[58px] flex-col items-start justify-center border-r border-b border-stone-100 px-4 py-2.5 text-left transition last:border-r-0 sm:border-b-0 dark:border-slate-800/80 ${
                isCurrent
                  ? 'bg-teal-700/[0.06] dark:bg-teal-400/[0.08]'
                  : 'hover:bg-stone-50 dark:hover:bg-slate-900/40'
              }`}
            >
              <div className="flex w-full items-center justify-between gap-1">
                <span
                  className={`text-xs font-semibold tracking-wide uppercase ${
                    isCurrent
                      ? 'text-teal-700 dark:text-teal-400'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {meta.title}
                </span>
                {completedHours[h] ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                ) : isCurrent ? (
                  <BookOpen className="h-3.5 w-3.5 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                ) : (
                  <CheckCircle2 className="h-3.5 w-3.5 text-stone-300 dark:text-slate-700" aria-hidden="true" />
                )}
              </div>
              <span className="mt-0.5 line-clamp-1 text-xs font-medium text-slate-800 dark:text-slate-200">
                {meta.subtitle}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
