import {
  ArrowRight,
  GraduationCap,
  KeyRound,
  LogOut,
  ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';
import type { GradeLevel } from '../data/curriculum';
import { EXTENDED_IMAGES, INSTITUTION } from '../data/curriculum';
import type { StudentRecord } from '../utils/teacherStore';
import { ImageWithFallback } from './ImageWithFallback';

interface HomeHubProps {
  activeStudent: StudentRecord | null;
  teacherAuthed: boolean;
  onLoginCode: (code: string) => { ok: boolean; message: string };
  onLogoutStudent: () => void;
  onOpenGrade: (grade: GradeLevel) => void;
  onOpenTeacher: () => void;
}

export function HomeHub({
  activeStudent,
  teacherAuthed,
  onLoginCode,
  onLogoutStudent,
  onOpenGrade,
  onOpenTeacher,
}: HomeHubProps) {
  const [studentOpen, setStudentOpen] = useState(false);
  const [showFreePractice, setShowFreePractice] = useState(false);
  const [codeInput, setCodeInput] = useState('');
  const [codeMsg, setCodeMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const handleCodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = onLoginCode(codeInput.trim());
    setCodeMsg({ ok: res.ok, text: res.message });
    if (res.ok) {
      setCodeInput('');
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8 py-2 sm:py-6">
      {/* Institutional Cover */}
      <section className="overflow-hidden rounded-3xl border border-stone-200/80 bg-white shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A]">
        <div className="relative min-h-[15rem] w-full overflow-hidden sm:min-h-[17rem]">
          <ImageWithFallback
            src={EXTENDED_IMAGES.heroLodge}
            alt="Eco-lodge terrace overlooking Lake Arenal and green volcanic hills in Costa Rica"
            eager
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/92 via-slate-950/65 to-slate-950/40 sm:bg-gradient-to-r sm:from-slate-950/90 sm:via-slate-950/70 sm:to-slate-950/35" />
          <div className="relative flex min-h-[15rem] flex-col items-center justify-center gap-4 p-6 text-center sm:min-h-[17rem] sm:flex-row sm:items-center sm:justify-start sm:gap-7 sm:p-9 sm:text-left">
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
              <p className="mt-1 text-sm text-stone-200">
                {INSTITUTION.specialty} · {INSTITUTION.subarea}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ONLY TWO PORTALS: Estudiante & Docente */}
      <section className="grid gap-5 md:grid-cols-2">
        {/* Portal 1: Estudiante */}
        <div className="flex flex-col justify-between rounded-3xl border border-stone-200 bg-white p-6 shadow-xs transition hover:border-teal-600/70 sm:p-7 dark:border-emerald-950/70 dark:bg-[#111C1A]">
          <div>
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-700/10 text-teal-800 dark:bg-teal-400/15 dark:text-teal-300">
              <GraduationCap className="h-6 w-6" />
            </div>
            <p className="mt-4 text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
              Portal de Estudiantes
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
              Acceso Estudiante
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
              {activeStudent
                ? `Sesión activa: ${activeStudent.name} (${activeStudent.grade}th Grade · ${activeStudent.group}).`
                : 'Ingrese su código de estudiante para entrar directamente a su nivel asignado.'}
            </p>
          </div>

          {activeStudent ? (
            <div className="mt-6 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onOpenGrade(activeStudent.grade)}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 text-sm font-semibold text-white transition hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950"
              >
                <span>Entrar a {activeStudent.grade}th Grade</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  onLogoutStudent();
                  setCodeMsg(null);
                  setStudentOpen(false);
                }}
                className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border border-stone-300 bg-stone-50 px-4 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                <LogOut className="h-4 w-4" />
                <span>Salir</span>
              </button>
            </div>
          ) : !studentOpen ? (
            <button
              type="button"
              onClick={() => setStudentOpen(true)}
              className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 text-sm font-semibold text-white transition hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950"
            >
              <KeyRound className="h-4 w-4" />
              <span>Ingresar como Estudiante</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <div className="mt-5 space-y-3">
              <form onSubmit={handleCodeSubmit} className="flex flex-col gap-2 sm:flex-row">
                <input
                  type="text"
                  value={codeInput}
                  onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
                  placeholder="XXXXX"
                  maxLength={19}
                  autoFocus
                  aria-label="Código de acceso de estudiante"
                  className="min-h-[46px] flex-1 rounded-xl border border-stone-300 bg-stone-50 px-3 font-mono text-xs font-semibold tracking-wider text-slate-900 uppercase dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
                <button
                  type="submit"
                  className="min-h-[46px] shrink-0 rounded-xl bg-teal-700 px-5 text-sm font-semibold text-white hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950"
                >
                  Entrar
                </button>
              </form>
              {codeMsg && (
                <p className={`text-xs font-medium ${codeMsg.ok ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}`}>
                  {codeMsg.text}
                </p>
              )}
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setShowFreePractice((prev) => !prev)}
                  className="text-xs font-semibold text-teal-700 hover:underline dark:text-teal-400"
                >
                  {showFreePractice ? 'Ocultar niveles' : '¿Aún no tiene código? Practicar por nivel'}
                </button>
                {showFreePractice && (
                  <div className="mt-2.5 grid grid-cols-3 gap-2">
                    {([10, 11, 12] as GradeLevel[]).map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => onOpenGrade(g)}
                        className="min-h-[40px] rounded-xl border border-stone-200 bg-stone-50 text-xs font-semibold text-slate-800 transition hover:border-teal-600 hover:text-teal-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                      >
                        {g}th Grade
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Portal 2: Docente */}
        <div className="flex flex-col justify-between rounded-3xl border border-stone-200 bg-white p-6 shadow-xs transition hover:border-slate-900/50 sm:p-7 dark:border-emerald-950/70 dark:bg-[#111C1A] dark:hover:border-teal-400/60">
          <div>
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900/8 text-slate-900 dark:bg-teal-400/15 dark:text-teal-300">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <p className="mt-4 text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-teal-400">
              Portal Administrativo
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
              Acceso Docente
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
              {teacherAuthed
                ? `Sesión activa como docente (${INSTITUTION.teacher}). Elija su nivel de 10th, 11th o 12th o administre grupos y actividades.`
                : 'Ingrese con su usuario docente para entrar a 10th, 11th o 12th Grade, gestionar estudiantes, claves y actividades.'}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenTeacher}
            className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-stone-200"
          >
            <ShieldCheck className="h-4 w-4" />
            <span>{teacherAuthed ? 'Abrir Panel y Niveles' : 'Ingresar como Docente'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
