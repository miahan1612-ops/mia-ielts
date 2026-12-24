import { useEffect, useMemo, useState } from "react";
import clsx from "clsx";
import { ArrowRight } from "lucide-react";
import type { MatchRound } from "@/lib/questions";
import { shuffle } from "@/lib/questions";
import type { GameApi } from "./GameClient";

const MODE_LABEL = { meaning: "nghĩa tiếng Việt", synonym: "synonym", collocation: "collocation phù hợp" };

export function MatchingGame({ rounds, api }: { rounds: MatchRound[]; api: GameApi }) {
  const total = rounds.reduce((n, r) => n + r.pairs.length, 0);
  const [r, setR] = useState(0);
  const [left, setLeft] = useState<number | null>(null);
  const [matched, setMatched] = useState<number[]>([]);
  const [missed, setMissed] = useState<number[]>([]); // pairs with at least one wrong attempt
  const [flash, setFlash] = useState<{ l: number; rt: number } | null>(null);
  const [score, setScore] = useState(0);
  const [doneBefore, setDoneBefore] = useState(0);
  const round = rounds[r];
  const rightOrder = useMemo(() => shuffle(round.pairs.map((_, k) => k)), [round]);

  useEffect(() => { api.progress(0, total, 0); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  function pickRight(k: number) {
    if (left === null || matched.includes(k)) return;
    if (k === left) {
      const firstTry = !missed.includes(k);
      const s = firstTry ? score + 1 : score;
      setScore(s);
      if (firstTry) api.answer(round.pairs[k].word, true);
      const m = [...matched, k];
      setMatched(m);
      setLeft(null);
      api.progress(doneBefore + m.length, total, s);
    } else {
      setFlash({ l: left, rt: k });
      setTimeout(() => setFlash(null), 450);
      if (!missed.includes(left)) {
        setMissed([...missed, left]);
        api.answer(round.pairs[left].word, false);
      }
      setLeft(null);
    }
  }

  const roundDone = matched.length === round.pairs.length;

  function nextRound() {
    if (r + 1 >= rounds.length) return api.finish(score, total);
    setDoneBefore(doneBefore + round.pairs.length);
    setR(r + 1); setMatched([]); setMissed([]); setLeft(null);
  }

  const modes = [...new Set(round.pairs.map((p) => (p.right === p.word.meaning_vi ? "meaning" : round.mode)))] as (keyof typeof MODE_LABEL)[];

  return (
    <div key={r} className="animate-fade-up">
      <div className="card p-5 sm:p-7">
        <div className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-lav-500">Round {r + 1} / {rounds.length}</div>
        <h2 className="mb-5 font-semibold text-ink-800">Nối mỗi từ với {modes.map((m) => MODE_LABEL[m]).join(" hoặc ")}</h2>
        <div className="grid grid-cols-2 gap-3 sm:gap-5">
          <div className="space-y-2.5">
            {round.pairs.map((p, k) => (
              <button
                key={k}
                onClick={() => !matched.includes(k) && setLeft(k)}
                disabled={matched.includes(k)}
                className={clsx(
                  "w-full rounded-xl border px-3 py-3 text-left text-sm font-semibold transition sm:px-4",
                  matched.includes(k) ? "border-lav-200 bg-lav-50 text-lav-500 opacity-60" :
                  flash?.l === k ? "animate-shake border-red-300 bg-red-50 text-red-700" :
                  left === k ? "border-ink-700 bg-ink-700 text-paper-100" : "border-paper-300 bg-white text-ink-800 hover:border-lav-300",
                )}
              >
                {p.left}
              </button>
            ))}
          </div>
          <div className="space-y-2.5">
            {rightOrder.map((k) => (
              <button
                key={k}
                onClick={() => pickRight(k)}
                disabled={matched.includes(k)}
                className={clsx(
                  "w-full rounded-xl border px-3 py-3 text-left text-sm transition sm:px-4",
                  matched.includes(k) ? "border-lav-200 bg-lav-50 text-lav-500 opacity-60" :
                  flash?.rt === k ? "animate-shake border-red-300 bg-red-50 text-red-700" :
                  left !== null ? "border-paper-300 bg-white text-ink-800 hover:border-lav-400 hover:bg-lav-50" : "border-paper-300 bg-white text-ink-700",
                )}
              >
                {round.pairs[k].right}
              </button>
            ))}
          </div>
        </div>
        {!roundDone && <p className="mt-4 text-center text-xs text-mute-400">Chọn một từ bên trái, sau đó chọn đáp án tương ứng bên phải.</p>}
      </div>
      {roundDone && (
        <div className="mt-4 flex animate-fade-up items-center justify-between rounded-2xl border border-lav-200 bg-lav-50 p-5">
          <div className="text-sm text-ink-700">
            <b>Round complete!</b> {missed.length ? `${missed.length} từ được thêm vào danh sách ôn tập.` : "Không sai lần nào 🎉"}
          </div>
          <button onClick={nextRound} className="btn-primary">{r + 1 >= rounds.length ? "See results" : "Next round"} <ArrowRight size={16} /></button>
        </div>
      )}
    </div>
  );
}
