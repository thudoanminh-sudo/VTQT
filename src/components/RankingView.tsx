import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, RefreshCw, Trophy, UserCheck } from 'lucide-react';
import { COURSE_META } from '../data/courseData';
import type { RankingEntry, StudentProfile } from '../types/api';

interface RankingViewProps {
  student: StudentProfile | null;
  onOpenRegister: () => void;
  onGoHome: () => void;
}

function foldSearchText(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .toLowerCase();
}

export function RankingView({ student, onOpenRegister, onGoHome }: RankingViewProps) {
  const [ranking, setRanking] = useState<RankingEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [classFilter, setClassFilter] = useState<'all' | 'FBE7.24114.1' | 'FBE7.24114.2'>('all');

  const loadRanking = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/ranking');
      const data = (await res.json()) as { ranking?: RankingEntry[]; error?: string };
      if (!res.ok || !data.ranking) {
        setError(data.error ?? 'Unable to load class ranking.');
      } else {
        setRanking(data.ranking);
      }
    } catch {
      setError('Network error while loading class ranking.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadRanking();
  }, [loadRanking]);

  const classSummary = useMemo(() => {
    const activeStudents = ranking.filter((r) => r.attemptsCount > 0);
    const totalAttempts = ranking.reduce((acc, r) => acc + r.attemptsCount, 0);
    const classAvg =
      activeStudents.length > 0
        ? activeStudents.reduce((acc, r) => acc + r.averageGrade, 0) / activeStudents.length
        : 0;
    const myRow = student ? ranking.find((r) => r.studentCode === student.studentCode) : null;
    return {
      totalStudents: ranking.length,
      totalAttempts,
      classAvg,
      myRow,
    };
  }, [ranking, student]);

  const filteredRanking = useMemo(() => {
    const q = foldSearchText(search.trim());
    return ranking.filter((r) => {
      if (classFilter !== 'all' && r.classGroup !== classFilter) return false;
      if (!q) return true;
      return foldSearchText(r.name).includes(q) || r.studentCode.toLowerCase().includes(q);
    });
  }, [ranking, search, classFilter]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onGoHome}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-200 bg-white text-[#15255C] hover:border-[#15255C] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Home &amp; Chapters
        </button>

        {!student && (
          <button
            type="button"
            onClick={onOpenRegister}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#EA5823] text-white hover:bg-[#d14917] transition-colors cursor-pointer"
          >
            <UserCheck className="w-3.5 h-3.5" />
            Sign In to Track Your Rank
          </button>
        )}
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs text-slate-500">Class Roster</p>
          <p className="text-2xl font-bold text-[#15255C] mt-1 font-mono tabular-nums">
            {classSummary.totalStudents}
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs text-slate-500">Total Quizzes Taken</p>
          <p className="text-2xl font-bold text-[#15255C] mt-1 font-mono tabular-nums">
            {classSummary.totalAttempts}
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs text-slate-500">Class Average Grade</p>
          <p className="text-2xl font-bold text-[#15255C] mt-1 font-mono tabular-nums">
            {classSummary.totalAttempts > 0 ? `${classSummary.classAvg.toFixed(2)} / 10` : '—'}
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-xs text-slate-500">Your Class Rank</p>
          <p className="text-2xl font-bold text-[#EA5823] mt-1 font-mono tabular-nums">
            {classSummary.myRow ? `#${classSummary.myRow.rank}` : '—'}
          </p>
        </div>
      </div>

      {/* Main Leaderboard Card */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#EA5823]">
              <Trophy className="w-4 h-4" aria-hidden="true" />
              <span>
                {COURSE_META.classCode} · Lecturer: {COURSE_META.lecturer}
              </span>
            </div>
            <h2 className="text-lg font-bold text-[#15255C] mt-0.5">
              Class Ranking — Quizzes Taken &amp; Average Grade
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-1 p-1 bg-[#F7F8FC] border border-slate-200 rounded-lg">
              {(['all', 'FBE7.24114.1', 'FBE7.24114.2'] as const).map((group) => (
                <button
                  key={group}
                  type="button"
                  onClick={() => setClassFilter(group)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    classFilter === group
                      ? 'bg-white text-[#15255C] shadow-xs font-semibold'
                      : 'text-slate-600 hover:text-[#15255C]'
                  }`}
                >
                  {group === 'all' ? 'All Classes' : group}
                </button>
              ))}
            </div>

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name or code..."
              aria-label="Filter ranking by student name or code"
              className="px-3 py-2 text-xs bg-[#F7F8FC] border border-slate-200 rounded-lg text-[#15255C] placeholder:text-slate-400 focus:outline-none focus:border-[#15255C] focus:bg-white"
            />
            <button
              type="button"
              onClick={loadRanking}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-white text-[#15255C] hover:border-[#15255C] transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
        </div>

        {error && (
          <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800">
            {error}
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500">
                <th className="py-3 pr-4 font-semibold">Rank</th>
                <th className="py-3 pr-4 font-semibold">Student Name</th>
                <th className="py-3 pr-4 font-semibold">Student Code</th>
                <th className="py-3 pr-4 font-semibold">Class</th>
                <th className="py-3 pr-4 font-semibold text-right">Quizzes Taken</th>
                <th className="py-3 pr-4 font-semibold text-right">Average Grade</th>
                <th className="py-3 pr-4 font-semibold text-right">Best Grade</th>
                <th className="py-3 pr-4 font-semibold text-right">Flashcards</th>
                <th className="py-3 font-semibold">Latest Quiz</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRanking.map((row) => {
                const isSelf = student?.studentCode === row.studentCode;
                return (
                  <tr
                    key={row.studentCode}
                    className={isSelf ? 'bg-[#EA5823]/8 font-medium' : 'hover:bg-[#F7F8FC]'}
                  >
                    <td className="py-3.5 pr-4 font-mono font-bold text-[#15255C] tabular-nums">
                      #{row.rank}
                    </td>
                    <td className="py-3.5 pr-4 text-[#15255C] whitespace-nowrap">
                      <span>{row.name}</span>
                      {isSelf && (
                        <span className="ml-2 text-[11px] font-mono font-semibold text-[#EA5823]">
                          (You)
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 pr-4 font-mono text-xs text-slate-600">
                      {row.studentCode}
                    </td>
                    <td className="py-3.5 pr-4 font-mono text-xs text-slate-500 whitespace-nowrap">
                      {row.classGroup}
                    </td>
                    <td className="py-3.5 pr-4 text-right font-mono font-semibold text-[#15255C] tabular-nums">
                      {row.attemptsCount}
                    </td>
                    <td className="py-3.5 pr-4 text-right font-mono font-bold text-[#EA5823] tabular-nums">
                      {row.attemptsCount > 0 ? `${row.averageGrade.toFixed(2)} / 10` : '—'}
                    </td>
                    <td className="py-3.5 pr-4 text-right font-mono text-slate-600 tabular-nums">
                      {row.bestGrade !== null ? `${row.bestGrade.toFixed(2)}` : '—'}
                    </td>
                    <td className="py-3.5 pr-4 text-right font-mono text-slate-600 tabular-nums">
                      {row.masteredCount}
                    </td>
                    <td className="py-3.5 text-xs text-slate-500">
                      {row.lastScopeLabel ? row.lastScopeLabel : 'Not attempted'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
