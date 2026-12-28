import { useState } from 'react';
import { KeyRound, LogOut, ShieldCheck } from 'lucide-react';
import {
  PRIMARY_TEACHER_EMAIL,
  PRIMARY_TEACHER_USERNAME,
  changeTeacherPasswordWithCurrent,
} from '../utils/teacherAuth';

interface TeacherSecurityCardProps {
  onLogout: () => void;
  onNotify: (msg: string) => void;
}

export function TeacherSecurityCard({ onLogout, onNotify }: TeacherSecurityCardProps) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    if (newPassword.length < 6) {
      setIsError(true);
      setMessage('La nueva clave debe tener al menos 6 caracteres.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setIsError(true);
      setMessage('Las nuevas claves no coinciden.');
      return;
    }
    const res = await changeTeacherPasswordWithCurrent(currentPassword, newPassword);
    setIsError(!res.ok);
    setMessage(res.message);
    if (res.ok) {
      onNotify(`Clave de ${PRIMARY_TEACHER_USERNAME} actualizada.`);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    }
  };

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-5 dark:border-emerald-950/70 dark:bg-[#111C1A]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-teal-700 dark:text-teal-400">
          <ShieldCheck className="h-5 w-5" />
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
            Seguridad Docente ({PRIMARY_TEACHER_USERNAME})
          </h2>
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-stone-300 bg-stone-50 px-3 text-xs font-semibold text-slate-700 hover:border-rose-400 hover:text-rose-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Cerrar sesión</span>
        </button>
      </div>
      <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
        Usuario principal: <strong>{PRIMARY_TEACHER_USERNAME}</strong> · Correo vinculado:{' '}
        <strong>{PRIMARY_TEACHER_EMAIL}</strong>. Al cambiar su clave se genera una nueva clave de recuperación de 16 caracteres (guárdela en lugar seguro).
      </p>

      <form onSubmit={(e) => void handleSubmit(e)} className="mt-4 grid gap-2 sm:grid-cols-3">
        <input
          type="password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          placeholder="Clave actual"
          required
          className="min-h-[42px] rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white"
        />
        <input
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          placeholder="Nueva clave (mín. 6)"
          required
          minLength={6}
          className="min-h-[42px] rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white"
        />
        <input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="Confirmar nueva clave"
          required
          minLength={6}
          className="min-h-[42px] rounded-xl border border-stone-300 bg-stone-50 px-3 text-sm dark:border-slate-700 dark:bg-slate-900 dark:text-white"
        />
        <button
          type="submit"
          className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-4 text-xs font-semibold text-white sm:col-span-3 dark:bg-teal-500 dark:text-slate-950"
        >
          <KeyRound className="h-4 w-4" />
          <span>Cambiar clave docente</span>
        </button>
      </form>

      {message && (
        <p className={`mt-3 rounded-xl px-3 py-2 font-mono text-xs font-semibold ${isError ? 'bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-200' : 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200'}`}>
          {message}
        </p>
      )}
    </div>
  );
}
