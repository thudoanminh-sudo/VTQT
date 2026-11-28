import { FormEvent, useState } from 'react';
import { UserCheck, X } from 'lucide-react';
import type { StudentProfile } from '../types/api';

interface StudentAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (token: string, student: StudentProfile, isNew: boolean) => void;
}

export function StudentAuthModal({ isOpen, onClose, onSuccess }: StudentAuthModalProps) {
  const [name, setName] = useState('');
  const [studentCode, setStudentCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch('/api/students/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, studentCode }),
      });
      const data = (await res.json()) as {
        error?: string;
        token?: string;
        student?: StudentProfile;
        isNew?: boolean;
      };

      if (!res.ok || !data.token || !data.student) {
        setError(data.error ?? 'Could not sign in. Please verify your full name and student code.');
        setSubmitting(false);
        return;
      }

      onSuccess(data.token, data.student, Boolean(data.isNew));
      setName('');
      setStudentCode('');
      setSubmitting(false);
      onClose();
    } catch {
      setError('Network error while connecting to class server.');
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#15255C]/45 backdrop-blur-[1px] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="student-register-title"
    >
      <div className="bg-white border border-slate-200 rounded-xl w-full max-w-md p-6 sm:p-7 space-y-5 shadow-lg">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-[#EA5823]">
              <UserCheck className="w-4 h-4" aria-hidden="true" />
              <span>Vận tải quốc tế (TA)-2-2-26(N08)</span>
            </div>
            <h2 id="student-register-title" className="text-xl font-bold text-[#15255C]">
              Sign In with Name &amp; Student Code
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              Enter your full name (Vietnamese diacritics optional) and student code to save your
              flashcard mastery, record chapter quiz grades, and join the class ranking.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sign-in modal"
            className="p-1.5 rounded-lg text-slate-400 hover:text-[#15255C] hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="reg-name" className="block text-xs font-semibold text-[#15255C]">
              Full Name
            </label>
            <input
              id="reg-name"
              type="text"
              required
              minLength={2}
              maxLength={80}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Dương Minh Anh"
              className="w-full px-3.5 py-2.5 text-sm bg-[#F7F8FC] border border-slate-200 rounded-lg text-[#15255C] placeholder:text-slate-400 focus:outline-none focus:border-[#15255C] focus:bg-white"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="reg-code" className="block text-xs font-semibold text-[#15255C]">
              Student Code
            </label>
            <input
              id="reg-code"
              type="text"
              required
              minLength={3}
              maxLength={24}
              value={studentCode}
              onChange={(e) => setStudentCode(e.target.value)}
              placeholder="e.g. 24103794"
              className="w-full px-3.5 py-2.5 text-sm font-mono uppercase bg-[#F7F8FC] border border-slate-200 rounded-lg text-[#15255C] placeholder:text-slate-400 focus:outline-none focus:border-[#15255C] focus:bg-white"
            />
            <p className="text-[11px] text-slate-400">
              All 40 students in the class list are pre-loaded; new codes also work immediately.
            </p>
          </div>

          {error && (
            <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800">
              {error}
            </div>
          )}

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-xs font-medium rounded-lg border border-slate-200 text-slate-600 hover:border-slate-300 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2.5 text-xs font-semibold rounded-lg bg-[#EA5823] text-white hover:bg-[#d14917] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {submitting ? 'Signing In...' : 'Save & Continue'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
