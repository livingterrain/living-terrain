import Image from "next/image";
import Link from "next/link";
import { CurrentlyInvestigating } from "@/components/home/CurrentlyInvestigating";
import { SanctuaryNav } from "@/components/sanctuary/SanctuaryNav";
/**
 * Living Sanctuary homepage prototype — approved botanical direction.
 * Preserves real room routes and Currently Investigating content.
 */
export function SanctuaryHome() {
  return (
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
            unoptimized={false}
          />
          <div className="sanctuary-home__veil" />
        </div>

        <div className="sanctuary-home__panel">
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
        </div>

        <div className="sanctuary-home__lower">
          <CurrentlyInvestigating />
        </div>
      </section>
    </div>
  );
}
