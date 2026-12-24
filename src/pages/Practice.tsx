import Link from "next/link";
import { PageHeader, EmptyState } from "@/components/ui";
import { PracticePicker } from "@/components/PracticePicker";
import { GameClient } from "@/components/games/GameClient";
import { library } from "@/lib/data";
import { getState, useStore } from "@/lib/store";
import { computeStats } from "@/lib/stats";
import { todayVN } from "@/lib/dates";
import { shuffle } from "@/lib/questions";
import { effectiveStatus } from "@/lib/srs";
import type { GameId } from "@/lib/games";
import type { VocabSet, Word } from "@/lib/types";

const SESSION = 20;

export function PracticePage() {
  const stats = useStore(computeStats);
  return (
    <div>
      <PageHeader
        eyebrow="Practice Zone"
        title="Luyện tập & ghi nhớ"
        subtitle="Chọn một bộ từ, hệ thống tự tạo trò chơi từ chính bộ từ đó. Câu trả lời sai sẽ được đưa vào danh sách ôn tập."
      />
      <PracticePicker sets={library().sets} dueCount={stats.due} savedCount={stats.saved} />
    </div>
  );
}

/** Builds one game session. The word list is fixed when the page opens (the `key` remounts it per route). */
export function GamePage({ game, query }: { game: GameId; query: URLSearchParams }) {
  const lib = library();
  const state = getState();
  const today = todayVN();
  const setSlug = query.get("set");
  const wordId = query.get("word");
  const review = query.get("review");
  const saved = query.get("saved");

  let words: Word[] = [];
  let pool: Word[] = [];
  let set: VocabSet | undefined;
  let title = "";
  let backHref = "/practice";

  if (setSlug) {
    set = lib.setBySlug.get(setSlug);
    if (set) {
      title = `${set.group_name} · ${set.title}`;
      backHref = `/vocabulary/${set.slug}`;
      pool = lib.wordsBySet.get(set.id) ?? [];
      words = pool;
    }
  } else if (review || saved) {
    const rows = Object.values(state.words)
      .filter((r) => (saved ? r.saved : effectiveStatus(r, today) === "review"))
      .sort((a, b) => (a.due_date ?? "").localeCompare(b.due_date ?? ""))
      .slice(0, 200);
    words = rows.map((r) => lib.wordById.get(r.word_id)).filter((w): w is Word => !!w);
    title = saved ? "My saved words" : "Review Today";
    const setIds = [...new Set(words.map((w) => w.set_id))].slice(0, 6);
    const extra = setIds.flatMap((id) => lib.wordsBySet.get(id) ?? []);
    pool = [...words, ...extra.filter((w) => !words.some((x) => x.id === w.id))];
  } else if (wordId) {
    const w = lib.wordById.get(wordId);
    if (w) {
      pool = lib.wordsBySet.get(w.set_id) ?? [];
      set = lib.setById.get(w.set_id);
      title = w.word;
      backHref = `/word/${w.id}`;
    }
  }

  const map = state.words;
  if (wordId) {
    const target = lib.wordById.get(wordId);
    if (target) words = game === "flashcards" ? [target] : [target, ...shuffle(pool.filter((w) => w.id !== target.id)).slice(0, 4)];
  } else if (words.length > SESSION) {
    const rank = (w: Word) => ({ review: 0, learning: 1, new: 2, mastered: 3 })[effectiveStatus(map[w.id], today)];
    words = shuffle(words).sort((a, b) => rank(a) - rank(b)).slice(0, SESSION);
  }
  words = game === "flashcards" && !wordId ? words : shuffle(words);

  if (!words.length) {
    return (
      <EmptyState
        title="Không có từ nào để luyện"
        text={review ? "Bạn không có từ nào cần ôn hôm nay. Hãy học thêm từ mới!" : "Hãy chọn một bộ từ trong Practice Zone."}
        action={<Link href="/practice" className="btn-primary">Về Practice Zone</Link>}
      />
    );
  }

  return (
    <GameClient
      game={game}
      words={words}
      pool={pool.length >= 4 ? pool : words}
      userWords={map}
      setId={set?.id ?? null}
      title={title}
      backHref={backHref}
    />
  );
}
