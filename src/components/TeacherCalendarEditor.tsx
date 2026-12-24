import { useState } from 'react';
import { CalendarDays, Plus, RotateCcw, Trash2 } from 'lucide-react';
import {
  createDefaultCalendar,
  dateToMonthWeek,
  formatBreakWindow,
  formatPointWindow,
  SCHOOL_MONTHS,
  type AcademicCalendarConfig,
  type CalendarBreak,
  type CalendarMilestonePoint,
} from '../utils/teacherStore';

interface TeacherCalendarEditorProps {
  calendar: AcademicCalendarConfig;
  onChange: (next: AcademicCalendarConfig) => void;
  onNotify: (msg: string) => void;
}

function BreakEditorRow({
  item,
  accent,
  onUpdate,
  onRemove,
}: {
  item: CalendarBreak;
  accent: 'rose' | 'amber' | 'teal';
  onUpdate: (next: CalendarBreak) => void;
  onRemove?: () => void;
}) {
  const accentRing =
    accent === 'rose'
      ? 'border-rose-200 bg-rose-50/40 dark:border-rose-900/40 dark:bg-rose-950/20'
      : accent === 'amber'
        ? 'border-amber-200 bg-amber-50/40 dark:border-amber-900/40 dark:bg-amber-950/20'
        : 'border-teal-200 bg-teal-50/40 dark:border-teal-900/40 dark:bg-teal-950/20';

  const startMaxW = SCHOOL_MONTHS.find((m) => m.key === item.startMonth)?.maxWeek ?? 4;
  const endMaxW = SCHOOL_MONTHS.find((m) => m.key === item.endMonth)?.maxWeek ?? 4;

  const handleStartDate = (iso: string) => {
    const mw = dateToMonthWeek(iso);
    onUpdate({
      ...item,
      startDate: iso,
      ...(mw ? { startMonth: mw.month, startWeek: mw.week } : {}),
      ...(!item.endDate && mw ? { endDate: iso, endMonth: mw.month, endWeek: mw.week } : {}),
    });
  };

  const handleEndDate = (iso: string) => {
    const mw = dateToMonthWeek(iso);
    onUpdate({
      ...item,
      endDate: iso,
      ...(mw ? { endMonth: mw.month, endWeek: mw.week } : {}),
    });
  };

  return (
    <div className={`space-y-3 rounded-2xl border p-4 ${accentRing}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-1 items-center gap-2 min-w-[200px]">
          <input
            type="text"
            value={item.label}
            onChange={(e) => onUpdate({ ...item, label: e.target.value })}
            aria-label="Nombre del receso"
            className="min-h-[38px] w-full rounded-xl border border-stone-300 bg-white px-3 text-sm font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-lg bg-white px-2.5 py-1 font-mono text-xs font-bold text-rose-700 ring-1 ring-rose-200 dark:bg-slate-900 dark:text-rose-300 dark:ring-rose-800">
            {formatBreakWindow(item)}
          </span>
          {onRemove && (
            <button
              type="button"
              onClick={onRemove}
              aria-label={`Eliminar ${item.label}`}
              className="inline-flex min-h-[36px] items-center gap-1 rounded-xl border border-rose-200 bg-white px-2.5 text-xs font-semibold text-rose-700 hover:bg-rose-50 dark:border-rose-900 dark:bg-slate-900 dark:text-rose-300"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Exact dates (optional — auto-maps to month & week) */}
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
          Fecha inicio (opcional, ajusta semana automático)
          <input
            type="date"
            value={item.startDate ?? ''}
            onChange={(e) => handleStartDate(e.target.value)}
            className="mt-1 min-h-[40px] w-full rounded-xl border border-stone-300 bg-white px-3 text-xs font-medium text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
        </label>
        <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-300">
          Fecha fin (opcional, ajusta semana automático)
          <input
            type="date"
            value={item.endDate ?? ''}
            onChange={(e) => handleEndDate(e.target.value)}
            className="mt-1 min-h-[40px] w-full rounded-xl border border-stone-300 bg-white px-3 text-xs font-medium text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
        </label>
      </div>

      {/* Manual Month & Week selection */}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400">
          Mes inicio
          <select
            value={item.startMonth}
            onChange={(e) => {
              const m = e.target.value;
              const maxW = m === 'DIC' ? 3 : 4;
              onUpdate({ ...item, startMonth: m, startWeek: Math.min(item.startWeek, maxW) });
            }}
            className="mt-1 min-h-[38px] w-full rounded-xl border border-stone-300 bg-white px-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          >
            {SCHOOL_MONTHS.map((m) => (
              <option key={m.key} value={m.key}>{m.label}</option>
            ))}
          </select>
        </label>
        <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400">
          Semana inicio
          <select
            value={item.startWeek}
            onChange={(e) => onUpdate({ ...item, startWeek: Number(e.target.value) })}
            className="mt-1 min-h-[38px] w-full rounded-xl border border-stone-300 bg-white px-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          >
            {Array.from({ length: startMaxW }, (_, i) => i + 1).map((w) => (
              <option key={w} value={w}>Semana {w} (W{w})</option>
            ))}
          </select>
        </label>
        <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400">
          Mes fin
          <select
            value={item.endMonth}
            onChange={(e) => {
              const m = e.target.value;
              const maxW = m === 'DIC' ? 3 : 4;
              onUpdate({ ...item, endMonth: m, endWeek: Math.min(item.endWeek, maxW) });
            }}
            className="mt-1 min-h-[38px] w-full rounded-xl border border-stone-300 bg-white px-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          >
            {SCHOOL_MONTHS.map((m) => (
              <option key={m.key} value={m.key}>{m.label}</option>
            ))}
          </select>
        </label>
        <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400">
          Semana fin
          <select
            value={item.endWeek}
            onChange={(e) => onUpdate({ ...item, endWeek: Number(e.target.value) })}
            className="mt-1 min-h-[38px] w-full rounded-xl border border-stone-300 bg-white px-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          >
            {Array.from({ length: endMaxW }, (_, i) => i + 1).map((w) => (
              <option key={w} value={w}>Semana {w} (W{w})</option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
}

function PointEditorCard({
  title,
  point,
  badgeClass,
  onUpdate,
}: {
  title: string;
  point: CalendarMilestonePoint;
  badgeClass: string;
  onUpdate: (next: CalendarMilestonePoint) => void;
}) {
  const maxW = SCHOOL_MONTHS.find((m) => m.key === point.month)?.maxWeek ?? 4;

  return (
    <div className="space-y-2.5 rounded-2xl border border-stone-200 bg-stone-50/70 p-4 dark:border-slate-700 dark:bg-slate-900/40">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-bold text-slate-900 dark:text-white">{title}</p>
        <span className={`rounded-lg px-2 py-0.5 font-mono text-[11px] font-bold ${badgeClass}`}>
          {formatPointWindow(point)}
        </span>
      </div>
      <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-300">
        Fecha exacta (opcional)
        <input
          type="date"
          value={point.date ?? ''}
          onChange={(e) => {
            const iso = e.target.value;
            const mw = dateToMonthWeek(iso);
            onUpdate({ ...point, date: iso, ...(mw ?? {}) });
          }}
          className="mt-1 min-h-[38px] w-full rounded-xl border border-stone-300 bg-white px-2.5 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
        />
      </label>
      <div className="grid grid-cols-2 gap-2">
        <select
          value={point.month}
          aria-label={`${title} - mes`}
          onChange={(e) => {
            const m = e.target.value;
            const wLimit = m === 'DIC' ? 3 : 4;
            onUpdate({ ...point, month: m, week: Math.min(point.week, wLimit) });
          }}
          className="min-h-[36px] rounded-xl border border-stone-300 bg-white px-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
        >
          {SCHOOL_MONTHS.map((m) => (
            <option key={m.key} value={m.key}>{m.label}</option>
          ))}
        </select>
        <select
          value={point.week}
          aria-label={`${title} - semana`}
          onChange={(e) => onUpdate({ ...point, week: Number(e.target.value) })}
          className="min-h-[36px] rounded-xl border border-stone-300 bg-white px-2 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
        >
          {Array.from({ length: maxW }, (_, i) => i + 1).map((w) => (
            <option key={w} value={w}>Sem {w} (W{w})</option>
          ))}
        </select>
      </div>
    </div>
  );
}

export function TeacherCalendarEditor({
  calendar,
  onChange,
  onNotify,
}: TeacherCalendarEditorProps) {
  const [newLabel, setNewLabel] = useState('');

  const handleAddBreak = () => {
    const label = newLabel.trim() || 'Receso institucional';
    const next: CalendarBreak = {
      id: `brk-${Date.now()}`,
      label,
      startMonth: 'SEP',
      startWeek: 2,
      endMonth: 'SEP',
      endWeek: 2,
      startDate: '',
      endDate: '',
    };
    // Map SEP -> SET used in SCHOOL_MONTHS
    next.startMonth = 'SET';
    next.endMonth = 'SET';
    onChange({ ...calendar, extraBreaks: [...calendar.extraBreaks, next] });
    setNewLabel('');
    onNotify(`Receso "${label}" agregado al calendario ${calendar.schoolYear}.`);
  };

  const handleReset = () => {
    const def = createDefaultCalendar(calendar.schoolYear);
    onChange(def);
    onNotify(`Calendario ${calendar.schoolYear} restaurado a los valores estándar del MEP (MAR W4 y JUL W1–W2).`);
  };

  return (
    <div className="rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-6 dark:border-emerald-950/70 dark:bg-[#111C1A]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
            <CalendarDays className="h-4 w-4" />
            <span>Calendario Escolar Anual (Reutilizable por Año)</span>
          </p>
          <h2 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
            Semana Santa y Vacaciones · {calendar.schoolYear}
          </h2>
          <p className="mt-1 max-w-2xl text-xs text-slate-600 dark:text-slate-300">
            Configure el <strong>inicio de clases</strong> (por defecto en <strong>marzo</strong>), el <strong>cierre del I y II período</strong>, <strong>Semana Santa</strong>, <strong>vacaciones</strong> y otros recesos. Los cambios se reflejan de inmediato en <strong>10th, 11th y 12th Grade</strong> y se guardan en su respaldo JSON.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 rounded-xl border border-stone-300 bg-stone-50 px-3 py-1.5 dark:border-slate-700 dark:bg-slate-900">
            <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">Año:</span>
            <input
              type="number"
              min={2024}
              max={2060}
              value={calendar.schoolYear}
              onChange={(e) => {
                const yr = Number(e.target.value);
                if (Number.isFinite(yr) && yr >= 2024 && yr <= 2060) {
                  onChange({ ...calendar, schoolYear: yr });
                }
              }}
              aria-label="Año lectivo"
              className="w-16 bg-transparent font-mono text-sm font-bold text-slate-900 focus:outline-none dark:text-white"
            />
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-stone-300 bg-stone-50 px-3 text-xs font-semibold text-slate-700 hover:border-teal-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Valores base</span>
          </button>
        </div>
      </div>

      {/* Key Course Dates: Start + Period 1 End + Period 2 End */}
      <div className="mt-5 grid gap-3 md:grid-cols-3">
        <PointEditorCard
          title="Inicio de clases"
          point={calendar.schoolStart}
          badgeClass="bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
          onUpdate={(schoolStart) => onChange({ ...calendar, schoolStart })}
        />
        <PointEditorCard
          title="Fin del I Período"
          point={calendar.period1End}
          badgeClass="bg-sky-100 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300"
          onUpdate={(period1End) => onChange({ ...calendar, period1End })}
        />
        <PointEditorCard
          title="Fin del II Período"
          point={calendar.period2End}
          badgeClass="bg-indigo-100 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300"
          onUpdate={(period2End) => onChange({ ...calendar, period2End })}
        />
      </div>

      <div className="mt-4 space-y-4">
        <BreakEditorRow
          item={calendar.holyWeek}
          accent="rose"
          onUpdate={(holyWeek) => onChange({ ...calendar, holyWeek })}
        />
        <BreakEditorRow
          item={calendar.midYearVacation}
          accent="amber"
          onUpdate={(midYearVacation) => onChange({ ...calendar, midYearVacation })}
        />

        {calendar.extraBreaks.map((brk) => (
          <BreakEditorRow
            key={brk.id}
            item={brk}
            accent="teal"
            onUpdate={(updated) =>
              onChange({
                ...calendar,
                extraBreaks: calendar.extraBreaks.map((b) => (b.id === brk.id ? updated : b)),
              })
            }
            onRemove={() =>
              onChange({
                ...calendar,
                extraBreaks: calendar.extraBreaks.filter((b) => b.id !== brk.id),
              })
            }
          />
        ))}

        {/* Add Extra Break */}
        <div className="flex flex-col gap-2 rounded-2xl border border-dashed border-stone-300 bg-stone-50/70 p-3 sm:flex-row sm:items-center dark:border-slate-700 dark:bg-slate-900/40">
          <input
            type="text"
            value={newLabel}
            onChange={(e) => setNewLabel(e.target.value)}
            placeholder="Agregar otro feriado o receso (ej. Anexión, Semana Cívica)..."
            className="min-h-[40px] flex-1 rounded-xl border border-stone-300 bg-white px-3 text-xs text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
          <button
            type="button"
            onClick={handleAddBreak}
            className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-4 text-xs font-semibold text-white hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950"
          >
            <Plus className="h-4 w-4" />
            <span>Agregar receso</span>
          </button>
        </div>
      </div>
    </div>
  );
}
