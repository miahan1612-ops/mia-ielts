import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Loader2, RotateCcw, Sparkles, Trophy } from "lucide-react";
import clsx from "clsx";
import { GAMES, gameName, type GameId } from "@/lib/games";
import { answerWord, rateWord, recordActivity, saveGameResult, XP } from "@/lib/learning";
import type { Rating } from "@/lib/srs";
import type { UserWord, Word } from "@/lib/types";
import { buildFill, buildMatching, buildQuiz, buildScramble, buildSentenceCompletion, buildSynonymChallenge } from "@/lib/questions";
import { Flashcards } from "./Flashcards";
import { ChoiceGame } from "./ChoiceGame";
import { FillGame } from "./FillGame";
import { ScrambleGame } from "./ScrambleGame";
import { MatchingGame } from "./MatchingGame";
import { ProgressBar } from "../ui";

export interface GameApi {
  answer: (w: Word, correct: boolean) => void;
  rate: (w: Word, r: Rating) => void;
  progress: (done: number, total: number, score: number) => void;
  finish: (score: number, total: number) => void;
}

interface Props {
  game: GameId;
  words: Word[];
  pool: Word[];
  userWords: Record<string, UserWord>;
  setId: string | null;
  title: string;
  backHref: string;
}

export function GameClient(props: Props) {
  const [round, setRound] = useState(0);
  // Questions are shuffled randomly, so build them only in the browser (avoids hydration mismatch).
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  // Learning rows survive "Play again" so SRS updates always build on the latest state.
  const rows = useRef<Record<string, UserWord>>({ ...props.userWords });
  if (!mounted) return <div className="card mx-auto h-80 max-w-3xl animate-pulse bg-paper-100" />;
  return <Session key={round} {...props} rows={rows} restart={() => setRound((r) => r + 1)} />;
}

function Session({ game, words, pool, setId, title, backHref, restart, rows }: Props & { restart: () => void; rows: React.MutableRefObject<Record<string, UserWord>> }) {
  const xp = useRef(0);
  const newWords = useRef(0);
  const pending = useRef<Promise<unknown>[]>([]);
  const [wrong, setWrong] = useState<Word[]>([]);
  const [prog, setProg] = useState({ done: 0, total: words.length, score: 0 });
  const [result, setResult] = useState<null | { score: number; total: number; xp: number; newWords: number; assignments: number }>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Questions are built once per session.
  const [questions] = useState(() => {
    switch (game) {
      case "quiz": return buildQuiz(words.slice(0, 15), pool);
      case "sentence": return buildSentenceCompletion(words, pool);
      case "synonym": return buildSynonymChallenge(words, pool);
      default: return [];
    }
  });
  const [fill] = useState(() => (game === "fill" ? buildFill(words) : []));
  const [scramble] = useState(() => (game === "scramble" ? buildScramble(words) : []));
  const [matching] = useState(() => (game === "matching" ? buildMatching(words) : []));

  const track = useCallback((p: Promise<{ row: UserWord; xp: number; newWord: boolean }>, w: Word, correct: boolean) => {
    if (!correct) setWrong((list) => (list.some((x) => x.id === w.id) ? list : [...list, w]));
    const done = p
      .then((o) => {
        rows.current[w.id] = o.row;
        xp.current += o.xp;
        if (o.newWord) newWords.current += 1;
      })
      .catch((e) => setError(e.message ?? "Không lưu được tiến độ"));
    pending.current.push(done);
  }, [rows]);

  const api: GameApi = {
    answer: (w, correct) => track(answerWord(w.id, rows.current[w.id], correct), w, correct),
    rate: (w, r) => track(rateWord(w.id, rows.current[w.id], r), w, r !== "again"),
    progress: (done, total, score) => setProg({ done, total, score }),
    finish: async (score, total) => {
      setSaving(true);
      try {
        await Promise.all(pending.current);
        const bonus = game === "flashcards" ? XP.flashcardSession : XP.gameSession;
        const { completedAssignments } = await saveGameResult(setId, game, score, total);
        await recordActivity(xp.current + bonus, newWords.current);
        setResult({ score, total, xp: xp.current + bonus + completedAssignments * 30, newWords: newWords.current, assignments: completedAssignments });
      } catch (e) {
        setError((e as Error).message ?? "Không lưu được kết quả");
        setResult({ score, total, xp: 0, newWords: 0, assignments: 0 });
      } finally {
        setSaving(false);
      }
    },
  };

  const empty =
    (["quiz", "sentence", "synonym"].includes(game) && questions.length === 0) ||
    (game === "fill" && fill.length === 0) ||
    (game === "scramble" && scramble.length === 0) ||
    (game === "matching" && matching.length === 0);

  const meta = GAMES.find((g) => g.id === game)!;
  const Icon = meta.icon;

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6 flex items-center justify-between gap-4">
        <Link href={backHref} className="inline-flex items-center gap-1.5 text-sm font-semibold text-mute-500 hover:text-ink-700">
          <ArrowLeft size={15} /> <span className="line-clamp-1">{title}</span>
        </Link>
        <Link href="/practice" className="text-xs font-semibold text-mute-400 hover:text-ink-700">All games</Link>
      </div>

      {!result && !empty && (
        <div className="mb-6">
          <div className="mb-2 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-lav-100 text-ink-700"><Icon size={16} /></span>
              <span className="font-semibold text-ink-800">{meta.name}</span>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <span className="text-mute-500">{Math.min(prog.done + 1, prog.total)} / {prog.total}</span>
              <span className="chip bg-lav-100 text-ink-700">Score {prog.score}</span>
            </div>
          </div>
          <ProgressBar value={prog.done} max={prog.total} />
        </div>
      )}

      {error && <div className="mb-4 rounded-xl bg-red-50 px-4 py-2.5 text-sm text-red-700">{error}</div>}

      {saving && (
        <div className="card flex items-center justify-center gap-2 p-16 text-mute-500"><Loader2 className="animate-spin" size={18} /> Đang lưu kết quả…</div>
      )}

      {empty && !result && (
        <div className="card p-10 text-center">
          <div className="h-display text-xl font-semibold text-ink-800">Bộ từ này chưa phù hợp với trò chơi này</div>
          <p className="mt-2 text-sm text-mute-500">Ví dụ: Word Scramble cần từ đơn, Fill in the Blanks cần câu ví dụ chứa từ. Hãy thử một trò chơi khác.</p>
          <Link href="/practice" className="btn-primary mt-6">Choose another game</Link>
        </div>
      )}

      {!result && !saving && !empty && (
        <>
          {game === "flashcards" && <Flashcards words={words} api={api} />}
          {["quiz", "sentence", "synonym"].includes(game) && <ChoiceGame questions={questions} api={api} />}
          {game === "fill" && <FillGame questions={fill} api={api} />}
          {game === "scramble" && <ScrambleGame questions={scramble} api={api} />}
          {game === "matching" && <MatchingGame rounds={matching} api={api} />}
        </>
      )}

      {result && <Finish result={result} wrong={wrong} game={game} restart={restart} backHref={backHref} />}
    </div>
  );
}

function Finish({ result, wrong, game, restart, backHref }: { result: { score: number; total: number; xp: number; newWords: number; assignments: number }; wrong: Word[]; game: GameId; restart: () => void; backHref: string }) {
  const pct = result.total ? Math.round((result.score / result.total) * 100) : 0;
  const msg = pct === 100 ? "Perfect score! 🏆" : pct >= 80 ? "Excellent work!" : pct >= 50 ? "Good effort – keep going!" : "Practice makes progress 🌱";
  return (
    <div className="animate-fade-up space-y-5">
      <div className="card overflow-hidden">
        <div className="bg-ink-800 px-6 py-10 text-center text-paper-100">
          <Trophy className="mx-auto text-lav-300" size={34} />
          <div className="h-display mt-3 text-5xl font-semibold">{pct}%</div>
          <div className="mt-1 text-paper-300/80">{result.score} / {result.total} · {gameName(game)}</div>
          <div className="mt-2 font-semibold text-lav-200">{msg}</div>
        </div>
        <div className="grid grid-cols-3 divide-x divide-paper-200 text-center">
          <div className="p-4"><div className="flex items-center justify-center gap-1 text-xl font-bold text-ink-800"><Sparkles size={16} className="text-lav-500" />+{result.xp}</div><div className="text-xs text-mute-500">XP earned</div></div>
          <div className="p-4"><div className="text-xl font-bold text-ink-800">{result.newWords}</div><div className="text-xs text-mute-500">new words</div></div>
          <div className="p-4"><div className="text-xl font-bold text-ink-800">{wrong.length}</div><div className="text-xs text-mute-500">to review</div></div>
        </div>
      </div>

      {wrong.length > 0 && (
        <div className="card p-5">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-ink-800"><RotateCcw size={15} className="text-amber-600" /> Đã thêm vào danh sách ôn tập</div>
          <div className="flex flex-wrap gap-2">
            {wrong.map((w) => (
              <Link key={w.id} href={`/word/${w.id}`} className="rounded-full bg-amber-50 px-3 py-1 text-sm font-semibold text-amber-800 hover:bg-amber-100">{w.word}</Link>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-wrap justify-center gap-2">
        <button onClick={restart} className="btn-primary"><RotateCcw size={16} /> Play again</button>
        {wrong.length > 0 && <Link href="/practice/flashcards?review=1" className="btn-soft">Review mistakes</Link>}
        <Link href="/practice" className="btn-outline">Try another game</Link>
        <Link href={backHref} className={clsx("btn-ghost")}>Back to words</Link>
      </div>
    </div>
  );
}
