import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import type { ChapterId } from './quizData.ts';
import { OFFICIAL_ROSTER, foldVietnameseForMatch } from './roster.ts';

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

export interface StudentRecord {
  studentCode: string;
  name: string;
  classGroup: string;
  createdAt: string;
  masteredIds: string[];
  starredIds: string[];
  attempts: QuizAttempt[];
}

interface StoreFile {
  students: Record<string, StudentRecord>;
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

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DATA_FILE = path.resolve(DATA_DIR, 'class_records.json');

const SESSION_SECRET =
  process.env.SESSION_SECRET && process.env.SESSION_SECRET.trim().length >= 16
    ? process.env.SESSION_SECRET.trim()
    : crypto.randomBytes(32).toString('hex');

let cachedStore: StoreFile | null = null;
let writeQueue: Promise<void> = Promise.resolve();

function seedRosterIntoStore(store: StoreFile): boolean {
  let changed = false;
  const nowIso = new Date().toISOString();

  // Ensure existing records have required arrays/classGroup
  for (const record of Object.values(store.students)) {
    if (!Array.isArray(record.masteredIds)) {
      record.masteredIds = [];
      changed = true;
    }
    if (!Array.isArray(record.starredIds)) {
      record.starredIds = [];
      changed = true;
    }
    if (!Array.isArray(record.attempts)) {
      record.attempts = [];
      changed = true;
    }
    if (typeof record.classGroup !== 'string' || !record.classGroup) {
      record.classGroup = 'External / Guest';
      changed = true;
    }
  }

  for (const r of OFFICIAL_ROSTER) {
    const existing = store.students[r.studentCode];
    if (!existing) {
      store.students[r.studentCode] = {
        studentCode: r.studentCode,
        name: r.name,
        classGroup: r.classGroup,
        createdAt: nowIso,
        masteredIds: [],
        starredIds: [],
        attempts: [],
      };
      changed = true;
    } else if (existing.classGroup !== r.classGroup) {
      existing.classGroup = r.classGroup;
      changed = true;
    }
  }

  return changed;
}

async function persistStore(store: StoreFile): Promise<void> {
  writeQueue = writeQueue.then(async () => {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const tmpFile = `${DATA_FILE}.tmp`;
    await fs.writeFile(tmpFile, JSON.stringify(store, null, 2), 'utf8');
    await fs.rename(tmpFile, DATA_FILE);
  });
  return writeQueue;
}

async function ensureLoaded(): Promise<StoreFile> {
  if (cachedStore) return cachedStore;

  let loaded: StoreFile = { students: {} };
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw) as StoreFile;
    if (parsed && typeof parsed === 'object' && parsed.students && typeof parsed.students === 'object') {
      loaded = parsed;
    }
  } catch {
    // Initialize fresh store if missing or unreadable
  }

  const changed = seedRosterIntoStore(loaded);
  cachedStore = loaded;
  if (changed) {
    await persistStore(loaded);
  }
  return cachedStore;
}

export function normalizeStudentCode(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const cleaned = raw.trim().toUpperCase();
  if (!/^[A-Z0-9_-]{3,24}$/.test(cleaned)) return null;
  return cleaned;
}

export function normalizeStudentName(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const cleaned = raw.trim().replace(/\s+/g, ' ');
  if (cleaned.length < 2 || cleaned.length > 80) return null;
  return cleaned;
}

export function createSessionToken(studentCode: string): string {
  const payload = Buffer.from(
    JSON.stringify({
      sub: studentCode,
      iat: Date.now(),
      exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
    }),
    'utf8'
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string): string | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  if (!payload || !sig) return null;

  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  const sigBuf = Buffer.from(sig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      sub?: unknown;
      exp?: unknown;
    };
    if (typeof decoded.sub !== 'string' || typeof decoded.exp !== 'number') return null;
    if (Date.now() > decoded.exp) return null;
    return decoded.sub;
  } catch {
    return null;
  }
}

export async function registerOrSignInStudent(
  name: string,
  studentCode: string
): Promise<{ ok: true; student: StudentRecord; isNew: boolean } | { ok: false; error: string }> {
  const store = await ensureLoaded();
  const existing = store.students[studentCode];

  if (existing) {
    if (foldVietnameseForMatch(existing.name) !== foldVietnameseForMatch(name)) {
      return {
        ok: false,
        error: `Student code ${studentCode} belongs to a different student in the class roster. Please check your full name and student code.`,
      };
    }
    return { ok: true, student: existing, isNew: false };
  }

  const record: StudentRecord = {
    studentCode,
    name,
    classGroup: 'Guest / Extra',
    createdAt: new Date().toISOString(),
    masteredIds: [],
    starredIds: [],
    attempts: [],
  };
  store.students[studentCode] = record;
  await persistStore(store);
  return { ok: true, student: record, isNew: true };
}

export async function getStudentByCode(studentCode: string): Promise<StudentRecord | null> {
  const store = await ensureLoaded();
  return store.students[studentCode] ?? null;
}

export async function saveStudentProgress(
  studentCode: string,
  masteredIds: string[],
  starredIds: string[]
): Promise<StudentRecord | null> {
  const store = await ensureLoaded();
  const student = store.students[studentCode];
  if (!student) return null;

  student.masteredIds = [...new Set(masteredIds)].slice(0, 300);
  student.starredIds = [...new Set(starredIds)].slice(0, 300);
  await persistStore(store);
  return student;
}

export async function recordQuizAttempt(
  studentCode: string,
  attempt: QuizAttempt
): Promise<StudentRecord | null> {
  const store = await ensureLoaded();
  const student = store.students[studentCode];
  if (!student) return null;
  student.attempts.unshift(attempt);
  if (student.attempts.length > 120) {
    student.attempts = student.attempts.slice(0, 120);
  }
  await persistStore(store);
  return student;
}

export function computeStudentStats(student: StudentRecord) {
  const attemptsCount = student.attempts.length;
  if (attemptsCount === 0) {
    return {
      attemptsCount: 0,
      averageGrade: 0,
      bestGrade: null as number | null,
      lastScopeLabel: null as string | null,
      lastAttemptAt: null as string | null,
    };
  }
  const sum = student.attempts.reduce((acc, a) => acc + a.grade10, 0);
  const averageGrade = Math.round((sum / attemptsCount) * 100) / 100;
  const bestGrade = Math.max(...student.attempts.map((a) => a.grade10));
  const latest = student.attempts[0];
  return {
    attemptsCount,
    averageGrade,
    bestGrade,
    lastScopeLabel: latest?.scopeLabel ?? null,
    lastAttemptAt: latest?.submittedAt ?? null,
  };
}

export async function getClassRanking(): Promise<RankingEntry[]> {
  const store = await ensureLoaded();
  const rows = Object.values(store.students).map((student) => {
    const stats = computeStudentStats(student);
    return {
      studentCode: student.studentCode,
      name: student.name,
      classGroup: student.classGroup,
      attemptsCount: stats.attemptsCount,
      averageGrade: stats.averageGrade,
      bestGrade: stats.bestGrade,
      masteredCount: student.masteredIds.length,
      lastScopeLabel: stats.lastScopeLabel,
      lastAttemptAt: stats.lastAttemptAt,
    };
  });

  rows.sort((a, b) => {
    const aHas = a.attemptsCount > 0 ? 1 : 0;
    const bHas = b.attemptsCount > 0 ? 1 : 0;
    if (aHas !== bHas) return bHas - aHas;
    if (b.averageGrade !== a.averageGrade) return b.averageGrade - a.averageGrade;
    if (b.attemptsCount !== a.attemptsCount) return b.attemptsCount - a.attemptsCount;
    if (b.masteredCount !== a.masteredCount) return b.masteredCount - a.masteredCount;
    return a.name.localeCompare(b.name);
  });

  return rows.map((row, idx) => ({
    rank: idx + 1,
    ...row,
  }));
}
