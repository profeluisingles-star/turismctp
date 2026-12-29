import { ExternalLink, Home, LogOut, ShieldCheck } from 'lucide-react';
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
  teacherAuthed: boolean;
  studentGrade: GradeLevel | null;
  onGoHome: () => void;
  onOpenGrade: (grade: GradeLevel) => void;
  onOpenCenters: () => void;
  onOpenTeacher: () => void;
  onLogoutAll: () => void;
}

export function Header({
  view,
  teacherAuthed,
  studentGrade,
  onGoHome,
  onOpenGrade,
  onOpenCenters,
  onOpenTeacher,
  onLogoutAll,
}: HeaderProps) {
  const isPortalLanding = view === 'home' && !teacherAuthed && !studentGrade;
  const isInLevelView =
    view === 'grade' ||
    view === 'unit1' ||
    view === 'unit2' ||
    view === 'unit-module' ||
    view === 'g10-capstone' ||
    view === 'study-sheets';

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
          className="inline-flex min-w-0 shrink items-center gap-2 whitespace-nowrap font-display text-sm font-bold tracking-tight text-slate-900 transition hover:text-teal-700 sm:gap-2.5 sm:text-lg dark:text-white dark:hover:text-teal-400"
        >
          <img
            src={INSTITUTION.crest}
            alt={INSTITUTION.school}
            className="h-8 w-8 shrink-0 rounded-lg bg-white object-contain p-0.5 ring-1 ring-stone-200 dark:ring-slate-700"
          />
          <span className="truncate">{INSTITUTION.name}</span>
        </button>

        {/* Zone 2: Clean role-aware navigation (no grade level selector in the menu) */}
        {!isPortalLanding && (
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            <button
              type="button"
              onClick={onGoHome}
              className={navBtn(view === 'home' || view === 'topics' || view === 'html-topic')}
            >
              Inicio
            </button>
            {studentGrade && !teacherAuthed && (
              <button
                type="button"
                onClick={() => onOpenGrade(studentGrade)}
                className={navBtn(isInLevelView)}
              >
                Mi Nivel
              </button>
            )}
            <button type="button" onClick={onOpenCenters} className={navBtn(view === 'centers')}>
              Recursos
            </button>
          </nav>
        )}

        {/* Zone 3: Interactive Home link to platforms + Role action */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href="https://profeluisingles.wixsite.com/english-with-mr"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Home — English with Mr. Picado"
            title="Regresar a todas las plataformas"
            className="group inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-teal-700/25 bg-white px-2.5 text-xs font-bold text-teal-800 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-600 hover:bg-teal-700 hover:text-white hover:shadow-md hover:shadow-teal-700/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 active:translate-y-0 active:scale-[0.96] sm:px-3.5 sm:text-sm dark:border-teal-400/30 dark:bg-[#111C1A] dark:text-teal-300 dark:hover:border-teal-400 dark:hover:bg-teal-500 dark:hover:text-slate-950"
          >
            <Home
              className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:scale-110 sm:h-4 sm:w-4"
              aria-hidden="true"
            />
            <span>Home</span>
            <ExternalLink
              className="hidden h-3 w-3 shrink-0 opacity-65 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 sm:inline"
              aria-hidden="true"
            />
          </a>

          {teacherAuthed ? (
            <>
              <button
                type="button"
                onClick={onOpenTeacher}
                className={`inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3 text-xs font-semibold transition sm:px-3.5 sm:text-sm ${
                  view === 'teacher'
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950'
                    : 'bg-teal-700 text-white hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950'
                }`}
              >
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">Panel Docente</span>
              </button>
              <button
                type="button"
                onClick={onLogoutAll}
                aria-label="Cerrar sesión"
                className="inline-flex min-h-[38px] shrink-0 items-center gap-1 rounded-xl border border-stone-300 bg-white px-2.5 text-xs font-semibold text-slate-700 hover:border-rose-400 hover:text-rose-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Salir</span>
              </button>
            </>
          ) : studentGrade ? (
            <button
              type="button"
              onClick={onLogoutAll}
              className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-2.5 text-xs font-semibold text-slate-700 hover:border-rose-400 hover:text-rose-700 sm:px-3 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Salir</span>
            </button>
          ) : (
            <span className="hidden text-xs font-semibold text-slate-500 md:inline dark:text-slate-400">
              {INSTITUTION.school}
            </span>
          )}
        </div>
      </div>
    </header>
  );
}
