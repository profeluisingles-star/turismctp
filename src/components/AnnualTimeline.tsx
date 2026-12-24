import { CalendarDays, Lock } from 'lucide-react';
import type { GradePlan } from '../data/curriculum';
import { OFFICIAL_GRADE_META, OFFICIAL_TOPIC_ALIGNMENTS } from '../data/officialMepPlans';
import {
  formatBreakDates,
  formatBreakWindow,
  formatPointWindow,
  type AcademicCalendarConfig,
} from '../utils/teacherStore';

const MONTHS = [
  { key: 'FEB', label: 'Feb', weeks: 4 },
  { key: 'MAR', label: 'Mar', weeks: 4 },
  { key: 'APR', label: 'Apr', weeks: 4 },
  { key: 'MAY', label: 'May', weeks: 4 },
  { key: 'JUN', label: 'Jun', weeks: 4 },
  { key: 'JUL', label: 'Jul', weeks: 4 },
  { key: 'AUG', label: 'Aug', weeks: 4 },
  { key: 'SET', label: 'Sep', weeks: 4 },
  { key: 'OCT', label: 'Oct', weeks: 4 },
  { key: 'NOV', label: 'Nov', weeks: 4 },
  { key: 'DIC', label: 'Dec', weeks: 3 },
] as const;

const TOTAL_WEEKS = MONTHS.reduce((sum, m) => sum + m.weeks, 0); // 43

const MONTH_OFFSET: Record<string, number> = {
  FEB: 0,
  MAR: 4,
  APR: 8,
  MAY: 12,
  JUN: 16,
  JUL: 20,
  AUG: 24,
  SEP: 28,
  SET: 28,
  OCT: 32,
  NOV: 36,
  DEC: 40,
  DIC: 40,
};

function parseWeekRange(pacing: string): [number, number] | null {
  // Examples: "FEB W1–W3", "FEB W4–MAR W1", "MAY W3"
  const clean = pacing.replace(/\s+/g, ' ').trim().toUpperCase();
  const parts = clean.split(/[–-]/).map((s) => s.trim());
  const startMatch = parts[0]?.match(/^([A-Z]{3})\s*W(\d)$/);
  if (!startMatch) return null;
  const startMonth = MONTH_OFFSET[startMatch[1]];
  if (typeof startMonth !== 'number') return null;
  const startWeek = startMonth + Math.max(0, Number(startMatch[2]) - 1);

  if (!parts[1]) return [startWeek, startWeek];
  const endFull = parts[1].match(/^([A-Z]{3})\s*W(\d)$/);
  if (endFull) {
    const endMonth = MONTH_OFFSET[endFull[1]];
    if (typeof endMonth === 'number') {
      return [startWeek, endMonth + Math.max(0, Number(endFull[2]) - 1)];
    }
  }
  const endShort = parts[1].match(/^W(\d)$/);
  if (endShort) {
    return [startWeek, startMonth + Math.max(0, Number(endShort[1]) - 1)];
  }
  return [startWeek, startWeek];
}

interface AnnualTimelineProps {
  plan: GradePlan;
  lockedUnitIds: Record<string, boolean>;
  calendar?: AcademicCalendarConfig;
  onOpenUnit: (unitId: string) => void;
}

export function AnnualTimeline({ plan, lockedUnitIds, calendar, onOpenUnit }: AnnualTimelineProps) {
  const meta = OFFICIAL_GRADE_META[plan.grade];

  const milestoneCells: Record<number, { kind: 'break' | 'review' | 'practice'; title: string }> = {};

  const nonBreakMilestones = calendar
    ? meta.calendarMilestones.filter((m) => m.kind !== 'break')
    : meta.calendarMilestones;

  for (const m of nonBreakMilestones) {
    const range = parseWeekRange(m.window);
    if (!range) continue;
    for (let w = range[0]; w <= range[1]; w++) {
      milestoneCells[w] = { kind: m.kind, title: `${m.label} (${m.window})` };
    }
  }

  if (calendar) {
    const breaks = [calendar.holyWeek, calendar.midYearVacation, ...calendar.extraBreaks];
    for (const b of breaks) {
      const win = formatBreakWindow(b);
      const range = parseWeekRange(win);
      if (!range) continue;
      const dates = formatBreakDates(b);
      const tip = `${b.label} · ${win}${dates ? ` (${dates})` : ''}`;
      for (let w = Math.min(range[0], range[1]); w <= Math.max(range[0], range[1]); w++) {
        milestoneCells[w] = { kind: 'break', title: tip };
      }
    }
  }

  const startWeekIdx = calendar ? parseWeekRange(formatPointWindow(calendar.schoolStart))?.[0] ?? null : null;
  const p1EndIdx = calendar ? parseWeekRange(formatPointWindow(calendar.period1End))?.[0] ?? null : null;
  const p2EndIdx = calendar ? parseWeekRange(formatPointWindow(calendar.period2End))?.[0] ?? null : null;

  return (
    <section className="rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-950/70 dark:bg-[#111C1A]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
            <CalendarDays className="h-4 w-4" />
            <span>Official MEP Annual Pacing Calendar</span>
          </p>
          <h2 className="mt-0.5 font-display text-xl font-semibold text-slate-900 dark:text-white">
            {plan.label} · {calendar ? `${calendar.schoolYear} ` : ''}Feb–Dec Schedule ({plan.totalHours} Hours)
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium text-slate-600 dark:text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-teal-600 dark:bg-teal-400" />
            Topic window
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-emerald-600" />
            Start
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-indigo-600" />
            Period End
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-rose-500/80" />
            Break / Vacation
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-amber-400" />
            {plan.grade === 12 ? 'Peritazgo / Review' : 'Review'}
          </span>
          {plan.grade === 12 && (
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-slate-700 dark:bg-slate-400" />
              Práctica Supervisada
            </span>
          )}
        </div>
      </div>

      {calendar && (
        <div className="mt-3 grid gap-2 rounded-2xl border border-stone-200/80 bg-stone-50/70 p-3 text-[11px] sm:grid-cols-3 lg:grid-cols-5 dark:border-slate-800 dark:bg-slate-900/40">
          <div>
            <p className="font-semibold text-emerald-700 dark:text-emerald-400">Inicio de clases</p>
            <p className="font-mono font-bold text-slate-900 dark:text-white">
              {formatPointWindow(calendar.schoolStart)}
              {calendar.schoolStart.date ? ` · ${calendar.schoolStart.date}` : ''}
            </p>
          </div>
          <div>
            <p className="font-semibold text-sky-700 dark:text-sky-400">Fin I Período</p>
            <p className="font-mono font-bold text-slate-900 dark:text-white">
              {formatPointWindow(calendar.period1End)}
              {calendar.period1End.date ? ` · ${calendar.period1End.date}` : ''}
            </p>
          </div>
          <div>
            <p className="font-semibold text-indigo-700 dark:text-indigo-400">Fin II Período</p>
            <p className="font-mono font-bold text-slate-900 dark:text-white">
              {formatPointWindow(calendar.period2End)}
              {calendar.period2End.date ? ` · ${calendar.period2End.date}` : ''}
            </p>
          </div>
          <div>
            <p className="font-semibold text-rose-700 dark:text-rose-400">Semana Santa</p>
            <p className="font-mono font-bold text-slate-900 dark:text-white">
              {formatBreakWindow(calendar.holyWeek)}
              {calendar.holyWeek.startDate ? ` · ${calendar.holyWeek.startDate}` : ''}
            </p>
          </div>
          <div>
            <p className="font-semibold text-amber-700 dark:text-amber-400">Vacaciones</p>
            <p className="font-mono font-bold text-slate-900 dark:text-white">
              {formatBreakWindow(calendar.midYearVacation)}
              {calendar.midYearVacation.startDate ? ` · ${calendar.midYearVacation.startDate}` : ''}
            </p>
          </div>
        </div>
      )}

      <div className="mt-4 overflow-x-auto pb-1">
        <div className="min-w-[760px] space-y-1.5">
          {/* Month Header */}
          <div className="grid grid-cols-[200px_1fr] items-end gap-2">
            <span className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
              Unit · Topic
            </span>
            <div className="grid gap-px" style={{ gridTemplateColumns: `repeat(${TOTAL_WEEKS}, minmax(0, 1fr))` }}>
              {MONTHS.map((m) => (
                <div
                  key={m.key}
                  style={{ gridColumn: `span ${m.weeks} / span ${m.weeks}` }}
                  className="border-b border-stone-200 pb-1 text-center text-[10px] font-bold tracking-wider text-slate-500 uppercase dark:border-slate-700 dark:text-slate-400"
                >
                  {m.label}
                </div>
              ))}
            </div>
          </div>

          {/* Topic Rows */}
          {plan.units.map((u) => {
            const locked = Boolean(lockedUnitIds[u.id]);
            return u.topics.map((t) => {
              const official = OFFICIAL_TOPIC_ALIGNMENTS[t.id];
              const range = official ? parseWeekRange(official.pacing) : null;
              return (
                <div key={t.id} className="grid grid-cols-[200px_1fr] items-center gap-2">
                  <button
                    type="button"
                    disabled={locked}
                    onClick={() => onOpenUnit(u.id)}
                    className="flex items-center gap-1.5 truncate text-left text-xs font-medium text-slate-700 transition hover:text-teal-700 disabled:opacity-60 dark:text-slate-200 dark:hover:text-teal-400"
                    title={`Unit ${u.unitNumber}: ${t.title} (${t.hours} h)`}
                  >
                    {locked && <Lock className="h-3 w-3 shrink-0 text-amber-600" />}
                    <span className="shrink-0 font-mono text-[10px] font-bold text-teal-700 dark:text-teal-400">
                      U{u.unitNumber}
                    </span>
                    <span className="truncate">{t.title}</span>
                  </button>

                  <div
                    className="grid h-5 gap-px rounded-md bg-stone-100 p-px dark:bg-slate-800/70"
                    style={{ gridTemplateColumns: `repeat(${TOTAL_WEEKS}, minmax(0, 1fr))` }}
                  >
                    {Array.from({ length: TOTAL_WEEKS }, (_, w) => {
                      const inTopic = range && w >= range[0] && w <= range[1];
                      const cell = milestoneCells[w];
                      const mKind = cell?.kind;
                      let bg = 'bg-transparent';
                      if (inTopic) {
                        bg = locked ? 'bg-amber-500/60' : 'bg-teal-600 dark:bg-teal-400';
                      } else if (mKind === 'break') {
                        bg = 'bg-rose-400/35 dark:bg-rose-500/25';
                      } else if (mKind === 'review') {
                        bg = 'bg-amber-300/45 dark:bg-amber-400/25';
                      } else if (mKind === 'practice') {
                        bg = 'bg-slate-400/30 dark:bg-slate-500/25';
                      }
                      return <div key={w} title={cell?.title} className={`rounded-[2px] ${bg}`} />;
                    })}
                  </div>
                </div>
              );
            });
          })}

          {/* Special Milestones Row */}
          <div className="grid grid-cols-[200px_1fr] items-center gap-2 pt-1">
            <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              Calendar milestones
            </span>
            <div
              className="grid h-4 gap-px rounded-md bg-stone-100 p-px dark:bg-slate-800/70"
              style={{ gridTemplateColumns: `repeat(${TOTAL_WEEKS}, minmax(0, 1fr))` }}
            >
              {Array.from({ length: TOTAL_WEEKS }, (_, w) => {
                const cell = milestoneCells[w];
                const mKind = cell?.kind;
                const isStart = startWeekIdx !== null && w === startWeekIdx;
                const isP1End = p1EndIdx !== null && w === p1EndIdx;
                const isP2End = p2EndIdx !== null && w === p2EndIdx;
                const isBeforeStart = startWeekIdx !== null && w < startWeekIdx;
                let bg = 'bg-transparent';
                let title = cell?.title;
                if (isStart) {
                  bg = 'bg-emerald-600';
                  title = `Inicio de clases · ${calendar ? formatPointWindow(calendar.schoolStart) : ''}`;
                } else if (isP1End) {
                  bg = 'bg-sky-600';
                  title = `Fin del I Período · ${calendar ? formatPointWindow(calendar.period1End) : ''}`;
                } else if (isP2End) {
                  bg = 'bg-indigo-600';
                  title = `Fin del II Período · ${calendar ? formatPointWindow(calendar.period2End) : ''}`;
                } else if (mKind === 'break') {
                  bg = 'bg-rose-500/80';
                } else if (mKind === 'review') {
                  bg = 'bg-amber-400';
                } else if (mKind === 'practice') {
                  bg = plan.grade === 12 && w >= 28 ? 'bg-slate-700 dark:bg-slate-400' : 'bg-amber-400';
                } else if (isBeforeStart) {
                  bg = 'bg-stone-300/60 dark:bg-slate-700/60';
                  title = 'Antes del inicio de clases';
                }
                return <div key={w} title={title} className={`rounded-[2px] ${bg}`} />;
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
