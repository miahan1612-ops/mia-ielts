import Link from "next/link";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { effectiveStatus } from "@/lib/srs";
import { GAMES } from "@/lib/games";
import { Pos, ProgressBar, StatusChip } from "@/components/ui";
import { CATEGORY_LABEL, type VocabSet, type Word } from "@/lib/types";
import { library } from "@/lib/data";
import { useStore } from "@/lib/store";

export function SetPage({ set }: { set: VocabSet }) {
  const list = library().wordsBySet.get(set.id) ?? [];
  const map = useStore((s) => s.words);
  const learned = list.filter((w) => effectiveStatus(map[w.id]) !== "new").length;
  const tags = new Map<string, Word[]>();
  list.forEach((w) => tags.set(w.tag, [...(tags.get(w.tag) ?? []), w]));

  return (
    <div>
      <Link href={`/vocabulary/${set.category}`} className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-mute-500 hover:text-ink-700">
        <ArrowLeft size={15} /> {CATEGORY_LABEL[set.category]}
      </Link>

      <div className="mb-8 grid gap-6 lg:grid-cols-[1fr_340px] lg:items-end">
        <div className="animate-fade-up">
          <div className="mb-1.5 text-sm font-semibold text-lav-500">{set.group_name}</div>
          <h1 className="h-display text-3xl font-semibold text-ink-800 sm:text-4xl">{set.title}</h1>
          <p className="mt-2 max-w-2xl text-mute-500">{set.description}</p>
        </div>
        <div className="card p-4">
          <div className="mb-2 flex justify-between text-sm">
            <span className="font-semibold text-ink-700">Tiến độ của bạn</span>
            <span className="text-mute-500">{learned}/{list.length} từ</span>
          </div>
          <ProgressBar value={learned} max={list.length} />
        </div>
      </div>

      <section className="mb-10">
        <h2 className="mb-3 text-sm font-semibold text-mute-500">Luyện bộ từ này</h2>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {GAMES.map(({ id, name, icon: Icon }) => (
            <Link key={id} href={`/practice/${id}?set=${set.slug}`} className={id === "flashcards" ? "btn-primary shrink-0" : "btn-outline shrink-0"}>
              <Icon size={16} /> {name}
            </Link>
          ))}
        </div>
      </section>

      <div className="space-y-8">
        {[...tags.entries()].map(([tag, ws]) => (
          <section key={tag || "all"}>
            {tag && <h2 className="h-display mb-3 text-lg font-semibold text-ink-800">{tag}</h2>}
            <div className="card divide-y divide-paper-200 overflow-hidden">
              {ws.map((w) => (
                <Link key={w.id} href={`/word/${w.id}`} className="group flex items-center gap-4 px-5 py-4 transition hover:bg-lav-50/60">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                      <span className="h-display text-lg font-semibold text-ink-800">{w.word}</span>
                      <span className="text-sm text-mute-400">{w.ipa}</span>
                      <Pos pos={w.pos} />
                    </div>
                    <div className="mt-0.5 text-sm text-ink-700/80">
                      {w.meaning_vi}
                      {w.synonyms.length > 0 && <span className="hidden text-mute-400 md:inline"> · ≈ {w.synonyms.slice(0, 3).join(", ")}</span>}
                    </div>
                  </div>
                  <StatusChip status={effectiveStatus(map[w.id])} />
                  <ChevronRight size={16} className="shrink-0 text-mute-300 transition group-hover:translate-x-0.5 group-hover:text-ink-700" />
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
