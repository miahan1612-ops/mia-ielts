import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Pos, StatusChip } from "./ui";
import { effectiveStatus } from "@/lib/srs";
import { formatDate } from "@/lib/dates";
import type { Row } from "@/lib/stats";

export function WordList({ rows, showDue = false }: { rows: Row[]; showDue?: boolean }) {
  return (
    <div className="card divide-y divide-paper-200 overflow-hidden">
      {rows.map((r) => (
        <Link key={r.word_id} href={`/word/${r.word_id}`} className="group flex items-center gap-4 px-5 py-3.5 transition hover:bg-lav-50/60">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline gap-x-2.5">
              <span className="font-semibold text-ink-800">{r.word.word}</span>
              <span className="text-xs text-mute-400">{r.word.ipa}</span>
              <Pos pos={r.word.pos} />
            </div>
            <div className="truncate text-sm text-mute-500">{r.word.meaning_vi} <span className="text-mute-300">· {r.word.set?.title}</span></div>
          </div>
          {showDue && r.due_date && <span className="hidden text-xs text-mute-400 sm:inline">due {formatDate(r.due_date)}</span>}
          <StatusChip status={effectiveStatus(r)} />
          <ChevronRight size={16} className="text-mute-300 group-hover:text-ink-700" />
        </Link>
      ))}
    </div>
  );
}
