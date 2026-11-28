import { useEffect, useMemo, useState, useCallback } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Shuffle,
  Repeat,
  Eye,
} from 'lucide-react';
import { ChapterId, CHAPTERS, TermItem } from '../data/courseData';

interface FlashcardsViewProps {
  terms: TermItem[];
  chapterId: ChapterId;
  masteredIds: Set<string>;
  starredIds: Set<string>;
  onToggleMastered: (id: string, forceValue?: boolean) => void;
  onToggleStarred: (id: string) => void;
}

type DeckMode = 'all' | 'unmastered' | 'starred';

export function FlashcardsView({
  terms,
  chapterId,
  masteredIds,
  starredIds,
  onToggleMastered,
  onToggleStarred,
}: FlashcardsViewProps) {
  const [deckMode, setDeckMode] = useState<DeckMode>('all');
  const [reversePrompt, setReversePrompt] = useState(false);
  const [shuffledOrder, setShuffledOrder] = useState<string[] | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    setDeckMode('all');
    setShuffledOrder(null);
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [chapterId]);

  const chapterMeta = useMemo(
    () => CHAPTERS.find((c) => c.id === chapterId) ?? CHAPTERS[0],
    [chapterId]
  );

  const chapterTerms = useMemo(
    () => terms.filter((t) => t.chapterId === chapterId),
    [terms, chapterId]
  );

  const chapterMasteredCount = useMemo(
    () => chapterTerms.filter((t) => masteredIds.has(t.id)).length,
    [chapterTerms, masteredIds]
  );

  const chapterStarredCount = useMemo(
    () => chapterTerms.filter((t) => starredIds.has(t.id)).length,
    [chapterTerms, starredIds]
  );

  const baseDeck = useMemo(() => {
    return chapterTerms.filter((t) => {
      if (deckMode === 'unmastered' && masteredIds.has(t.id)) return false;
      if (deckMode === 'starred' && !starredIds.has(t.id)) return false;
      return true;
    });
  }, [chapterTerms, deckMode, masteredIds, starredIds]);

  const deck = useMemo(() => {
    if (!shuffledOrder) return baseDeck;
    const map = new Map(baseDeck.map((t) => [t.id, t]));
    const ordered: TermItem[] = [];
    for (const id of shuffledOrder) {
      const found = map.get(id);
      if (found) ordered.push(found);
    }
    for (const t of baseDeck) {
      if (!shuffledOrder.includes(t.id)) ordered.push(t);
    }
    return ordered;
  }, [baseDeck, shuffledOrder]);

  const safeIndex = deck.length > 0 ? Math.min(currentIndex, deck.length - 1) : 0;
  const currentCard = deck[safeIndex];

  const handleNext = useCallback(() => {
    if (deck.length <= 1) return;
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % deck.length);
  }, [deck.length]);

  const handlePrev = useCallback(() => {
    if (deck.length <= 1) return;
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + deck.length) % deck.length);
  }, [deck.length]);

  const handleShuffle = () => {
    const ids = [...baseDeck.map((t) => t.id)];
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setShuffledOrder(ids);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleResetOrder = () => {
    setShuffledOrder(null);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleGrade = useCallback(
    (gotIt: boolean) => {
      if (!currentCard) return;
      onToggleMastered(currentCard.id, gotIt);
      setIsFlipped(false);
      if (deck.length > 1) {
        setCurrentIndex((prev) => (prev + 1) % deck.length);
      }
    },
    [currentCard, deck.length, onToggleMastered]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped((f) => !f);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === '1' && isFlipped) {
        e.preventDefault();
        handleGrade(false);
      } else if (e.key === '2' && isFlipped) {
        e.preventDefault();
        handleGrade(true);
      } else if ((e.key === 's' || e.key === 'S') && currentCard) {
        e.preventDefault();
        onToggleStarred(currentCard.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentCard, handleGrade, handleNext, handlePrev, isFlipped, onToggleStarred]);

  return (
    <div className="space-y-6">
      {/* Deck Controls & Chapter Mastery Summary */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F7F8FC] rounded-lg border border-slate-200/80">
          {(
            [
              { id: 'all', label: `All Cards (${chapterTerms.length})` },
              {
                id: 'unmastered',
                label: `To Review (${Math.max(0, chapterTerms.length - chapterMasteredCount)})`,
              },
              { id: 'starred', label: `Starred (${chapterStarredCount})` },
            ] as const
          ).map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => {
                setDeckMode(mode.id);
                setCurrentIndex(0);
                setIsFlipped(false);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                deckMode === mode.id
                  ? 'bg-white text-[#15255C] shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-[#15255C]'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-xs font-mono text-slate-500 mr-1 tabular-nums">
            Mastered: <strong className="text-[#15255C]">{chapterMasteredCount}</strong> /{' '}
            {chapterTerms.length}
          </span>

          <button
            type="button"
            onClick={() => {
              setReversePrompt((r) => !r);
              setIsFlipped(false);
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              reversePrompt
                ? 'bg-[#15255C] text-white border-[#15255C]'
                : 'bg-white text-slate-700 border-slate-200 hover:border-[#15255C]'
            }`}
          >
            <Repeat className="w-3.5 h-3.5" aria-hidden="true" />
            {reversePrompt ? 'Prompt: Definition → Term' : 'Prompt: Term → Definition'}
          </button>

          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:border-[#15255C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
            Shuffle
          </button>

          {shuffledOrder && (
            <button
              type="button"
              onClick={handleResetOrder}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-[#15255C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Order
            </button>
          )}
        </div>
      </div>

      {/* Empty Deck State */}
      {!currentCard ? (
        <div className="bg-white border border-slate-200 rounded-xl p-14 text-center space-y-3">
          <p className="text-lg font-semibold text-[#15255C]">
            {deckMode === 'unmastered'
              ? `All ${chapterTerms.length} cards in Chapter ${chapterMeta.number} are mastered`
              : 'No starred cards in this chapter yet'}
          </p>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            Switch back to All Cards to keep reviewing, or head to the Chapter Quiz to test your
            knowledge.
          </p>
          <button
            type="button"
            onClick={() => setDeckMode('all')}
            className="mt-2 px-4 py-2 text-xs font-semibold bg-[#EA5823] text-white rounded-lg hover:bg-[#d14917] transition-colors cursor-pointer"
          >
            Show All Chapter {chapterMeta.number} Cards
          </button>
        </div>
      ) : (
        <div className="max-w-3xl mx-auto space-y-5">
          <div className="flex items-center justify-between text-xs text-slate-500 px-1">
            <span className="tabular-nums font-medium text-[#15255C]">
              Card {safeIndex + 1} of {deck.length}
            </span>
            <div className="flex items-center gap-4">
              {masteredIds.has(currentCard.id) ? (
                <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Mastered
                </span>
              ) : (
                <span className="text-slate-500">In Review</span>
              )}
              <button
                type="button"
                onClick={() => onToggleStarred(currentCard.id)}
                className={`inline-flex items-center gap-1 font-medium cursor-pointer ${
                  starredIds.has(currentCard.id)
                    ? 'text-amber-700'
                    : 'text-slate-500 hover:text-[#15255C]'
                }`}
              >
                <Bookmark
                  className="w-3.5 h-3.5"
                  fill={starredIds.has(currentCard.id) ? 'currentColor' : 'none'}
                />
                {starredIds.has(currentCard.id) ? 'Starred' : 'Star Card'}
              </button>
            </div>
          </div>

          <div
            onClick={() => setIsFlipped((f) => !f)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                setIsFlipped((f) => !f);
              }
            }}
            aria-label={
              isFlipped
                ? 'Flashcard answer side, click to show prompt'
                : 'Flashcard prompt side, click to reveal answer'
            }
            className={`min-h-[340px] rounded-xl p-8 sm:p-10 flex flex-col justify-between cursor-pointer select-none transition-all duration-200 border ${
              !isFlipped
                ? 'bg-[#15255C] text-white border-[#15255C] shadow-sm hover:bg-[#192c6d]'
                : 'bg-white text-[#15255C] border-slate-200 shadow-sm'
            }`}
          >
            <div className="flex items-center justify-between gap-4 text-xs">
              <div
                className={`flex flex-wrap items-center gap-2 ${
                  !isFlipped ? 'text-slate-300' : 'text-slate-500'
                }`}
              >
                <span className="font-mono font-semibold text-[#F26B3A]">
                  Chapter {chapterMeta.number}
                </span>
                <span aria-hidden="true">·</span>
                <span>{currentCard.subtopic}</span>
                <span aria-hidden="true">·</span>
                <span>{currentCard.ref}</span>
              </div>
              <span
                className={`font-mono text-[11px] uppercase tracking-wider shrink-0 ${
                  !isFlipped ? 'text-slate-300' : 'text-slate-400'
                }`}
              >
                {isFlipped ? 'Answer' : 'Prompt'}
              </span>
            </div>

            <div className="my-8 space-y-4">
              {(!isFlipped && !reversePrompt) || (isFlipped && reversePrompt) ? (
                <div className="space-y-2.5 text-center py-4">
                  <h2
                    className={`text-2xl sm:text-3xl font-bold leading-tight text-balance ${
                      !isFlipped ? 'text-white' : 'text-[#15255C]'
                    }`}
                  >
                    {currentCard.term}
                  </h2>
                  {currentCard.abbr && (
                    <p className="font-mono text-sm font-semibold text-[#F26B3A]">
                      {currentCard.abbr}
                    </p>
                  )}
                  {currentCard.vietnamese && (
                    <p
                      className={`text-sm italic ${
                        !isFlipped ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {currentCard.vietnamese}
                    </p>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  <p
                    className={`text-base sm:text-lg leading-relaxed ${
                      !isFlipped ? 'text-white text-center' : 'text-slate-800'
                    }`}
                  >
                    {currentCard.definition}
                  </p>

                  {isFlipped && currentCard.formula && (
                    <div className="px-4 py-2.5 bg-[#F7F8FC] border border-slate-200 rounded-lg font-mono text-xs text-[#15255C]">
                      {currentCard.formula}
                    </div>
                  )}

                  {isFlipped && (
                    <div className="pt-3 border-t border-slate-100 space-y-1.5 text-sm">
                      <p className="text-slate-700">
                        <span className="font-semibold text-[#15255C]">Key takeaway: </span>
                        {currentCard.keyPoint}
                      </p>
                      {currentCard.example && (
                        <p className="text-slate-500 text-xs">
                          <span className="font-medium text-slate-700">Example: </span>
                          {currentCard.example}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="flex items-center justify-center">
              <span
                className={`inline-flex items-center gap-1.5 text-xs ${
                  !isFlipped ? 'text-slate-300' : 'text-slate-400'
                }`}
              >
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                {isFlipped
                  ? 'Click card or press Space to flip back'
                  : 'Click card or press Space to reveal answer'}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium bg-white border border-slate-200 rounded-lg text-[#15255C] hover:border-[#15255C] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium bg-white border border-slate-200 rounded-lg text-[#15255C] hover:border-[#15255C] transition-colors cursor-pointer"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleGrade(false)}
                className="px-4 py-2.5 text-xs font-semibold rounded-lg border border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Need Practice (1)
              </button>
              <button
                type="button"
                onClick={() => handleGrade(true)}
                className="px-5 py-2.5 text-xs font-semibold rounded-lg bg-[#EA5823] text-white hover:bg-[#d14917] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Got It — Mastered (2)
              </button>
            </div>
          </div>

          <p className="text-center text-[11px] text-slate-400 font-mono">
            Shortcuts: Space = Flip · Left / Right = Navigate · S = Star · 1 / 2 = Grade when flipped
          </p>
        </div>
      )}
    </div>
  );
}
