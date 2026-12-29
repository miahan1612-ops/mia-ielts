import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Flame, Sparkles, Trophy, RotateCcw, BookOpen, Check, Mic, BarChart3, PenLine, Headphones, BookOpenText, Zap, GraduationCap, ClipboardCheck, Copy, Upload, Trash2, Save } from "lucide-react";
import clsx from "clsx";
import { addDays, todayVN } from "@/lib/dates";
import { DailyGoalPicker } from "@/components/DailyGoalPicker";
import { CATEGORY_LABEL, type Category } from "@/lib/types";
import { library } from "@/lib/data";
import { currentStreak, exportCode, importCode, resetAll, storageOk, update, useStore } from "@/lib/store";
import { computeBadges, computeStats } from "@/lib/stats";
import { TESTS, questionCount } from "@/tests";
import { formatDate } from "@/lib/dates";

const CAT_CHIPS: { id: Category; icon: typeof Mic }[] = [
  { id: "speaking", icon: Mic },
  { id: "writing1", icon: BarChart3 },
  { id: "writing2", icon: PenLine },
  { id: "listening", icon: Headphones },
  { id: "reading", icon: BookOpenText },
  { id: "verbs", icon: Zap },
];

function GoalRing({ value, max }: { value: number; max: number }) {
  const pct = max > 0 ? Math.min(1, value / max) : 0;
  const r = 42;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 100 100" className="h-28 w-28 -rotate-90">
      <circle cx="50" cy="50" r={r} fill="none" stroke="#ECECF5" strokeWidth="10" />
      <circle cx="50" cy="50" r={r} fill="none" stroke="#938BF3" strokeWidth="10" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct)} className="transition-all duration-700" />
    </svg>
  );
}

function HeroArt() {
  // Flat illustration: a stack of word cards, a sparkle and a pencil
  return (
    <svg viewBox="0 0 200 160" className="h-full w-full" aria-hidden>
      <circle cx="122" cy="82" r="68" fill="#B6B0FB" opacity=".55" />
      <rect x="64" y="46" width="96" height="66" rx="16" fill="#FFE6D4" transform="rotate(-12 112 79)" />
      <rect x="70" y="50" width="98" height="68" rx="16" fill="#FFFFFF" transform="rotate(5 119 84)" />
      <rect x="88" y="70" width="46" height="8" rx="4" fill="#24242F" transform="rotate(5 119 84)" />
      <rect x="88" y="85" width="62" height="6" rx="3" fill="#B6B0FB" transform="rotate(5 119 84)" />
      <rect x="88" y="96" width="36" height="6" rx="3" fill="#FFB27E" transform="rotate(5 119 84)" />
      <path d="M150 14l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#FFDB5C" />
      <path d="M176 36l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z" fill="#FFFFFF" />
      <rect x="150" y="104" width="12" height="46" rx="4" fill="#F99A5B" transform="rotate(35 156 127)" />
      <path d="M170 140l-9 4 1-10z" fill="#24242F" />
    </svg>
  );
}

export function Dashboard() {
  const state = useStore((s) => s);
  const lib = library();
  const stats = computeStats(state);
  const today = todayVN();
  const weekStart = addDays(today, -6);

  const days = Array.from({ length: 7 }, (_, i) => {
    const day = addDays(weekStart, i);
    const d = state.activity[day];
    const date = new Date(`${day}T00:00:00`);
    return { day, label: date.toLocaleDateString("en-GB", { weekday: "short" }), num: date.getDate(), xp: d?.xp ?? 0, words: d?.words_learned ?? 0 };
  });
  const maxXp = Math.max(30, ...days.map((d) => d.xp));
  const weekXp = days.reduce((s, d) => s + d.xp, 0);
  const activeDays = days.filter((d) => d.xp > 0).length;

  const learnedToday = state.activity[today]?.words_learned ?? 0;
  const xpToday = state.activity[today]?.xp ?? 0;
  const streak = currentStreak(state);
  const badges = computeBadges(stats, state.best_streak);
  const lastResult = [...state.results].reverse().find((r) => r.set_id);
  const last = lastResult ? lib.setById.get(lastResult.set_id!) : undefined;
  const hour = Number(new Date().toLocaleString("en-US", { timeZone: "Asia/Ho_Chi_Minh", hour: "numeric", hour12: false }));
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const name = state.name.trim().split(" ").slice(-1)[0];
  const goalDone = learnedToday >= state.daily_goal;
  const initials = state.name.trim() ? state.name.trim().split(" ").map((s) => s[0]).slice(-2).join("").toUpperCase() : "MI";

  const lectureSets = lib.sets.filter((s) => s.group_name === "Bài giảng MIA IELTS");
  // Focus Speaking 28.12 – 4.1: Part 1 topics come from the new focus group or, when already covered, from Speaking Quý 3/2026.
  const focusGroup = "Focus Speaking 28.12 – 4.1";
  const q3Group = "Speaking Quý 3/2026 – Part 1";
  const findSet = (group: string, title: string) => lib.sets.find((x) => x.group_name === group && x.title === title);
  const focusPart1 = ([
    ["Work and Study", q3Group], ["The Area You Live In", q3Group], ["Old Buildings", q3Group], ["Home", q3Group],
    ["P1 · The City You Live In", focusGroup], ["Hometown", q3Group], ["Machine", q3Group], ["Recycling and Rubbish", q3Group],
    ["Headphones", q3Group], ["Social Media", q3Group], ["Saying 'Thank You'", q3Group], ["P1 · Telling Jokes", focusGroup],
    ["Making Lists", q3Group], ["P1 · Singing", focusGroup], ["P1 · Outer Space and Stars", focusGroup], ["Websites", q3Group],
  ] as const).map(([t, gname]) => findSet(gname, t)).filter((x): x is NonNullable<typeof x> => !!x);
  const focusPart2 = lib.sets.filter((x) => x.group_name === focusGroup && x.title.startsWith("P2 · "));
  const focusIdioms = lib.sets.filter((x) => x.group_name === focusGroup && x.title.startsWith("Idioms"));
  const progressOf = (id: string) => {
    const ws = lib.wordsBySet.get(id) ?? [];
    return { total: ws.length, done: ws.filter((w) => state.words[w.id] && state.words[w.id].status !== "new").length };
  };
  // Suggestions: Listening & Reading sets not finished yet, least progress first.
  const suggestions = lib.sets
    .filter((s) => s.category === "listening" || s.category === "reading")
    .map((s) => ({ s, ...progressOf(s.id) }))
    .filter((x) => x.done < x.total)
    .sort((a, b) => a.done / a.total - b.done / b.total || a.s.sort_order - b.s.sort_order)
    .slice(0, 4);

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-[minmax(0,1fr)_21rem]">
      <div className="min-w-0 space-y-6">
        <div className="animate-fade-up">
          <h1 className="h-display text-3xl font-semibold text-ink-800 sm:text-4xl">{greeting}{name ? `, ${name}` : ""}</h1>
          <p className="mt-1.5 text-sm text-mute-500">
            {stats.due > 0
              ? <>Bạn có <b className="text-ink-700">{stats.due} từ cần ôn</b> hôm nay. Hãy bắt đầu từ đó nhé.</>
              : stats.learned === 0
                ? "Chọn một chủ đề bên dưới và học những từ đầu tiên của bạn."
                : "Hôm nay là một ngày tốt để học thêm vài từ mới."}
          </p>
        </div>
        {TESTS[0] && !(state.tests[TESTS[0].id]?.length) && (
          <Link href={`/tests/${TESTS[0].id}`} className="group flex items-center gap-4 rounded-3xl bg-ink-800 p-4 pr-5 text-white transition hover:bg-ink-700">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-lemon-200 text-ink-900"><ClipboardCheck size={22} /></span>
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-semibold text-lav-200">Bài kiểm tra mới · {formatDate(TESTS[0].date)}</span>
              <span className="block truncate font-semibold">{TESTS[0].title}</span>
              <span className="text-xs text-white/60">{questionCount(TESTS[0])} câu · {TESTS[0].durationMin} phút</span>
            </span>
            <span className="btn bg-lav-300 py-2 text-ink-900 group-hover:bg-lav-200">Làm bài <ArrowRight size={15} /></span>
          </Link>
        )}
        {!storageOk && (
          <div className="rounded-2xl bg-peach-100 px-4 py-3 text-sm text-peach-900">Trình duyệt đang chặn bộ nhớ cục bộ, nên tiến độ sẽ mất khi bạn đóng trang.</div>
        )}

        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
          {/* Hero – Review Today */}
          <section className="relative flex min-h-[15rem] flex-col justify-between overflow-hidden rounded-[2rem] bg-lav-400 p-6 text-white sm:p-7">
            <div className="pointer-events-none absolute -bottom-4 right-0 h-44 w-52 sm:h-52 sm:w-64"><HeroArt /></div>
            <div className="relative max-w-[60%]">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white">
                <RotateCcw size={13} /> Review Today
              </span>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="h-display text-6xl font-semibold text-white">{stats.due}</span>
                <span className="text-sm font-medium text-white/80">words due</span>
              </div>
              <p className="mt-1 text-sm text-white/80">
                {stats.due > 0 ? "Ôn đúng lúc giúp bạn nhớ lâu hơn nhiều lần." : "Không có từ nào cần ôn lúc này. Học thêm từ mới nhé!"}
              </p>
            </div>
            <div className="relative mt-5 flex flex-wrap gap-2">
              {stats.due > 0 ? (
                <>
                  <Link href="/practice/flashcards?review=1" className="btn-primary">Start review <ArrowRight size={16} /></Link>
                  <Link href="/review" className="btn bg-white text-ink-800 hover:bg-paper-100">See words</Link>
                </>
              ) : (
                <Link href={last ? `/vocabulary/${last.slug}` : "/vocabulary"} className="btn-primary">Learn new words <ArrowRight size={16} /></Link>
              )}
            </div>
          </section>

          {/* Weekly progress – pill bars */}
          <section className="rounded-[2rem] bg-peach-300 p-6 text-ink-900 sm:p-7">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-sm font-semibold text-peach-900">Progress this week</div>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <span className="h-display text-4xl font-semibold">{weekXp}</span>
                  <span className="text-sm font-medium text-peach-900/70">XP · {activeDays}/7 days</span>
                </div>
              </div>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink-900 text-white"><Sparkles size={18} /></span>
            </div>
            <div className="mt-5 flex h-36 items-end justify-between gap-2">
              {days.map((d) => (
                <div key={d.day} className="flex flex-1 flex-col items-center gap-2" title={`${d.day}: ${d.xp} XP, ${d.words} new words`}>
                  <div className="relative flex h-28 w-full max-w-[2.6rem] items-end overflow-hidden rounded-full bg-peach-200/70">
                    <div
                      className={clsx("w-full rounded-full transition-all duration-700", d.day === today ? "bg-ink-900" : "bg-peach-800")}
                      style={{ height: `${d.xp ? Math.max(12, (d.xp / maxXp) * 100) : 0}%` }}
                    />
                  </div>
                  <span className={clsx("text-[11px] font-semibold", d.day === today ? "text-ink-900" : "text-peach-900/60")}>{d.label}</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Outlined stat tiles */}
        <section className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            { label: "Words learned", value: stats.learned, sub: `${stats.saved} saved` },
            { label: "Mastered", value: stats.mastered, sub: "sau 5 lần ôn" },
            { label: "Total XP", value: state.xp.toLocaleString(), sub: `+${xpToday} today` },
            { label: "Best streak", value: state.best_streak, sub: `${streak} day${streak === 1 ? "" : "s"} now` },
          ].map((t, i) => (
            <div key={t.label} className={clsx("rounded-3xl border-2 p-4", i % 2 === 0 ? "border-peach-300 bg-peach-50" : "border-lav-300 bg-lav-50")}>
              <div className="text-xs font-semibold text-mute-500">{t.label}</div>
              <div className="h-display mt-1 text-3xl font-semibold text-ink-800">{t.value}</div>
              <div className="text-xs text-mute-400">{t.sub}</div>
            </div>
          ))}
        </section>

        {/* Category chips */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="h-display text-xl font-semibold text-ink-800">Explore by skill</h2>
            <Link href="/vocabulary" className="text-sm font-semibold text-lav-500 hover:underline">Library</Link>
          </div>
          <div className="flex flex-wrap gap-2">
            {CAT_CHIPS.map(({ id, icon: Icon }) => (
              <Link key={id} href={`/vocabulary?c=${id}`} className="inline-flex items-center gap-2 rounded-full border border-paper-300 bg-white px-4 py-2.5 text-sm font-semibold text-ink-700 transition hover:border-lav-400 hover:bg-lav-400 hover:text-white">
                <Icon size={16} /> {CATEGORY_LABEL[id]}
              </Link>
            ))}
          </div>
        </section>

        {focusPart1.length > 0 && (
          <section>
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="h-display flex items-center gap-2 text-xl font-semibold text-ink-800"><Mic size={20} className="text-peach-500" /> {focusGroup}</h2>
              <Link href="/vocabulary/speaking" className="shrink-0 text-sm font-semibold text-lav-500 hover:underline">Xem tất cả</Link>
            </div>
            {[
              { label: "Part 1", sets: focusPart1 },
              { label: "Part 2 & 3", sets: focusPart2 },
              { label: "Idioms", sets: focusIdioms },
            ].map((grp) => grp.sets.length > 0 && (
              <div key={grp.label} className="mb-4">
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-mute-400">{grp.label}</h3>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {grp.sets.map((s, i) => {
                    const p = progressOf(s.id);
                    return (
                      <Link key={s.id} href={`/vocabulary/${s.slug}`} className={clsx("card flex flex-col gap-2 p-3 transition hover:-translate-y-0.5 hover:shadow-lift", grp.label === "Idioms" && "col-span-2 bg-lemon-100")}>
                        <span className="text-xs font-semibold text-mute-400">{i + 1}.</span>
                        <span className="text-sm font-semibold leading-snug text-ink-800">{s.title.replace(/^P[12] · /, "")}</span>
                        <span className="mt-auto flex items-center gap-2">
                          <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-paper-200"><span className="block h-full rounded-full bg-peach-400" style={{ width: `${p.total ? (p.done / p.total) * 100 : 0}%` }} /></span>
                          <span className="text-[11px] text-mute-400">{p.done}/{p.total}</span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </section>
        )}

        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="h-display flex items-center gap-2 text-xl font-semibold text-ink-800"><GraduationCap size={20} className="text-lav-500" /> Từ bài giảng MIA IELTS</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {lectureSets.map((s, i) => {
              const p = progressOf(s.id);
              return (
                <Link key={s.id} href={`/vocabulary/${s.slug}`} className="card group flex items-center gap-4 p-4 transition hover:-translate-y-0.5 hover:shadow-lift">
                  <span className={clsx("flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-ink-800", ["bg-lemon-200", "bg-lav-200", "bg-peach-200"][i % 3])}>
                    {s.category === "writing1" ? <BarChart3 size={20} /> : <PenLine size={20} />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-ink-800">{s.title}</span>
                    <span className="mt-1.5 flex items-center gap-2">
                      <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-paper-200"><span className="block h-full rounded-full bg-lav-400" style={{ width: `${p.total ? (p.done / p.total) * 100 : 0}%` }} /></span>
                      <span className="text-xs text-mute-400">{p.done}/{p.total}</span>
                    </span>
                  </span>
                  <ArrowRight size={16} className="text-mute-300 transition group-hover:translate-x-0.5 group-hover:text-ink-700" />
                </Link>
              );
            })}
          </div>
        </section>
      </div>

      <aside className="space-y-6">
        <section className="card p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-lav-200 text-sm font-bold text-ink-800">{initials}</div>
            <NameField />
            <span className={clsx("inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-bold", streak > 0 ? "bg-orange-50 text-orange-600" : "bg-paper-200 text-mute-400")}>
              <Flame size={15} className={streak > 0 ? "fill-orange-400 text-orange-500" : ""} /> {streak}
            </span>
          </div>
          <div className="mt-5 grid grid-cols-7 gap-1.5">
            {days.map((d) => (
              <div
                key={d.day}
                className={clsx(
                  "flex flex-col items-center gap-1 rounded-full py-2 text-center",
                  d.day === today ? "bg-lav-400 text-white" : "bg-paper text-ink-700",
                )}
              >
                <span className={clsx("text-[10px] font-semibold", d.day === today ? "text-white/80" : "text-mute-400")}>{d.label.slice(0, 2)}</span>
                <span className="text-sm font-bold">{d.num}</span>
                <span className={clsx("flex h-4 w-4 items-center justify-center rounded-full", d.xp > 0 ? "bg-lav-400 text-white" : "bg-transparent")}>
                  {d.xp > 0 && <Check size={10} strokeWidth={3.5} />}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-mute-500">
            {state.last_study_date === today ? "Streak an toàn cho hôm nay 🎉" : "Học ít nhất 1 hoạt động hôm nay để giữ streak."}
          </p>
        </section>

        <section className="card p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-ink-800">Daily goal</h2>
            <DailyGoalPicker />
          </div>
          <div className="mt-3 flex items-center gap-5">
            <div className="relative">
              <GoalRing value={learnedToday} max={state.daily_goal} />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="h-display text-2xl font-semibold text-ink-800">{learnedToday}</span>
                <span className="text-[11px] text-mute-400">/ {state.daily_goal}</span>
              </div>
            </div>
            <div className="text-sm text-mute-500">
              {goalDone ? <b className="text-ink-700">Hoàn thành mục tiêu hôm nay ✓</b> : <>Còn <b className="text-ink-700">{state.daily_goal - learnedToday} từ mới</b> để đạt mục tiêu.</>}
              <Link href={last ? `/vocabulary/${last.slug}` : "/vocabulary"} className="mt-2 flex items-center gap-1 font-semibold text-lav-500 hover:underline">
                <BookOpen size={14} /> {last ? "Continue" : "Start learning"}
              </Link>
            </div>
          </div>
        </section>

        {suggestions.length > 0 && (
          <section className="card p-5">
            <h2 className="font-semibold text-ink-800">Gợi ý cho bạn</h2>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {suggestions.map(({ s, done, total }, i) => (
                <Link key={s.id} href={`/vocabulary/${s.slug}`} className={clsx("flex min-h-[7.5rem] flex-col justify-between rounded-2xl p-3 transition hover:-translate-y-0.5", ["bg-peach-100", "bg-lav-100", "bg-lemon-100", "bg-[#DDEEFF]"][i % 4])}>
                  <span className="text-[11px] font-semibold text-ink-600">{CATEGORY_LABEL[s.category]}</span>
                  <span className="text-sm font-bold leading-snug text-ink-800">{s.title}</span>
                  <span className="text-[11px] text-ink-500">{done}/{total} từ</span>
                </Link>
              ))}
            </div>
          </section>
        )}

        <section className="card p-5">
          <h2 className="flex items-center gap-2 font-semibold text-ink-800"><Trophy size={18} className="text-lav-500" /> Badges</h2>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {badges.map((b) => (
              <div key={b.id} title={b.description} className={clsx("flex flex-col items-center rounded-2xl bg-paper p-2.5 text-center", !b.earned && "opacity-40 grayscale")}>
                <span className="text-xl">{b.icon}</span>
                <span className="mt-1 text-[10px] font-semibold leading-tight text-ink-700">{b.label}</span>
              </div>
            ))}
          </div>
        </section>

        <InstallTip />
        <Backup />
      </aside>
    </div>
  );
}

function NameField() {
  const name = useStore((s) => s.name);
  const [v, setV] = useState(name);
  return (
    <div className="min-w-0 flex-1">
      <label htmlFor="learner-name" className="text-[11px] text-mute-400">Tên hiển thị</label>
      <input
        id="learner-name"
        value={v}
        onChange={(e) => setV(e.target.value)}
        onBlur={() => update((s) => ({ ...s, name: v.trim().slice(0, 40) }))}
        onKeyDown={(e) => e.key === "Enter" && (e.target as HTMLInputElement).blur()}
        placeholder="Nhập tên của bạn"
        className="w-full truncate bg-transparent text-base font-semibold text-ink-800 outline-none placeholder:font-normal placeholder:text-mute-300 focus:rounded-md focus:ring-2 focus:ring-lav-200"
      />
    </div>
  );
}

/** Progress lives in this browser; a text code moves it to another device. */
/** On iPhone/iPad Safari (own tab, not yet on the Home Screen): how to install the web as an app. */
function InstallTip() {
  const [hidden, setHidden] = useState(() => {
    try { return localStorage.getItem("mia-ielts:install-tip") === "hide"; } catch { return false; }
  });
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const standalone = window.matchMedia("(display-mode: standalone)").matches || (navigator as { standalone?: boolean }).standalone === true;
  const framed = window.top !== window.self;
  if (hidden || !ios || standalone || framed) return null;
  const hide = () => { setHidden(true); try { localStorage.setItem("mia-ielts:install-tip", "hide"); } catch { /* ignore */ } };
  return (
    <section className="card border border-lav-200 p-5">
      <h2 className="font-semibold text-ink-800">Cài MIA IELTS như app</h2>
      <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-mute-500">
        <li>Bấm nút <b className="text-ink-700">Chia sẻ</b> (ô vuông có mũi tên lên) ở thanh dưới Safari.</li>
        <li>Chọn <b className="text-ink-700">Thêm vào MH chính</b> rồi bấm <b className="text-ink-700">Thêm</b>.</li>
        <li>Từ nay mở MIA IELTS bằng biểu tượng trên màn hình chính.</li>
      </ol>
      <p className="mt-2 text-xs text-mute-400">App trên màn hình chính có bộ nhớ riêng: nếu đã học trong Safari, bấm “Copy mã” ở thẻ Sao lưu bên dưới rồi “Khôi phục” trong app.</p>
      <button type="button" onClick={hide} className="mt-3 text-sm font-semibold text-lav-500 hover:underline">Đã hiểu, ẩn hướng dẫn</button>
    </section>
  );
}

function Backup() {
  const [mode, setMode] = useState<null | "export" | "import" | "reset">(null);
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  async function copy() {
    const c = exportCode();
    setCode(c);
    setMode("export");
    try {
      await navigator.clipboard.writeText(c);
      setMsg("Đã copy mã sao lưu. Hãy dán vào ghi chú hoặc gửi cho chính bạn.");
    } catch {
      setMsg("Trình duyệt không cho copy tự động. Hãy chọn và copy đoạn mã bên dưới.");
    }
  }

  return (
    <section className="card p-5">
      <h2 className="flex items-center gap-2 font-semibold text-ink-800"><Save size={17} className="text-lav-500" /> Sao lưu tiến độ</h2>
      <p className="mt-1 text-xs text-mute-500">Tiến độ được lưu trên trình duyệt này. Dùng mã sao lưu để chuyển sang máy khác.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button onClick={copy} className="btn-soft py-2 text-xs"><Copy size={14} /> Copy mã</button>
        <button onClick={() => { setMode("import"); setCode(""); setMsg(null); }} className="btn-outline py-2 text-xs"><Upload size={14} /> Khôi phục</button>
        <button onClick={() => { setMode("reset"); setMsg(null); }} className="btn-ghost py-2 text-xs text-mute-500"><Trash2 size={14} /> Xoá</button>
      </div>
      {mode === "export" && (
        <textarea readOnly value={code} onFocus={(e) => e.target.select()} className="input mt-3 h-20 font-mono text-[11px]" aria-label="Mã sao lưu" />
      )}
      {mode === "import" && (
        <form
          className="mt-3 space-y-2"
          onSubmit={(e) => {
            e.preventDefault();
            const ok = importCode(code);
            setMsg(ok ? "Đã khôi phục tiến độ." : "Mã không hợp lệ. Hãy kiểm tra lại.");
            if (ok) setMode(null);
          }}
        >
          <textarea value={code} onChange={(e) => setCode(e.target.value)} className="input h-20 font-mono text-[11px]" placeholder="Dán mã sao lưu vào đây" aria-label="Dán mã sao lưu" />
          <button className="btn-primary w-full py-2 text-xs" disabled={!code.trim()}>Khôi phục (thay tiến độ hiện tại)</button>
        </form>
      )}
      {mode === "reset" && (
        <div className="mt-3 rounded-2xl bg-peach-50 p-3 text-xs text-peach-900">
          Xoá toàn bộ tiến độ trên trình duyệt này? Không thể hoàn tác.
          <div className="mt-2 flex gap-2">
            <button onClick={() => { resetAll(); setMode(null); setMsg("Đã xoá tiến độ."); }} className="btn bg-peach-500 py-1.5 text-xs text-white hover:bg-peach-400">Xoá hết</button>
            <button onClick={() => setMode(null)} className="btn-ghost py-1.5 text-xs">Huỷ</button>
          </div>
        </div>
      )}
      {msg && <p className="mt-2 text-xs font-medium text-ink-600" role="status">{msg}</p>}
    </section>
  );
}
