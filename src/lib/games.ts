import { Layers, ListChecks, Shuffle, PencilLine, Repeat2, Puzzle, TextCursorInput, type LucideIcon } from "lucide-react";

export type GameId = "flashcards" | "quiz" | "matching" | "fill" | "synonym" | "scramble" | "sentence";

export const GAMES: { id: GameId; name: string; vi: string; icon: LucideIcon }[] = [
  { id: "flashcards", name: "Flashcards", vi: "Lật thẻ, tự đánh giá mức độ nhớ", icon: Layers },
  { id: "quiz", name: "Multiple Choice", vi: "Chọn nghĩa, synonym, từ hợp ngữ cảnh", icon: ListChecks },
  { id: "matching", name: "Word Matching", vi: "Nối từ với nghĩa, synonym, collocation", icon: Shuffle },
  { id: "fill", name: "Fill in the Blanks", vi: "Gõ từ còn thiếu trong câu", icon: PencilLine },
  { id: "synonym", name: "Synonym Challenge", vi: "Chọn cách paraphrase đúng ngữ cảnh", icon: Repeat2 },
  { id: "scramble", name: "Word Scramble", vi: "Sắp xếp chữ cái thành từ", icon: Puzzle },
  { id: "sentence", name: "Sentence Completion", vi: "Hoàn thành câu IELTS tự nhiên", icon: TextCursorInput },
];

export const gameName = (id: string) => GAMES.find((g) => g.id === id)?.name ?? id;
