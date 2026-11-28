import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  Link2,
  RotateCcw,
  Trophy,
  UserCheck,
  XCircle,
} from 'lucide-react';
import type { ChapterId } from '../data/courseData';
import type {
  ClientFillItem,
  ClientMatchingItem,
  ClientMcqItem,
  ClientQuizItem,
  GradedReviewItem,
  QuizAttempt,
  StudentProfile,
} from '../types/api';

interface ChapterQuizViewProps {
  chapterId: ChapterId;
  chapterNumber: number;
  token: string | null;
  student: StudentProfile | null;
  onOpenRegister: () => void;
  onStudentUpdated: (profile: StudentProfile) => void;
  onGoToRanking: () => void;
}

const MATCH_BADGES = ['A', 'B', 'C', 'D'];

export function ChapterQuizView({
  chapterId,
  chapterNumber,
  token,
  student,
  onOpenRegister,
  onStudentUpdated,
  onGoToRanking,
}: ChapterQuizViewProps) {
  const [items, setItems] = useState<ClientQuizItem[]>([]);
  const [scopeLabel, setScopeLabel] = useState<string>(`Chapter ${chapterNumber} Quiz`);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Answers state
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [matchingAnswers, setMatchingAnswers] = useState<Record<string, Record<string, string>>>(
    {}
  );
  const [activeLeftSelection, setActiveLeftSelection] = useState<Record<string, string | null>>({});
  const [fillAnswers, setFillAnswers] = useState<Record<string, string>>({});

  // Submission & review state
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [lastAttempt, setLastAttempt] = useState<QuizAttempt | null>(null);
  const [review, setReview] = useState<GradedReviewItem[] | null>(null);

  const loadQuiz = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    setSubmitError(null);
    setLastAttempt(null);
    setReview(null);
    setMcqAnswers({});
    setMatchingAnswers({});
    setActiveLeftSelection({});
    setFillAnswers({});

    try {
      const res = await fetch(`/api/quizzes/${chapterId}/questions`);
      const data = (await res.json()) as {
        scopeLabel?: string;
        items?: ClientQuizItem[];
        error?: string;
      };
      if (!res.ok || !data.items) {
        setLoadError(data.error ?? 'Unable to load chapter quiz.');
      } else {
        setItems(data.items);
        if (data.scopeLabel) setScopeLabel(data.scopeLabel);
      }
    } catch {
      setLoadError('Network error while loading chapter quiz.');
    } finally {
      setLoading(false);
    }
  }, [chapterId]);

  useEffect(() => {
    loadQuiz();
  }, [loadQuiz]);

  const mcqItems = useMemo(
    () => items.filter((item): item is ClientMcqItem => item.type === 'mcq'),
    [items]
  );
  const matchingItems = useMemo(
    () => items.filter((item): item is ClientMatchingItem => item.type === 'matching'),
    [items]
  );
  const fillItems = useMemo(
    () => items.filter((item): item is ClientFillItem => item.type === 'fill'),
    [items]
  );

  const totalPointsCount = useMemo(() => {
    return (
      mcqItems.length +
      matchingItems.reduce((sum, m) => sum + m.leftItems.length, 0) +
      fillItems.length
    );
  }, [mcqItems, matchingItems, fillItems]);

  const completedUnits = useMemo(() => {
    const mcqDone = mcqItems.filter((q) => mcqAnswers[q.id] !== undefined).length;
    const matchDone = matchingItems.reduce((sum, m) => {
      const map = matchingAnswers[m.id] ?? {};
      return sum + Object.keys(map).length;
    }, 0);
    const fillDone = fillItems.filter((f) => (fillAnswers[f.id] ?? '').trim().length > 0).length;
    return mcqDone + matchDone + fillDone;
  }, [mcqItems, mcqAnswers, matchingItems, matchingAnswers, fillItems, fillAnswers]);

  const handlePairRight = (matchingId: string, rightId: string) => {
    const selectedLeft = activeLeftSelection[matchingId];
    if (!selectedLeft) return;

    setMatchingAnswers((prev) => {
      const currentMap = { ...(prev[matchingId] ?? {}) };
      // Ensure 1-to-1 pairing: remove rightId if previously assigned to another left item
      for (const [k, v] of Object.entries(currentMap)) {
        if (v === rightId) {
          delete currentMap[k];
        }
      }
      currentMap[selectedLeft] = rightId;
      return { ...prev, [matchingId]: currentMap };
    });

    // Advance active selection to next unpaired left item if available
    const block = matchingItems.find((m) => m.id === matchingId);
    if (block) {
      const updatedMap = { ...(matchingAnswers[matchingId] ?? {}), [selectedLeft]: rightId };
      const nextUnpaired = block.leftItems.find(
        (l) => l.id !== selectedLeft && !updatedMap[l.id]
      );
      setActiveLeftSelection((prev) => ({
        ...prev,
        [matchingId]: nextUnpaired ? nextUnpaired.id : null,
      }));
    } else {
      setActiveLeftSelection((prev) => ({ ...prev, [matchingId]: null }));
    }
  };

  const handleClearMatching = (matchingId: string) => {
    setMatchingAnswers((prev) => ({ ...prev, [matchingId]: {} }));
    const block = matchingItems.find((m) => m.id === matchingId);
    setActiveLeftSelection((prev) => ({
      ...prev,
      [matchingId]: block?.leftItems[0]?.id ?? null,
    }));
  };

  const handleSubmitQuiz = async () => {
    if (!token || !student) {
      onOpenRegister();
      return;
    }

    setSubmitting(true);
    setSubmitError(null);

    const answersPayload: Record<string, unknown> = {};
    for (const q of mcqItems) {
      if (mcqAnswers[q.id] !== undefined) {
        answersPayload[q.id] = mcqAnswers[q.id];
      }
    }
    for (const m of matchingItems) {
      answersPayload[m.id] = matchingAnswers[m.id] ?? {};
    }
    for (const f of fillItems) {
      answersPayload[f.id] = fillAnswers[f.id] ?? '';
    }

    try {
      const res = await fetch('/api/quizzes/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          chapterId,
          itemIds: items.map((i) => i.id),
          answers: answersPayload,
        }),
      });

      const data = (await res.json()) as {
        attempt?: QuizAttempt;
        review?: GradedReviewItem[];
        student?: StudentProfile;
        error?: string;
      };

      if (!res.ok || !data.attempt || !data.review || !data.student) {
        setSubmitError(data.error ?? 'Could not grade quiz. Please try again.');
        setSubmitting(false);
        return;
      }

      setLastAttempt(data.attempt);
      setReview(data.review);
      onStudentUpdated(data.student);
      setSubmitting(false);
    } catch {
      setSubmitError('Network error while submitting quiz.');
      setSubmitting(false);
    }
  };

  const chapterAttempts = useMemo(
    () => (student ? student.attempts.filter((a) => a.chapterId === chapterId) : []),
    [student, chapterId]
  );

  return (
    <div className="space-y-6">
      {/* Quiz Status Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-mono text-[#EA5823]">{scopeLabel}</p>
          <h3 className="text-lg font-bold text-[#15255C]">
            Mixed Assessment: Multiple Choice, Matching &amp; Fill-in-the-Blank
          </h3>
          <p className="text-xs text-slate-500">
            Graded on a 10-point scale ({totalPointsCount} total points). Take this quiz as many
            times as you like—every attempt counts toward your Class Ranking average.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {chapterAttempts.length > 0 && (
            <div className="px-3.5 py-2 rounded-lg bg-[#F7F8FC] border border-slate-200 text-xs">
              <span className="text-slate-500">Ch. {chapterNumber} Best: </span>
              <span className="font-mono font-bold text-[#15255C] tabular-nums">
                {Math.max(...chapterAttempts.map((a) => a.grade10)).toFixed(2)} / 10
              </span>
              <span className="mx-1.5 text-slate-300">·</span>
              <span className="text-slate-500 tabular-nums">
                {chapterAttempts.length} {chapterAttempts.length === 1 ? 'try' : 'tries'}
              </span>
            </div>
          )}

          {!student && (
            <button
              type="button"
              onClick={onOpenRegister}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#15255C] text-white hover:bg-[#1e347c] transition-colors cursor-pointer whitespace-nowrap"
            >
              <UserCheck className="w-3.5 h-3.5" />
              Sign In to Save Grade
            </button>
          )}
        </div>
      </div>

      {loadError && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-center justify-between gap-3">
          <span>{loadError}</span>
          <button
            type="button"
            onClick={loadQuiz}
            className="px-3 py-1.5 font-semibold bg-white border border-rose-200 rounded-lg cursor-pointer"
          >
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center text-sm text-slate-500">
          Loading Chapter {chapterNumber} quiz...
        </div>
      ) : review && lastAttempt ? (
        /* ==================== GRADED REVIEW STATE ==================== */
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#EA5823]">
                <ClipboardCheck className="w-4 h-4" />
                <span>Quiz Graded &amp; Saved</span>
              </div>
              <h3 className="text-2xl font-bold text-[#15255C] tabular-nums">
                Score: {lastAttempt.grade10.toFixed(2)} / 10
              </h3>
              <p className="text-sm text-slate-600 tabular-nums">
                You earned {lastAttempt.earnedPoints} out of {lastAttempt.totalPoints} points (
                {lastAttempt.percentage}%).
                {student && (
                  <>
                    {' '}
                    Updated overall average:{' '}
                    <strong className="text-[#15255C]">
                      {student.stats.averageGrade.toFixed(2)} / 10
                    </strong>{' '}
                    across {student.stats.attemptsCount}{' '}
                    {student.stats.attemptsCount === 1 ? 'quiz' : 'quizzes'}.
                  </>
                )}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={loadQuiz}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-lg bg-[#EA5823] text-white hover:bg-[#d14917] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Retake Chapter {chapterNumber} Quiz
              </button>
              <button
                type="button"
                onClick={onGoToRanking}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-lg border border-[#15255C] bg-white text-[#15255C] hover:bg-[#15255C] hover:text-white transition-colors cursor-pointer"
              >
                <Trophy className="w-3.5 h-3.5" />
                View Class Ranking
              </button>
            </div>
          </div>

          {/* Itemized Review List */}
          <div className="space-y-4">
            {review.map((r, idx) => (
              <div
                key={r.id}
                className={`bg-white border rounded-xl p-5 sm:p-6 space-y-3 ${
                  r.isCorrect ? 'border-emerald-200' : 'border-rose-200'
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-mono text-slate-500">
                    Item {idx + 1} · {r.ref} ·{' '}
                    {r.type === 'mcq'
                      ? 'Multiple Choice'
                      : r.type === 'matching'
                        ? 'Matching'
                        : 'Fill in the Blank'}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold font-mono tabular-nums ${
                      r.isCorrect ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {r.isCorrect ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <XCircle className="w-4 h-4" />
                    )}
                    {r.earnedPoints} / {r.maxPoints} pts
                  </span>
                </div>

                {r.type === 'mcq' && (
                  <>
                    <p className="text-sm font-semibold text-[#15255C]">{r.question}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {r.options.map((opt, optIdx) => {
                        const isCorrectOpt = optIdx === r.correctIndex;
                        const isSelectedOpt = optIdx === r.selectedIndex;
                        return (
                          <div
                            key={optIdx}
                            className={`px-3 py-2 rounded-lg border ${
                              isCorrectOpt
                                ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-medium'
                                : isSelectedOpt
                                  ? 'bg-rose-50 border-rose-300 text-rose-900'
                                  : 'bg-[#F7F8FC] border-slate-200 text-slate-600'
                            }`}
                          >
                            {opt}
                          </div>
                        );
                      })}
                    </div>
                  </>
                )}

                {r.type === 'matching' && (
                  <>
                    <p className="text-sm font-semibold text-[#15255C]">{r.prompt}</p>
                    <div className="space-y-2 text-xs">
                      {r.pairResults.map((pr) => (
                        <div
                          key={pr.leftId}
                          className={`p-3 rounded-lg border flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                            pr.isCorrect
                              ? 'bg-emerald-50/70 border-emerald-200'
                              : 'bg-rose-50/70 border-rose-200'
                          }`}
                        >
                          <div className="font-semibold text-[#15255C]">{pr.leftText}</div>
                          <div className="text-slate-700 space-y-0.5 sm:text-right">
                            <p>
                              <span className="font-medium">Your match: </span>
                              {pr.chosenRightText ?? 'Not paired'}
                            </p>
                            {!pr.isCorrect && (
                              <p className="text-emerald-800 font-medium">
                                Correct: {pr.correctRightText}
                              </p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {r.type === 'fill' && (
                  <>
                    <p className="text-sm text-[#15255C] leading-relaxed">
                      {r.promptBefore}{' '}
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded font-mono font-semibold text-xs border ${
                          r.isCorrect
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                            : 'bg-rose-50 border-rose-300 text-rose-800'
                        }`}
                      >
                        {r.submittedText || 'blank'}
                      </span>{' '}
                      {r.promptAfter}
                    </p>
                    {!r.isCorrect && (
                      <p className="text-xs text-emerald-800 font-medium">
                        Accepted answer: <span className="font-mono">{r.displayAnswer}</span>
                      </p>
                    )}
                  </>
                )}

                <p className="text-xs text-slate-600 pt-1 border-t border-slate-100">
                  <span className="font-semibold text-[#15255C]">Explanation: </span>
                  {r.explanation}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* ==================== ACTIVE QUIZ FORM ==================== */
        <div className="space-y-8">
          {/* PART 1: MULTIPLE CHOICE */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-[#15255C] uppercase tracking-wide">
                Part 1 · Multiple Choice ({mcqItems.length} pts)
              </h4>
              <span className="text-xs font-mono text-slate-500 tabular-nums">
                {mcqItems.filter((q) => mcqAnswers[q.id] !== undefined).length} / {mcqItems.length}{' '}
                answered
              </span>
            </div>

            {mcqItems.map((q, idx) => (
              <div
                key={q.id}
                className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500 font-mono">
                  <span>
                    Question {idx + 1} · {q.ref}
                  </span>
                </div>
                <p className="text-base font-semibold text-[#15255C] leading-snug">{q.question}</p>
                <div className="grid grid-cols-1 gap-2.5">
                  {q.options.map((opt, optIdx) => {
                    const selected = mcqAnswers[q.id] === optIdx;
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => setMcqAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                        className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors cursor-pointer flex items-start gap-3 ${
                          selected
                            ? 'bg-[#15255C] text-white border-[#15255C]'
                            : 'bg-[#F7F8FC] text-[#15255C] border-slate-200 hover:border-[#15255C]'
                        }`}
                      >
                        <span
                          className={`font-mono text-xs font-bold mt-0.5 shrink-0 ${
                            selected ? 'text-[#F26B3A]' : 'text-slate-400'
                          }`}
                        >
                          {String.fromCharCode(65 + optIdx)}.
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </section>

          {/* PART 2: TERM & CONCEPT MATCHING */}
          {matchingItems.map((m) => {
            const pairMap = matchingAnswers[m.id] ?? {};
            const activeLeft = activeLeftSelection[m.id] ?? m.leftItems[0]?.id ?? null;

            return (
              <section
                key={m.id}
                className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h4 className="text-sm font-bold text-[#15255C] uppercase tracking-wide">
                      Part 2 · Term Matching ({m.leftItems.length} pts)
                    </h4>
                    <p className="text-sm text-slate-600 mt-1">{m.prompt}</p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Click a term on the left, then click its matching description on the right.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleClearMatching(m.id)}
                    className="self-start px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 text-slate-600 hover:border-[#15255C] hover:text-[#15255C] cursor-pointer whitespace-nowrap"
                  >
                    Reset Pairs
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                  {/* Left column */}
                  <div className="space-y-2.5">
                    {m.leftItems.map((left, idx) => {
                      const badge = MATCH_BADGES[idx] ?? String(idx + 1);
                      const isActive = activeLeft === left.id;
                      const isPaired = Boolean(pairMap[left.id]);
                      return (
                        <button
                          key={left.id}
                          type="button"
                          onClick={() =>
                            setActiveLeftSelection((prev) => ({ ...prev, [m.id]: left.id }))
                          }
                          className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                            isActive
                              ? 'bg-[#15255C] text-white border-[#15255C]'
                              : isPaired
                                ? 'bg-emerald-50 text-[#15255C] border-emerald-300'
                                : 'bg-[#F7F8FC] text-[#15255C] border-slate-200 hover:border-[#15255C]'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className={`w-6 h-6 rounded-md font-mono text-xs font-bold flex items-center justify-center shrink-0 ${
                                isActive
                                  ? 'bg-[#EA5823] text-white'
                                  : isPaired
                                    ? 'bg-emerald-600 text-white'
                                    : 'bg-white border border-slate-200 text-[#15255C]'
                              }`}
                            >
                              {badge}
                            </span>
                            <span className="font-semibold">{left.text}</span>
                          </div>
                          {isPaired && (
                            <Link2
                              className={`w-4 h-4 shrink-0 ${
                                isActive ? 'text-white' : 'text-emerald-700'
                              }`}
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Right column */}
                  <div className="space-y-2.5">
                    {m.rightItems.map((right) => {
                      const pairedLeftEntry = Object.entries(pairMap).find(
                        ([, rId]) => rId === right.id
                      );
                      const pairedLeftId = pairedLeftEntry?.[0] ?? null;
                      const pairedLeftIdx = pairedLeftId
                        ? m.leftItems.findIndex((l) => l.id === pairedLeftId)
                        : -1;
                      const pairedBadge =
                        pairedLeftIdx >= 0 ? (MATCH_BADGES[pairedLeftIdx] ?? String(pairedLeftIdx + 1)) : null;

                      return (
                        <button
                          key={right.id}
                          type="button"
                          onClick={() => handlePairRight(m.id, right.id)}
                          disabled={!activeLeft}
                          className={`w-full text-left px-4 py-3 rounded-lg border text-xs sm:text-sm transition-colors flex items-center justify-between gap-3 ${
                            pairedBadge
                              ? 'bg-emerald-50 text-[#15255C] border-emerald-300 cursor-pointer'
                              : activeLeft
                                ? 'bg-white text-slate-700 border-slate-200 hover:border-[#EA5823] cursor-pointer'
                                : 'bg-[#F7F8FC] text-slate-500 border-slate-200 cursor-default'
                          }`}
                        >
                          <span>{right.text}</span>
                          {pairedBadge && (
                            <span className="px-2 py-0.5 rounded bg-emerald-600 text-white font-mono text-xs font-bold shrink-0">
                              {pairedBadge}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </section>
            );
          })}

          {/* PART 3: FILL IN THE BLANK */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-[#15255C] uppercase tracking-wide">
                Part 3 · Fill in the Blank ({fillItems.length} pts)
              </h4>
              <span className="text-xs font-mono text-slate-500 tabular-nums">
                {fillItems.filter((f) => (fillAnswers[f.id] ?? '').trim().length > 0).length} /{' '}
                {fillItems.length} filled
              </span>
            </div>

            {fillItems.map((f, idx) => (
              <div
                key={f.id}
                className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-3"
              >
                <div className="text-xs font-mono text-slate-500">
                  Blank {idx + 1} · {f.ref}
                </div>
                <div className="text-sm sm:text-base text-[#15255C] leading-relaxed flex flex-wrap items-center gap-2">
                  <span>{f.promptBefore}</span>
                  <input
                    type="text"
                    value={fillAnswers[f.id] ?? ''}
                    onChange={(e) =>
                      setFillAnswers((prev) => ({ ...prev, [f.id]: e.target.value }))
                    }
                    placeholder={f.placeholder}
                    aria-label={`Fill in the blank ${idx + 1}`}
                    className="min-w-[150px] max-w-[240px] px-3 py-1.5 text-sm font-mono bg-[#F7F8FC] border-b-2 border-[#15255C] rounded-t-md text-[#15255C] placeholder:text-slate-400 focus:outline-none focus:border-[#EA5823] focus:bg-white"
                  />
                  <span>{f.promptAfter}</span>
                </div>
              </div>
            ))}
          </section>

          {submitError && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800">
              {submitError}
            </div>
          )}

          {/* Submit Footer */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs text-slate-600 tabular-nums">
              Progress: <strong className="text-[#15255C]">{completedUnits}</strong> of{' '}
              {totalPointsCount} quiz items completed.
              {!student && (
                <span className="block sm:inline sm:ml-2 text-[#EA5823] font-medium">
                  Sign in with Name &amp; Student Code to save your grade.
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={handleSubmitQuiz}
              disabled={submitting}
              className="px-6 py-3 text-xs font-semibold rounded-lg bg-[#EA5823] text-white hover:bg-[#d14917] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {submitting
                ? 'Grading Quiz...'
                : student
                  ? 'Submit & Grade Quiz'
                  : 'Sign In & Submit Quiz'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
