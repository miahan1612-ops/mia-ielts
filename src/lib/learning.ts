// Same API as the Supabase version, backed by the local store.
import { schedule, isDue, type Rating } from "./srs";
import { todayVN } from "./dates";
import type { UserWord } from "./types";
import { addResult, getState, putWord, recordActivityLocal } from "./store";

export const XP = { newWord: 5, correctAnswer: 2, reviewWord: 3, flashcardSession: 10, gameSession: 5 };

export interface LearnOutcome { row: UserWord; xp: number; newWord: boolean }

type Row = Partial<UserWord> & { word_id: string };

function upsert(prev: UserWord | undefined, patch: Row): UserWord {
  const base: UserWord = {
    user_id: "local", word_id: patch.word_id, status: "new", saved: false, step: 0, due_date: null,
    correct_count: 0, wrong_count: 0, last_reviewed: null, learned_at: null,
  };
  const row = { ...base, ...(getState().words[patch.word_id] ?? prev ?? {}), ...patch } as UserWord;
  putWord(row);
  return row;
}

export async function loadUserWords(wordIds: string[]): Promise<Record<string, UserWord>> {
  const all = getState().words;
  return Object.fromEntries(wordIds.filter((id) => all[id]).map((id) => [id, all[id]]));
}

export async function rateWord(wordId: string, prev: UserWord | undefined, rating: Rating): Promise<LearnOutcome> {
  const fresh = !prev || prev.status === "new";
  const wasDue = isDue(prev);
  const correct = rating !== "again";
  const row = upsert(prev, {
    word_id: wordId,
    ...schedule(prev, rating),
    correct_count: (prev?.correct_count ?? 0) + (correct ? 1 : 0),
    wrong_count: (prev?.wrong_count ?? 0) + (correct ? 0 : 1),
    last_reviewed: new Date().toISOString(),
    learned_at: prev?.learned_at ?? new Date().toISOString(),
  });
  return { row, xp: fresh ? XP.newWord : wasDue && correct ? XP.reviewWord : 0, newWord: fresh };
}

export async function answerWord(wordId: string, prev: UserWord | undefined, correct: boolean): Promise<LearnOutcome> {
  const fresh = !prev || prev.status === "new";
  if (!correct) {
    const row = upsert(prev, {
      word_id: wordId, step: 0, status: "review", due_date: todayVN(),
      wrong_count: (prev?.wrong_count ?? 0) + 1,
      last_reviewed: new Date().toISOString(),
      learned_at: prev?.learned_at ?? new Date().toISOString(),
    });
    return { row, xp: 0, newWord: fresh };
  }
  const due = isDue(prev);
  const row = upsert(prev, {
    word_id: wordId,
    ...(fresh || due ? schedule(prev, "good") : {}),
    correct_count: (prev?.correct_count ?? 0) + 1,
    last_reviewed: new Date().toISOString(),
    learned_at: prev?.learned_at ?? new Date().toISOString(),
  });
  return { row, xp: XP.correctAnswer + (fresh ? XP.newWord : due ? XP.reviewWord : 0), newWord: fresh };
}

export async function markLearned(wordId: string, prev: UserWord | undefined): Promise<LearnOutcome> {
  if (prev && prev.status !== "new") return { row: prev, xp: 0, newWord: false };
  const row = upsert(prev, { word_id: wordId, ...schedule(prev, "good"), learned_at: new Date().toISOString() });
  recordActivityLocal(XP.newWord, 1);
  return { row, xp: XP.newWord, newWord: true };
}

export async function toggleSaved(wordId: string, prev: UserWord | undefined): Promise<UserWord> {
  const cur = getState().words[wordId] ?? prev;
  return upsert(cur, { word_id: wordId, saved: !cur?.saved });
}

export async function recordActivity(xp: number, newWords = 0) {
  recordActivityLocal(xp, newWords);
}

export async function saveGameResult(setId: string | null, game: string, score: number, total: number) {
  addResult({ set_id: setId, game, score, total, created_at: new Date().toISOString() });
  return { completedAssignments: 0 };
}
