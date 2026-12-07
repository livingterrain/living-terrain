"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useState } from "react";
import { SearchDialog } from "@/components/search/SearchDialog";

/**
 * `also` lists related route prefixes that should mark a room current
 * (reading surfaces that belong to a room but live at their own routes).
 */
const LINKS: readonly {
  href: string;
  label: string;
  also?: readonly string[];
}[] = [
  { href: "/", label: "Home" },
  { href: "/observatory", label: "Observatory" },
  { href: "/atlas", label: "Atlas" },
  { href: "/inquiry", label: "The Shelves", also: ["/field-notes"] },
  { href: "/essays", label: "Writing", also: ["/threads"] },
];

function isPrefix(pathname: string, prefix: string) {
  return pathname === prefix || pathname.startsWith(`${prefix}/`);
}

export function SanctuaryNav({
  tone = "forest",
}: {
  tone?: "forest" | "atlas";
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const drawerId = useId();

  return (
    <nav
      className="sanctuary-nav"
      aria-label="Living Terrain"
      data-tone={tone}
    >
      <Link href="/" className="sanctuary-nav__brand">
        <span className="sanctuary-nav__mark" aria-hidden />
        Living Terrain
      </Link>

      <ul className="sanctuary-nav__links">
        {LINKS.map((link) => {
          const current =
            link.href === "/"
              ? pathname === "/"
              : isPrefix(pathname, link.href) ||
                (link.also?.some((p) => isPrefix(pathname, p)) ?? false);
          return (
            <li key={link.href}>
              <Link href={link.href} aria-current={current ? "page" : undefined}>
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="sanctuary-nav__tools">
        <SearchDialog
          variant="sanctuary"
          triggerClassName="sanctuary-nav__search"
        />
      </div>

      <button
        type="button"
        className="sanctuary-nav__menu"
        aria-expanded={open}
        aria-controls={drawerId}
        onClick={() => setOpen((v) => !v)}
      >
        Menu
      </button>

      <div
        id={drawerId}
        className={`sanctuary-nav__drawer${open ? " is-open" : ""}`}
      >
        {LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
