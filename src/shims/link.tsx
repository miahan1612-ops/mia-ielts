import type { AnchorHTMLAttributes } from "react";
import { navigate } from "@/router";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; prefetch?: boolean };

/** Drop-in replacement for next/link that drives the in-memory router. */
export default function Link({ href, onClick, prefetch: _p, ...rest }: Props) {
  const external = /^https?:/.test(href);
  return (
    <a
      {...rest}
      href={external ? href : "#" + href.split("?")[0].replace(/^\/+|\/+$/g, "").split("/").join("--")}
      onClick={(e) => {
        onClick?.(e);
        if (external || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
        e.preventDefault();
        navigate(href);
      }}
    />
  );
}
