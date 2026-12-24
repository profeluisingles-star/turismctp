import {
  ArrowRight,
  FileCode2,
  GraduationCap,
  KeyRound,
  Layers,
  LogOut,
} from 'lucide-react';
import { useState } from 'react';
import type { GradeLevel } from '../data/curriculum';
import { EXTENDED_IMAGES, GRADE_PLANS, INSTITUTION } from '../data/curriculum';
import type { StudentRecord } from '../utils/teacherStore';
import { ImageWithFallback } from './ImageWithFallback';

interface HomeHubProps {
  unit1Completed: number;
  unit1Total: number;
  importedCount: number;
  masteredTotal: number;
  activeUnitCount: number;
  activeStudent: StudentRecord | null;
  onLoginCode: (code: string) => { ok: boolean; message: string };
  onLogoutStudent: () => void;
  onOpenGrade: (grade: GradeLevel) => void;
  onOpenUnit1: () => void;
  onOpenUnit2: () => void;
  onOpenHtmlTopics: () => void;
  onOpenCenters: () => void;
}

const GRADE_TOPICS_OVERVIEW: Record<GradeLevel, string> = {
  10: 'Making Reservations · Foods & Drinks · Special Events',
  11: 'Front Desk · Tourist Attractions · Pollution · Safety at Work',
  12: 'Hotel Services · Taking Orders · Biodiversity & Heritage',
};

export function HomeHub({
  importedCount,
  masteredTotal,
  activeUnitCount,
  activeStudent,
  onLoginCode,
  onLogoutStudent,
  onOpenGrade,
  onOpenHtmlTopics,
  onOpenCenters,
}: HomeHubProps) {
  const [codeInput, setCodeInput] = useState('');
  const [codeMsg, setCodeMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const handleCodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = onLoginCode(codeInput.trim());
    setCodeMsg({ ok: res.ok, text: res.message });
    if (res.ok) setCodeInput('');
  };

  return (
    <div className="space-y-8">
      {/* Clean Institutional Hero */}
      <section className="overflow-hidden rounded-3xl border border-stone-200/80 bg-white shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A]">
        <div className="relative min-h-[16rem] w-full overflow-hidden sm:min-h-[17.5rem]">
          <ImageWithFallback
            src={EXTENDED_IMAGES.heroLodge}
            alt="Eco-lodge terrace overlooking Lake Arenal and green volcanic hills in Costa Rica"
            eager
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/92 via-slate-950/65 to-slate-950/40 sm:bg-gradient-to-r sm:from-slate-950/90 sm:via-slate-950/70 sm:to-slate-950/35" />
          <div className="relative flex min-h-[16rem] flex-col justify-end gap-4 p-5 sm:min-h-[17.5rem] sm:flex-row sm:items-center sm:justify-start sm:gap-7 sm:p-8">
            <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-white p-2 shadow-lg ring-2 ring-white/40 sm:h-32 sm:w-32 sm:rounded-3xl sm:p-2.5">
              <ImageWithFallback
                src={INSTITUTION.crest}
                alt={`Escudo oficial del ${INSTITUTION.school}`}
                eager
                className="h-full w-full object-contain"
                fallbackClassName="h-full w-full rounded-xl bg-teal-900"
              />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold tracking-wider text-teal-200 uppercase sm:text-sm">
                {INSTITUTION.school} · {INSTITUTION.country}
              </p>
              <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.6rem] lg:leading-tight">
                {INSTITUTION.name}
              </h1>
              <p className="mt-1.5 text-sm font-semibold text-amber-200 sm:text-base">
                by Teacher {INSTITUTION.teacher}
              </p>
              <p className="mt-1 max-w-2xl text-sm text-stone-200">
                {INSTITUTION.specialty} · {INSTITUTION.subarea}. Choose your grade level below to start.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Primary Focus: Choose Your Grade Level */}
      <section className="space-y-4">
        <div className="text-center sm:text-left">
          <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
            Select Your Level
          </p>
          <h2 className="mt-0.5 font-display text-2xl font-bold text-slate-900 dark:text-white">
            Where are you studying today?
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {GRADE_PLANS.map((gp) => (
            <button
              key={gp.grade}
              type="button"
              onClick={() => onOpenGrade(gp.grade)}
              className="group flex flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white text-left shadow-xs transition hover:border-teal-600 hover:shadow-md active:scale-[0.99] dark:border-emerald-950/70 dark:bg-[#111C1A]"
            >
              <div className="relative h-40 w-full overflow-hidden">
                <ImageWithFallback
                  src={gp.heroImage}
                  alt={gp.heroAlt}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="font-mono text-[11px] font-semibold tracking-wider text-teal-200 uppercase tabular-nums">
                    {gp.weeklyHours} h/week · {gp.totalHours} h total
                  </p>
                  <h3 className="mt-0.5 flex items-center gap-2 font-display text-2xl font-bold">
                    <GraduationCap className="h-5 w-5" />
                    <span>{gp.label}</span>
                  </h3>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <p className="text-sm font-medium leading-relaxed text-slate-700 dark:text-slate-200">
                  {GRADE_TOPICS_OVERVIEW[gp.grade]}
                </p>
                <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-3 text-sm font-semibold text-teal-700 dark:border-slate-800 dark:text-teal-400">
                  <span>Enter {gp.label}</span>
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Compact Optional Student Access Code Bar */}
      <section className="rounded-3xl border border-stone-200/90 bg-white p-5 shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A]">
        {activeStudent ? (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                Active Session · {activeStudent.grade}th Grade ({activeStudent.group})
              </p>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Welcome back, {activeStudent.name}
              </h2>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                {masteredTotal} mastered words · {activeUnitCount}/10 units started
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onOpenGrade(activeStudent.grade)}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-teal-700 px-4 text-xs font-semibold text-white hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950"
              >
                <span>Go to {activeStudent.grade}th Grade</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  onLogoutStudent();
                  setCodeMsg(null);
                }}
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                <LogOut className="h-4 w-4" />
                <span>Exit</span>
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleCodeSubmit} className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                <KeyRound className="h-3.5 w-3.5" />
                <span>Have a Student Code?</span>
              </p>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                Optional: enter the code given by {INSTITUTION.teacher} to load your name and grade.
              </p>
              {codeMsg && (
                <p className={`mt-1 text-xs font-medium ${codeMsg.ok ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}`}>
                  {codeMsg.text}
                </p>
              )}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
                placeholder="XXXX-XXXX-XXXX-XXXX"
                maxLength={19}
                aria-label="Student access code"
                className="min-h-[42px] w-48 rounded-xl border border-stone-300 bg-stone-50 px-3 font-mono text-xs font-semibold tracking-wider text-slate-900 uppercase dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
              <button
                type="submit"
                className="min-h-[42px] shrink-0 rounded-xl bg-teal-700 px-4 text-xs font-semibold text-white hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950"
              >
                Enter
              </button>
            </div>
          </form>
        )}
      </section>

      {/* Quiet Secondary Utility Links */}
      <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-slate-600 sm:gap-6 dark:text-slate-400">
        <button
          type="button"
          onClick={onOpenCenters}
          className="inline-flex min-h-[38px] items-center gap-1.5 hover:text-teal-700 dark:hover:text-teal-400"
        >
          <Layers className="h-4 w-4" />
          <span>Skill Centers &amp; Glossary</span>
        </button>
        <button
          type="button"
          onClick={onOpenHtmlTopics}
          className="inline-flex min-h-[38px] items-center gap-1.5 hover:text-teal-700 dark:hover:text-teal-400"
        >
          <FileCode2 className="h-4 w-4" />
          <span>Attached HTML Topics ({importedCount})</span>
        </button>
      </div>
    </div>
  );
}
