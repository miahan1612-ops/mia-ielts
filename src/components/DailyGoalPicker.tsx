import clsx from "clsx";
import { update, useStore } from "@/lib/store";

export function DailyGoalPicker() {
  const goal = useStore((s) => s.daily_goal);
  return (
    <div className="flex gap-1.5">
      {[5, 10, 15, 20].map((g) => (
        <button
          key={g}
          onClick={() => update((s) => ({ ...s, daily_goal: g }))}
          aria-pressed={goal === g}
          className={clsx(
            "rounded-lg px-2.5 py-1 text-xs font-semibold transition",
            goal === g ? "bg-ink-700 text-paper-100" : "bg-paper-200 text-ink-700 hover:bg-paper-300",
          )}
        >
          {g}
        </button>
      ))}
    </div>
  );
}
