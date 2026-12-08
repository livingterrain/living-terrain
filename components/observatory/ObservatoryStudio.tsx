import Link from "next/link";
import { getFeaturedInvestigations } from "@/lib/editorial/featured-investigations";
import {
  DISSOLVED_INVESTIGATIONS,
  getInvestigationById,
  statusLabel,
} from "@/lib/observatory/investigations";
import {
  getBenchObservations,
  observationWhen,
  type Observation,
} from "@/lib/observatory/observations";
import {
  getGrowingIdeas,
  growingMaturityLabel,
} from "@/lib/observatory/growing-ideas-data";
import { INSTRUMENT_01, getPassageSummaries } from "@/lib/observatory/the-text";
import { getThreadDefinition, threadHref } from "@/lib/threads";

const FEATURED_NOTES = 2;

/**
 * Observatory as a working studio.
 * Renders only authored investigations, notes, and the live instrument.
 * A future instrument can join `.obs-gallery` without an empty slot.
 */
export function ObservatoryStudio() {
  const inquiries = getFeaturedInvestigations();
  const ideas = getGrowingIdeas();
  const notes = getBenchObservations();
  const featuredNotes = notes.slice(0, FEATURED_NOTES);
  const earlierNotes = notes.slice(FEATURED_NOTES);
  const passages = getPassageSummaries();
  const threadIds = [...new Set(inquiries.map((item) => item.threadId))];

  return (
    <div className="obs-studio-room">
      <section className="obs-studio-room__now" aria-labelledby="studio-now">
        <h2 id="studio-now" className="obs-studio-room__kicker">
          Under study
        </h2>
        <ul className="obs-studio-room__inquiries">
          {inquiries.map((item) => (
            <li key={item.question}>
              <Link href={threadHref(item.threadId)}>{item.question}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="studio-instruments">
        <h2 id="studio-instruments" className="obs-studio-room__kicker">
          Instruments
        </h2>
        <ul className="obs-gallery">
          <li>
            <Link href={INSTRUMENT_01.route} className="obs-gallery__plate">
              <p className="obs-gallery__meta">
                Instrument {INSTRUMENT_01.number}
                <span aria-hidden> · </span>
                {passages.length} passages
              </p>
              <h3>{INSTRUMENT_01.name}</h3>
              <p className="obs-gallery__question">{INSTRUMENT_01.question}</p>
              <p className="obs-gallery__enter">Enter the manuscript room</p>
            </Link>
          </li>
        </ul>
      </section>

      <section aria-labelledby="studio-investigations">
        <div className="obs-studio-room__head">
          <h2 id="studio-investigations" className="obs-studio-room__kicker">
            Investigations still forming
          </h2>
          <Link href="/observatory/growing">All forming inquiries</Link>
        </div>
        <ul className="obs-forming">
          {ideas.map((idea) => (
            <li key={idea.id}>
              <Link href={`/observatory/growing/${idea.slug}`}>
                <span>{growingMaturityLabel(idea.maturity)}</span>
                <strong>{idea.title}</strong>
                {idea.body && <em>{idea.body}</em>}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="obs-field" aria-labelledby="studio-notes">
        <h2 id="studio-notes" className="obs-studio-room__kicker">
          Field journal
        </h2>
        <ol className="obs-journal">
          {featuredNotes.map((note) => (
            <JournalEntry key={note.id} note={note} />
          ))}
        </ol>
        {earlierNotes.length > 0 && (
          <details className="obs-journal__earlier">
            <summary>Earlier notes in this journal</summary>
            <ol className="obs-journal">
              {earlierNotes.map((note) => (
                <JournalEntry key={note.id} note={note} />
              ))}
            </ol>
          </details>
        )}
      </section>

      <section aria-labelledby="studio-threads">
        <div className="obs-studio-room__head">
          <h2 id="studio-threads" className="obs-studio-room__kicker">
            Threads
          </h2>
          <Link href="/threads">Across the work</Link>
        </div>
        <ul className="obs-thread-row">
          {threadIds.map((id) => {
            const thread = getThreadDefinition(id);
            return (
              <li key={id}>
                <Link href={threadHref(id)}>{thread.label}</Link>
              </li>
            );
          })}
        </ul>
      </section>

      <details className="obs-archive">
        <summary>Archived investigations</summary>
        <ul>
          {DISSOLVED_INVESTIGATIONS.map((investigation) => (
            <li key={investigation.id}>
              <Link href={`/observatory/${investigation.slug}`}>
                <span>
                  {statusLabel(investigation.status)}
                  {investigation.revised ? ` · ${investigation.revised}` : ""}
                </span>
                <strong>{investigation.title}</strong>
              </Link>
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}

function JournalEntry({ note }: { note: Observation }) {
  const when = observationWhen(note);
  const related = (note.investigationIds ?? [])
    .map((id) => getInvestigationById(id))
    .filter((item) => item !== undefined);

  return (
    <li className="obs-journal__entry">
      {(when || note.source) && (
        <p className="obs-journal__meta">
          {when && <time>{when}</time>}
          {when && note.source && <span aria-hidden> · </span>}
          {note.source && <span>{note.source}</span>}
        </p>
      )}
      <p className="obs-journal__body">{note.body}</p>
      {related.length > 0 && (
        <p className="obs-journal__related">
          {related.map((item) => (
            <Link key={item.id} href={`/observatory/${item.slug}`}>
              {item.title}
            </Link>
          ))}
        </p>
      )}
    </li>
  );
}
