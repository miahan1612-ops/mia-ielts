import { useEffect, useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { EmptyState } from "@/components/ui";
import { useRoute } from "@/router";
import { library, loadLibrary } from "@/lib/data";
import { GAMES, type GameId } from "@/lib/games";
import type { Category } from "@/lib/types";
import { Dashboard } from "@/pages/Dashboard";
import { VocabularyPage, CATS } from "@/pages/Vocabulary";
import { SetPage } from "@/pages/SetPage";
import { WordPage } from "@/pages/WordPage";
import { GamePage, PracticePage } from "@/pages/Practice";
import { MyWordsPage, ReviewPage } from "@/pages/MyWords";
import { TestPage, TestsPage } from "@/pages/Tests";
import { TESTS } from "@/tests";
import { GrammarPage, GrammarTopicPage } from "@/pages/Grammar";
import { TOPICS } from "@/grammar";

function NotFound() {
  return <EmptyState title="Không tìm thấy trang" text="Trang này không tồn tại hoặc đã được đổi tên." action={<Link href="/" className="btn-primary">Về trang chủ</Link>} />;
}

function Page() {
  const { path, query, full } = useRoute();
  const lib = library();
  const parts = path.split("/").filter(Boolean);
  const titles: Record<string, string> = { "": "Home", vocabulary: "Vocabulary", word: "Word", practice: "Practice", review: "Review Today", "my-vocabulary": "My Vocabulary", tests: "Kiểm tra", grammar: "Ngữ pháp" };
  useEffect(() => {
    document.title = `${titles[parts[0] ?? ""] ?? "MIA IELTS"} · MIA IELTS`;
  }, [parts[0]]);

  switch (parts[0]) {
    case undefined:
      return <Dashboard />;
    case "vocabulary": {
      const second = parts[1];
      if (second && !CATS.some((c) => c.id === second)) {
        const set = lib.setBySlug.get(second);
        return set ? <SetPage key={set.id} set={set} /> : <NotFound />;
      }
      return <VocabularyPage cat={(second ?? query.get("c") ?? "speaking") as Category} q={query.get("q") ?? ""} />;
    }
    case "word": {
      const w = lib.wordById.get(parts[1] ?? "");
      return w ? <WordPage key={w.id} w={w} /> : <NotFound />;
    }
    case "practice": {
      const game = parts[1];
      if (!game) return <PracticePage />;
      if (!GAMES.some((g) => g.id === game)) return <NotFound />;
      // Without a source (e.g. after a reload), go back to the picker.
      if (![...query.keys()].length) return <PracticePage />;
      return <GamePage key={full} game={game as GameId} query={query} />;
    }
    case "review":
      return <ReviewPage />;
    case "tests": {
      if (!parts[1]) return <TestsPage />;
      const t = TESTS.find((x) => x.id === parts[1]);
      return t ? <TestPage key={t.id} test={t} /> : <NotFound />;
    }
    case "grammar": {
      if (!parts[1]) return <GrammarPage />;
      const t = TOPICS.find((x) => x.id === parts[1]);
      return t ? <GrammarTopicPage key={t.id} topic={t} /> : <NotFound />;
    }
    case "my-vocabulary":
      return <MyWordsPage tab={parts[1] ?? query.get("tab") ?? "saved"} />;
    default:
      return <NotFound />;
  }
}

export function App() {
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const [kb, setKb] = useState(0);
  useEffect(() => {
    loadLibrary((n) => setKb(Math.round(n / 1024)))
      .then(() => setState("ready"))
      .catch(() => setState("error"));
  }, []);

  if (state !== "ready") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 p-6 text-center">
        <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden><rect width="64" height="64" rx="18" fill="#938BF3" /><path d="M16 44V22l10 13 10-13v22" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /><circle cx="47" cy="42" r="4.5" fill="#FFB27E" /></svg>
        {state === "loading" ? (
          <p className="text-sm text-mute-500">Đang tải kho từ vựng… {kb > 0 && `${kb} KB`}</p>
        ) : (
          <>
            <p className="text-sm text-ink-700">Không tải được kho từ vựng.</p>
            <button className="btn-primary" onClick={() => location.reload()}>Thử lại</button>
          </>
        )}
      </div>
    );
  }
  return (
    <AppShell>
      <Page />
    </AppShell>
  );
}
