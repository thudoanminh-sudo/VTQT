import { useMemo, useState } from 'react';
import { ArrowLeft, BookOpen, ClipboardList, ListFilter } from 'lucide-react';
import { CHAPTERS, COURSE_TERMS, ChapterId } from '../data/courseData';
import type { StudentProfile } from '../types/api';
import { FlashcardsView } from './FlashcardsView';
import { ChapterQuizView } from './ChapterQuizView';

interface ChapterViewProps {
  chapterId: ChapterId;
  initialMode: 'flashcards' | 'quiz';
  token: string | null;
  student: StudentProfile | null;
  masteredIds: Set<string>;
  starredIds: Set<string>;
  onSelectChapter: (chapterId: ChapterId) => void;
  onToggleMastered: (id: string, forceValue?: boolean) => void;
  onToggleStarred: (id: string) => void;
  onOpenRegister: () => void;
  onStudentUpdated: (profile: StudentProfile) => void;
  onGoHome: () => void;
  onGoToRanking: () => void;
}

type ChapterSubTab = 'flashcards' | 'quiz' | 'terms';

export function ChapterView({
  chapterId,
  initialMode,
  token,
  student,
  masteredIds,
  starredIds,
  onSelectChapter,
  onToggleMastered,
  onToggleStarred,
  onOpenRegister,
  onStudentUpdated,
  onGoHome,
  onGoToRanking,
}: ChapterViewProps) {
  const [subTab, setSubTab] = useState<ChapterSubTab>(initialMode);

  const chapter = useMemo(
    () => CHAPTERS.find((c) => c.id === chapterId) ?? CHAPTERS[0],
    [chapterId]
  );

  const chapterTerms = useMemo(
    () => COURSE_TERMS.filter((t) => t.chapterId === chapterId),
    [chapterId]
  );

  return (
    <div className="space-y-6">
      {/* Chapter Header & Back Navigation */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 bg-[#F7F8FC] text-[#15255C] hover:border-[#15255C] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Home
          </button>

          {/* Quick Chapter Switcher */}
          <div className="flex flex-wrap items-center gap-1.5">
            {CHAPTERS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => onSelectChapter(c.id)}
                className={`px-2.5 py-1 text-xs font-mono font-semibold rounded-md transition-colors cursor-pointer ${
                  c.id === chapterId
                    ? 'bg-[#15255C] text-white'
                    : 'bg-[#F7F8FC] text-slate-600 hover:text-[#15255C] border border-slate-200'
                }`}
              >
                Ch. {c.number}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <p className="text-xs font-mono font-semibold text-[#EA5823]">
              Chapter {chapter.number} · {chapter.slideSource}
            </p>
            <h1 className="text-xl sm:text-2xl font-bold text-[#15255C] tracking-tight">
              {chapter.title}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600">{chapter.subtitle}</p>
          </div>

          {/* Flashcards / Quiz / Terms Segmented Toggle */}
          <div className="flex items-center gap-1 p-1 bg-[#F7F8FC] border border-slate-200 rounded-lg self-start lg:self-end shrink-0">
            <button
              type="button"
              onClick={() => setSubTab('flashcards')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                subTab === 'flashcards'
                  ? 'bg-[#15255C] text-white shadow-xs'
                  : 'text-slate-600 hover:text-[#15255C]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              Flashcards ({chapterTerms.length})
            </button>
            <button
              type="button"
              onClick={() => setSubTab('quiz')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                subTab === 'quiz'
                  ? 'bg-[#EA5823] text-white shadow-xs'
                  : 'text-slate-600 hover:text-[#15255C]'
              }`}
            >
              <ClipboardList className="w-3.5 h-3.5" />
              Chapter Quiz
            </button>
            <button
              type="button"
              onClick={() => setSubTab('terms')}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                subTab === 'terms'
                  ? 'bg-white text-[#15255C] shadow-xs'
                  : 'text-slate-600 hover:text-[#15255C]'
              }`}
            >
              <ListFilter className="w-3.5 h-3.5" />
              Term List
            </button>
          </div>
        </div>
      </div>

      {/* Active Chapter Study Mode */}
      {subTab === 'flashcards' && (
        <FlashcardsView
          terms={COURSE_TERMS}
          chapterId={chapterId}
          masteredIds={masteredIds}
          starredIds={starredIds}
          onToggleMastered={onToggleMastered}
          onToggleStarred={onToggleStarred}
        />
      )}

      {subTab === 'quiz' && (
        <ChapterQuizView
          chapterId={chapterId}
          chapterNumber={chapter.number}
          token={token}
          student={student}
          onOpenRegister={onOpenRegister}
          onStudentUpdated={onStudentUpdated}
          onGoToRanking={onGoToRanking}
        />
      )}

      {subTab === 'terms' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {chapterTerms.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5 flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
                  <span>{item.subtopic}</span>
                  <span>{item.ref}</span>
                </div>
                <h3 className="text-base font-bold text-[#15255C]">{item.term}</h3>
                {item.abbr && (
                  <p className="text-xs font-mono font-semibold text-[#EA5823]">{item.abbr}</p>
                )}
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {item.definition}
                </p>
                {item.formula && (
                  <p className="px-3 py-1.5 bg-[#F7F8FC] border border-slate-200 rounded-md font-mono text-[11px] text-[#15255C]">
                    {item.formula}
                  </p>
                )}
              </div>
              <p className="text-xs text-slate-500 pt-2 border-t border-slate-100">
                <strong className="text-[#15255C]">Key point: </strong>
                {item.keyPoint}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
