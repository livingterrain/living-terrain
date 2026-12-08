import Image from "next/image";
import { TextLink } from "@/components/design-system";
import { INSTRUMENT_01 } from "@/lib/observatory/the-text";
import "@/components/observatory/observatory-studio.css";
import { InstrumentListen } from "./InstrumentListen";
import { PassageLibrary } from "./PassageLibrary";

export function TheTextLanding() {
  return (
    <article className="obs-instrument">
      <header className="obs-text-entrance">
        <div className="obs-text-entrance__copy">
          <TextLink href="/observatory" className="obs-instrument__back">
            ← Observatory
          </TextLink>
          <p className="obs-instrument__kicker">
            Instrument {INSTRUMENT_01.number}
          </p>
          <h1 className="obs-instrument__title">{INSTRUMENT_01.name}</h1>
          <p className="obs-instrument__question">{INSTRUMENT_01.question}</p>
          <div className="obs-instrument__intro">
            {INSTRUMENT_01.introduction.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
            <p className="obs-instrument__closing">{INSTRUMENT_01.closing}</p>
          </div>
          <div className="obs-instrument__tools">
            <InstrumentListen />
          </div>
        </div>
        <figure className="obs-text-entrance__plate">
          <Image
            src="/images/sanctuary/sanctuary-text-manuscript.jpg"
            alt="A wooden study table in warm light, with blank aged paper, a brass glass, and botanical cuttings."
            fill
            sizes="(min-width: 900px) 36vw, 100vw"
            priority
          />
        </figure>
      </header>
      <PassageLibrary />
      <details className="obs-study__method">
        <summary>{INSTRUMENT_01.methodTitle}</summary>
        <div className="obs-instrument__intro">
          {INSTRUMENT_01.methodBody.map((para) => (
            <p key={para.slice(0, 48)}>{para}</p>
          ))}
        </div>
      </details>
    </article>
  );
}
