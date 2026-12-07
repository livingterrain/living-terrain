import { TerrainLink } from "@/components/navigation";
import { getFeaturedInvestigations } from "@/lib/editorial/featured-investigations";
import { threadHref } from "@/lib/threads";

/**
 * Live research status on the threshold — open questions that open into threads.
 * Content lives in `data/editorial/featured-investigations.json`.
 */
export function CurrentlyInvestigating() {
  const investigations = getFeaturedInvestigations();

  return (
    <section
      className="lt-v2__investigating"
      aria-labelledby="currently-investigating-heading"
    >
      <header className="lt-v2__investigating-head">
        <h2
          id="currently-investigating-heading"
          className="lt-v2__investigating-title"
        >
          Currently Investigating
        </h2>
        <p className="lt-v2__investigating-status">
          <span className="lt-v2__investigating-live">Open</span>
        </p>
      </header>
      <ul className="lt-v2__investigating-list">
        {investigations.map((item) => (
          <li key={item.threadId}>
            <TerrainLink
              href={threadHref(item.threadId)}
              className="lt-v2__investigating-entry"
            >
              <span className="lt-v2__investigating-q">{item.question}</span>
              <span className="lt-v2__investigating-ctx">{item.context}</span>
              <span className="lt-v2__investigating-follow">
                Follow this thread →
              </span>
            </TerrainLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
