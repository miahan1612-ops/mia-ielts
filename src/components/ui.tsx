import clsx from "clsx";
import type { WordStatus } from "@/lib/types";
import { STATUS_LABEL } from "@/lib/srs";

export function PageHeader({ eyebrow, title, subtitle, action }: { eyebrow?: string; title: string; subtitle?: string; action?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="animate-fade-up">
        {eyebrow && <div className="mb-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-lav-500">{eyebrow}</div>}
        <h1 className="h-display text-3xl font-semibold text-ink-800 sm:text-4xl">{title}</h1>
        {subtitle && <p className="mt-2 max-w-2xl text-sm text-mute-500 sm:text-base">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function ProgressBar({ value, max, className, tone = "mint" }: { value: number; max: number; className?: string; tone?: "mint" | "forest" }) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  return (
    <div className={clsx("h-2 w-full overflow-hidden rounded-full bg-paper-200", className)}>
      <div
        className={clsx("h-full rounded-full transition-all duration-700", tone === "mint" ? "bg-lav-400" : "bg-ink-600")}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

const STATUS_STYLE: Record<WordStatus, string> = {
  new: "bg-paper-200 text-mute-500",
  learning: "bg-lav-100 text-ink-600",
  review: "bg-amber-100 text-amber-800",
  mastered: "bg-ink-700 text-lav-100",
};

export function StatusChip({ status }: { status: WordStatus }) {
  return <span className={clsx("chip", STATUS_STYLE[status])}>{STATUS_LABEL[status]}</span>;
}

export function EmptyState({ title, text, action }: { title: string; text?: string; action?: React.ReactNode }) {
  return (
    <div className="card flex flex-col items-center px-6 py-12 text-center">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-lav-50 text-2xl">🌿</div>
      <div className="h-display text-lg font-semibold text-ink-800">{title}</div>
      {text && <p className="mt-1 max-w-sm text-sm text-mute-500">{text}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function Pos({ pos }: { pos: string }) {
  return <span className="text-xs font-medium italic text-mute-400">{pos}</span>;
}
