import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import clsx from "clsx";
import { BookOpen, Home, Gamepad2, Bookmark, RotateCcw, ClipboardCheck, SpellCheck, Flame, Search, ArrowRight, CalendarDays } from "lucide-react";
import { LogoMark } from "./Logo";
import { currentStreak, useStore } from "@/lib/store";
import { computeStats } from "@/lib/stats";

const STUDENT_NAV = [
  { href: "/", label: "Home", icon: Home },
  { href: "/vocabulary", label: "Vocabulary", icon: BookOpen },
  { href: "/practice", label: "Practice", icon: Gamepad2 },
  { href: "/my-vocabulary", label: "My Words", icon: Bookmark },
  { href: "/review", label: "Review", icon: RotateCcw },
  { href: "/grammar", label: "Ngữ pháp", icon: SpellCheck },
  { href: "/tests", label: "Kiểm tra", icon: ClipboardCheck },
];

function TodayPill() {
  const label = new Date().toLocaleDateString("en-GB", { timeZone: "Asia/Ho_Chi_Minh", weekday: "short", day: "numeric", month: "short" });
  return (
    <span className="hidden items-center gap-2 rounded-full border border-paper-300 bg-white px-4 py-2 text-sm font-semibold text-ink-700 sm:inline-flex">
      <CalendarDays size={16} className="text-lav-500" /> {label}
    </span>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const nav = STUDENT_NAV;
  const streak = useStore(currentStreak);
  const due = useStore((s) => computeStats(s).due);
  const name = useStore((s) => s.name);
  const active = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href) || (href === "/vocabulary" && pathname.startsWith("/word"));

  function search(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const q = String(new FormData(e.currentTarget).get("q") ?? "").trim();
    if (q) router.push(`/vocabulary?q=${encodeURIComponent(q)}`);
  }

  const initials = name.trim() ? name.trim().split(" ").map((s) => s[0]).slice(-2).join("").toUpperCase() : "MI";

  return (
    <div className="min-h-screen lg:pl-[17rem]">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-3 left-3 z-30 hidden w-64 flex-col rounded-[2rem] bg-ink-900 px-4 py-6 text-paper-100 lg:flex">
        <Link href="/" className="flex items-center gap-2.5 px-2">
          <LogoMark className="h-9 w-9" />
          <span className="leading-tight">
            <span className="h-display block text-lg font-semibold">MIA <span className="text-lav-300">IELTS</span></span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.18em] text-mute-300">Vocabulary</span>
          </span>
        </Link>
        <nav className="mt-10 flex flex-col gap-1.5">
          {nav.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={clsx(
                "flex items-center gap-3 rounded-full px-4 py-3 text-sm font-semibold transition",
                active(href) ? "bg-lav-400 text-white" : "text-paper-300/80 hover:bg-white/5 hover:text-paper-100",
              )}
            >
              <Icon size={18} strokeWidth={2} />
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex-1" />

        {/* Promo card – a real shortcut */}
        <Link
          href="/review"
          className="group relative mb-4 overflow-hidden rounded-3xl bg-[#CFE6FF] p-4 text-ink-900"
        >
          <svg className="absolute -right-4 -top-4 h-24 w-24 text-[#A9D2FF]" viewBox="0 0 100 100" aria-hidden>
            <circle cx="50" cy="50" r="46" fill="currentColor" />
            <path d="M30 58c10-22 30-26 42-20-14 2-24 10-30 24" fill="#FFFFFF" opacity=".9" />
          </svg>
          <div className="relative">
            <div className="text-sm font-bold">Smart Review</div>
            <p className="mt-1 max-w-[11rem] text-xs text-ink-700">
              {due > 0 ? `${due} từ đang chờ ôn. ` : ""}Ôn đúng lúc theo lịch 1-3-7-14-30 ngày để nhớ lâu hơn.
            </p>
            <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-ink-900 px-3 py-1.5 text-xs font-semibold text-paper-100">
              Review now <ArrowRight size={12} className="transition group-hover:translate-x-0.5" />
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-3 rounded-full bg-white/5 p-1.5 pr-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-peach-300 text-xs font-bold text-ink-900">{initials}</div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-semibold">{name.trim() || "Bạn"}</div>
            <div className="text-[11px] text-mute-300">Tiến độ lưu trên trình duyệt này</div>
          </div>
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between bg-ink-900 px-4 py-3 text-paper-100 lg:hidden">
        <Link href="/" className="flex items-center gap-2">
          <LogoMark className="h-8 w-8" />
          <span className="h-display font-semibold">MIA <span className="text-lav-300">IELTS</span></span>
        </Link>
        <div className="flex items-center gap-3">
          {(
            <span className="flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-sm font-bold text-orange-300">
              <Flame size={15} className="fill-orange-400 text-orange-400" />
              {streak}
            </span>
          )}
        </div>
      </header>

      <div className="mx-auto max-w-[88rem] px-4 pb-28 pt-5 sm:px-6 lg:px-8 lg:pb-12 lg:pt-6">
        {/* Desktop top bar */}
        <div className="mb-6 hidden items-center gap-3 lg:flex">
          <form onSubmit={search} className="relative max-w-md flex-1">
            <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-mute-400" />
            <input name="q" placeholder="Search a word, e.g. fluctuate…" className="w-full rounded-full border border-paper-300 bg-white py-2.5 pl-11 pr-4 text-sm outline-none transition placeholder:text-mute-400 focus:border-lav-400 focus:ring-4 focus:ring-lav-100" />
          </form>
          <div className="flex-1" />
          <TodayPill />
          {(
            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-4 py-2 text-sm font-bold text-orange-600" title="Daily streak">
              <Flame size={16} className="fill-orange-400 text-orange-500" /> {streak} day{streak === 1 ? "" : "s"}
            </span>
          )}
        </div>
        <main>{children}</main>
      </div>

      {/* Mobile bottom nav */}
      <nav className="fixed inset-x-3 bottom-3 z-30 flex rounded-full bg-ink-900 px-1 py-1 pb-[max(0.25rem,env(safe-area-inset-bottom))] lg:hidden">
        {nav.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            aria-label={label}
            className={clsx(
              "flex flex-1 flex-col items-center gap-0.5 rounded-full py-2 text-[10px] font-semibold transition",
              active(href) ? "bg-lav-400 text-white" : "text-paper-300/70",
            )}
          >
            <Icon size={18} />
            <span className="max-w-full truncate px-1">{label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
