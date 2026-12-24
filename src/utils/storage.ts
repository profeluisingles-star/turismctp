import type { ProgressData } from '../types/academy';

const STORAGE_KEY = 'tea_academy_v3';
const LEGACY_KEY = 'tea2';

export const REQUIRED_PROGRESS_KEYS = [
  'Vocabulary',
  'Memory',
  'Dialogues',
  'Spelling',
  'Sentences',
  'Quiz',
  'Simulation',
  'Booking',
  'Writing',
  'c1',
  'c2',
  'c3',
  'c4',
] as const;

export function createEmptyProgress(): ProgressData {
  return {
    name: '',
    done: {},
    masteredWords: {},
    rubric: {},
    checkpoints: {},
    checkpointNotes: {},
    bookNotes: {},
  };
}

/**
 * Loads student progress from localStorage, migrating gracefully from the
 * original single-file HTML `localStorage.tea2` format if present.
 */
export function loadProgress(): ProgressData {
  const base = createEmptyProgress();
  try {
    const rawV3 = localStorage.getItem(STORAGE_KEY);
    if (rawV3) {
      const parsed = JSON.parse(rawV3) as Partial<ProgressData>;
      return {
        ...base,
        ...parsed,
        done: parsed.done ?? {},
        masteredWords: parsed.masteredWords ?? {},
        rubric: parsed.rubric ?? {},
        checkpoints: parsed.checkpoints ?? {},
        checkpointNotes: parsed.checkpointNotes ?? {},
        bookNotes: parsed.bookNotes ?? {},
      };
    }

    const rawLegacy = localStorage.getItem(LEGACY_KEY);
    if (rawLegacy) {
      const old = JSON.parse(rawLegacy) as Record<string, unknown>;
      const migrated = createEmptyProgress();
      if (typeof old.name === 'string') migrated.name = old.name;
      if (typeof old.quiz === 'number') migrated.quiz = old.quiz;
      if (typeof old.bk === 'string') migrated.bk = old.bk;
      if (typeof old.msg === 'string') migrated.msg = old.msg;

      if (old.d && typeof old.d === 'object') {
        for (const [k, v] of Object.entries(old.d as Record<string, unknown>)) {
          if (v) migrated.done[k] = true;
        }
      }

      for (const h of [1, 2, 3, 4]) {
        const cv = old[`c${h}`];
        if (cv === 'yes' || cv === 'practice' || cv === 'help') {
          migrated.checkpoints[h] = cv;
        } else if (typeof cv === 'string') {
          if (cv.toLowerCase().includes('yes')) migrated.checkpoints[h] = 'yes';
          else if (cv.toLowerCase().includes('help')) migrated.checkpoints[h] = 'help';
          else if (cv.toLowerCase().includes('more')) migrated.checkpoints[h] = 'practice';
        }
        const hv = old[`h${h}`];
        if (typeof hv === 'string' && hv.trim()) {
          migrated.checkpointNotes[h] = hv;
        }
      }

      for (let i = 0; i < 6; i++) {
        const rv = Number(old[`r${i}`]);
        if (rv >= 1 && rv <= 4) migrated.rubric[i] = rv;
        const bv = old[`b${i}`];
        if (typeof bv === 'string' && bv.trim()) migrated.bookNotes[i] = bv;
      }

      return migrated;
    }
  } catch {
    // Ignore storage access errors in restricted iframes/private browsing
  }
  return base;
}

export function saveProgress(data: ProgressData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore quota/storage errors
  }
}

export function countCompletedSteps(data: ProgressData): number {
  return REQUIRED_PROGRESS_KEYS.filter((k) => Boolean(data.done[k])).length;
}
