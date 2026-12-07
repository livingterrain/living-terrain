"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useState } from "react";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/observatory", label: "Observatory" },
  { href: "/atlas", label: "Atlas" },
  { href: "/inquiry", label: "The Shelves" },
  { href: "/essays", label: "Writing" },
] as const;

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
              : pathname === link.href || pathname.startsWith(`${link.href}/`);
          return (
            <li key={link.href}>
              <Link href={link.href} aria-current={current ? "page" : undefined}>
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>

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
