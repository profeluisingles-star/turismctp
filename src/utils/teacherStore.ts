import type { GradeLevel } from '../data/curriculum';
import { MEP_DEFAULT_WEIGHTS } from '../data/curriculum';

export interface MepWeights {
  cotidiano: number;
  prueba: number;
  proyecto: number;
  tareas: number;
  asistencia: number;
}

export interface StudentAccommodations {
  largeText: boolean;
  visualSupport: boolean;
  bilingualVocab: boolean;
  simplifiedInstructions: boolean;
  extraTime: boolean;
  audioRepeat: boolean;
  reducedDistractors: boolean;
}

export interface StudentGrades {
  cotidiano: number;
  prueba: number;
  proyecto: number;
  tareas: number;
  asistencia: number;
}

export interface AttendanceRecord {
  id: string;
  date: string;
  lesson: string;
  status: 'P' | 'A' | 'J';
}

export interface StudentRecord {
  id: string;
  name: string;
  grade: GradeLevel;
  group: string;
  accessCode: string;
  accommodations: StudentAccommodations;
  grades: StudentGrades;
  attendance: AttendanceRecord[];
}

export interface CalendarBreak {
  id: string;
  label: string;
  startMonth: string;
  startWeek: number;
  endMonth: string;
  endWeek: number;
  startDate?: string;
  endDate?: string;
}

export interface CalendarMilestonePoint {
  month: string;
  week: number;
  date?: string;
}

export interface AcademicCalendarConfig {
  schoolYear: number;
  schoolStart: CalendarMilestonePoint;
  period1End: CalendarMilestonePoint;
  period2End: CalendarMilestonePoint;
  holyWeek: CalendarBreak;
  midYearVacation: CalendarBreak;
  extraBreaks: CalendarBreak[];
}

export interface StudentProgressSnapshot {
  done: Record<string, boolean>;
  masteredWords: Record<string, boolean>;
  updatedAt: string;
}

export interface TeacherState {
  activePeriod: string;
  periods: string[];
  groups: string[];
  weights: MepWeights;
  lockedUnitIds: Record<string, boolean>;
  lockedActivityIds: Record<string, boolean>;
  studentProgress: Record<string, StudentProgressSnapshot>;
  students: StudentRecord[];
  calendar: AcademicCalendarConfig;
}

export const SCHOOL_MONTHS = [
  { key: 'FEB', label: 'Febrero', maxWeek: 4 },
  { key: 'MAR', label: 'Marzo', maxWeek: 4 },
  { key: 'APR', label: 'Abril', maxWeek: 4 },
  { key: 'MAY', label: 'Mayo', maxWeek: 4 },
  { key: 'JUN', label: 'Junio', maxWeek: 4 },
  { key: 'JUL', label: 'Julio', maxWeek: 4 },
  { key: 'AUG', label: 'Agosto', maxWeek: 4 },
  { key: 'SET', label: 'Setiembre', maxWeek: 4 },
  { key: 'OCT', label: 'Octubre', maxWeek: 4 },
  { key: 'NOV', label: 'Noviembre', maxWeek: 4 },
  { key: 'DIC', label: 'Diciembre', maxWeek: 3 },
] as const;

const NUM_TO_MONTH_KEY: Record<number, string> = {
  2: 'FEB',
  3: 'MAR',
  4: 'APR',
  5: 'MAY',
  6: 'JUN',
  7: 'JUL',
  8: 'AUG',
  9: 'SET',
  10: 'OCT',
  11: 'NOV',
  12: 'DIC',
};

export function createDefaultCalendar(year = new Date().getFullYear()): AcademicCalendarConfig {
  return {
    schoolYear: year,
    schoolStart: {
      month: 'MAR',
      week: 1,
      date: '',
    },
    period1End: {
      month: 'JUN',
      week: 4,
      date: '',
    },
    period2End: {
      month: 'DIC',
      week: 2,
      date: '',
    },
    holyWeek: {
      id: 'holy-week',
      label: 'Semana Santa (Holy Week)',
      startMonth: 'MAR',
      startWeek: 4,
      endMonth: 'MAR',
      endWeek: 4,
      startDate: '',
      endDate: '',
    },
    midYearVacation: {
      id: 'mid-year',
      label: 'Vacaciones de Medio Período',
      startMonth: 'JUL',
      startWeek: 1,
      endMonth: 'JUL',
      endWeek: 2,
      startDate: '',
      endDate: '',
    },
    extraBreaks: [],
  };
}

export function formatPointWindow(p: CalendarMilestonePoint): string {
  return `${p.month} W${p.week}`;
}

export function dateToMonthWeek(isoDate: string): { month: string; week: number } | null {
  if (!isoDate) return null;
  const parts = isoDate.split('-');
  if (parts.length !== 3) return null;
  const monthNum = Number(parts[1]);
  const day = Number(parts[2]);
  const key = NUM_TO_MONTH_KEY[monthNum];
  if (!key || !Number.isFinite(day) || day < 1) return null;
  const maxWeek = key === 'DIC' ? 3 : 4;
  const week = Math.min(maxWeek, day <= 7 ? 1 : day <= 14 ? 2 : day <= 21 ? 3 : 4);
  return { month: key, week };
}

export function formatBreakWindow(b: CalendarBreak): string {
  if (b.startMonth === b.endMonth && b.startWeek === b.endWeek) {
    return `${b.startMonth} W${b.startWeek}`;
  }
  if (b.startMonth === b.endMonth) {
    return `${b.startMonth} W${b.startWeek}–W${b.endWeek}`;
  }
  return `${b.startMonth} W${b.startWeek}–${b.endMonth} W${b.endWeek}`;
}

export function formatBreakDates(b: CalendarBreak): string {
  if (b.startDate && b.endDate) return `${b.startDate} → ${b.endDate}`;
  if (b.startDate) return b.startDate;
  return '';
}

const STORAGE_KEY = 'tea_teacher_state_v1';

export function generateAccessCode5(existingCodes: string[] = []): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const taken = new Set(existingCodes.map((c) => c.replace(/[^A-Z0-9]/gi, '').toUpperCase()));
  for (let attempt = 0; attempt < 50; attempt++) {
    let code = '';
    for (let i = 0; i < 5; i++) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
    if (!taken.has(code)) return code;
  }
  return Date.now().toString(36).slice(-5).toUpperCase();
}

export function createDefaultAccommodations(): StudentAccommodations {
  return {
    largeText: false,
    visualSupport: true,
    bilingualVocab: true,
    simplifiedInstructions: false,
    extraTime: false,
    audioRepeat: true,
    reducedDistractors: false,
  };
}

export function createDefaultTeacherState(): TeacherState {
  return {
    activePeriod: 'Periodo 1 · CTP Tronadora',
    periods: ['Periodo 1 · CTP Tronadora', 'Periodo 2 · CTP Tronadora'],
    groups: ['10-1', '11-1', '12-1'],
    weights: { ...MEP_DEFAULT_WEIGHTS },
    lockedUnitIds: {},
    lockedActivityIds: {},
    studentProgress: {},
    students: [],
    calendar: createDefaultCalendar(),
  };
}

export function loadTeacherState(): TeacherState {
  const base = createDefaultTeacherState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw) as Partial<TeacherState>;
    const rawCal = parsed.calendar;
    const calendar: AcademicCalendarConfig = rawCal
      ? {
          schoolYear: Number.isFinite(rawCal.schoolYear) ? rawCal.schoolYear : base.calendar.schoolYear,
          schoolStart: { ...base.calendar.schoolStart, ...(rawCal.schoolStart ?? {}) },
          period1End: { ...base.calendar.period1End, ...(rawCal.period1End ?? {}) },
          period2End: { ...base.calendar.period2End, ...(rawCal.period2End ?? {}) },
          holyWeek: { ...base.calendar.holyWeek, ...(rawCal.holyWeek ?? {}) },
          midYearVacation: { ...base.calendar.midYearVacation, ...(rawCal.midYearVacation ?? {}) },
          extraBreaks: Array.isArray(rawCal.extraBreaks) ? rawCal.extraBreaks : [],
        }
      : base.calendar;
    return {
      ...base,
      ...parsed,
      weights: { ...base.weights, ...(parsed.weights ?? {}) },
      lockedUnitIds: parsed.lockedUnitIds ?? {},
      lockedActivityIds: parsed.lockedActivityIds ?? {},
      studentProgress: parsed.studentProgress ?? {},
      groups: Array.isArray(parsed.groups) && parsed.groups.length ? parsed.groups : base.groups,
      periods: Array.isArray(parsed.periods) && parsed.periods.length ? parsed.periods : base.periods,
      students: Array.isArray(parsed.students) ? parsed.students : [],
      calendar,
    };
  } catch {
    return base;
  }
}

export function saveTeacherState(state: TeacherState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors
  }
}

export function calculateWeightedAverage(grades: StudentGrades, weights: MepWeights): number {
  const totalWeight =
    weights.cotidiano + weights.prueba + weights.proyecto + weights.tareas + weights.asistencia;
  if (totalWeight <= 0) return 0;
  const raw =
    grades.cotidiano * weights.cotidiano +
    grades.prueba * weights.prueba +
    grades.proyecto * weights.proyecto +
    grades.tareas * weights.tareas +
    grades.asistencia * weights.asistencia;
  return Math.round((raw / totalWeight) * 100) / 100;
}

export function downloadCsv(filename: string, headers: string[], rows: Array<Array<string | number>>): void {
  const escapeCell = (value: string | number) => {
    const s = String(value ?? '');
    if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
    return s;
  };
  const csv = [headers.map(escapeCell).join(','), ...rows.map((r) => r.map(escapeCell).join(','))].join('\n');
  const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
