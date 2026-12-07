import Link from "next/link";
import type { ReactNode } from "react";
import type { NodeRef } from "@/lib/relationships";
import { Thread } from "@/components/thread";
import { SanctuaryNav } from "./SanctuaryNav";
import { SanctuaryShell } from "./SanctuaryShell";
import "./sanctuary-reading.css";

/**
 * Sanctuary reading chrome — shared by Shelves, Writing, charted maps,
 * Observatory reading surfaces, and Threads.
 *
 * Presentation only. Content components are passed through as children;
 * the Thread ("Follow this strand") footer is the same relationship engine
 * the older shells used.
 *
 * `world-lantern-reading` is kept on the root so existing reading components
 * (essay "Where this sits", Thread lists, Atlas bridge) resolve their
 * `--lantern-*` tokens — `.sanctuary-reading` rebinds those to Sanctuary colour.
 */

const ROOT_CLASS = "lt-sanctuary sanctuary-reading world-lantern-reading";

/**
 * Bare Sanctuary surface: fonts + nav + ambient field. Use directly when the
 * page owns its own header (e.g. the charted-maps finding aid).
 */
export function SanctuarySurface({
  children,
  tone = "forest",
  room,
  variant,
  className = "",
}: {
  children: ReactNode;
  tone?: "forest" | "atlas";
  room?: string;
  variant?: string;
  className?: string;
}) {
  return (
    <SanctuaryShell>
      <div
        className={`${ROOT_CLASS} ${className}`.trim()}
        data-room={room}
        data-variant={variant}
      >
        <SanctuaryNav tone={tone} />
        <div className="sanctuary-reading__atmosphere" aria-hidden />
        {children}
      </div>
    </SanctuaryShell>
  );
}

export interface SanctuaryReturnLink {
  href: string;
  label: string;
}

/* ─────────────────────────────  Room (list / index)  ───────────────────────────── */

interface SanctuaryRoomShellProps {
  /** Small caps label above the title — e.g. "The Shelves". */
  kicker: string;
  title: string;
  /** One quiet line beneath the title. */
  whisper?: string;
  children: ReactNode;
  /** Reading measure for the body. */
  measure?: "narrow" | "wide";
  /** Optional quiet material directly under the header rule (e.g. publication link). */
  headerAside?: ReactNode;
  /** Return links shown in the footer nav. */
  returnLinks?: SanctuaryReturnLink[];
  /** Nav tone — atlas surfaces use the lighter atlas bar. */
  tone?: "forest" | "atlas";
  /** Data hook for QA / styling variants. */
  room?: string;
}

/**
 * List or index surface: Sanctuary nav, header, body, quiet return.
 */
export function SanctuaryRoomShell({
  kicker,
  title,
  whisper,
  children,
  measure = "narrow",
  headerAside,
  returnLinks,
  tone = "forest",
  room,
}: SanctuaryRoomShellProps) {
  return (
    <SanctuarySurface tone={tone} room={room}>
      <div className="sanctuary-reading__room" data-measure={measure}>
        <header className="sanctuary-reading__head">
          <p className="sanctuary-reading__kicker">{kicker}</p>
          <h1 className="sanctuary-reading__title">{title}</h1>
          <div className="sanctuary-reading__rule" aria-hidden />
          {whisper && <p className="sanctuary-reading__whisper">{whisper}</p>}
          {headerAside && (
            <div className="sanctuary-reading__aside">{headerAside}</div>
          )}
        </header>

        <div className="sanctuary-reading__body">{children}</div>

        {returnLinks && returnLinks.length > 0 && (
          <ReturnNav links={returnLinks} label="Return" />
        )}
      </div>
    </SanctuarySurface>
  );
}

/* ─────────────────────────────  Article (single text)  ───────────────────────────── */

interface SanctuaryReadingShellProps {
  collection: string;
  title: string;
  subtitle?: string;
  meta?: ReactNode;
  children: ReactNode;
  /** Quiet material immediately after the text, before follow-on navigation. */
  afterContent?: ReactNode;
  nodeRef?: NodeRef;
  /** Quiet material after "Follow this strand" (e.g. publication mirror). */
  afterThread?: ReactNode;
  /** Where the Thread trace returns to. Also the default shelf return. */
  returnHref: string;
  /** Visible label for the default return link. */
  returnLabel?: string;
  /** Replace the default single return link with several. */
  returnLinks?: SanctuaryReturnLink[];
  threadHref?: string;
  threadTitle?: string;
  /** Quiet extras above the return links (e.g. journey-return). */
  navBefore?: ReactNode;
  /** Field desk (italic body) vs standard reading. */
  variant?: "library" | "notebook";
  tone?: "forest" | "atlas";
  room?: string;
}

/**
 * Single-text reading surface with the shared Thread relationship footer.
 */
export function SanctuaryReadingShell({
  collection,
  title,
  subtitle,
  meta,
  children,
  afterContent,
  nodeRef,
  afterThread,
  returnHref,
  returnLabel = "Return to the shelf",
  returnLinks,
  threadHref,
  threadTitle,
  navBefore,
  variant = "library",
  tone = "forest",
  room,
}: SanctuaryReadingShellProps) {
  const links = returnLinks ?? [{ href: returnHref, label: returnLabel }];

  return (
    <SanctuarySurface
      tone={tone}
      room={room}
      variant={variant === "notebook" ? "notebook" : undefined}
    >
      <article className="sanctuary-reading__article">
        <header className="sanctuary-reading__head sanctuary-reading__head--article">
          <p className="sanctuary-reading__kicker">{collection}</p>
          <h1 className="sanctuary-reading__title sanctuary-reading__title--article">
            {title}
          </h1>
          {subtitle && (
            <p className="sanctuary-reading__subtitle">{subtitle}</p>
          )}
          <div className="sanctuary-reading__rule" aria-hidden />
          {meta && <div className="sanctuary-reading__meta">{meta}</div>}
        </header>

        <div className="sanctuary-reading__prose">{children}</div>

        {afterContent}

        {nodeRef && (
          <div className="sanctuary-reading__thread">
            <Thread nodeRef={nodeRef} returnHref={returnHref} />
          </div>
        )}

        {afterThread}

        <ReturnNav
          links={links}
          label="Continue wandering"
          before={
            <>
              {threadHref && threadTitle && (
                <Link href={threadHref} className="sanctuary-reading__link">
                  ↓ Continue thread: {threadTitle}
                </Link>
              )}
              {navBefore}
            </>
          }
        />
      </article>
    </SanctuarySurface>
  );
}

function ReturnNav({
  links,
  label,
  before,
}: {
  links: SanctuaryReturnLink[];
  label: string;
  before?: ReactNode;
}) {
  return (
    <nav className="sanctuary-reading__return" aria-label={label}>
      {before}
      {links.map((link) => (
        <Link
          key={`${link.href}-${link.label}`}
          href={link.href}
          className="sanctuary-reading__link"
        >
          ← {link.label}
        </Link>
      ))}
    </nav>
  );
}
