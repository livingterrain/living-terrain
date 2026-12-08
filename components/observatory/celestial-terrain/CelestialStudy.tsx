"use client";

import { useMemo, useState } from "react";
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
  formatHours,
  formatInstant,
  formatLongitude,
  getExampleLocation,
  isCivilDate,
  shiftCivilDate,
  skyAt,
  tropicalSector,
  type PublicLayerId,
  type SkyMoment,
} from "@/lib/observatory/celestial-terrain";
import type { EvidenceClaim } from "@/lib/observatory/celestial-terrain";
import { CelestialPlate } from "./CelestialPlate";
import "./celestial-terrain.css";
import "@/components/observatory/observatory-studio.css";

interface CelestialStudyProps {
  initialDate: string;
}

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
                {source.href ? (
                  <Link href={source.href}>{source.label}</Link>
                ) : (
                  <strong>{source.label}</strong>
                )}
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
  if (layer === "measured") {
    return (
      <div>
        <p>
          At local noon the Sun’s geocentric ecliptic longitude is {formatLongitude(sky.sunLongitude)}.
          Northern astronomical season: {sky.northernSeason}. Southern astronomical season: {sky.southernSeason}.
          These seasons are opposite because they follow the same solar longitude. They are not weather.
        </p>
        <p>
          The Moon’s phase angle is {formatLongitude(sky.moonPhaseAngle)} ({sky.moonPhaseName}), with{" "}
          {Math.round(sky.moonIllumination * 100)}% of the disc illuminated. The name is a conventional
          label for that angle.
        </p>
        <p>
          Daylight at {locationName}:{" "}
          {sky.daylight.hours === null ? sky.daylight.note : formatHours(sky.daylight.hours)}.
        </p>
        <p>
          Next seasonal instant: {sky.nextSeason.label}, {sky.nextSeason.northern} in the north and{" "}
          {sky.nextSeason.southern} in the south, {formatInstant(new Date(sky.nextSeason.utc), "UTC")}.
        </p>
        {claims.map((claim) => (
          <EvidenceNote key={claim.id} claim={claim} />
        ))}
      </div>
    );
  }

  return (
    <div>
      {layer === "living" && (
        <p>
          Astronomical seasons begin at the equinoxes and solstices. Meteorological seasons are commonly
          grouped in three-month blocks and do not begin there. Ecological conditions also depend on
          latitude, hemisphere, and local weather, which this instrument does not calculate. Nothing here
          infers a person’s hormones, health, or mood.
        </p>
      )}
      {layer === "interpreted" && (
        <p>
          Calculated positions and symbolic names are kept apart. The tropical sector of the Sun on this
          date is {tropicalSector(sky.sunLongitude)}. That is a coordinate convention, not a constellation
          boundary and not a prediction.
        </p>
      )}
      {claims.map((claim) => (
        <EvidenceNote key={claim.id} claim={claim} />
      ))}
    </div>
  );
}

export function CelestialStudy({ initialDate }: CelestialStudyProps) {
  const [locationId, setLocationId] = useState(EXAMPLE_LOCATIONS[0].id);
  const [civilDate, setCivilDate] = useState(initialDate);
  const [layer, setLayer] = useState<PublicLayerId>("measured");
  const [selected, setSelected] = useState("Sun");
  const location = getExampleLocation(locationId);
  const sky = useMemo(() => skyAt(location, civilDate), [location, civilDate]);
  const selectedBody = sky.bodies.find((body) => body.id === selected) ?? sky.bodies[0];

  function move(days: number) {
    setCivilDate(shiftCivilDate(civilDate, days));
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

      <form className="celestial-moment" onSubmit={(event) => event.preventDefault()}>
        <label>
          Date
          <input
            type="date"
            value={civilDate}
            min={DATE_MIN}
            max={DATE_MAX}
            onChange={(event) => {
              if (isCivilDate(event.target.value)) setCivilDate(event.target.value);
            }}
          />
        </label>
        <label>
          Example location
          <select value={locationId} onChange={(event) => setLocationId(event.target.value as typeof locationId)}>
            {EXAMPLE_LOCATIONS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
        <button type="button" onClick={() => move(-1)}>
          Previous day
        </button>
        <button type="button" onClick={() => move(1)}>
          Next day
        </button>
        <button type="button" onClick={() => setCivilDate(civilDateInZone(new Date(), location.timeZone))}>
          Today
        </button>
      </form>

      <div className="celestial-conventions">
        <p>{location.notice}</p>
        <p>
          {Math.abs(location.latitude).toFixed(4)}° {location.latitude >= 0 ? "N" : "S"},{" "}
          {Math.abs(location.longitude).toFixed(4)}° {location.longitude >= 0 ? "E" : "W"}, elevation{" "}
          {location.elevationMeters} m. Time zone {location.timeZone}.
        </p>
        <p>
          Calculations use local noon on {sky.civilDate}: {formatInstant(sky.instant, location.timeZone)}.
          The same instant is {formatInstant(sky.instant, "UTC")}.
        </p>
        <p>
          Longitudes are apparent geocentric ecliptic of date, in degrees eastward from the March equinox.
          Shown to 0.01°. Rise and set are topocentric for the selected example.
        </p>
      </div>

      <section className="celestial-study" aria-labelledby="light-and-darkness">
        <div>
          <CelestialPlate bodies={sky.bodies} selected={selected} onSelect={setSelected} />
          <p>
            The ring is ecliptic longitude, not a shared clock for biology and symbolism. 0° is the March
            equinox, at the right. Longitude increases counterclockwise. Uranus and Neptune are calculated
            in the list and not drawn.
          </p>
        </div>
        <div className="celestial-reading">
          <p className="celestial-kicker">Phenomenon</p>
          <h2 id="light-and-darkness">{LIGHT_AND_DARKNESS.title}</h2>
          <p>{LIGHT_AND_DARKNESS.question}</p>
          <div className="celestial-tabs" role="tablist" aria-label="Layers of this moment">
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
            <LayerReading layer={layer} sky={sky} locationName={location.name} />
          </div>
          <div className="celestial-object">
            <h3>{selectedBody.id}</h3>
            <p>Ecliptic longitude {formatLongitude(selectedBody.longitude)}.</p>
            {selectedBody.id === "Sun" && (
              <p>
                The Sun is the measured source for the light-and-darkness investigation on this date.
                Tropical sector, as a coordinate name only: {tropicalSector(selectedBody.longitude)}.
              </p>
            )}
            {selectedBody.id === "Moon" && (
              <p>
                Phase angle {formatLongitude(sky.moonPhaseAngle)}, {sky.moonPhaseName}, illumination{" "}
                {Math.round(sky.moonIllumination * 100)}%. A separate lunar investigation is not part of
                this slice.
              </p>
            )}
            {selectedBody.id !== "Sun" && selectedBody.id !== "Moon" && (
              <p>
                Geocentric ecliptic position only. No symbolic reading is attached to {selectedBody.id} in
                this slice.
              </p>
            )}
          </div>
        </div>
      </section>

      <section aria-labelledby="celestial-relations">
        <h2 id="celestial-relations">Where this sits</h2>
        <ul className="celestial-relations">
          {PUBLIC_RELATIONS.map((relation) => (
            <li key={relation.id}>
              <p className="celestial-kicker">{relation.relationship}</p>
              <Link href={relation.href}>{relation.title}</Link>
              <p>{relation.status}</p>
            </li>
          ))}
        </ul>
      </section>

      <details className="celestial-method">
        <summary>How these positions are calculated</summary>
        <div className="obs-instrument__intro">
          <p>
            Positions come from Astronomy Engine 2.1 by Don Cross, MIT licensed. The Sun uses the
            library’s apparent geocentric true ecliptic of date. The Moon and planets use a geocentric
            vector corrected for light time and aberration, then converted to true ecliptic of date.
            The library approximates UT1 as UTC. Equinox and solstice instants are the library’s seasons
            for the UTC year, checked in the test suite against the U.S. Naval Observatory’s 2024 table
            within two minutes.
          </p>
          <p>
            The instrument accepts civil dates from {DATE_MIN} through {DATE_MAX}. Outside the modern
            centuries the same routines still run, but this slice does not offer them. Display to the
            hundredth of a degree is not a claim of that accuracy. Pluto is omitted. No author field notes
            are shown, because none have been approved for this instrument.
          </p>
        </div>
      </details>
    </article>
  );
}
