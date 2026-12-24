import { useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { GAMES } from "@/lib/games";
import { CATEGORY_LABEL, type VocabSet } from "@/lib/types";

export function PracticePicker({ sets, dueCount, savedCount }: { sets: VocabSet[]; dueCount: number; savedCount: number }) {
  const [source, setSource] = useState<string>(dueCount > 0 ? "review" : sets[0]?.slug ?? "");
  const query = source === "review" ? "review=1" : source === "saved" ? "saved=1" : `set=${source}`;
  const grouped = new Map<string, VocabSet[]>();
  sets.forEach((s) => {
    const key = s.category === "speaking" ? `Speaking · ${s.group_name.split("–")[0].trim()}` : CATEGORY_LABEL[s.category];
    grouped.set(key, [...(grouped.get(key) ?? []), s]);
  });
  const disabled = (source === "review" && dueCount === 0) || (source === "saved" && savedCount === 0);

  return (
    <div className="space-y-8">
      <section className="card p-5 sm:p-6">
        <div className="label">1 · Choose what to practise</div>
        <div className="mt-2 grid gap-3 sm:grid-cols-[auto_auto_1fr]">
          <button
            onClick={() => setSource("review")}
            className={clsx("rounded-xl border px-4 py-3 text-left text-sm transition", source === "review" ? "border-ink-700 bg-ink-700 text-paper-100" : "border-paper-300 hover:border-mute-300")}
          >
            <div className="font-semibold">Review Today</div>
            <div className={clsx("text-xs", source === "review" ? "text-lav-200" : "text-mute-400")}>{dueCount} words due</div>
          </button>
          <button
            onClick={() => setSource("saved")}
            className={clsx("rounded-xl border px-4 py-3 text-left text-sm transition", source === "saved" ? "border-ink-700 bg-ink-700 text-paper-100" : "border-paper-300 hover:border-mute-300")}
          >
            <div className="font-semibold">My saved words</div>
            <div className={clsx("text-xs", source === "saved" ? "text-lav-200" : "text-mute-400")}>{savedCount} words</div>
          </button>
          <select
            value={source === "review" || source === "saved" ? "" : source}
            onChange={(e) => setSource(e.target.value)}
            className={clsx("input h-full", source !== "review" && source !== "saved" && "border-ink-700 ring-4 ring-lav-100")}
          >
            <option value="" disabled>Or pick a topic / vocabulary set…</option>
            {[...grouped.entries()].map(([g, list]) => (
              <optgroup key={g} label={g}>
                {list.map((s) => <option key={s.id} value={s.slug}>{s.title}</option>)}
              </optgroup>
            ))}
          </select>
        </div>
      </section>

      <section>
        <div className="label">2 · Choose a game</div>
        <div className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {GAMES.map(({ id, name, vi, icon: Icon }, i) => (
            <Link
              key={id}
              href={disabled ? "#" : `/practice/${id}?${query}`}
              aria-disabled={disabled}
              className={clsx("card group flex items-start gap-4 p-5 transition", disabled ? "pointer-events-none opacity-50" : "hover:-translate-y-0.5 hover:shadow-lift")}
              style={{ animationDelay: `${i * 40}ms` }}
            >
              <div className={clsx("flex h-11 w-11 shrink-0 items-center justify-center rounded-xl", i === 0 ? "bg-ink-700 text-lav-200" : "bg-lav-100 text-ink-700")}>
                <Icon size={20} />
              </div>
              <div>
                <div className="font-semibold text-ink-800">{name}</div>
                <div className="mt-0.5 text-sm text-mute-500">{vi}</div>
              </div>
            </Link>
          ))}
        </div>
        {disabled && <p className="mt-3 text-sm text-mute-500">Chưa có từ nào ở mục này – hãy chọn một chủ đề khác.</p>}
      </section>
    </div>
  );
}
