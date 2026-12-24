import { todayVN } from "./dates";
import { effectiveStatus } from "./srs";
import type { State } from "./store";
import { library } from "./data";
import type { UserWord, Word } from "./types";

export interface Stats { learned: number; mastered: number; due: number; saved: number; gamesPlayed: number; goodQuizzes: number; perfectScores: number }

export function computeStats(s: State): Stats {
  const today = todayVN();
  const rows = Object.values(s.words);
  const quizzes = s.results.filter((r) => r.game !== "flashcards" && r.total > 0);
  return {
    learned: rows.filter((r) => r.status !== "new").length,
    mastered: rows.filter((r) => r.status === "mastered").length,
    due: rows.filter((r) => effectiveStatus(r, today) === "review").length,
    saved: rows.filter((r) => r.saved).length,
    gamesPlayed: s.results.length,
    goodQuizzes: quizzes.filter((r) => r.score / r.total >= 0.8).length,
    perfectScores: quizzes.filter((r) => r.total >= 5 && r.score === r.total).length,
  };
}

export interface Badge { id: string; label: string; description: string; earned: boolean; icon: string }

export function computeBadges(stats: Stats, bestStreak: number): Badge[] {
  return [
    { id: "first10", label: "First 10 Words", description: "Learn your first 10 words", earned: stats.learned >= 10, icon: "🌱" },
    { id: "streak3", label: "3-Day Streak", description: "Study 3 days in a row", earned: bestStreak >= 3, icon: "🔥" },
    { id: "streak7", label: "7-Day Streak", description: "Study 7 days in a row", earned: bestStreak >= 7, icon: "⚡" },
    { id: "words100", label: "100 Words Learned", description: "Learn 100 words", earned: stats.learned >= 100, icon: "📚" },
    { id: "quizmaster", label: "Quiz Master", description: "Score 80%+ in 10 games", earned: stats.goodQuizzes >= 10, icon: "🎯" },
    { id: "perfect", label: "Perfect Score", description: "100% in a game of 5+ questions", earned: stats.perfectScores >= 1, icon: "🏆" },
  ];
}

export type Row = UserWord & { word: Word & { set: { title: string } } };

/** Learning rows joined with their word and set, for word lists. */
export function joinRows(rows: UserWord[]): Row[] {
  const lib = library();
  return rows.flatMap((r) => {
    const w = lib.wordById.get(r.word_id);
    if (!w) return [];
    return [{ ...r, word: { ...w, set: { title: lib.setById.get(w.set_id)?.title ?? "" } } }];
  });
}
