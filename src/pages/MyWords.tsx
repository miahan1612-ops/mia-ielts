import Link from "next/link";
import clsx from "clsx";
import { todayVN } from "@/lib/dates";
import { effectiveStatus, INTERVALS } from "@/lib/srs";
import { EmptyState, PageHeader } from "@/components/ui";
import { WordList } from "@/components/WordList";
import { useStore } from "@/lib/store";
import { joinRows } from "@/lib/stats";

export function ReviewPage() {
  const words = useStore((s) => s.words);
  const today = todayVN();
  const rows = joinRows(Object.values(words).filter((r) => effectiveStatus(r, today) === "review").sort((a, b) => (a.due_date ?? "").localeCompare(b.due_date ?? "")));
  return (
    <div>
      <PageHeader
        eyebrow="Smart Review"
        title="Review Today"
        subtitle={`Lịch ôn tập: ${INTERVALS.join(" → ")} ngày. Trả lời sai, từ sẽ quay lại danh sách ôn ngay hôm nay.`}
        action={rows.length > 0 && (
          <div className="flex gap-2">
            <Link href="/practice/flashcards?review=1" className="btn-primary">Ôn bằng flashcards</Link>
            <Link href="/practice/quiz?review=1" className="btn-outline">Quiz</Link>
          </div>
        )}
      />
      {rows.length ? <WordList rows={rows} showDue /> : (
        <EmptyState title="Không có từ nào cần ôn hôm nay" text="Bạn đã ôn tập đầy đủ. Hãy học thêm từ mới để xây dựng vốn từ!" action={<Link href="/vocabulary" className="btn-primary">Học từ mới</Link>} />
      )}
    </div>
  );
}

const TABS = [
  { id: "saved", label: "Saved" },
  { id: "learning", label: "Learning" },
  { id: "review", label: "To review" },
  { id: "mastered", label: "Mastered" },
] as const;
type Tab = (typeof TABS)[number]["id"];

export function MyWordsPage({ tab }: { tab: string }) {
  const words = useStore((s) => s.words);
  const today = todayVN();
  const all = joinRows(Object.values(words).sort((a, b) => (b.last_reviewed ?? "").localeCompare(a.last_reviewed ?? "")));
  const groups: Record<Tab, typeof all> = {
    saved: all.filter((r) => r.saved),
    learning: all.filter((r) => effectiveStatus(r, today) === "learning"),
    review: all.filter((r) => effectiveStatus(r, today) === "review"),
    mastered: all.filter((r) => effectiveStatus(r, today) === "mastered"),
  };
  const active: Tab = (TABS.find((t) => t.id === tab)?.id ?? "saved");
  const rows = groups[active];
  const practice = active === "saved" ? "saved=1" : active === "review" ? "review=1" : null;

  return (
    <div>
      <PageHeader eyebrow="My Vocabulary" title="Từ vựng của tôi" subtitle="Những từ bạn đã lưu và đang học, sắp xếp theo trạng thái ghi nhớ." />
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1 rounded-2xl bg-paper-200 p-1">
          {TABS.map((t) => (
            <Link key={t.id} href={`/my-vocabulary/${t.id}`} className={clsx("rounded-xl px-3.5 py-2 text-sm font-semibold transition", active === t.id ? "bg-white text-ink-800 shadow-soft" : "text-mute-500 hover:text-ink-700")}>
              {t.label} <span className="ml-1 text-xs text-mute-400">{groups[t.id].length}</span>
            </Link>
          ))}
        </div>
        {practice && rows.length > 0 && <Link href={`/practice/flashcards?${practice}`} className="btn-primary">Luyện những từ này</Link>}
      </div>
      {rows.length ? <WordList rows={rows} showDue={active !== "saved"} /> : (
        <EmptyState
          title={active === "saved" ? "Chưa có từ nào được lưu" : "Chưa có từ nào ở mục này"}
          text={active === "saved" ? "Nhấn “Add to My Vocabulary” trên trang chi tiết của từ để lưu lại." : "Hãy học flashcards hoặc chơi game để bắt đầu."}
          action={<Link href="/vocabulary" className="btn-primary">Khám phá kho từ</Link>}
        />
      )}
    </div>
  );
}
