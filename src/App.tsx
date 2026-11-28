import { useCallback, useRef, useState } from 'react';
import { CHAPTERS, COURSE_META, COURSE_TERMS, ChapterId } from './data/courseData';
import { HomeView } from './components/HomeView';
import { ChapterView } from './components/ChapterView';
import { RankingView } from './components/RankingView';
import { StudentAuthModal } from './components/StudentAuthModal';
import type { StudentProfile } from './types/api';

type ActiveRoute =
  | { view: 'home' }
  | { view: 'ranking' }
  | { view: 'chapter'; chapterId: ChapterId; mode: 'flashcards' | 'quiz' };

const STORAGE_KEYS = {
  mastered: 'intl_transport_6ch_mastered_v2',
  starred: 'intl_transport_6ch_starred_v2',
};

function readStoredSet(key: string): Set<string> {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return new Set(parsed.filter((v): v is string => typeof v === 'string'));
    }
  } catch {
    // ignore storage read errors
  }
  return new Set();
}

function writeStoredSet(key: string, values: Set<string>): void {
  try {
    window.localStorage.setItem(key, JSON.stringify([...values]));
  } catch {
    // ignore storage write errors
  }
}

export default function App() {
  const [route, setRoute] = useState<ActiveRoute>({ view: 'home' });

  // Bearer token and student profile kept in React memory only
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [student, setStudent] = useState<StudentProfile | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const [masteredIds, setMasteredIds] = useState<Set<string>>(() =>
    readStoredSet(STORAGE_KEYS.mastered)
  );
  const [starredIds, setStarredIds] = useState<Set<string>>(() =>
    readStoredSet(STORAGE_KEYS.starred)
  );

  const syncSeqRef = useRef(0);

  const persistProgressToServer = useCallback(
    async (token: string, nextMastered: Set<string>, nextStarred: Set<string>) => {
      const seq = ++syncSeqRef.current;
      try {
        const res = await fetch('/api/students/progress', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            masteredIds: [...nextMastered],
            starredIds: [...nextStarred],
          }),
        });
        if (!res.ok) return;
        const data = (await res.json()) as { student?: StudentProfile };
        if (data.student && seq === syncSeqRef.current) {
          setStudent(data.student);
        }
      } catch {
        // Silent fallback: local cache still retains state
      }
    },
    []
  );

  const handleToggleMastered = useCallback(
    (id: string, forceValue?: boolean) => {
      setMasteredIds((prev) => {
        const next = new Set(prev);
        const shouldAdd = forceValue !== undefined ? forceValue : !next.has(id);
        if (shouldAdd) {
          next.add(id);
        } else {
          next.delete(id);
        }
        writeStoredSet(STORAGE_KEYS.mastered, next);
        if (authToken) {
          void persistProgressToServer(authToken, next, starredIds);
        }
        return next;
      });
    },
    [authToken, persistProgressToServer, starredIds]
  );

  const handleToggleStarred = useCallback(
    (id: string) => {
      setStarredIds((prev) => {
        const next = new Set(prev);
        if (next.has(id)) {
          next.delete(id);
        } else {
          next.add(id);
        }
        writeStoredSet(STORAGE_KEYS.starred, next);
        if (authToken) {
          void persistProgressToServer(authToken, masteredIds, next);
        }
        return next;
      });
    },
    [authToken, masteredIds, persistProgressToServer]
  );

  const handleAuthSuccess = (token: string, profile: StudentProfile) => {
    setAuthToken(token);

    // Load saved progress from server; merge any guest practice from current session
    const mergedMastered = new Set<string>([...profile.masteredIds, ...masteredIds]);
    const mergedStarred = new Set<string>([...profile.starredIds, ...starredIds]);

    setMasteredIds(mergedMastered);
    setStarredIds(mergedStarred);
    writeStoredSet(STORAGE_KEYS.mastered, mergedMastered);
    writeStoredSet(STORAGE_KEYS.starred, mergedStarred);
    setStudent(profile);

    if (
      mergedMastered.size !== profile.masteredIds.length ||
      mergedStarred.size !== profile.starredIds.length
    ) {
      void persistProgressToServer(token, mergedMastered, mergedStarred);
    }
  };

  const handleSignOut = () => {
    setAuthToken(null);
    setStudent(null);
  };

  const handleOpenChapter = (chapterId: ChapterId, mode: 'flashcards' | 'quiz' = 'flashcards') => {
    setRoute({ view: 'chapter', chapterId, mode });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeChapterMeta =
    route.view === 'chapter'
      ? CHAPTERS.find((c) => c.id === route.chapterId) ?? null
      : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FC] text-[#15255C]">
      {/* Top Bar: Strict 3-Zone Contract */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Single-line Brand Title */}
          <button
            type="button"
            onClick={() => setRoute({ view: 'home' })}
            className="text-lg font-bold tracking-tight text-[#15255C] whitespace-nowrap shrink-0 cursor-pointer text-left"
          >
            Intl. Transportation
          </button>

          {/* Zone 2: Single-line Primary Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            <button
              type="button"
              onClick={() => setRoute({ view: 'home' })}
              className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                route.view === 'home'
                  ? 'border-[#EA5823] text-[#15255C] font-semibold'
                  : 'border-transparent text-slate-600 hover:text-[#15255C] hover:border-slate-300'
              }`}
            >
              Home (6 Chapters)
            </button>

            {activeChapterMeta && (
              <span className="py-1.5 border-b-2 border-[#EA5823] text-[#15255C] font-semibold whitespace-nowrap shrink-0">
                Chapter {activeChapterMeta.number}
              </span>
            )}

            <button
              type="button"
              onClick={() => setRoute({ view: 'ranking' })}
              className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                route.view === 'ranking'
                  ? 'border-[#EA5823] text-[#15255C] font-semibold'
                  : 'border-transparent text-slate-600 hover:text-[#15255C] hover:border-slate-300'
              }`}
            >
              Class Ranking
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0">
            {student ? (
              <button
                type="button"
                onClick={handleSignOut}
                title="Sign out or switch student"
                className="px-4 py-2 text-xs font-semibold text-[#15255C] bg-[#F7F8FC] border border-slate-200 rounded-lg hover:border-[#15255C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {student.studentCode} · Switch
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setAuthModalOpen(true)}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#EA5823] rounded-lg hover:bg-[#d14917] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Sign In to Save
              </button>
            )}
          </div>
        </div>

        {/* Mobile Nav Bar */}
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-slate-100 px-4 py-2 flex items-center gap-4 overflow-x-auto text-xs font-medium"
        >
          <button
            type="button"
            onClick={() => setRoute({ view: 'home' })}
            className={`py-1 border-b-2 whitespace-nowrap shrink-0 cursor-pointer ${
              route.view === 'home'
                ? 'border-[#EA5823] text-[#15255C] font-semibold'
                : 'border-transparent text-slate-600'
            }`}
          >
            Home (6 Chapters)
          </button>
          {activeChapterMeta && (
            <span className="py-1 border-b-2 border-[#EA5823] text-[#15255C] font-semibold whitespace-nowrap shrink-0">
              Chapter {activeChapterMeta.number}
            </span>
          )}
          <button
            type="button"
            onClick={() => setRoute({ view: 'ranking' })}
            className={`py-1 border-b-2 whitespace-nowrap shrink-0 cursor-pointer ${
              route.view === 'ranking'
                ? 'border-[#EA5823] text-[#15255C] font-semibold'
                : 'border-transparent text-slate-600'
            }`}
          >
            Class Ranking
          </button>
        </nav>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8">
        {route.view === 'home' && (
          <HomeView
            student={student}
            masteredIds={masteredIds}
            onOpenChapter={handleOpenChapter}
            onOpenRanking={() => setRoute({ view: 'ranking' })}
            onOpenRegister={() => setAuthModalOpen(true)}
          />
        )}

        {route.view === 'chapter' && (
          <ChapterView
            key={route.chapterId}
            chapterId={route.chapterId}
            initialMode={route.mode}
            token={authToken}
            student={student}
            masteredIds={masteredIds}
            starredIds={starredIds}
            onSelectChapter={(chId) => handleOpenChapter(chId, 'flashcards')}
            onToggleMastered={handleToggleMastered}
            onToggleStarred={handleToggleStarred}
            onOpenRegister={() => setAuthModalOpen(true)}
            onStudentUpdated={setStudent}
            onGoHome={() => setRoute({ view: 'home' })}
            onGoToRanking={() => setRoute({ view: 'ranking' })}
          />
        )}

        {route.view === 'ranking' && (
          <RankingView
            student={student}
            onOpenRegister={() => setAuthModalOpen(true)}
            onGoHome={() => setRoute({ view: 'home' })}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>
            {COURSE_META.courseName} · {COURSE_META.classCode} · Lecturer: {COURSE_META.lecturer}
          </p>
          <p className="tabular-nums">
            {CHAPTERS.length} Chapters · {COURSE_TERMS.length} Flashcards · Mixed Quizzes
          </p>
        </div>
      </footer>

      <StudentAuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onSuccess={handleAuthSuccess}
      />
    </div>
  );
}
