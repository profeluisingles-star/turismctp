export interface UnitSessionState {
  checkedItems: Record<string, boolean>;
  quizAnswers: Record<string, number>;
  quizSubmitted: boolean;
  simChoices: Record<string, number>;
  draft: string;
  dictationBest: number;
  cart?: Record<string, number>;
}

const STORAGE_KEY = 'tea_unit_sessions_v1';

export function emptyUnitSession(): UnitSessionState {
  return {
    checkedItems: {},
    quizAnswers: {},
    quizSubmitted: false,
    simChoices: {},
    draft: '',
    dictationBest: 0,
    cart: {},
  };
}

function readAll(): Record<string, UnitSessionState> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, UnitSessionState>;
  } catch {
    return {};
  }
}

export function loadUnitSession(unitId: string): UnitSessionState {
  const all = readAll();
  const saved = all[unitId];
  if (!saved) return emptyUnitSession();
  return {
    ...emptyUnitSession(),
    ...saved,
    checkedItems: saved.checkedItems ?? {},
    quizAnswers: saved.quizAnswers ?? {},
    simChoices: saved.simChoices ?? {},
    cart: saved.cart ?? {},
  };
}

export function saveUnitSession(unitId: string, state: UnitSessionState): void {
  try {
    const all = readAll();
    all[unitId] = state;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch {
    // Ignore quota/storage errors
  }
}
