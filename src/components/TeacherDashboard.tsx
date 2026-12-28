import { useState } from 'react';
import {
  CalendarDays,
  CheckCircle2,
  Copy,
  Download,
  FileText,
  GraduationCap,
  KeyRound,
  Layers,
  Lock,
  Plus,
  Printer,
  RefreshCw,
  Trash2,
  Unlock,
  Upload,
  UserPlus,
  Users,
  ClipboardList,
  BookOpenCheck,
  Database,
} from 'lucide-react';
import { QUIZ_QUESTIONS, SIMULATIONS } from '../data/content';
import type { GradeLevel } from '../data/curriculum';
import { GRADE_PLANS, INSTITUTION, MEP_DEFAULT_WEIGHTS } from '../data/curriculum';
import { GRADE11_SUBTOPICS } from '../data/grade11SubtopicsU34';
import { GRADE11_UNITS } from '../data/grade11UnitsData';
import { GRADE12_SUBTOPICS } from '../data/grade12SubtopicsU3';
import { GRADE12_UNITS } from '../data/grade12UnitsData';
import { OFFICIAL_TOPIC_ALIGNMENTS } from '../data/officialMepPlans';
import { UNIT1_SUBTOPIC_ORDER, UNIT1_SUBTOPICS } from '../data/unit1SubtopicsData';
import { UNIT2_QUIZ, UNIT2_SIMS } from '../data/unit2Data';
import { UNIT2_SUBTOPIC_ORDER, UNIT2_SUBTOPICS } from '../data/unit2SubtopicsData';
import { UNIT3_GRADE10 } from '../data/unit3Grade10Data';
import { UNIT3_SUBTOPIC_ORDER, UNIT3_SUBTOPICS } from '../data/unit3SubtopicsData';
import type { InteractiveUnitContent } from '../types/unitModule';
import type { StudentAccommodations, StudentRecord, TeacherState } from '../utils/teacherStore';
import {
  calculateWeightedAverage,
  createDefaultAccommodations,
  downloadCsv,
  formatBreakWindow,
  formatPointWindow,
  generateAccessCode5,
} from '../utils/teacherStore';
import { TeacherCalendarEditor } from './TeacherCalendarEditor';
import { TeacherSecurityCard } from './TeacherSecurityCard';

type TeacherTab = 'planificacion' | 'estudiantes' | 'evaluacion' | 'solucionario' | 'respaldo';

interface TeacherDashboardProps {
  state: TeacherState;
  onChange: (next: TeacherState) => void;
  onOpenStudySheets: (grade: GradeLevel) => void;
  onOpenGrade?: (grade: GradeLevel) => void;
  onOpenCenters?: () => void;
  onLogout?: () => void;
}

const ACCOMMODATION_LABELS: Array<[keyof StudentAccommodations, string]> = [
  ['largeText', 'Letra ampliada'],
  ['visualSupport', 'Apoyo visual'],
  ['bilingualVocab', 'Vocabulario bilingüe'],
  ['simplifiedInstructions', 'Instrucciones simplificadas'],
  ['extraTime', 'Tiempo adicional'],
  ['audioRepeat', 'Repetición de audios'],
  ['reducedDistractors', 'Reducción de distractores'],
];

export function TeacherDashboard({ state, onChange, onOpenStudySheets, onOpenGrade, onOpenCenters, onLogout }: TeacherDashboardProps) {
  const [tab, setTab] = useState<TeacherTab>('planificacion');
  const [newGroup, setNewGroup] = useState('');
  const [newStudentName, setNewStudentName] = useState('');
  const [newStudentGrade, setNewStudentGrade] = useState<GradeLevel>(10);
  const [newStudentGroup, setNewStudentGroup] = useState(state.groups[0] || '10-1');
  const [newPeriod, setNewPeriod] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().slice(0, 10));
  const [selectedLesson, setSelectedLesson] = useState('Lección 1–2');
  const [statusNote, setStatusNote] = useState('');
  const [keyGradeFilter, setKeyGradeFilter] = useState<'all' | GradeLevel>('all');

  const extraUnitsList: InteractiveUnitContent[] = [
    UNIT3_GRADE10,
    ...Object.values(GRADE11_UNITS),
    ...Object.values(GRADE12_UNITS),
  ];

  const weightSum =
    state.weights.cotidiano +
    state.weights.prueba +
    state.weights.proyecto +
    state.weights.tareas +
    state.weights.asistencia;

  const toggleUnitLock = (unitId: string) => {
    onChange({
      ...state,
      lockedUnitIds: {
        ...state.lockedUnitIds,
        [unitId]: !state.lockedUnitIds[unitId],
      },
    });
  };

  const toggleActivityLock = (topicId: string) => {
    onChange({
      ...state,
      lockedActivityIds: {
        ...state.lockedActivityIds,
        [topicId]: !state.lockedActivityIds[topicId],
      },
    });
  };

  const setUnitActivitiesLock = (topicIds: string[], locked: boolean) => {
    const next = { ...state.lockedActivityIds };
    for (const id of topicIds) {
      next[id] = locked;
    }
    onChange({ ...state, lockedActivityIds: next });
  };

  const regenerateStudentCode = (id: string, name: string) => {
    const nextCode = generateAccessCode5(state.students.map((s) => s.accessCode));
    updateStudent(id, (s) => ({ ...s, accessCode: nextCode }));
    setStatusNote(`Nueva clave generada para "${name}": ${nextCode}.`);
  };

  const handleAddGroup = () => {
    const clean = newGroup.trim();
    if (!clean || state.groups.includes(clean)) return;
    onChange({ ...state, groups: [...state.groups, clean] });
    setNewGroup('');
  };

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    const name = newStudentName.trim();
    if (!name) return;
    const student: StudentRecord = {
      id: `stu-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name,
      grade: newStudentGrade,
      group: newStudentGroup || state.groups[0] || '10-1',
      accessCode: generateAccessCode5(state.students.map((s) => s.accessCode)),
      accommodations: createDefaultAccommodations(),
      grades: { cotidiano: 0, prueba: 0, proyecto: 0, tareas: 0, asistencia: 100 },
      attendance: [],
    };
    onChange({ ...state, students: [...state.students, student] });
    setNewStudentName('');
    setStatusNote(`Estudiante "${name}" agregado con código ${student.accessCode}.`);
  };

  const updateStudent = (id: string, updater: (s: StudentRecord) => StudentRecord) => {
    onChange({
      ...state,
      students: state.students.map((s) => (s.id === id ? updater(s) : s)),
    });
  };

  const exportCurriculumCsv = () => {
    const rows: Array<Array<string | number>> = [];
    for (const gp of GRADE_PLANS) {
      for (const u of gp.units) {
        for (const t of u.topics) {
          const official = OFFICIAL_TOPIC_ALIGNMENTS[t.id];
          rows.push([
            gp.label,
            `Unit ${u.unitNumber}: ${u.title}`,
            `#${t.number} ${t.title}`,
            t.hours,
            official?.pacing ?? '',
            u.status === 'interactive' ? 'Interactiva' : 'En desarrollo',
            official ? official.achievements.join(' | ') : '',
            t.learningOutcome,
            t.mediation.preTask,
            t.mediation.taskRehearsal,
            t.mediation.postTask,
            t.mediation.assessment,
            'Alineado con Plan Anual Oficial MEP (CTP Tronadora)',
          ]);
        }
      }
    }
    downloadCsv(
      'planificacion-curricular-ctp-tronadora.csv',
      ['Nivel', 'Unidad', 'Temática', 'Horas', 'Cronograma oficial', 'Estado', 'Linguistic Achievements (MEP)', 'Learning Outcome', 'Pre-Task', 'Task Rehearsal', 'Post-Task', 'Assessment', 'Observación'],
      rows
    );
  };

  const exportGradesCsv = () => {
    const rows = state.students.map((s) => [
      s.name,
      `${s.grade}°`,
      s.group,
      s.accessCode,
      s.grades.cotidiano,
      s.grades.prueba,
      s.grades.proyecto,
      s.grades.tareas,
      s.grades.asistencia,
      calculateWeightedAverage(s.grades, state.weights),
      s.attendance.filter((a) => a.status === 'P').length,
      s.attendance.filter((a) => a.status === 'A').length,
      s.attendance.filter((a) => a.status === 'J').length,
    ]);
    downloadCsv(
      `calificaciones-mep-${state.activePeriod.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.csv`,
      [
        'Estudiante',
        'Nivel',
        'Grupo',
        'Código 5 caracteres',
        `Cotidiano (${state.weights.cotidiano}%)`,
        `Prueba (${state.weights.prueba}%)`,
        `Proyecto (${state.weights.proyecto}%)`,
        `Tareas (${state.weights.tareas}%)`,
        `Asistencia (${state.weights.asistencia}%)`,
        'Promedio ponderado',
        'Presentes',
        'Ausencias',
        'Justificadas',
      ],
      rows
    );
  };

  const downloadBackupJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `respaldo-docente-tea-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleRestoreJson = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as Partial<TeacherState>;
      if (!Array.isArray(parsed.groups) || !Array.isArray(parsed.students) || !parsed.weights) {
        setStatusNote('El archivo JSON no tiene el formato de respaldo docente válido.');
        return;
      }
      onChange({
        ...state,
        ...parsed,
        groups: parsed.groups,
        students: parsed.students,
        weights: parsed.weights,
        periods: Array.isArray(parsed.periods) && parsed.periods.length ? parsed.periods : state.periods,
        lockedUnitIds: parsed.lockedUnitIds ?? {},
        lockedActivityIds: parsed.lockedActivityIds ?? {},
        studentProgress: parsed.studentProgress ?? {},
        calendar: parsed.calendar
          ? {
              schoolYear: Number.isFinite(parsed.calendar.schoolYear)
                ? parsed.calendar.schoolYear
                : state.calendar.schoolYear,
              schoolStart: { ...state.calendar.schoolStart, ...(parsed.calendar.schoolStart ?? {}) },
              period1End: { ...state.calendar.period1End, ...(parsed.calendar.period1End ?? {}) },
              period2End: { ...state.calendar.period2End, ...(parsed.calendar.period2End ?? {}) },
              holyWeek: { ...state.calendar.holyWeek, ...(parsed.calendar.holyWeek ?? {}) },
              midYearVacation: {
                ...state.calendar.midYearVacation,
                ...(parsed.calendar.midYearVacation ?? {}),
              },
              extraBreaks: Array.isArray(parsed.calendar.extraBreaks)
                ? parsed.calendar.extraBreaks
                : [],
            }
          : state.calendar,
      });
      setStatusNote(`Respaldo restaurado correctamente (${parsed.students.length} estudiantes, ${parsed.groups.length} grupos).`);
    } catch {
      setStatusNote('No se pudo leer el archivo JSON seleccionado.');
    }
  };

  const copyAccessCode = (code: string, name: string) => {
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard.writeText(code);
      setStatusNote(`Código ${code} de "${name}" copiado al portapapeles.`);
    } else {
      setStatusNote(`Código de "${name}": ${code}`);
    }
  };

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-stone-200 bg-white p-5 shadow-xs sm:p-7 dark:border-emerald-950/70 dark:bg-[#111C1A]">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
              Panel Administrativo Docente · {INSTITUTION.school}
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Gestión Académica · {INSTITUTION.teacher}
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {INSTITUTION.specialty} · {INSTITUTION.subarea} · Período activo: <strong className="text-slate-900 dark:text-white">{state.activePeriod}</strong>
            </p>
            <p className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
              {state.calendar.schoolYear}: Inicio <strong>{formatPointWindow(state.calendar.schoolStart)}</strong> · Fin I Per. <strong>{formatPointWindow(state.calendar.period1End)}</strong> · Fin II Per. <strong>{formatPointWindow(state.calendar.period2End)}</strong> · S. Santa <strong>{formatBreakWindow(state.calendar.holyWeek)}</strong> · Vacaciones <strong>{formatBreakWindow(state.calendar.midYearVacation)}</strong>
            </p>
          </div>
          <span className="text-xs font-medium text-amber-700 dark:text-amber-400">
            Guardado local en este navegador (sin conexión externa activa)
          </span>
        </div>

        {/* Teacher quick entry into 10th, 11th, or 12th Grade */}
        {onOpenGrade && (
          <div className="no-print mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {([10, 11, 12] as GradeLevel[]).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => onOpenGrade(g)}
                className="flex min-h-[48px] items-center justify-between gap-2 rounded-2xl border border-teal-600/30 bg-teal-50/70 px-4 text-left text-xs font-semibold text-teal-900 transition hover:border-teal-600 hover:bg-teal-100/70 dark:border-teal-500/30 dark:bg-teal-950/35 dark:text-teal-200"
              >
                <span className="inline-flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 shrink-0" />
                  <span>Entrar a {g}th Grade</span>
                </span>
                <span className="font-mono text-[10px] opacity-80">
                  {g === 11 ? '40 h' : '90 h'}
                </span>
              </button>
            ))}
            {onOpenCenters && (
              <button
                type="button"
                onClick={onOpenCenters}
                className="flex min-h-[48px] items-center justify-between gap-2 rounded-2xl border border-stone-200 bg-stone-50 px-4 text-left text-xs font-semibold text-slate-800 transition hover:border-teal-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                <span className="inline-flex items-center gap-2">
                  <Layers className="h-4 w-4 shrink-0" />
                  <span>Recursos y Toolkit</span>
                </span>
              </button>
            )}
          </div>
        )}

        {/* Navigation tabs */}
        <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-1">
          {(
            [
              ['planificacion', 'Planificación Curricular', BookOpenCheck],
              ['estudiantes', 'Grupos y Estudiantes', Users],
              ['evaluacion', 'Evaluación MEP', ClipboardList],
              ['solucionario', 'Solucionario', CheckCircle2],
              ['respaldo', 'Calendario y Respaldo', Database],
            ] as const
          ).map(([id, label, Icon]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border px-4 text-sm font-semibold transition ${
                tab === id
                  ? 'border-slate-900 bg-slate-900 text-white dark:border-teal-400 dark:bg-teal-500 dark:text-slate-950'
                  : 'border-stone-200 bg-stone-50 text-slate-700 dark:border-slate-700 dark:bg-slate-900/50 dark:text-slate-200'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </section>

      {statusNote && (
        <p className="rounded-xl bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200">
          {statusNote}
        </p>
      )}

      {/* TAB 1: Planificación Curricular (3 grades, 10 units, 26 topics, 220 hours) */}
      {tab === 'planificacion' && (
        <section className="space-y-5">
          <div className="space-y-3 rounded-2xl border border-teal-600/30 bg-white p-4 dark:border-teal-500/30 dark:bg-[#111C1A]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-slate-700 dark:text-slate-300">
                Alineación verificada con los <strong>3 Planes Anuales Oficiales del MEP (CTP Tronadora · DETCE)</strong>: 10 unidades, 26 temáticas y 220 horas curriculares completas e interactivas.
              </p>
              <div className="no-print flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-stone-300 bg-stone-50 px-4 text-xs font-semibold text-slate-800 hover:border-teal-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                >
                  <Printer className="h-4 w-4" />
                  <span>Imprimir plan</span>
                </button>
                <button
                  type="button"
                  onClick={exportCurriculumCsv}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-teal-700 px-4 text-xs font-semibold text-white dark:bg-teal-500 dark:text-slate-950"
                >
                  <Download className="h-4 w-4" />
                  <span>Exportar plan (Excel/CSV)</span>
                </button>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {([10, 11, 12] as GradeLevel[]).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => onOpenStudySheets(g)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-3 text-xs font-semibold text-teal-800 hover:border-teal-600 dark:border-slate-700 dark:bg-slate-900 dark:text-teal-300"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>{g}th Grade · Resumen PDF para Examen</span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => setTab('respaldo')}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 text-xs font-semibold text-rose-800 hover:border-rose-400 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-200"
              >
                <CalendarDays className="h-3.5 w-3.5" />
                <span>Semana Santa y Vacaciones ({state.calendar.schoolYear})</span>
              </button>
            </div>
          </div>

          {GRADE_PLANS.map((gp) => (
            <div key={gp.grade} className="rounded-3xl border border-stone-200 bg-white p-5 shadow-xs dark:border-emerald-950/70 dark:bg-[#111C1A]">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-stone-100 pb-3 dark:border-slate-800">
                <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  {gp.label} · {gp.totalHours} horas ({gp.weeklyHours} h/semana)
                </h2>
                <span className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  {gp.unitCount} unidades · {gp.topicCount} temáticas
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {gp.units.map((u) => {
                  const locked = Boolean(state.lockedUnitIds[u.id]);
                  return (
                    <div key={u.id} className="rounded-2xl border border-stone-200 bg-stone-50/60 p-4 dark:border-slate-800 dark:bg-slate-900/40">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className="text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                            Unit {u.unitNumber} · {u.hours} h · {u.status === 'interactive' ? 'Interactiva' : 'En desarrollo'}
                          </p>
                          <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                            {u.title} ({u.titleEs})
                          </h3>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          <button
                            type="button"
                            onClick={() => setUnitActivitiesLock(u.topics.map((t) => t.id), false)}
                            className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-stone-200 bg-white px-2.5 text-[11px] font-semibold text-emerald-700 hover:border-emerald-500 dark:border-slate-700 dark:bg-slate-900 dark:text-emerald-300"
                          >
                            <Unlock className="h-3 w-3" />
                            <span>Activar temas</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setUnitActivitiesLock(u.topics.map((t) => t.id), true)}
                            className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-stone-200 bg-white px-2.5 text-[11px] font-semibold text-amber-800 hover:border-amber-500 dark:border-slate-700 dark:bg-slate-900 dark:text-amber-300"
                          >
                            <Lock className="h-3 w-3" />
                            <span>Bloquear temas</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleUnitLock(u.id)}
                            className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold ${
                              locked
                                ? 'border-amber-500 bg-amber-50 text-amber-900 dark:bg-amber-950/50 dark:text-amber-200'
                                : 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                            }`}
                          >
                            {locked ? <Lock className="h-3.5 w-3.5" /> : <Unlock className="h-3.5 w-3.5" />}
                            <span>{locked ? 'Unidad bloqueada' : 'Unidad activa'}</span>
                          </button>
                        </div>
                      </div>

                      <div className="mt-3 grid gap-2 md:grid-cols-3">
                        {u.topics.map((t) => {
                          const official = OFFICIAL_TOPIC_ALIGNMENTS[t.id];
                          const actLocked = Boolean(state.lockedActivityIds?.[t.id]);
                          return (
                            <div key={t.id} className="flex flex-col justify-between rounded-xl bg-white p-3 text-xs dark:bg-[#111C1A]">
                              <div>
                                <div className="flex items-start justify-between gap-2">
                                  <p className="font-semibold text-slate-900 dark:text-white">
                                    {t.number}. {t.title} ({t.hours} h)
                                  </p>
                                  <button
                                    type="button"
                                    onClick={() => toggleActivityLock(t.id)}
                                    title={actLocked ? 'Activar esta actividad' : 'Bloquear esta actividad'}
                                    className={`inline-flex shrink-0 items-center gap-1 rounded-lg border px-2 py-1 text-[10px] font-semibold ${
                                      actLocked
                                        ? 'border-amber-400 bg-amber-50 text-amber-900 dark:bg-amber-950/50 dark:text-amber-200'
                                        : 'border-emerald-400 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'
                                    }`}
                                  >
                                    {actLocked ? <Lock className="h-3 w-3" /> : <Unlock className="h-3 w-3" />}
                                    <span>{actLocked ? 'Bloq.' : 'Activa'}</span>
                                  </button>
                                </div>
                                {official && (
                                  <p className="mt-0.5 font-mono text-[11px] font-semibold text-teal-700 dark:text-teal-400">
                                    {official.pacing} · {official.achievements.length} logros oficiales MEP
                                  </p>
                                )}
                                <p className="mt-1 text-slate-600 dark:text-slate-300">{t.learningOutcome}</p>
                              </div>
                              <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                                Pre-Task → Task Rehearsal → Post-Task → Assessment
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Print-only institutional signature block */}
          <div className="hidden border-t border-stone-400 pt-8 text-xs text-slate-700 print:block">
            <div className="grid grid-cols-2 gap-12">
              <div className="border-t border-slate-700 pt-2">
                <p className="font-semibold">{INSTITUTION.teacher}</p>
                <p>{INSTITUTION.subarea} · {INSTITUTION.specialty}</p>
              </div>
              <div className="border-t border-slate-700 pt-2">
                <p className="font-semibold">Dirección / Coordinación Técnica</p>
                <p>{INSTITUTION.school} · {INSTITUTION.country}</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* TAB 2: Grupos, Estudiantes y Adecuaciones */}
      {tab === 'estudiantes' && (
        <section className="space-y-5">
          <div className="grid gap-4 lg:grid-cols-2">
            {/* Groups */}
            <div className="rounded-2xl border border-stone-200 bg-white p-5 dark:border-emerald-950/70 dark:bg-[#111C1A]">
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">Grupos</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {state.groups.map((g) => (
                  <span key={g} className="rounded-lg bg-stone-100 px-3 py-1.5 font-mono text-xs font-semibold text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                    {g}
                  </span>
                ))}
              </div>
              <div className="mt-3 flex gap-2">
                <input
                  type="text"
                  value={newGroup}
                  onChange={(e) => setNewGroup(e.target.value)}
                  placeholder="Nuevo grupo (ej. 10-2)"
                  className="min-h-[42px] flex-1 rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
                <button
                  type="button"
                  onClick={handleAddGroup}
                  className="inline-flex min-h-[42px] items-center gap-1 rounded-xl bg-teal-700 px-4 text-xs font-semibold text-white dark:bg-teal-500 dark:text-slate-950"
                >
                  <Plus className="h-4 w-4" />
                  <span>Crear</span>
                </button>
              </div>
            </div>

            {/* Add student */}
            <form onSubmit={handleAddStudent} className="rounded-2xl border border-stone-200 bg-white p-5 dark:border-emerald-950/70 dark:bg-[#111C1A]">
              <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-slate-900 dark:text-white">
                <UserPlus className="h-5 w-5 text-teal-700 dark:text-teal-400" />
                <span>Registrar estudiante (genera código de 5 caracteres)</span>
              </h2>
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                <input
                  type="text"
                  value={newStudentName}
                  onChange={(e) => setNewStudentName(e.target.value)}
                  placeholder="Nombre completo"
                  className="min-h-[42px] rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm sm:col-span-3 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
                <select
                  value={newStudentGrade}
                  onChange={(e) => setNewStudentGrade(Number(e.target.value) as GradeLevel)}
                  className="min-h-[42px] rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                >
                  <option value={10}>10th Grade</option>
                  <option value={11}>11th Grade</option>
                  <option value={12}>12th Grade</option>
                </select>
                <select
                  value={newStudentGroup}
                  onChange={(e) => setNewStudentGroup(e.target.value)}
                  className="min-h-[42px] rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                >
                  {state.groups.map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
                <button
                  type="submit"
                  className="min-h-[42px] rounded-xl bg-teal-700 text-xs font-semibold text-white dark:bg-teal-500 dark:text-slate-950"
                >
                  Registrar
                </button>
              </div>
            </form>
          </div>

          {/* Student List, Progress & Accommodations */}
          <div className="space-y-3">
            {state.students.length > 0 && (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {state.students.length} estudiante(s) registrado(s) — avance sincronizado automáticamente al ingresar con su clave.
                </p>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="no-print inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3 text-xs font-semibold text-slate-800 hover:border-teal-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Imprimir tarjetas de clave</span>
                </button>
              </div>
            )}
            {state.students.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-stone-300 bg-white/60 p-6 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-[#111C1A]/60">
                Aún no hay estudiantes registrados. Use el formulario de arriba para crear códigos de 5 caracteres, ver su avance y configurar adecuaciones.
              </p>
            ) : (
              state.students.map((s) => {
                const snap = state.studentProgress?.[s.id];
                const completedActivities = snap ? Object.values(snap.done).filter(Boolean).length : 0;
                const masteredTerms = snap ? Object.values(snap.masteredWords).filter(Boolean).length : 0;
                const avg = calculateWeightedAverage(s.grades, state.weights);
                return (
                <article key={s.id} className="rounded-2xl border border-stone-200 bg-white p-5 dark:border-emerald-950/70 dark:bg-[#111C1A]">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                        {s.name} · {s.grade}° ({s.group})
                      </h3>
                      <div className="mt-0.5 flex flex-wrap items-center gap-2">
                        <p className="inline-flex items-center gap-1.5 font-mono text-xs text-teal-700 dark:text-teal-400">
                          <KeyRound className="h-3.5 w-3.5" />
                          <span>{s.accessCode}</span>
                        </p>
                        <button
                          type="button"
                          onClick={() => copyAccessCode(s.accessCode, s.name)}
                          className="no-print inline-flex min-h-[28px] items-center gap-1 rounded-lg border border-stone-200 bg-stone-50 px-2 text-[11px] font-semibold text-slate-600 hover:border-teal-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                        >
                          <Copy className="h-3 w-3" />
                          <span>Copiar</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => regenerateStudentCode(s.id, s.name)}
                          className="no-print inline-flex min-h-[28px] items-center gap-1 rounded-lg border border-stone-200 bg-stone-50 px-2 text-[11px] font-semibold text-slate-600 hover:border-teal-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                        >
                          <RefreshCw className="h-3 w-3" />
                          <span>Nueva clave</span>
                        </button>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onChange({ ...state, students: state.students.filter((st) => st.id !== s.id) })}
                      aria-label={`Eliminar ${s.name}`}
                      className="no-print inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-700 dark:hover:bg-rose-950/50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Student Advance Summary */}
                  <div className="mt-3 grid grid-cols-3 gap-2 rounded-xl border border-stone-200/80 bg-stone-50/70 p-3 text-xs dark:border-slate-800 dark:bg-slate-900/50">
                    <div>
                      <p className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase">Actividades</p>
                      <p className="font-mono text-sm font-bold text-teal-700 tabular-nums dark:text-teal-400">{completedActivities}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase">Vocab. dominado</p>
                      <p className="font-mono text-sm font-bold text-teal-700 tabular-nums dark:text-teal-400">{masteredTerms}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase">Promedio MEP</p>
                      <p className="font-mono text-sm font-bold text-slate-900 tabular-nums dark:text-white">{avg}</p>
                    </div>
                    {snap?.updatedAt && (
                      <p className="col-span-3 text-[10px] text-slate-500 dark:text-slate-400">
                        Última actividad registrada: {new Date(snap.updatedAt).toLocaleString('es-CR')}
                      </p>
                    )}
                  </div>

                  <p className="mt-3 text-xs font-medium text-slate-500 dark:text-slate-400">
                    Adecuaciones curriculares y apoyos:
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {ACCOMMODATION_LABELS.map(([key, label]) => {
                      const on = s.accommodations[key];
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() =>
                            updateStudent(s.id, (prev) => ({
                              ...prev,
                              accommodations: { ...prev.accommodations, [key]: !on },
                            }))
                          }
                          className={`min-h-[34px] rounded-lg border px-2.5 text-[11px] font-semibold ${
                            on
                              ? 'border-teal-600 bg-teal-50 text-teal-900 dark:border-teal-400 dark:bg-teal-950/60 dark:text-teal-200'
                              : 'border-stone-200 bg-stone-50 text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400'
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </article>
                );
              })
            )}
          </div>
        </section>
      )}

      {/* TAB 3: Evaluación MEP (40/20/20/10/10 editable + Asistencia + Excel Export) */}
      {tab === 'evaluacion' && (
        <section className="space-y-5">
          <div className="rounded-2xl border border-stone-200 bg-white p-5 dark:border-emerald-950/70 dark:bg-[#111C1A]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  Ponderación MEP (Colegios Técnicos Profesionales diurnos)
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Distribución base verificada: 40% cotidiano · 20% prueba · 20% proyecto · 10% tareas · 10% asistencia. Puede ajustarla si corresponde.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onChange({ ...state, weights: { ...MEP_DEFAULT_WEIGHTS } })}
                className="text-xs font-semibold text-teal-700 hover:underline dark:text-teal-400"
              >
                Restaurar 40/20/20/10/10
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
              {(
                [
                  ['cotidiano', 'Trabajo cotidiano'],
                  ['prueba', 'Prueba'],
                  ['proyecto', 'Proyecto'],
                  ['tareas', 'Tareas'],
                  ['asistencia', 'Asistencia'],
                ] as const
              ).map(([key, label]) => (
                <label key={key} className="rounded-xl border border-stone-200 bg-stone-50 p-3 dark:border-slate-700 dark:bg-slate-900/50">
                  <span className="block text-xs font-medium text-slate-600 dark:text-slate-300">{label}</span>
                  <div className="mt-1 flex items-center gap-1">
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={state.weights[key]}
                      onChange={(e) =>
                        onChange({
                          ...state,
                          weights: { ...state.weights, [key]: Math.max(0, Number(e.target.value) || 0) },
                        })
                      }
                      className="w-full rounded-lg border border-stone-300 bg-white px-2 py-1 font-mono text-sm font-bold tabular-nums dark:border-slate-700 dark:bg-slate-950"
                    />
                    <span className="text-xs font-semibold">%</span>
                  </div>
                </label>
              ))}
            </div>
            <p className={`mt-3 font-mono text-xs font-semibold tabular-nums ${weightSum === 100 ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}`}>
              Suma total: {weightSum}% {weightSum === 100 ? '· Correcto' : '· Ajuste para sumar 100%'}
            </p>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-5 dark:border-emerald-950/70 dark:bg-[#111C1A]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="min-h-[40px] rounded-xl border border-stone-300 bg-stone-50 px-3 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
                <input
                  type="text"
                  value={selectedLesson}
                  onChange={(e) => setSelectedLesson(e.target.value)}
                  className="min-h-[40px] rounded-xl border border-stone-300 bg-stone-50 px-3 text-xs dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>
              <button
                type="button"
                onClick={exportGradesCsv}
                disabled={state.students.length === 0}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-teal-700 px-4 text-xs font-semibold text-white disabled:opacity-40 dark:bg-teal-500 dark:text-slate-950"
              >
                <Download className="h-4 w-4" />
                <span>Exportar calificaciones a Excel (CSV)</span>
              </button>
            </div>

            {state.students.length === 0 ? (
              <p className="mt-4 text-sm text-slate-500">Registre estudiantes en la pestaña anterior para calificar y pasar lista.</p>
            ) : (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[820px] text-left text-xs">
                  <thead>
                    <tr className="border-b border-stone-200 text-slate-500 dark:border-slate-800">
                      <th className="py-2 pr-2">Estudiante</th>
                      <th className="py-2 pr-2">Cotid.</th>
                      <th className="py-2 pr-2">Prueba</th>
                      <th className="py-2 pr-2">Proy.</th>
                      <th className="py-2 pr-2">Tareas</th>
                      <th className="py-2 pr-2">Asist.</th>
                      <th className="py-2 pr-2">Prom.</th>
                      <th className="py-2">Asistencia ({selectedDate})</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100 dark:divide-slate-800">
                    {state.students.map((s) => (
                      <tr key={s.id}>
                        <td className="py-2.5 pr-2 font-medium text-slate-900 dark:text-white">{s.name}</td>
                        {(['cotidiano', 'prueba', 'proyecto', 'tareas', 'asistencia'] as const).map((k) => (
                          <td key={k} className="py-2.5 pr-2">
                            <input
                              type="number"
                              min={0}
                              max={100}
                              value={s.grades[k]}
                              onChange={(e) =>
                                updateStudent(s.id, (prev) => ({
                                  ...prev,
                                  grades: { ...prev.grades, [k]: Math.min(100, Math.max(0, Number(e.target.value) || 0)) },
                                }))
                              }
                              className="w-16 rounded-lg border border-stone-300 bg-stone-50 px-2 py-1 font-mono tabular-nums dark:border-slate-700 dark:bg-slate-900"
                            />
                          </td>
                        ))}
                        <td className="py-2.5 pr-2 font-mono font-bold text-teal-700 tabular-nums dark:text-teal-400">
                          {calculateWeightedAverage(s.grades, state.weights).toFixed(1)}
                        </td>
                        <td className="py-2.5">
                          <div className="flex gap-1">
                            {(['P', 'A', 'J'] as const).map((st) => (
                              <button
                                key={st}
                                type="button"
                                onClick={() =>
                                  updateStudent(s.id, (prev) => ({
                                    ...prev,
                                    attendance: [
                                      ...prev.attendance.filter((a) => !(a.date === selectedDate && a.lesson === selectedLesson)),
                                      { id: `${Date.now()}`, date: selectedDate, lesson: selectedLesson, status: st },
                                    ],
                                  }))
                                }
                                title={st === 'P' ? 'Presente' : st === 'A' ? 'Ausente' : 'Justificada'}
                                className="min-h-[30px] w-8 rounded-md border border-stone-300 bg-stone-50 font-mono text-[11px] font-bold hover:border-teal-600 dark:border-slate-700 dark:bg-slate-900"
                              >
                                {st}
                              </button>
                            ))}
                            <span className="ml-1 self-center text-[11px] text-slate-500 tabular-nums">
                              (P:{s.attendance.filter((a) => a.status === 'P').length} A:{s.attendance.filter((a) => a.status === 'A').length} J:{s.attendance.filter((a) => a.status === 'J').length})
                            </span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>
      )}

      {/* TAB 4: Solucionario Docente (todas las 10 unidades) */}
      {tab === 'solucionario' && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-white p-4 dark:border-emerald-950/70 dark:bg-[#111C1A]">
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Claves completas de evaluación (quizzes y simulaciones) para las <strong>10 unidades</strong> de 10th, 11th y 12th Grade.
            </p>
            <div className="flex gap-1.5">
              {(['all', 10, 11, 12] as const).map((g) => (
                <button
                  key={String(g)}
                  type="button"
                  onClick={() => setKeyGradeFilter(g)}
                  className={`min-h-[36px] rounded-xl border px-3 text-xs font-semibold transition ${
                    keyGradeFilter === g
                      ? 'border-teal-700 bg-teal-700 text-white dark:border-teal-400 dark:bg-teal-500 dark:text-slate-950'
                      : 'border-stone-200 bg-stone-50 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  {g === 'all' ? 'Todos' : `${g}th`}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {(keyGradeFilter === 'all' || keyGradeFilter === 10) && (
              <>
                <div className="rounded-2xl border border-stone-200 bg-white p-5 dark:border-emerald-950/70 dark:bg-[#111C1A]">
                  <p className="text-[11px] font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                    10th Grade · Unit 1
                  </p>
                  <h2 className="mt-0.5 font-display text-lg font-semibold text-slate-900 dark:text-white">
                    Making Reservations
                  </h2>
                  <ul className="mt-3 space-y-2 text-xs text-slate-700 dark:text-slate-300">
                    {QUIZ_QUESTIONS.map((q, i) => (
                      <li key={q.id}>
                        <strong>{i + 1}.</strong> {q.prompt} →{' '}
                        <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                          {q.options[q.answerIndex]}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                    Simulaciones:
                  </p>
                  <ul className="mt-1 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                    {SIMULATIONS.map((s, i) => (
                      <li key={s.id}>
                        <strong>Call {i + 1}:</strong>{' '}
                        <span className="font-medium text-emerald-700 dark:text-emerald-400">
                          {s.options.find((o) => o.isCorrect)?.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {UNIT1_SUBTOPIC_ORDER.map((subId) => {
                  const sub = UNIT1_SUBTOPICS[subId];
                  return (
                    <div
                      key={sub.id}
                      className="rounded-2xl border border-stone-200 bg-white p-5 dark:border-emerald-950/70 dark:bg-[#111C1A]"
                    >
                      <p className="text-[11px] font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                        10th Grade · Unit 1.{sub.number} ({sub.hours} h)
                      </p>
                      <h2 className="mt-0.5 font-display text-lg font-semibold text-slate-900 dark:text-white">
                        {sub.shortTitle}
                      </h2>
                      <ul className="mt-3 space-y-2 text-xs text-slate-700 dark:text-slate-300">
                        {sub.quiz.map((q, i) => (
                          <li key={q.id}>
                            <strong>{i + 1}.</strong> {q.prompt} →{' '}
                            <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                              {q.options[q.answerIndex]}
                            </span>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-4 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                        Simulaciones:
                      </p>
                      <ul className="mt-1 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                        {sub.simulations.map((s, i) => (
                          <li key={s.id}>
                            <strong>{i + 1}. {s.context}:</strong>{' '}
                            <span className="font-medium text-emerald-700 dark:text-emerald-400">
                              {s.options.find((o) => o.isCorrect)?.label}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}

                <div className="rounded-2xl border border-stone-200 bg-white p-5 dark:border-emerald-950/70 dark:bg-[#111C1A]">
                  <p className="text-[11px] font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                    10th Grade · Unit 2
                  </p>
                  <h2 className="mt-0.5 font-display text-lg font-semibold text-slate-900 dark:text-white">
                    Foods and Drinks
                  </h2>
                  <ul className="mt-3 space-y-2 text-xs text-slate-700 dark:text-slate-300">
                    {UNIT2_QUIZ.map((q, i) => (
                      <li key={q.id}>
                        <strong>{i + 1}.</strong> {q.prompt} →{' '}
                        <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                          {q.options[q.answerIndex]}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                    Simulaciones:
                  </p>
                  <ul className="mt-1 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                    {UNIT2_SIMS.map((s, i) => (
                      <li key={s.id}>
                        <strong>{i + 1}. {s.context}:</strong>{' '}
                        <span className="font-medium text-emerald-700 dark:text-emerald-400">
                          {s.options.find((o) => o.isCorrect)?.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {[
                  ...UNIT2_SUBTOPIC_ORDER.map((id) => UNIT2_SUBTOPICS[id]),
                  ...UNIT3_SUBTOPIC_ORDER.map((id) => UNIT3_SUBTOPICS[id]),
                ].map((sub) => (
                  <div
                    key={sub.id}
                    className="rounded-2xl border border-stone-200 bg-white p-5 dark:border-emerald-950/70 dark:bg-[#111C1A]"
                  >
                    <p className="text-[11px] font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                      10th Grade · Topic {sub.number} ({sub.hours} h)
                    </p>
                    <h2 className="mt-0.5 font-display text-lg font-semibold text-slate-900 dark:text-white">
                      {sub.shortTitle}
                    </h2>
                    <ul className="mt-3 space-y-2 text-xs text-slate-700 dark:text-slate-300">
                      {sub.quiz.map((q, i) => (
                        <li key={q.id}>
                          <strong>{i + 1}.</strong> {q.prompt} →{' '}
                          <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                            {q.options[q.answerIndex]}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                      Simulaciones:
                    </p>
                    <ul className="mt-1 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                      {sub.simulations.map((s, i) => (
                        <li key={s.id}>
                          <strong>{i + 1}. {s.context}:</strong>{' '}
                          <span className="font-medium text-emerald-700 dark:text-emerald-400">
                            {s.options.find((o) => o.isCorrect)?.label}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </>
            )}

            {(keyGradeFilter === 'all' || keyGradeFilter === 11) &&
              Object.values(GRADE11_SUBTOPICS).map((sub) => (
                <div
                  key={sub.id}
                  className="rounded-2xl border border-stone-200 bg-white p-5 dark:border-emerald-950/70 dark:bg-[#111C1A]"
                >
                  <p className="text-[11px] font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                    11th Grade · Topic {sub.number} ({sub.hours} h)
                  </p>
                  <h2 className="mt-0.5 font-display text-lg font-semibold text-slate-900 dark:text-white">
                    {sub.shortTitle}
                  </h2>
                  <ul className="mt-3 space-y-2 text-xs text-slate-700 dark:text-slate-300">
                    {sub.quiz.map((q, i) => (
                      <li key={q.id}>
                        <strong>{i + 1}.</strong> {q.prompt} →{' '}
                        <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                          {q.options[q.answerIndex]}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                    Simulaciones:
                  </p>
                  <ul className="mt-1 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                    {sub.simulations.map((s, i) => (
                      <li key={s.id}>
                        <strong>{i + 1}. {s.context}:</strong>{' '}
                        <span className="font-medium text-emerald-700 dark:text-emerald-400">
                          {s.options.find((o) => o.isCorrect)?.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

            {(keyGradeFilter === 'all' || keyGradeFilter === 12) &&
              Object.values(GRADE12_SUBTOPICS).map((sub) => (
                <div
                  key={sub.id}
                  className="rounded-2xl border border-stone-200 bg-white p-5 dark:border-emerald-950/70 dark:bg-[#111C1A]"
                >
                  <p className="text-[11px] font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                    12th Grade · Topic {sub.number} ({sub.hours} h)
                  </p>
                  <h2 className="mt-0.5 font-display text-lg font-semibold text-slate-900 dark:text-white">
                    {sub.shortTitle}
                  </h2>
                  <ul className="mt-3 space-y-2 text-xs text-slate-700 dark:text-slate-300">
                    {sub.quiz.map((q, i) => (
                      <li key={q.id}>
                        <strong>{i + 1}.</strong> {q.prompt} →{' '}
                        <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                          {q.options[q.answerIndex]}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                    Simulaciones:
                  </p>
                  <ul className="mt-1 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                    {sub.simulations.map((s, i) => (
                      <li key={s.id}>
                        <strong>{i + 1}. {s.context}:</strong>{' '}
                        <span className="font-medium text-emerald-700 dark:text-emerald-400">
                          {s.options.find((o) => o.isCorrect)?.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

            {extraUnitsList
              .filter((u) => keyGradeFilter === 'all' || u.grade === keyGradeFilter)
              .map((u) => (
                <div
                  key={u.unitId}
                  className="rounded-2xl border border-stone-200 bg-white p-5 dark:border-emerald-950/70 dark:bg-[#111C1A]"
                >
                  <p className="text-[11px] font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
                    {u.grade}th Grade · Unit {u.unitNumber}
                  </p>
                  <h2 className="mt-0.5 font-display text-lg font-semibold text-slate-900 dark:text-white">
                    {u.title}
                    <span className="ml-2 text-sm font-normal text-slate-500 dark:text-slate-400">
                      {u.titleEs}
                    </span>
                  </h2>
                  <ul className="mt-3 space-y-2 text-xs text-slate-700 dark:text-slate-300">
                    {u.quiz.map((q, i) => (
                      <li key={q.id}>
                        <strong>{i + 1}.</strong> {q.prompt} →{' '}
                        <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                          {q.options[q.answerIndex]}
                        </span>
                      </li>
                    ))}
                  </ul>
                  {u.simulations.length > 0 && (
                    <>
                      <p className="mt-4 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                        Simulaciones:
                      </p>
                      <ul className="mt-1 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                        {u.simulations.map((s, i) => (
                          <li key={s.id}>
                            <strong>{i + 1}. {s.context}:</strong>{' '}
                            <span className="font-medium text-emerald-700 dark:text-emerald-400">
                              {s.options.find((o) => o.isCorrect)?.label}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              ))}
          </div>
        </section>
      )}

      {/* TAB 5: Calendario Anual, Períodos y Respaldo */}
      {tab === 'respaldo' && (
        <section className="space-y-5">
          {onLogout && (
            <TeacherSecurityCard
              onLogout={onLogout}
              onNotify={(msg) => setStatusNote(msg)}
            />
          )}
          <TeacherCalendarEditor
            calendar={state.calendar}
            onChange={(calendar) => onChange({ ...state, calendar })}
            onNotify={(msg) => setStatusNote(msg)}
          />
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-stone-200 bg-white p-5 dark:border-emerald-950/70 dark:bg-[#111C1A]">
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">Períodos académicos</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {state.periods.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => onChange({ ...state, activePeriod: p })}
                  className={`min-h-[38px] rounded-xl border px-3 text-xs font-semibold ${
                    state.activePeriod === p
                      ? 'border-teal-700 bg-teal-700 text-white dark:bg-teal-500 dark:text-slate-950'
                      : 'border-stone-200 bg-stone-50 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
            <div className="mt-3 flex gap-2">
              <input
                type="text"
                value={newPeriod}
                onChange={(e) => setNewPeriod(e.target.value)}
                placeholder="Ej. Periodo 1 · Nuevo ciclo"
                className="min-h-[42px] flex-1 rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
              <button
                type="button"
                onClick={() => {
                  const p = newPeriod.trim();
                  if (!p || state.periods.includes(p)) return;
                  onChange({ ...state, periods: [...state.periods, p], activePeriod: p });
                  setNewPeriod('');
                }}
                className="min-h-[42px] rounded-xl bg-teal-700 px-4 text-xs font-semibold text-white dark:bg-teal-500 dark:text-slate-950"
              >
                Agregar
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-white p-5 dark:border-emerald-950/70 dark:bg-[#111C1A]">
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">Respaldo y restauración</h2>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              Exporte grupos, códigos de acceso, calificaciones, asistencia y configuración de unidades en un archivo JSON local, o restaure un respaldo previo en otro dispositivo.
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={downloadBackupJson}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-slate-900 px-4 text-sm font-semibold text-white dark:bg-white dark:text-slate-950"
              >
                <Download className="h-4 w-4" />
                <span>Descargar respaldo JSON</span>
              </button>
              <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-stone-300 bg-stone-50 px-4 text-sm font-semibold text-slate-800 hover:border-teal-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
                <Upload className="h-4 w-4" />
                <span>Restaurar JSON</span>
                <input type="file" accept="application/json,.json" onChange={handleRestoreJson} className="hidden" />
              </label>
            </div>
          </div>
        </div>
        </section>
      )}
    </div>
  );
}
