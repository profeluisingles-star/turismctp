import { CheckCircle2, HelpCircle, RotateCcw } from 'lucide-react';
import { HOUR_META } from '../../data/content';
import type { HourNumber } from '../../types/academy';

interface CheckpointCardProps {
  hour: HourNumber;
  value?: 'yes' | 'practice' | 'help';
  note: string;
  onSelect: (choice: 'yes' | 'practice' | 'help') => void;
  onNoteChange: (text: string) => void;
  onNextHour?: () => void;
}

const CHOICES: Array<{
  id: 'yes' | 'practice' | 'help';
  label: string;
  desc: string;
  icon: typeof CheckCircle2;
  activeClass: string;
}> = [
  {
    id: 'yes',
    label: 'Yes, I can',
    desc: 'I feel ready to use this skill in a real conversation.',
    icon: CheckCircle2,
    activeClass:
      'border-emerald-600 bg-emerald-50 text-emerald-950 dark:border-emerald-400 dark:bg-emerald-950/60 dark:text-emerald-100',
  },
  {
    id: 'practice',
    label: 'Almost there',
    desc: 'I want a little more practice before the evaluation.',
    icon: RotateCcw,
    activeClass:
      'border-amber-600 bg-amber-50 text-amber-950 dark:border-amber-400 dark:bg-amber-950/50 dark:text-amber-100',
  },
  {
    id: 'help',
    label: 'I need help',
    desc: 'I would like teacher support on this topic.',
    icon: HelpCircle,
    activeClass:
      'border-rose-600 bg-rose-50 text-rose-950 dark:border-rose-400 dark:bg-rose-950/50 dark:text-rose-100',
  },
];

export function CheckpointCard({
  hour,
  value,
  note,
  onSelect,
  onNoteChange,
  onNextHour,
}: CheckpointCardProps) {
  const meta = HOUR_META[hour];

  return (
    <section className="rounded-3xl border border-stone-200/90 bg-white p-5 shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A] sm:p-7">
      <div className="mb-5">
        <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
          {meta.title} Checkpoint · Self-check
        </p>
        <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
          I can {meta.canDo}.
        </h2>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
          Choose how confident you feel right now. Your answer is saved inside your evidence report.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {CHOICES.map((c) => {
          const Icon = c.icon;
          const active = value === c.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => onSelect(c.id)}
              className={`flex min-h-[88px] flex-col items-start rounded-2xl border p-4 text-left transition-all active:scale-[0.98] ${
                active
                  ? c.activeClass
                  : 'border-stone-200 bg-stone-50/70 text-slate-800 hover:border-teal-500/60 hover:bg-white dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-200 dark:hover:border-teal-500/50'
              }`}
            >
              <div className="flex items-center gap-2 font-semibold">
                <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{c.label}</span>
              </div>
              <span className="mt-1.5 text-xs opacity-80">{c.desc}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-5">
        <label
          htmlFor={`cp-note-${hour}`}
          className="block text-sm font-medium text-slate-700 dark:text-slate-200"
        >
          Question or word you still want help with (optional)
        </label>
        <textarea
          id={`cp-note-${hour}`}
          rows={2}
          value={note}
          onChange={(e) => onNoteChange(e.target.value)}
          placeholder="Example: I confuse 'how many' and 'how much', or pronouncing 'itinerary'."
          className="mt-2 w-full rounded-2xl border border-stone-200 bg-stone-50/60 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 dark:border-slate-700 dark:bg-slate-900/60 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-teal-400"
        />
      </div>

      {value && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-4 dark:border-slate-800">
          <span className="flex items-center gap-2 text-sm font-medium text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            Checkpoint {hour} saved
          </span>
          {onNextHour && hour < 4 && (
            <button
              type="button"
              onClick={onNextHour}
              className="min-h-[44px] rounded-xl bg-teal-700 px-5 text-sm font-semibold text-white transition hover:bg-teal-800 active:scale-[0.98] dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400"
            >
              Continue to Hour {hour + 1}
            </button>
          )}
        </div>
      )}
    </section>
  );
}
