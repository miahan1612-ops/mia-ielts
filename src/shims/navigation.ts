import { navigate, useRoute } from "@/router";

export function useRouter() {
  return { push: (to: string) => navigate(to), replace: (to: string) => navigate(to, true), refresh: () => {}, back: () => history.back() };
}
export function usePathname() {
  return useRoute().path;
}
export function useSearchParams() {
  return useRoute().query;
}
