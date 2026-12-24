import { ShieldCheck } from 'lucide-react';
import { INSTITUTION, type GradeLevel } from '../data/curriculum';

export type AppView =
  | 'home'
  | 'grade'
  | 'centers'
  | 'topics'
  | 'html-topic'
  | 'unit1'
  | 'unit2'
  | 'g10-capstone'
  | 'unit-module'
  | 'study-sheets'
  | 'teacher';

interface HeaderProps {
  view: AppView;
  activeGrade: GradeLevel;
  onGoHome: () => void;
  onOpenGrade: (grade: GradeLevel) => void;
  onOpenCenters: () => void;
  onOpenTeacher: () => void;
}

export function Header({
  view,
  activeGrade,
  onGoHome,
  onOpenGrade,
  onOpenCenters,
  onOpenTeacher,
}: HeaderProps) {
  const navBtn = (active: boolean) =>
    `min-h-[40px] shrink-0 whitespace-nowrap rounded-lg px-3.5 text-sm font-medium transition ${
      active
        ? 'bg-teal-700/10 text-teal-800 dark:bg-teal-400/15 dark:text-teal-300'
        : 'text-slate-600 hover:bg-stone-200/60 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
    }`;

  return (
    <header className="no-print sticky top-0 z-30 h-14 border-b border-stone-200/80 bg-[#F6F5F0]/90 backdrop-blur-md dark:border-emerald-950/70 dark:bg-[#0B1211]/90">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Zone 1: Brand Crest + Wordmark */}
        <button
          type="button"
          onClick={onGoHome}
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-base font-bold tracking-tight text-slate-900 transition hover:text-teal-700 sm:text-lg dark:text-white dark:hover:text-teal-400"
        >
          <img
            src={INSTITUTION.crest}
            alt={INSTITUTION.school}
            className="h-8 w-8 shrink-0 rounded-lg bg-white object-contain p-0.5 ring-1 ring-stone-200 dark:ring-slate-700"
          />
          <span>{INSTITUTION.name}</span>
        </button>

        {/* Zone 2: Desktop Single-Line Navigation (5 items) */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          <button type="button" onClick={onGoHome} className={navBtn(view === 'home' || view === 'topics' || view === 'html-topic')}>
            Home
          </button>
          <button type="button" onClick={() => onOpenGrade(10)} className={navBtn(((view === 'grade' || view === 'unit-module') && activeGrade === 10) || view === 'unit1' || view === 'unit2' || view === 'g10-capstone')}>
            10th Grade
          </button>
          <button type="button" onClick={() => onOpenGrade(11)} className={navBtn((view === 'grade' || view === 'unit-module') && activeGrade === 11)}>
            11th Grade
          </button>
          <button type="button" onClick={() => onOpenGrade(12)} className={navBtn((view === 'grade' || view === 'unit-module') && activeGrade === 12)}>
            12th Grade
          </button>
          <button type="button" onClick={onOpenCenters} className={navBtn(view === 'centers')}>
            Centers
          </button>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <button
          type="button"
          onClick={onOpenTeacher}
          className={`inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-3.5 text-sm font-semibold transition active:scale-[0.98] ${
            view === 'teacher'
              ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950'
              : 'bg-teal-700 text-white hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950 dark:hover:bg-teal-400'
          }`}
        >
          <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Docente</span>
        </button>
      </div>
    </header>
  );
}
