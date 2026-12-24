// Tiny in-memory router. The current route is a path + query (e.g. "/practice/quiz?set=x").
// The artifact host only passes a plain #name through the URL, so the path is mirrored
// into the hash with "/" written as "--" (slugs never contain "--"); the query stays in memory.
import { useSyncExternalStore } from "react";

let route = fromHash();
const listeners = new Set<() => void>();

function fromHash(): string {
  const h = typeof location !== "undefined" ? location.hash.slice(1) : "";
  if (!h || !/^[a-z0-9-]+$/i.test(h)) return "/";
  return "/" + h.split("--").join("/");
}

function toHash(path: string): string {
  const p = path.split("?")[0].replace(/^\/+|\/+$/g, "");
  return p ? p.split("/").join("--") : "";
}

function emit() {
  listeners.forEach((l) => l());
}

export function navigate(to: string, replace = false) {
  if (to === route) return;
  route = to;
  const hash = toHash(to);
  try {
    const url = location.pathname + location.search + (hash ? "#" + hash : "");
    if (replace) history.replaceState(null, "", url);
    else history.pushState(null, "", url);
  } catch {
    /* some hosts refuse history changes; the in-memory route still works */
  }
  emit();
  window.scrollTo({ top: 0 });
}

if (typeof window !== "undefined") {
  const sync = () => {
    const next = fromHash();
    // Keep the in-memory query when the hash still names the same path.
    if (next !== route.split("?")[0]) {
      route = next;
      emit();
    }
  };
  window.addEventListener("hashchange", sync);
  window.addEventListener("popstate", sync);
}

export function useRoute() {
  const r = useSyncExternalStore((cb) => (listeners.add(cb), () => listeners.delete(cb)), () => route);
  const [path, qs = ""] = r.split("?");
  return { path, query: new URLSearchParams(qs), full: r };
}
