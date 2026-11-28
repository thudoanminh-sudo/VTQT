import type { ChapterId } from '../data/courseData';

export interface QuizAttempt {
  id: string;
  chapterId: ChapterId;
  scopeLabel: string;
  earnedPoints: number;
  totalPoints: number;
  grade10: number;
  percentage: number;
  submittedAt: string;
}

export interface StudentStats {
  attemptsCount: number;
  averageGrade: number;
  bestGrade: number | null;
  lastScopeLabel: string | null;
  lastAttemptAt: string | null;
}

export interface StudentProfile {
  studentCode: string;
  name: string;
  classGroup: string;
  masteredIds: string[];
  starredIds: string[];
  attempts: QuizAttempt[];
  stats: StudentStats;
}

export interface RankingEntry {
  rank: number;
  studentCode: string;
  name: string;
  classGroup: string;
  attemptsCount: number;
  averageGrade: number;
  bestGrade: number | null;
  masteredCount: number;
  lastScopeLabel: string | null;
  lastAttemptAt: string | null;
}

export interface ClientMcqItem {
  id: string;
  type: 'mcq';
  chapterId: ChapterId;
  ref: string;
  question: string;
  options: string[];
}

export interface ClientMatchingOption {
  id: string;
  text: string;
}

export interface ClientMatchingItem {
  id: string;
  type: 'matching';
  chapterId: ChapterId;
  ref: string;
  prompt: string;
  leftItems: ClientMatchingOption[];
  rightItems: ClientMatchingOption[];
}

export interface ClientFillItem {
  id: string;
  type: 'fill';
  chapterId: ChapterId;
  ref: string;
  promptBefore: string;
  promptAfter: string;
  placeholder: string;
}

export type ClientQuizItem = ClientMcqItem | ClientMatchingItem | ClientFillItem;

export interface GradedMcqReview {
  id: string;
  type: 'mcq';
  chapterId: ChapterId;
  ref: string;
  question: string;
  options: string[];
  selectedIndex: number | null;
  correctIndex: number;
  earnedPoints: number;
  maxPoints: number;
  isCorrect: boolean;
  explanation: string;
}

export interface GradedMatchingPairResult {
  leftId: string;
  leftText: string;
  chosenRightId: string | null;
  chosenRightText: string | null;
  correctRightText: string;
  isCorrect: boolean;
}

export interface GradedMatchingReview {
  id: string;
  type: 'matching';
  chapterId: ChapterId;
  ref: string;
  prompt: string;
  pairResults: GradedMatchingPairResult[];
  earnedPoints: number;
  maxPoints: number;
  isCorrect: boolean;
  explanation: string;
}

export interface GradedFillReview {
  id: string;
  type: 'fill';
  chapterId: ChapterId;
  ref: string;
  promptBefore: string;
  promptAfter: string;
  submittedText: string;
  displayAnswer: string;
  earnedPoints: number;
  maxPoints: number;
  isCorrect: boolean;
  explanation: string;
}

export type GradedReviewItem = GradedMcqReview | GradedMatchingReview | GradedFillReview;
