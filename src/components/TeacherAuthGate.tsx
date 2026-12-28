import { useState } from 'react';
import { CheckCircle2, Copy, Download, KeyRound, Lock, Mail, ShieldCheck } from 'lucide-react';
import { INSTITUTION } from '../data/curriculum';
import {
  PRIMARY_TEACHER_EMAIL,
  PRIMARY_TEACHER_USERNAME,
  loadTeacherAuth,
  resetTeacherPasswordWithRecovery,
  setupTeacherAccount,
  verifyTeacherLogin,
} from '../utils/teacherAuth';

interface TeacherAuthGateProps {
  onAuthenticated: () => void;
}

export function TeacherAuthGate({ onAuthenticated }: TeacherAuthGateProps) {
  const [hasAccount, setHasAccount] = useState(() => Boolean(loadTeacherAuth()));
  const [mode, setMode] = useState<'login' | 'recover'>('login');

  const [username, setUsername] = useState(PRIMARY_TEACHER_USERNAME);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [recoverEmail, setRecoverEmail] = useState(PRIMARY_TEACHER_EMAIL);
  const [recoveryKeyInput, setRecoveryKeyInput] = useState('');
  const [issuedRecoveryKey, setIssuedRecoveryKey] = useState<string | null>(null);

  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [busy, setBusy] = useState(false);

  const downloadRecoveryTxt = (key: string) => {
    const content = [
      `${INSTITUTION.name} — ${INSTITUTION.school}`,
      `Cuenta docente principal`,
      `Usuario: ${PRIMARY_TEACHER_USERNAME}`,
      `Correo vinculado: ${PRIMARY_TEACHER_EMAIL}`,
      `Clave de recuperación (guárdela en lugar seguro): ${key}`,
      `Fecha: ${new Date().toLocaleDateString('es-CR')}`,
    ].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `clave-recuperacion-${PRIMARY_TEACHER_USERNAME}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleInitialSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (password.length < 6) {
      setError('Use una clave de al menos 6 caracteres.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Las claves no coinciden.');
      return;
    }
    setBusy(true);
    try {
      const { recoveryKey } = await setupTeacherAccount(password);
      setIssuedRecoveryKey(recoveryKey);
      setHasAccount(true);
      setPassword('');
      setConfirmPassword('');
    } finally {
      setBusy(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfo('');
    setBusy(true);
    try {
      const ok = await verifyTeacherLogin(username, password);
      if (!ok) {
        setError(`Usuario o clave incorrectos. Usuario principal: ${PRIMARY_TEACHER_USERNAME}.`);
        return;
      }
      onAuthenticated();
    } finally {
      setBusy(false);
    }
  };

  const handleRecover = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfo('');
    if (password.length < 6) {
      setError('La nueva clave debe tener al menos 6 caracteres.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Las nuevas claves no coinciden.');
      return;
    }
    setBusy(true);
    try {
      const res = await resetTeacherPasswordWithRecovery(recoverEmail, recoveryKeyInput, password);
      if (!res.ok) {
        setError(res.message);
        return;
      }
      if (res.newRecoveryKey) {
        setIssuedRecoveryKey(res.newRecoveryKey);
      }
      setInfo(res.message);
      setPassword('');
      setConfirmPassword('');
      setRecoveryKeyInput('');
      setMode('login');
    } finally {
      setBusy(false);
    }
  };

  if (issuedRecoveryKey) {
    return (
      <section className="mx-auto max-w-lg rounded-3xl border border-emerald-300 bg-white p-6 shadow-xs sm:p-8 dark:border-emerald-800 dark:bg-[#111C1A]">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h1 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white">
          Clave guardada para {PRIMARY_TEACHER_USERNAME}
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Guarde esta <strong>clave de recuperación</strong> vinculada a{' '}
          <strong>{PRIMARY_TEACHER_EMAIL}</strong>. La necesitará si olvida su contraseña en este navegador.
        </p>
        <div className="mt-4 rounded-2xl border border-teal-600/30 bg-teal-50/70 p-4 text-center font-mono text-lg font-bold tracking-wider text-teal-900 dark:border-teal-500/40 dark:bg-teal-950/40 dark:text-teal-200">
          {issuedRecoveryKey}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => void navigator.clipboard?.writeText(issuedRecoveryKey)}
            className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-stone-300 bg-stone-50 px-4 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          >
            <Copy className="h-4 w-4" />
            <span>Copiar clave</span>
          </button>
          <button
            type="button"
            onClick={() => downloadRecoveryTxt(issuedRecoveryKey)}
            className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-stone-300 bg-stone-50 px-4 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          >
            <Download className="h-4 w-4" />
            <span>Descargar .TXT</span>
          </button>
        </div>
        <button
          type="button"
          onClick={onAuthenticated}
          className="mt-4 min-h-[46px] w-full rounded-xl bg-teal-700 text-sm font-semibold text-white hover:bg-teal-800 dark:bg-teal-500 dark:text-slate-950"
        >
          Entrar al Panel Docente
        </button>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-md rounded-3xl border border-stone-200 bg-white p-6 shadow-xs sm:p-8 dark:border-emerald-950/70 dark:bg-[#111C1A]">
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-700/10 text-teal-800 dark:bg-teal-400/15 dark:text-teal-300">
        <ShieldCheck className="h-6 w-6" />
      </div>
      <p className="mt-3 text-xs font-semibold tracking-wider text-teal-700 uppercase dark:text-teal-400">
        Acceso Protegido · {INSTITUTION.school}
      </p>
      <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
        {!hasAccount
          ? `Configurar cuenta principal (${PRIMARY_TEACHER_USERNAME})`
          : mode === 'login'
          ? 'Panel Docente — Iniciar sesión'
          : 'Restablecer clave docente'}
      </h1>
      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
        Usuario principal: <strong>{PRIMARY_TEACHER_USERNAME}</strong> · Correo vinculado:{' '}
        <strong>{PRIMARY_TEACHER_EMAIL}</strong>.
      </p>

      {error && (
        <p className="mt-4 rounded-xl border border-rose-300 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-800 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-200">
          {error}
        </p>
      )}
      {info && (
        <p className="mt-4 rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200">
          {info}
        </p>
      )}

      {!hasAccount ? (
        <form onSubmit={(e) => void handleInitialSetup(e)} className="mt-5 space-y-3">
          <div className="rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-xs text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
            Cree su clave personal ahora. La clave se guarda cifrada (SHA-256) únicamente en este navegador y recibirá una clave de recuperación para <strong>{PRIMARY_TEACHER_EMAIL}</strong>.
          </div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Nueva clave docente (mín. 6 caracteres)
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </label>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Confirmar clave
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              minLength={6}
              className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </label>
          <button
            type="submit"
            disabled={busy}
            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-teal-700 text-sm font-semibold text-white hover:bg-teal-800 disabled:opacity-60 dark:bg-teal-500 dark:text-slate-950"
          >
            <KeyRound className="h-4 w-4" />
            <span>Crear cuenta {PRIMARY_TEACHER_USERNAME}</span>
          </button>
        </form>
      ) : mode === 'login' ? (
        <form onSubmit={(e) => void handleLogin(e)} className="mt-5 space-y-3">
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Usuario
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
              className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </label>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Clave docente
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
              className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </label>
          <button
            type="submit"
            disabled={busy}
            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-teal-700 text-sm font-semibold text-white hover:bg-teal-800 disabled:opacity-60 dark:bg-teal-500 dark:text-slate-950"
          >
            <Lock className="h-4 w-4" />
            <span>Ingresar al panel</span>
          </button>
          <button
            type="button"
            onClick={() => { setMode('recover'); setError(''); setInfo(''); }}
            className="w-full py-2 text-xs font-semibold text-teal-700 hover:underline dark:text-teal-400"
          >
            ¿Olvidó su clave? Restablecer con {PRIMARY_TEACHER_EMAIL}
          </button>
        </form>
      ) : (
        <form onSubmit={(e) => void handleRecover(e)} className="mt-5 space-y-3">
          <div className="rounded-xl border border-amber-300 bg-amber-50/70 px-3.5 py-2.5 text-[11px] leading-relaxed text-amber-950 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-200">
            Esta aplicación funciona sin servidor de correo. Confirme <strong>{PRIMARY_TEACHER_EMAIL}</strong> junto con su <strong>clave de recuperación de 16 caracteres</strong> para crear una contraseña nueva.
          </div>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Correo electrónico vinculado
            <input
              type="email"
              value={recoverEmail}
              onChange={(e) => setRecoverEmail(e.target.value)}
              required
              className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </label>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Clave de recuperación (XXXX-XXXX-XXXX-XXXX)
            <input
              type="text"
              value={recoveryKeyInput}
              onChange={(e) => setRecoveryKeyInput(e.target.value.toUpperCase())}
              placeholder="ABCD-1234-EFGH-5678"
              required
              className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 font-mono text-sm uppercase dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </label>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Nueva clave (mín. 6 caracteres)
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </label>
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Confirmar nueva clave
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              minLength={6}
              className="mt-1 min-h-[44px] w-full rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
          </label>
          <button
            type="submit"
            disabled={busy}
            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-teal-700 text-sm font-semibold text-white hover:bg-teal-800 disabled:opacity-60 dark:bg-teal-500 dark:text-slate-950"
          >
            <Mail className="h-4 w-4" />
            <span>Restablecer clave</span>
          </button>
          <button
            type="button"
            onClick={() => { setMode('login'); setError(''); setInfo(''); }}
            className="w-full py-2 text-xs font-semibold text-slate-600 hover:underline dark:text-slate-300"
          >
            Volver a iniciar sesión
          </button>
        </form>
      )}
    </section>
  );
}
