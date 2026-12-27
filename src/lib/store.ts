// All learning progress lives in this browser (localStorage). No account, no server.
import { useRef, useSyncExternalStore } from "react";
import { addDays, todayVN } from "./dates";
import type { UserWord } from "./types";

export interface GameRecord { set_id: string | null; game: string; score: number; total: number; created_at: string }
export interface DayActivity { words_learned: number; xp: number }
export interface TestAttempt {
  name: string;
  score: number;
  total: number;
  startedAt: string;
  submittedAt: string;
  answers: Record<string, string>;
  order: Record<string, number[]>;
}

export interface State {
  v: 1;
  name: string;
  daily_goal: number;
  xp: number;
  streak: number;
  best_streak: number;
  last_study_date: string | null;
  words: Record<string, UserWord>;
  results: GameRecord[];
  activity: Record<string, DayActivity>;
  tests: Record<string, TestAttempt[]>;
  /** Grammar topics marked as reviewed: topic id → date (YYYY-MM-DD). */
  grammar: Record<string, string>;
}

const KEY = "mia-ielts:progress:v1";
const MAX_RESULTS = 1000;

const blank = (): State => ({
  v: 1, name: "", daily_goal: 10, xp: 0, streak: 0, best_streak: 0, last_study_date: null,
  words: {}, results: [], activity: {}, tests: {}, grammar: {},
});

export let storageOk = true;

function load(): State {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return blank();
    return { ...blank(), ...JSON.parse(raw) };
  } catch {
    storageOk = false;
    return blank();
  }
}

let state: State = load();
const listeners = new Set<() => void>();

function commit(next: State) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    storageOk = true;
  } catch {
    storageOk = false;
  }
  listeners.forEach((l) => l());
}

export const getState = () => state;
export function update(fn: (s: State) => State) {
  commit(fn(state));
}

const subscribe = (cb: () => void) => (listeners.add(cb), () => void listeners.delete(cb));

/** Subscribes to the store. The selection is recomputed only when the state changes,
 *  so selectors may return new objects without causing render loops. */
export function useStore<T>(select: (s: State) => T): T {
  const cache = useRef<{ s: State; v: T } | null>(null);
  return useSyncExternalStore(subscribe, () => {
    if (!cache.current || cache.current.s !== state) cache.current = { s: state, v: select(state) };
    return cache.current.v;
  });
}

/** Streak counts consecutive days with at least one study activity (Vietnam time). */
export function currentStreak(s: State) {
  const today = todayVN();
  return s.last_study_date === today || s.last_study_date === addDays(today, -1) ? s.streak : 0;
}

export function recordActivityLocal(xp: number, newWords: number) {
  update((s) => {
    const today = todayVN();
    const day = s.activity[today] ?? { words_learned: 0, xp: 0 };
    let streak = s.streak;
    if (s.last_study_date !== today) streak = s.last_study_date === addDays(today, -1) ? s.streak + 1 : 1;
    return {
      ...s,
      xp: s.xp + xp,
      streak,
      best_streak: Math.max(s.best_streak, streak),
      last_study_date: today,
      activity: { ...s.activity, [today]: { words_learned: day.words_learned + newWords, xp: day.xp + xp } },
    };
  });
}

export function putWord(row: UserWord) {
  update((s) => ({ ...s, words: { ...s.words, [row.word_id]: row } }));
}

export function addResult(r: GameRecord) {
  update((s) => ({ ...s, results: [...s.results, r].slice(-MAX_RESULTS) }));
}

export function addTestAttempt(testId: string, a: TestAttempt) {
  update((s) => ({ ...s, tests: { ...s.tests, [testId]: [...(s.tests[testId] ?? []), a] } }));
}

export function setGrammarDone(topicId: string, done: boolean) {
  update((s) => {
    const grammar = { ...s.grammar };
    if (done) grammar[topicId] = new Date().toISOString().slice(0, 10);
    else delete grammar[topicId];
    return { ...s, grammar };
  });
}

/* Backup: a text code the learner copies, then pastes on another device or browser. */
export function exportCode(): string {
  const json = JSON.stringify(state);
  return btoa(unescape(encodeURIComponent(json)));
}

export function importCode(code: string): boolean {
  try {
    const parsed = JSON.parse(decodeURIComponent(escape(atob(code.trim()))));
    if (parsed?.v !== 1 || typeof parsed.words !== "object") return false;
    commit({ ...blank(), ...parsed });
    return true;
  } catch {
    return false;
  }
}

export function resetAll() {
  commit(blank());
}
