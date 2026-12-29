import { useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { Search, Mic, BarChart3, PenLine, Zap, ChevronRight, Headphones, BookOpenText } from "lucide-react";
import { PageHeader, ProgressBar, Pos } from "@/components/ui";
import { CATEGORY_LABEL, type Category, type VocabSet } from "@/lib/types";
import { library } from "@/lib/data";
import { useStore } from "@/lib/store";
import { navigate } from "@/router";

export const CATS: { id: Category; icon: typeof Mic; blurb: string }[] = [
  { id: "speaking", icon: Mic, blurb: "Part 1, 2, 3 theo chủ đề" },
  { id: "writing1", icon: BarChart3, blurb: "7 dạng biểu đồ + bài giảng" },
  { id: "writing2", icon: PenLine, blurb: "20 chủ đề + bài giảng" },
  { id: "listening", icon: Headphones, blurb: "Từ hay gặp Part 1–4" },
  { id: "reading", icon: BookOpenText, blurb: "Chủ đề bài đọc học thuật" },
  { id: "verbs", icon: Zap, blurb: "Động từ thay thế" },
];

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d");

export function VocabularyPage({ cat, q }: { cat: Category; q: string }) {
  const lib = library();
  const words = useStore((s) => s.words);

  if (q.trim()) {
    const t = norm(q.trim());
    const found = lib.words.filter((w) => norm(w.word).includes(t) || norm(w.meaning_vi).includes(t)).sort((a, b) => a.word.localeCompare(b.word)).slice(0, 80);
    return (
      <div>
        <PageHeader eyebrow="Vocabulary Library" title={`Kết quả cho “${q}”`} subtitle={`${found.length} từ`} />
        <SearchBox q={q} />
        <div className="card mt-6 divide-y divide-paper-200 overflow-hidden">
          {found.map((w) => {
            const set = lib.setById.get(w.set_id)!;
            return (
              <Link key={w.id} href={`/word/${w.id}`} className="flex items-center gap-4 px-5 py-3.5 hover:bg-paper-100">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="font-semibold text-ink-800">{w.word}</span>
                    <span className="text-xs text-mute-400">{w.ipa}</span>
                    <Pos pos={w.pos} />
                  </div>
                  <div className="truncate text-sm text-mute-500">{w.meaning_vi}</div>
                </div>
                <span className="hidden text-xs text-mute-400 sm:block">{set.group_name} · {set.title}</span>
                <ChevronRight size={16} className="text-mute-300" />
              </Link>
            );
          })}
          {!found.length && <div className="p-8 text-center text-sm text-mute-500">Không tìm thấy từ nào.</div>}
        </div>
      </div>
    );
  }

  const sets = lib.sets.filter((s) => s.category === cat);
  const groups = new Map<string, VocabSet[]>();
  sets.forEach((s) => groups.set(s.group_name, [...(groups.get(s.group_name) ?? []), s]));

  return (
    <div>
      <PageHeader eyebrow="Vocabulary Library" title="Kho từ vựng IELTS" subtitle="Từ vựng chọn lọc theo kỹ năng và chủ đề, kèm IPA, collocations, ví dụ thực tế và cách dùng." />
      <SearchBox />

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
        {CATS.map(({ id, icon: Icon, blurb }) => (
          <Link
            key={id}
            href={`/vocabulary/${id}`}
            className={clsx("rounded-3xl border p-4 transition", id === cat ? "border-ink-700 bg-ink-700 text-paper-100 shadow-lift" : "border-paper-300/70 bg-white text-ink-800 hover:border-mute-300")}
          >
            <Icon size={20} className={id === cat ? "text-lav-300" : "text-lav-500"} />
            <div className="mt-3 text-sm font-semibold">{CATEGORY_LABEL[id]}</div>
            <div className={clsx("text-xs", id === cat ? "text-paper-300/70" : "text-mute-400")}>{blurb}</div>
          </Link>
        ))}
      </div>

      <div className="mt-10 space-y-10">
        {[...groups.entries()].map(([group, list]) => (
          <section key={group}>
            {cat !== "verbs" && <h2 className="h-display mb-4 text-xl font-semibold text-ink-800">{group}</h2>}
            {group.startsWith("Focus Speaking") && (
              <p className="-mt-2 mb-4 text-sm text-mute-500">Gồm 4 chủ đề Part 1 mới, 8 đề Part 2 &amp; 3 và Idioms. 12 chủ đề Part 1 còn lại của đợt này nằm trong nhóm “Speaking Quý 3/2026 – Part 1” bên dưới.</p>
            )}
            <div className={clsx("grid gap-3", cat === "verbs" ? "grid-cols-1" : "sm:grid-cols-2 lg:grid-cols-3")}>
              {list.map((s) => {
                const ws = lib.wordsBySet.get(s.id) ?? [];
                const done = ws.filter((w) => words[w.id] && words[w.id].status !== "new").length;
                return (
                  <Link key={s.id} href={`/vocabulary/${s.slug}`} className="card group p-4 transition hover:-translate-y-0.5 hover:shadow-lift">
                    <div className="flex items-start justify-between gap-2">
                      <div className="font-semibold text-ink-800">{s.title}</div>
                      <ChevronRight size={16} className="mt-0.5 shrink-0 text-mute-300 transition group-hover:text-ink-700" />
                    </div>
                    {cat === "verbs" && <p className="mt-1 text-sm text-mute-500">{s.description}</p>}
                    <div className="mt-3 flex items-center gap-3">
                      <ProgressBar value={done} max={ws.length} className="h-1.5" />
                      <span className="shrink-0 text-xs font-medium text-mute-400">{done}/{ws.length}</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

function SearchBox({ q = "" }: { q?: string }) {
  const [v, setV] = useState(q);
  return (
    <form
      onSubmit={(e) => { e.preventDefault(); navigate(v.trim() ? `/vocabulary?q=${encodeURIComponent(v.trim())}` : "/vocabulary"); }}
      className="relative max-w-xl"
      role="search"
    >
      <Search size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-mute-400" />
      <input value={v} onChange={(e) => setV(e.target.value)} className="input pl-10 text-base sm:text-sm" placeholder="Tìm từ tiếng Anh hoặc nghĩa tiếng Việt…" aria-label="Tìm từ" />
    </form>
  );
}
