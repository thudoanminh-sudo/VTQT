import { ArrowRight, BookOpen, CheckCircle2, ClipboardList, Trophy, UserCheck } from 'lucide-react';
import { CHAPTERS, COURSE_META, COURSE_TERMS, ChapterId } from '../data/courseData';
import type { StudentProfile } from '../types/api';

interface HomeViewProps {
  student: StudentProfile | null;
  masteredIds: Set<string>;
  onOpenChapter: (chapterId: ChapterId, mode?: 'flashcards' | 'quiz') => void;
  onOpenRanking: () => void;
  onOpenRegister: () => void;
}

export function HomeView({
  student,
  masteredIds,
  onOpenChapter,
  onOpenRanking,
  onOpenRegister,
}: HomeViewProps) {
  const totalTerms = COURSE_TERMS.length;
  const totalMastered = masteredIds.size;

  return (
    <div className="space-y-8">
      {/* Course Identity & Progress Summary */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
              <span className="font-mono font-semibold text-[#EA5823]">
                {COURSE_META.classCode}
              </span>
              <span className="text-slate-300" aria-hidden="true">
                ·
              </span>
              <span className="font-medium text-[#15255C]">
                Lecturer: {COURSE_META.lecturer}
              </span>
              <span className="text-slate-300" aria-hidden="true">
                ·
              </span>
              <span className="text-slate-500">{COURSE_META.university}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-[#15255C] tracking-tight text-balance">
              {COURSE_META.courseName} — 6-Chapter Revision Hub
            </h1>

            <p className="text-sm text-slate-600 leading-relaxed">
              Select any chapter below to revise key definitions with Flashcards or test yourself
              with a graded Chapter Quiz (Multiple Choice, Matching &amp; Fill-in-the-Blank).
            </p>
          </div>

          <div className="shrink-0">
            {!student && (
              <button
                type="button"
                onClick={onOpenRegister}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg bg-[#EA5823] text-white hover:bg-[#d14917] transition-colors cursor-pointer whitespace-nowrap"
              >
                <UserCheck className="w-4 h-4" />
                Sign In to Save Progress
              </button>
            )}
          </div>
        </div>

        {/* 4 Saved Progress Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-2 border-t border-slate-100">
          <div className="bg-[#F7F8FC] border border-slate-200/80 rounded-xl p-4">
            <p className="text-xs text-slate-500">Student Status</p>
            <p className="text-sm font-bold text-[#15255C] mt-1.5 truncate">
              {student ? `${student.name} (${student.studentCode})` : 'Guest Session'}
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              {student ? `${student.classGroup} · Saved on server` : 'Sign in to sync across devices'}
            </p>
          </div>

          <div className="bg-[#F7F8FC] border border-slate-200/80 rounded-xl p-4">
            <p className="text-xs text-slate-500">Quizzes Taken</p>
            <p className="text-2xl font-bold text-[#15255C] mt-1 font-mono tabular-nums">
              {student ? student.stats.attemptsCount : '—'}
            </p>
          </div>

          <div className="bg-[#F7F8FC] border border-slate-200/80 rounded-xl p-4">
            <p className="text-xs text-slate-500">Average Grade</p>
            <p className="text-2xl font-bold text-[#EA5823] mt-1 font-mono tabular-nums">
              {student && student.stats.attemptsCount > 0
                ? `${student.stats.averageGrade.toFixed(2)} / 10`
                : '—'}
            </p>
          </div>

          <div className="bg-[#F7F8FC] border border-slate-200/80 rounded-xl p-4">
            <p className="text-xs text-slate-500">Flashcards Mastered</p>
            <p className="text-2xl font-bold text-[#15255C] mt-1 font-mono tabular-nums">
              {totalMastered}{' '}
              <span className="text-sm font-normal text-slate-400">/ {totalTerms}</span>
            </p>
          </div>
        </div>
      </section>

      {/* 6 Chapters Navigation Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-bold text-[#15255C]">Course Chapters (1–6)</h2>
          <span className="text-xs font-mono text-slate-500">
            Click a chapter for Flashcards + Quiz
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {CHAPTERS.map((ch) => {
            const chapterTerms = COURSE_TERMS.filter((t) => t.chapterId === ch.id);
            const chapterMastered = chapterTerms.filter((t) => masteredIds.has(t.id)).length;
            const chapterAttempts = student
              ? student.attempts.filter((a) => a.chapterId === ch.id)
              : [];
            const bestGrade =
              chapterAttempts.length > 0
                ? Math.max(...chapterAttempts.map((a) => a.grade10))
                : null;
            const progressPct =
              chapterTerms.length > 0
                ? Math.round((chapterMastered / chapterTerms.length) * 100)
                : 0;

            return (
              <div
                key={ch.id}
                className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-5 hover:border-[#15255C] transition-colors"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono">
                    <span className="font-semibold text-[#EA5823]">Chapter {ch.number}</span>
                    {bestGrade !== null ? (
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold tabular-nums">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Best {bestGrade.toFixed(2)}/10
                      </span>
                    ) : (
                      <span className="text-slate-400">{chapterTerms.length} flashcards</span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenChapter(ch.id, 'flashcards')}
                    className="text-left group cursor-pointer"
                  >
                    <h3 className="text-base font-bold text-[#15255C] group-hover:text-[#EA5823] transition-colors leading-snug">
                      {ch.title}
                    </h3>
                  </button>

                  <p className="text-xs text-slate-500 leading-relaxed">{ch.subtitle}</p>
                </div>

                <div className="space-y-3 pt-3 border-t border-slate-100">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 tabular-nums">
                      <span>Flashcard mastery</span>
                      <span>
                        {chapterMastered}/{chapterTerms.length} ({progressPct}%)
                      </span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#15255C] rounded-full transition-all duration-300"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenChapter(ch.id, 'flashcards')}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-200 bg-[#F7F8FC] text-[#15255C] hover:border-[#15255C] hover:bg-white transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      Flashcards
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenChapter(ch.id, 'quiz')}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-[#15255C] text-white hover:bg-[#1e347c] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <ClipboardList className="w-3.5 h-3.5" />
                      Take Quiz
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Class Ranking CTA Card */}
      <section className="bg-[#15255C] text-white rounded-xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#F26B3A]">
            <Trophy className="w-4 h-4" />
            <span>Class Leaderboard · FBE7.24114.1 &amp; FBE7.24114.2</span>
          </div>
          <h2 className="text-xl font-bold tracking-tight">
            Class Ranking — Quizzes Taken &amp; Average Grade
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
            Compare your number of completed quizzes, average grade (/10), and flashcard mastery
            with all classmates in {COURSE_META.classCode}.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenRanking}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold rounded-lg bg-[#EA5823] text-white hover:bg-[#d14917] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>Open Class Ranking</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>
    </div>
  );
}
