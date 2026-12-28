export const PRIMARY_TEACHER_USERNAME = 'gepicado';
export const PRIMARY_TEACHER_EMAIL = 'profeluisingles@gmail.com';

const AUTH_STORAGE_KEY = 'tea_teacher_auth_v1';
const SESSION_KEY = 'tea_teacher_session_ok';

export interface TeacherAuthRecord {
  username: string;
  email: string;
  salt: string;
  passwordHash: string;
  recoveryHash: string;
  updatedAt: string;
}

function randomHex(byteLength: number): string {
  const bytes = new Uint8Array(byteLength);
  crypto.getRandomValues(bytes);
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function generateRecoveryKey(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const chunks: string[] = [];
  for (let c = 0; c < 4; c++) {
    let part = '';
    const buf = new Uint8Array(4);
    crypto.getRandomValues(buf);
    for (let i = 0; i < 4; i++) {
      part += chars[buf[i] % chars.length];
    }
    chunks.push(part);
  }
  return chunks.join('-');
}

async function sha256Hex(value: string): Promise<string> {
  const data = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function normalizeSecret(val: string): string {
  return val.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
}

export function loadTeacherAuth(): TeacherAuthRecord | null {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<TeacherAuthRecord>;
    if (!parsed.passwordHash || !parsed.salt || !parsed.recoveryHash) return null;
    return {
      username: PRIMARY_TEACHER_USERNAME,
      email: PRIMARY_TEACHER_EMAIL,
      salt: parsed.salt,
      passwordHash: parsed.passwordHash,
      recoveryHash: parsed.recoveryHash,
      updatedAt: parsed.updatedAt || new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export async function setupTeacherAccount(newPassword: string): Promise<{ record: TeacherAuthRecord; recoveryKey: string }> {
  const salt = randomHex(16);
  const recoveryKey = generateRecoveryKey();
  const passwordHash = await sha256Hex(`${salt}:${newPassword}`);
  const recoveryHash = await sha256Hex(`${salt}:${PRIMARY_TEACHER_EMAIL.toLowerCase()}:${normalizeSecret(recoveryKey)}`);
  const record: TeacherAuthRecord = {
    username: PRIMARY_TEACHER_USERNAME,
    email: PRIMARY_TEACHER_EMAIL,
    salt,
    passwordHash,
    recoveryHash,
    updatedAt: new Date().toISOString(),
  };
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(record));
  return { record, recoveryKey };
}

export async function verifyTeacherLogin(username: string, password: string): Promise<boolean> {
  const record = loadTeacherAuth();
  if (!record) return false;
  if (username.trim().toLowerCase() !== PRIMARY_TEACHER_USERNAME) return false;
  const candidate = await sha256Hex(`${record.salt}:${password}`);
  return candidate === record.passwordHash;
}

export async function changeTeacherPasswordWithCurrent(
  currentPassword: string,
  newPassword: string
): Promise<{ ok: boolean; message: string }> {
  const record = loadTeacherAuth();
  if (!record) return { ok: false, message: 'No hay cuenta docente configurada.' };
  const check = await sha256Hex(`${record.salt}:${currentPassword}`);
  if (check !== record.passwordHash) {
    return { ok: false, message: 'La clave actual no coincide.' };
  }
  const nextSalt = randomHex(16);
  const passwordHash = await sha256Hex(`${nextSalt}:${newPassword}`);
  // Keep same recovery hash? Better: generate fresh recovery hash? No, inform user to regenerate if desired.
  // Actually re-hash requires raw recovery key, so keep a separate recoverySalt OR tell user a new key is issued.
  const nextRecoveryKey = generateRecoveryKey();
  const recoveryHash = await sha256Hex(`${nextSalt}:${PRIMARY_TEACHER_EMAIL.toLowerCase()}:${normalizeSecret(nextRecoveryKey)}`);
  const updated: TeacherAuthRecord = {
    ...record,
    salt: nextSalt,
    passwordHash,
    recoveryHash,
    updatedAt: new Date().toISOString(),
  };
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(updated));
  return { ok: true, message: `Clave actualizada. Nueva clave de recuperación: ${nextRecoveryKey}` };
}

export async function resetTeacherPasswordWithRecovery(
  email: string,
  recoveryKey: string,
  newPassword: string
): Promise<{ ok: boolean; newRecoveryKey?: string; message: string }> {
  const record = loadTeacherAuth();
  if (!record) return { ok: false, message: 'No hay cuenta docente configurada.' };
  if (email.trim().toLowerCase() !== PRIMARY_TEACHER_EMAIL.toLowerCase()) {
    return { ok: false, message: `El correo debe coincidir con ${PRIMARY_TEACHER_EMAIL}.` };
  }
  const check = await sha256Hex(`${record.salt}:${PRIMARY_TEACHER_EMAIL.toLowerCase()}:${normalizeSecret(recoveryKey)}`);
  if (check !== record.recoveryHash) {
    return { ok: false, message: 'La clave de recuperación no es válida.' };
  }
  const nextSalt = randomHex(16);
  const newRecoveryKey = generateRecoveryKey();
  const passwordHash = await sha256Hex(`${nextSalt}:${newPassword}`);
  const recoveryHash = await sha256Hex(`${nextSalt}:${PRIMARY_TEACHER_EMAIL.toLowerCase()}:${normalizeSecret(newRecoveryKey)}`);
  const updated: TeacherAuthRecord = {
    ...record,
    salt: nextSalt,
    passwordHash,
    recoveryHash,
    updatedAt: new Date().toISOString(),
  };
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(updated));
  return { ok: true, newRecoveryKey, message: 'Clave restablecida correctamente.' };
}

export function isTeacherSessionActive(): boolean {
  try {
    return sessionStorage.getItem(SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

export function setTeacherSessionActive(active: boolean): void {
  try {
    if (active) sessionStorage.setItem(SESSION_KEY, '1');
    else sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // ignore storage restriction
  }
}
