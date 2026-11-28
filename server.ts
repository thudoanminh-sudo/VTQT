import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import {
  CHAPTER_QUIZ_LABELS,
  SERVER_QUIZ_BANK,
  normalizeFillAnswer,
} from './server/quizData.ts';
import type { ChapterId, ServerQuizItem } from './server/quizData.ts';
import {
  computeStudentStats,
  createSessionToken,
  getClassRanking,
  getStudentByCode,
  normalizeStudentCode,
  normalizeStudentName,
  recordQuizAttempt,
  registerOrSignInStudent,
  saveStudentProgress,
  verifySessionToken,
} from './server/store.ts';
import type { StudentRecord } from './server/store.ts';

const PORT = Number(process.env.PORT) || 3000;
const VALID_CHAPTERS = new Set<string>(['ch1', 'ch2', 'ch3', 'ch4', 'ch5', 'ch6']);

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function serializeStudent(student: StudentRecord) {
  return {
    studentCode: student.studentCode,
    name: student.name,
    classGroup: student.classGroup,
    masteredIds: student.masteredIds,
    starredIds: student.starredIds,
    attempts: student.attempts,
    stats: computeStudentStats(student),
  };
}

function getOrderedChapterItems(chapterId: ChapterId): ServerQuizItem[] {
  const chapterItems = SERVER_QUIZ_BANK.filter((q) => q.chapterId === chapterId);
  const mcqs = shuffleArray(chapterItems.filter((q) => q.type === 'mcq'));
  const matchings = shuffleArray(chapterItems.filter((q) => q.type === 'matching'));
  const fills = shuffleArray(chapterItems.filter((q) => q.type === 'fill'));
  return [...mcqs, ...matchings, ...fills];
}

interface AuthedRequest extends Request {
  studentCode?: string;
}

function requireStudentAuth(req: AuthedRequest, res: Response, next: NextFunction): void {
  const header = req.headers.authorization;
  if (typeof header !== 'string' || !header.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Please sign in with your name and student code first.' });
    return;
  }
  const token = header.slice('Bearer '.length).trim();
  const studentCode = verifySessionToken(token);
  if (!studentCode) {
    res.status(401).json({ error: 'Session expired. Please sign in again with your name and code.' });
    return;
  }
  req.studentCode = studentCode;
  next();
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '128kb' }));

  // 1. Student registration / sign-in (Name + Student Code only)
  app.post('/api/students/register', async (req: Request, res: Response) => {
    try {
      const body = req.body as Record<string, unknown> | undefined;
      const name = normalizeStudentName(body?.name);
      const studentCode = normalizeStudentCode(body?.studentCode);

      if (!name) {
        res.status(400).json({ error: 'Please enter a valid full name (2–80 characters).' });
        return;
      }
      if (!studentCode) {
        res.status(400).json({
          error: 'Student code must be 3–24 characters using letters, numbers, hyphens, or underscores.',
        });
        return;
      }

      const result = await registerOrSignInStudent(name, studentCode);
      if (!result.ok) {
        res.status(409).json({ error: result.error });
        return;
      }

      const token = createSessionToken(result.student.studentCode);

      res.json({
        token,
        isNew: result.isNew,
        student: serializeStudent(result.student),
      });
    } catch {
      res.status(500).json({ error: 'Unable to sign in student right now.' });
    }
  });

  // 2. Current student profile, saved flashcards & attempt history
  app.get('/api/students/me', requireStudentAuth, async (req: AuthedRequest, res: Response) => {
    try {
      const student = await getStudentByCode(req.studentCode!);
      if (!student) {
        res.status(404).json({ error: 'Student record not found.' });
        return;
      }
      res.json({ student: serializeStudent(student) });
    } catch {
      res.status(500).json({ error: 'Failed to load student profile.' });
    }
  });

  // 3. Save flashcard progress (masteredIds & starredIds)
  app.put('/api/students/progress', requireStudentAuth, async (req: AuthedRequest, res: Response) => {
    try {
      const body = req.body as Record<string, unknown> | undefined;
      const rawMastered = body?.masteredIds;
      const rawStarred = body?.starredIds;

      if (!Array.isArray(rawMastered) || !Array.isArray(rawStarred)) {
        res.status(400).json({ error: 'Invalid progress payload.' });
        return;
      }

      const masteredIds = rawMastered.filter((x): x is string => typeof x === 'string' && x.length <= 80);
      const starredIds = rawStarred.filter((x): x is string => typeof x === 'string' && x.length <= 80);

      const updated = await saveStudentProgress(req.studentCode!, masteredIds, starredIds);
      if (!updated) {
        res.status(404).json({ error: 'Student record not found.' });
        return;
      }

      res.json({ student: serializeStudent(updated) });
    } catch {
      res.status(500).json({ error: 'Failed to save student progress.' });
    }
  });

  // 4. Fetch chapter quiz (MCQ + Matching + Fill-in-the-Blank) without answer keys
  app.get('/api/quizzes/:chapterId/questions', (req: Request, res: Response) => {
    const rawChapter = req.params.chapterId;
    const chapterStr = Array.isArray(rawChapter) ? rawChapter[0] : rawChapter;
    if (!chapterStr || !VALID_CHAPTERS.has(chapterStr)) {
      res.status(400).json({ error: 'Invalid chapter quiz identifier.' });
      return;
    }

    const chapterId = chapterStr as ChapterId;
    const ordered = getOrderedChapterItems(chapterId);

    const items = ordered.map((item) => {
      if (item.type === 'mcq') {
        return {
          id: item.id,
          type: 'mcq' as const,
          chapterId: item.chapterId,
          ref: item.ref,
          question: item.question,
          options: item.options,
        };
      }
      if (item.type === 'matching') {
        const leftItems = item.pairs.map((p) => ({ id: p.id, text: p.left }));
        const rightItems = shuffleArray(item.pairs.map((p) => ({ id: p.id, text: p.right })));
        return {
          id: item.id,
          type: 'matching' as const,
          chapterId: item.chapterId,
          ref: item.ref,
          prompt: item.prompt,
          leftItems,
          rightItems,
        };
      }
      return {
        id: item.id,
        type: 'fill' as const,
        chapterId: item.chapterId,
        ref: item.ref,
        promptBefore: item.promptBefore,
        promptAfter: item.promptAfter,
        placeholder: item.placeholder ?? 'Type answer',
      };
    });

    res.json({
      chapterId,
      scopeLabel: CHAPTER_QUIZ_LABELS[chapterId],
      items,
    });
  });

  // 5. Submit chapter quiz (MCQ + Matching + Fill-in-the-Blank) for server grading
  app.post('/api/quizzes/submit', requireStudentAuth, async (req: AuthedRequest, res: Response) => {
    try {
      const body = req.body as Record<string, unknown> | undefined;
      const chapterRaw = body?.chapterId;
      const itemIdsRaw = body?.itemIds;
      const answersRaw = body?.answers;

      if (typeof chapterRaw !== 'string' || !VALID_CHAPTERS.has(chapterRaw)) {
        res.status(400).json({ error: 'Invalid chapter quiz identifier.' });
        return;
      }
      const chapterId = chapterRaw as ChapterId;

      if (!Array.isArray(itemIdsRaw) || itemIdsRaw.length === 0 || itemIdsRaw.length > 30) {
        res.status(400).json({ error: 'Invalid quiz item list submitted.' });
        return;
      }

      const itemIds = itemIdsRaw.filter((id): id is string => typeof id === 'string');
      if (itemIds.length !== itemIdsRaw.length) {
        res.status(400).json({ error: 'Invalid quiz item identifiers.' });
        return;
      }

      if (!answersRaw || typeof answersRaw !== 'object' || Array.isArray(answersRaw)) {
        res.status(400).json({ error: 'Invalid answers payload.' });
        return;
      }
      const answersObj = answersRaw as Record<string, unknown>;

      const bankMap = new Map(SERVER_QUIZ_BANK.map((q) => [q.id, q]));
      const seen = new Set<string>();

      const reviewItems: Array<Record<string, unknown>> = [];
      let earnedPoints = 0;
      let totalPoints = 0;

      for (const qid of itemIds) {
        if (seen.has(qid)) continue;
        seen.add(qid);
        const item = bankMap.get(qid);
        if (!item || item.chapterId !== chapterId) {
          res.status(400).json({ error: `Invalid quiz item for ${chapterId}: ${qid}` });
          return;
        }

        const rawAns = answersObj[qid];

        if (item.type === 'mcq') {
          totalPoints += 1;
          const selectedIndex =
            typeof rawAns === 'number' &&
            Number.isInteger(rawAns) &&
            rawAns >= 0 &&
            rawAns < item.options.length
              ? rawAns
              : null;
          const isCorrect = selectedIndex === item.correctIndex;
          if (isCorrect) earnedPoints += 1;

          reviewItems.push({
            id: item.id,
            type: 'mcq',
            chapterId: item.chapterId,
            ref: item.ref,
            question: item.question,
            options: item.options,
            selectedIndex,
            correctIndex: item.correctIndex,
            earnedPoints: isCorrect ? 1 : 0,
            maxPoints: 1,
            isCorrect,
            explanation: item.explanation,
          });
        } else if (item.type === 'matching') {
          const maxPairs = item.pairs.length;
          totalPoints += maxPairs;

          const submittedMap =
            rawAns && typeof rawAns === 'object' && !Array.isArray(rawAns)
              ? (rawAns as Record<string, unknown>)
              : {};

          const pairById = new Map(item.pairs.map((p) => [p.id, p]));
          let matchedCorrect = 0;

          const pairResults = item.pairs.map((pair) => {
            const chosenRightIdRaw = submittedMap[pair.id];
            const chosenRightId =
              typeof chosenRightIdRaw === 'string' && pairById.has(chosenRightIdRaw)
                ? chosenRightIdRaw
                : null;
            const pairCorrect = chosenRightId === pair.id;
            if (pairCorrect) matchedCorrect += 1;
            return {
              leftId: pair.id,
              leftText: pair.left,
              chosenRightId,
              chosenRightText: chosenRightId ? pairById.get(chosenRightId)?.right ?? null : null,
              correctRightText: pair.right,
              isCorrect: pairCorrect,
            };
          });

          earnedPoints += matchedCorrect;

          reviewItems.push({
            id: item.id,
            type: 'matching',
            chapterId: item.chapterId,
            ref: item.ref,
            prompt: item.prompt,
            pairResults,
            earnedPoints: matchedCorrect,
            maxPoints: maxPairs,
            isCorrect: matchedCorrect === maxPairs,
            explanation: item.explanation,
          });
        } else {
          totalPoints += 1;
          const submittedText = typeof rawAns === 'string' ? rawAns.trim() : '';
          const normalized = normalizeFillAnswer(submittedText);
          const isCorrect =
            normalized.length > 0 &&
            item.acceptedAnswers.some((accepted) => normalizeFillAnswer(accepted) === normalized);
          if (isCorrect) earnedPoints += 1;

          reviewItems.push({
            id: item.id,
            type: 'fill',
            chapterId: item.chapterId,
            ref: item.ref,
            promptBefore: item.promptBefore,
            promptAfter: item.promptAfter,
            submittedText,
            displayAnswer: item.displayAnswer,
            earnedPoints: isCorrect ? 1 : 0,
            maxPoints: 1,
            isCorrect,
            explanation: item.explanation,
          });
        }
      }

      if (totalPoints === 0) {
        res.status(400).json({ error: 'No valid quiz items graded.' });
        return;
      }

      const grade10 = Math.round(((earnedPoints / totalPoints) * 10) * 100) / 100;
      const percentage = Math.round((earnedPoints / totalPoints) * 100);

      const attempt = {
        id: crypto.randomUUID(),
        chapterId,
        scopeLabel: CHAPTER_QUIZ_LABELS[chapterId],
        earnedPoints,
        totalPoints,
        grade10,
        percentage,
        submittedAt: new Date().toISOString(),
      };

      const updatedStudent = await recordQuizAttempt(req.studentCode!, attempt);
      if (!updatedStudent) {
        res.status(404).json({ error: 'Student account not found.' });
        return;
      }

      res.json({
        attempt,
        review: reviewItems,
        student: serializeStudent(updatedStudent),
      });
    } catch {
      res.status(500).json({ error: 'Failed to grade and record chapter quiz.' });
    }
  });

  // 6. Class Ranking Leaderboard
  app.get('/api/ranking', async (_req: Request, res: Response) => {
    try {
      const ranking = await getClassRanking();
      res.json({ ranking });
    } catch {
      res.status(500).json({ error: 'Failed to load class ranking.' });
    }
  });

  // Frontend middleware / static files
  const distDir = path.resolve(process.cwd(), 'dist');
  const distIndex = path.resolve(distDir, 'index.html');
  const useViteDev = process.env.SERVE_DEV === 'true' || !fs.existsSync(distIndex);

  if (useViteDev) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(distIndex);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
