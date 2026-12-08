"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  DATE_MAX,
  DATE_MIN,
  EVIDENCE_KIND_LABEL,
  EXAMPLE_LOCATIONS,
  INSTRUMENT_02,
  LIGHT_AND_DARKNESS,
  PUBLIC_LAYERS,
  PUBLIC_RELATIONS,
  claimsForLayer,
  civilDateInZone,
  clockInZone,
  dateFromDayOfYear,
  dayOfYear,
  daysInYear,
  formatInstant,
  formatLongitude,
  formatUtc,
  isCivilDate,
  observationFromExample,
  resolveLocalTime,
  shiftCivilDate,
  shiftCivilMonth,
  skyAt,
  tropicalSector,
  type ObservationPlace,
  type PublicLayerId,
  type SkyBody,
  type SkyBodyId,
  type SkyMoment,
} from "@/lib/observatory/celestial-terrain";
import type { EvidenceClaim } from "@/lib/observatory/celestial-terrain";
import { BodyGlyph } from "./BodyGlyph";
import { CelestialPlate } from "./CelestialPlate";
import { EarthlyCycles } from "./EarthlyCycles";
import { ObservationLocation } from "./ObservationLocation";
import "./celestial-terrain.css";
import "@/components/observatory/observatory-studio.css";

interface CelestialStudyProps {
  initialDate: string;
}

type PlaybackStep = "day" | "week" | "month";

function EvidenceNote({ claim }: { claim: EvidenceClaim }) {
  return (
    <section className="celestial-claim">
      <h3>{claim.title}</h3>
      <details className="celestial-evidence">
        <summary>Evidence and reasoning</summary>
        <div className="celestial-evidence__body">
          <p className="celestial-kicker">{EVIDENCE_KIND_LABEL[claim.kind]}</p>
          <p>{claim.statement}</p>
          {claim.sources.length > 0 && (
            <ul>
              {claim.sources.map((source) => (
                <li key={source.id}>
                  {source.href ? <Link href={source.href}>{source.label}</Link> : <strong>{source.label}</strong>}
                  <p>{source.detail}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </details>
    </section>
  );
}

function LayerReading({
  layer,
  sky,
  locationName,
}: {
  layer: PublicLayerId;
  sky: SkyMoment;
  locationName: string;
}) {
  const claims = claimsForLayer(layer, sky, locationName);
  return (
    <div>
      {layer === "measured" && (
        <p>
          The plate is the geocentric ecliptic at this instant, the same for every place. Daylight, sunrise, sunset,
          and altitude belong to {locationName}. The Sun stands at ecliptic longitude {formatLongitude(sky.sunLongitude)}.
          The Moon’s phase angle is {formatLongitude(sky.moonPhaseAngle)},{" "}
          {sky.moonPhaseName}, with {Math.round(sky.moonIllumination * 100)}% of the disc illuminated. The next
          seasonal instant is the {sky.nextSeason.label}, {formatInstant(new Date(sky.nextSeason.utc), "UTC")}:{" "}
          {sky.nextSeason.northern} in the north and {sky.nextSeason.southern} in the south.
        </p>
      )}
      {layer === "living" && (
        <p>
          Life answers recurring light, not a planet’s name. Astronomical seasons begin at the equinoxes and
          solstices. Meteorological seasons are commonly grouped in three-month blocks and do not begin there.
          Ecological conditions also depend on latitude, hemisphere, and local weather, which are not calculated
          here. Nothing here infers a person’s hormones, health, or mood.
        </p>
      )}
      {layer === "interpreted" && (
        <p>
          The traditions below are historical and symbolic readings of celestial cycles. On this date the Sun’s
          tropical sector, as a coordinate name only, is {tropicalSector(sky.sunLongitude)}. That name is not a
          constellation and not a prediction.
        </p>
      )}
      {claims.map((claim) => (
        <EvidenceNote key={claim.id} claim={claim} />
      ))}
    </div>
  );
}

function horizonSentence(body: SkyBody): string {
  if (body.altitude == null) return "";
  const where = body.altitude >= 0 ? "above the horizon" : "below the horizon";
  return ` At this place and time its altitude is ${body.altitude.toFixed(1)}°, ${where}. Altitude is local; the longitude is not.`;
}

function objectReading(id: SkyBodyId, sky: SkyMoment, body: SkyBody): string {
  const horizon = horizonSentence(body);
  if (id === "Sun") {
    return `Daylight, sunrise, and sunset belong to this location. Tropical sector, as a coordinate name: ${tropicalSector(sky.sunLongitude)}.${horizon}`;
  }
  if (id === "Moon") {
    return `Phase angle ${formatLongitude(sky.moonPhaseAngle)}, ${sky.moonPhaseName}, illumination ${Math.round(sky.moonIllumination * 100)}%. The disc at the center is a schematic of that illumination.${horizon}`;
  }
  if (id === "Uranus" || id === "Neptune") {
    return `Geocentric ecliptic longitude. This body was not part of the ancient planetary traditions gathered in The Interpreted Sky.${horizon}`;
  }
  return `Geocentric ecliptic longitude. Any traditional quality attached to this name is kept in The Interpreted Sky and is not a measured effect.${horizon}`;
}

function advance(date: string, step: PlaybackStep): string {
  if (step === "month") return shiftCivilMonth(date, 1);
  return shiftCivilDate(date, step === "week" ? 7 : 1);
}

export function CelestialStudy({ initialDate }: CelestialStudyProps) {
  const [place, setPlace] = useState<ObservationPlace>(() => observationFromExample(EXAMPLE_LOCATIONS[0]));
  const [civilDate, setCivilDate] = useState(initialDate);
  const [localTime, setLocalTime] = useState("12:00");
  const [ambiguity, setAmbiguity] = useState<"earlier" | "later">("earlier");
  const [clockNote, setClockNote] = useState<string | null>(null);
  const [layer, setLayer] = useState<PublicLayerId>("measured");
  const [selected, setSelected] = useState<SkyBodyId>("Sun");
  const [playing, setPlaying] = useState(false);
  const [step, setStep] = useState<PlaybackStep>("day");
  const pinnedNote = useRef(false);
  const sky = useMemo(
    () => skyAt(place, civilDate, localTime, ambiguity),
    [place, civilDate, localTime, ambiguity],
  );
  const selectedBody = sky.bodies.find((body) => body.id === selected) ?? sky.bodies[0];
  const year = Number(civilDate.slice(0, 4));

  useEffect(() => {
    if (!playing) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const delay = media.matches ? 1200 : 800;
    const id = window.setInterval(() => {
      setCivilDate((current) => {
        const next = advance(current, step);
        if (next === current) {
          setPlaying(false);
          return current;
        }
        return next;
      });
    }, delay);
    return () => window.clearInterval(id);
  }, [playing, step]);

  useEffect(() => {
    const resolved = resolveLocalTime(civilDate, localTime, place.timeZone);
    if (resolved.kind === "skipped") {
      const clock = clockInZone(resolved.instant, place.timeZone);
      pinnedNote.current = true;
      setClockNote(resolved.note);
      if (clock.date !== civilDate) setCivilDate(clock.date);
      if (clock.time !== localTime) setLocalTime(clock.time);
      return;
    }
    if (resolved.kind === "ambiguous") {
      pinnedNote.current = false;
      setClockNote("This local time occurs twice.");
      return;
    }
    if (resolved.kind === "invalid") {
      pinnedNote.current = false;
      setClockNote(resolved.note);
      return;
    }
    if (!pinnedNote.current) setClockNote(null);
  }, [civilDate, localTime, place.timeZone]);

  function stopAnd(update: (current: string) => string) {
    setPlaying(false);
    pinnedNote.current = false;
    setCivilDate((current) => update(current));
  }

  return (
    <article className="obs-instrument">
      <header className="celestial-entrance">
        <div className="celestial-entrance__copy">
          <Link href="/observatory" className="obs-instrument__back">
            ← Observatory
          </Link>
          <p className="obs-instrument__kicker">Instrument {INSTRUMENT_02.number}</p>
          <h1 className="obs-instrument__title">{INSTRUMENT_02.name}</h1>
          <p className="obs-instrument__question">{INSTRUMENT_02.question}</p>
          <div className="obs-instrument__intro">
            {INSTRUMENT_02.introduction.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
            <p className="obs-instrument__closing">{INSTRUMENT_02.closing}</p>
          </div>
        </div>
        <figure className="celestial-entrance__plate">
          <Image
            src="/images/sanctuary/sanctuary-celestial-twilight.jpg"
            alt="A limestone observatory at twilight, with a brass armillary, blank parchment, and the sky beyond an arch."
            fill
            sizes="(min-width: 900px) 36vw, 100vw"
            priority
          />
        </figure>
      </header>

      <section className="celestial-study" aria-labelledby="light-and-darkness">
        <form className="celestial-toolbar" onSubmit={(event) => event.preventDefault()}>
          <div className="celestial-toolbar__row">
            <label>
              Date
              <input
                type="date"
                value={civilDate}
                min={DATE_MIN}
                max={DATE_MAX}
                onChange={(event) => {
                  if (isCivilDate(event.target.value)) stopAnd(() => event.target.value);
                }}
              />
            </label>
            <label>
              Local time
              <input
                type="time"
                value={localTime}
                onChange={(event) => {
                  if (!event.target.value) return;
                  setPlaying(false);
                  pinnedNote.current = false;
                  setLocalTime(event.target.value);
                }}
              />
            </label>
            <button type="button" onClick={() => stopAnd((current) => shiftCivilDate(current, -1))}>
              Previous day
            </button>
            <button type="button" onClick={() => stopAnd((current) => shiftCivilDate(current, 1))}>
              Next day
            </button>
            <button type="button" onClick={() => stopAnd(() => civilDateInZone(new Date(), place.timeZone))}>
              Today
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                pinnedNote.current = false;
                const clock = clockInZone(new Date(), place.timeZone);
                setCivilDate(clock.date);
                setLocalTime(clock.time);
                setAmbiguity("earlier");
              }}
            >
              Now
            </button>
            <button type="button" aria-pressed={playing} onClick={() => setPlaying(true)} disabled={playing}>
              Play
            </button>
            <button type="button" onClick={() => setPlaying(false)} disabled={!playing}>
              Pause
            </button>
            <fieldset className="celestial-steps">
              <legend>Playback</legend>
              {(
                [
                  ["day", "One day"],
                  ["week", "One week"],
                  ["month", "One month"],
                ] as const
              ).map(([value, label]) => (
                <label key={value}>
                  <input
                    type="radio"
                    name="playback-step"
                    value={value}
                    checked={step === value}
                    onChange={() => setStep(value)}
                  />
                  {label}
                </label>
              ))}
            </fieldset>
          </div>
          <ObservationLocation
            place={place}
            onPlace={(next) => {
              setPlaying(false);
              pinnedNote.current = false;
              setPlace(next);
            }}
          />
          {clockNote && (
            <p className="celestial-toolbar__note">
              {clockNote}
              {clockNote === "This local time occurs twice." && (
                <span className="celestial-ambiguity">
                  <button type="button" aria-pressed={ambiguity === "earlier"} onClick={() => setAmbiguity("earlier")}>
                    Earlier
                  </button>
                  <button type="button" aria-pressed={ambiguity === "later"} onClick={() => setAmbiguity("later")}>
                    Later
                  </button>
                </span>
              )}
            </p>
          )}
          <label className="celestial-timeline">
            Through this year
            <input
              type="range"
              min={1}
              max={daysInYear(year)}
              value={dayOfYear(civilDate)}
              aria-valuetext={civilDate}
              onChange={(event) => {
                const next = dateFromDayOfYear(year, Number(event.target.value));
                if (isCivilDate(next)) stopAnd(() => next);
              }}
            />
          </label>
        </form>

        <div className="celestial-reference">
          <p className="celestial-reference__place">{place.name}</p>
          {place.detail ? <p>{place.detail}</p> : null}
          <p>{place.notice}</p>
          <p>
            {Math.abs(place.latitude).toFixed(4)}° {place.latitude >= 0 ? "N" : "S"},{" "}
            {Math.abs(place.longitude).toFixed(4)}° {place.longitude >= 0 ? "E" : "W"}, {Math.round(place.elevationMeters)} m
            · {place.timeZone}
          </p>
          <p>
            Local {formatInstant(sky.instant, place.timeZone)}
            <span className="celestial-reference__utc">UTC {formatUtc(sky.instant)}</span>
          </p>
          <p>
            The plate is the geocentric ecliptic, the same at every place for this instant. Daylight, sunrise, sunset,
            and altitude belong to this location.
          </p>
        </div>

        <div className="celestial-bench">
          <div className="celestial-stage">
            <CelestialPlate
              bodies={sky.bodies}
              selected={selected}
              onSelect={(id) => setSelected(id as SkyBodyId)}
              moonPhase={sky.moonPhaseAngle}
              moonIllumination={sky.moonIllumination}
              moonPhaseName={sky.moonPhaseName}
            />
            <EarthlyCycles sky={sky} locationName={place.name} />
          </div>
          <div className="celestial-reading">
            <div className="celestial-object">
              <p className="celestial-kicker">Selected</p>
              <h3>
                <BodyGlyph id={selectedBody.id} />
                {selectedBody.id}
              </h3>
              <p>Ecliptic longitude {formatLongitude(selectedBody.longitude)}.</p>
              <p>{objectReading(selectedBody.id, sky, selectedBody)}</p>
            </div>
            <p className="celestial-kicker">The ecology of time</p>
            <h2 id="light-and-darkness">{LIGHT_AND_DARKNESS.title}</h2>
            <p>{LIGHT_AND_DARKNESS.question}</p>
            <div className="celestial-tabs" role="tablist" aria-label="Research perspectives">
              {PUBLIC_LAYERS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`layer-${item.id}`}
                  aria-selected={layer === item.id}
                  aria-controls="celestial-layer"
                  onClick={() => setLayer(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div id="celestial-layer" role="tabpanel" aria-labelledby={`layer-${layer}`}>
              <h3>{PUBLIC_LAYERS.find((item) => item.id === layer)?.question}</h3>
              <LayerReading layer={layer} sky={sky} locationName={place.name} />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="celestial-relations">
        <h2 id="celestial-relations">This inquiry also touches</h2>
        <ul className="celestial-relations">
          {PUBLIC_RELATIONS.map((relation) => (
            <li key={relation.id}>
              <p className="celestial-kicker">{relation.relationship}</p>
              <Link href={relation.href}>{relation.title}</Link>
              <p>{relation.invitation}</p>
            </li>
          ))}
        </ul>
      </section>

      <details className="celestial-method">
        <summary>How these positions are calculated</summary>
        <div className="obs-instrument__intro">
          <p>
            Positions come from Astronomy Engine 2.1 by Don Cross, MIT licensed. The Sun uses the library’s
            apparent geocentric true ecliptic of date. The Moon and planets use a geocentric vector corrected for
            light time and aberration, then converted to true ecliptic of date. The library approximates UT1 as UTC.
            Equinox and solstice instants are the library’s seasons for the UTC year, checked against the U.S. Naval
            Observatory’s 2024 table within two minutes.
          </p>
          <p>
            Civil dates run from {DATE_MIN} through {DATE_MAX}. Local time uses the place’s time zone, including the
            daylight-saving history in this browser’s time-zone data. That history is thinner toward 1700. A local time
            that occurs twice can be read as the earlier or the later instant. A minute the clock skips moves to the
            next valid time. Display to the hundredth of a degree is not a claim of that accuracy.
          </p>
          <p>
            The plate is geocentric ecliptic longitude only: not distance, altitude, or a star chart. Altitude, daylight,
            sunrise, and sunset are calculated for the observation location and are not drawn on the plate. Pluto is
            omitted. Playback waits for Play and keeps the chosen local time as the date advances. Reduced motion still
            steps the date, without a transition. No author observations are included.
          </p>
          <p>
            Place search uses a catalog kept on this site, drawn from GeoNames cities500 (CC BY 4.0): towns, villages,
            and municipalities with more than 500 people, plus smaller administrative seats. It is not loaded with the
            first page. The name you type is sent only to this site so it can be matched, and it is not stored.
            Coordinates are not part of that request. A time zone for typed coordinates, or for a position you
            explicitly share, is found on this page with tz-lookup (CC0). Use my location asks the browser only after
            that control is used. The position stays in this page. It is not stored. A nearby place name, when one can
            be found, is resolved from a map cell rather than from the exact position. Nothing here is saved as a
            personal observation.
          </p>
        </div>
      </details>
    </article>
  );
}
