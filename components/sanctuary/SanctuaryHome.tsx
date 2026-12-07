import Image from "next/image";
import Link from "next/link";
import { CurrentlyInvestigating } from "@/components/home/CurrentlyInvestigating";
import { SanctuaryNav } from "@/components/sanctuary/SanctuaryNav";
import { SanctuaryShell } from "@/components/sanctuary/SanctuaryShell";

/**
 * Living Sanctuary homepage — botanical direction with resolved serif stacks.
 */
export function SanctuaryHome() {
  return (
    <SanctuaryShell>
      <div className="lt-sanctuary">
        <SanctuaryNav />
        <section className="sanctuary-home" aria-labelledby="sanctuary-home-title">
          <div className="sanctuary-home__media" aria-hidden>
            <Image
              src="/images/sanctuary/sanctuary-home-cloister.webp"
              alt=""
              fill
              priority
              sizes="100vw"
            />
            <div className="sanctuary-home__veil" />
          </div>

          <div className="sanctuary-home__panel sanctuary-surface">
            <h1 id="sanctuary-home-title" className="sanctuary-home__title">
              Living Terrain
            </h1>
            <p className="sanctuary-home__lede">
              A place to study the living world — its patterns, relations, and
              flourishing across terrain and time.
            </p>
            <div className="sanctuary-home__actions">
              <Link className="sanctuary-btn" href="/observatory">
                Observatory →
              </Link>
              <Link className="sanctuary-btn" href="/atlas">
                Atlas →
              </Link>
            </div>
            <Link className="sanctuary-home__whisper" href="/essays">
              Read the latest writing →
            </Link>
            {/* Sprint 05 orientation: quiet doors to the author and Substack follow page. */}
            <p className="sanctuary-home__quiet">
              <Link href="/about">About the author</Link>
              <span aria-hidden> · </span>
              <Link href="/join">Follow on Substack</Link>
            </p>
          </div>

          <div className="sanctuary-home__lower">
            <CurrentlyInvestigating />
          </div>
        </section>
      </div>
    </SanctuaryShell>
  );
}
