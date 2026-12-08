import { eclipticPoint, formatHours, type SkyMoment } from "@/lib/observatory/celestial-terrain";

interface EarthlyCyclesProps {
  sky: SkyMoment;
  locationName: string;
}

const PHASES = [
  { angle: 0, label: "New" },
  { angle: 45, label: "Crescent" },
  { angle: 90, label: "Quarter" },
  { angle: 135, label: "Gibbous" },
  { angle: 180, label: "Full" },
  { angle: 225, label: "Gibbous" },
  { angle: 270, label: "Quarter" },
  { angle: 315, label: "Crescent" },
] as const;

const SEASON_MARKS = [
  { longitude: 0, label: "March equinox" },
  { longitude: 90, label: "June solstice" },
  { longitude: 180, label: "September equinox" },
  { longitude: 270, label: "December solstice" },
] as const;

function nearestPhase(angle: number): number {
  const wrapped = ((angle % 360) + 360) % 360;
  return PHASES.reduce((best, phase) => {
    const distance = Math.min(Math.abs(phase.angle - wrapped), 360 - Math.abs(phase.angle - wrapped));
    const bestDistance = Math.min(Math.abs(best - wrapped), 360 - Math.abs(best - wrapped));
    return distance < bestDistance ? phase.angle : best;
  }, 0);
}

function PhaseDisc({ angle, active }: { angle: number; active: boolean }) {
  const waxing = angle < 180;
  const full = angle === 180;
  const dark = angle === 0;
  const quarter = angle === 90 || angle === 270;
  const gibbous = angle === 135 || angle === 225;
  const crescent = angle === 45 || angle === 315;
  const lightOnRight = waxing || angle === 180;
  return (
    <g>
      <circle cx="16" cy="16" r="12" fill="#0b1220" stroke={active ? "#f4eee0" : "#b8975a"} strokeWidth={active ? 1.4 : 0.7} />
      {full && <circle cx="16" cy="16" r="11.2" fill="#f4eee0" />}
      {quarter && lightOnRight && <path d="M16 4.8 A11.2 11.2 0 0 1 16 27.2 Z" fill="#f4eee0" />}
      {quarter && !lightOnRight && <path d="M16 4.8 A11.2 11.2 0 0 0 16 27.2 Z" fill="#f4eee0" />}
      {crescent && lightOnRight && <path d="M16 5.5 A10.5 10.5 0 0 1 16 26.5 A5.2 10.5 0 0 0 16 5.5 Z" fill="#f4eee0" />}
      {crescent && !lightOnRight && <path d="M16 5.5 A10.5 10.5 0 0 0 16 26.5 A5.2 10.5 0 0 1 16 5.5 Z" fill="#f4eee0" />}
      {gibbous && lightOnRight && (
        <>
          <circle cx="16" cy="16" r="11.2" fill="#f4eee0" />
          <path d="M16 5.2 A10.8 10.8 0 0 0 16 26.8 A6 10.8 0 0 1 16 5.2 Z" fill="#0b1220" />
        </>
      )}
      {gibbous && !lightOnRight && (
        <>
          <circle cx="16" cy="16" r="11.2" fill="#f4eee0" />
          <path d="M16 5.2 A10.8 10.8 0 0 1 16 26.8 A6 10.8 0 0 0 16 5.2 Z" fill="#0b1220" />
        </>
      )}
      {dark && null}
    </g>
  );
}

function localClock(iso: string, timeZone: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(new Date(iso));
}

function SeasonWheel({
  longitude,
  season,
  hemisphere,
}: {
  longitude: number;
  season: string;
  hemisphere: "North" | "South";
}) {
  const sun = eclipticPoint(longitude, 34, 70, 78);
  return (
    <svg viewBox="0 0 140 150" role="img" aria-label={`${hemisphere}: ${season}`}>
      <text x="70" y="14" textAnchor="middle" fill="#d4c4a0" fontSize="11" fontFamily="Cormorant Garamond, Palatino, serif">
        {hemisphere}
      </text>
      <circle cx="70" cy="78" r="34" fill="none" stroke="#b8975a" strokeWidth="0.9" />
      {SEASON_MARKS.map((mark) => {
        const at = eclipticPoint(mark.longitude, 34, 70, 78);
        return <circle key={mark.longitude} cx={at.x} cy={at.y} r="1.6" fill="#b8975a" />;
      })}
      <circle cx={sun.x} cy={sun.y} r="3.6" fill="#f4eee0" stroke="#b8975a" strokeWidth="0.6" />
      <text x="70" y="82" textAnchor="middle" fill="#f4eee0" fontSize="11" fontFamily="Cormorant Garamond, Palatino, serif">
        {season}
      </text>
    </svg>
  );
}

export function EarthlyCycles({ sky, locationName }: EarthlyCyclesProps) {
  const daylight = sky.daylight.hours;
  const dayShare = daylight === null ? null : Math.max(0, Math.min(1, daylight / 24));
  const currentPhase = nearestPhase(sky.moonPhaseAngle);
  const rise = sky.daylight.riseUtc ? localClock(sky.daylight.riseUtc, sky.timeZone) : null;
  const set = sky.daylight.setUtc ? localClock(sky.daylight.setUtc, sky.timeZone) : null;

  return (
    <div className="celestial-cycles" aria-label="Earthly cycles for this date">
      <figure className="celestial-cycle celestial-cycle--wide">
        <svg className="celestial-cycle__sequence" viewBox="0 0 288 78" role="img" aria-labelledby="cycle-moon">
          <title id="cycle-moon">Eight schematic lunar phases, with the calculated phase marked</title>
          {PHASES.map((phase, index) => (
            <g key={phase.angle} transform={`translate(${index * 36}, 4)`}>
              <PhaseDisc angle={phase.angle} active={phase.angle === currentPhase} />
              <text x="16" y="42" textAnchor="middle" fill="#d4c4a0" fontSize="7" fontFamily="Cormorant Garamond, Palatino, serif">
                {phase.label}
              </text>
            </g>
          ))}
        </svg>
        <figcaption>
          <span className="celestial-kicker">Lunar phase</span>
          Phase angle {sky.moonPhaseAngle.toFixed(0)}°, {sky.moonPhaseName}. The marked disc is the calculated phase.
          Light is drawn growing on the right from new. Schematic, not the Moon’s orientation in the local sky.
        </figcaption>
      </figure>

      <figure className="celestial-cycle celestial-cycle--wide">
        <svg className="celestial-cycle__wheel" viewBox="0 0 280 230" role="img" aria-labelledby="cycle-sun">
          <title id="cycle-sun">Annual wheel of equinoxes and solstices</title>
          <circle cx="140" cy="118" r="52" fill="none" stroke="#b8975a" strokeWidth="0.9" />
          {SEASON_MARKS.map((mark) => {
            const at = eclipticPoint(mark.longitude, 52, 140, 118);
            const [first, second] = mark.label.split(" ");
            const place =
              mark.longitude === 0
                ? { x: 214, y: 114, anchor: "start" as const }
                : mark.longitude === 90
                  ? { x: 140, y: 28, anchor: "middle" as const }
                  : mark.longitude === 180
                    ? { x: 66, y: 114, anchor: "end" as const }
                    : { x: 140, y: 214, anchor: "middle" as const };
            return (
              <g key={mark.longitude}>
                <circle cx={at.x} cy={at.y} r="1.8" fill="#b8975a" />
                <text
                  x={place.x}
                  y={place.y}
                  textAnchor={place.anchor}
                  fill="#d4c4a0"
                  fontSize="11"
                  fontFamily="Cormorant Garamond, Palatino, serif"
                >
                  <tspan x={place.x} dy="-0.15em">
                    {first}
                  </tspan>
                  <tspan x={place.x} dy="1.15em">
                    {second}
                  </tspan>
                </text>
              </g>
            );
          })}
          {(() => {
            const sun = eclipticPoint(sky.sunLongitude, 52, 140, 118);
            return <circle cx={sun.x} cy={sun.y} r="4.2" fill="#f4eee0" stroke="#b8975a" strokeWidth="0.6" />;
          })()}
        </svg>
        <figcaption>
          <span className="celestial-kicker">Seasonal wheel</span>
          Sun at {sky.sunLongitude.toFixed(0)}°. March equinox, June solstice, September equinox, and December
          solstice are labeled on the ecliptic. Northern astronomical season: {sky.northernSeason}.
        </figcaption>
      </figure>

      <figure className="celestial-cycle celestial-cycle--wide">
        <svg className="celestial-cycle__day" viewBox="0 0 320 28" role="img" aria-labelledby="cycle-day">
          <title id="cycle-day">Daylight within the civil day</title>
          <rect x="0" y="6" width="320" height="16" fill="#0b1220" stroke="#b8975a" strokeWidth="0.8" />
          {dayShare !== null && <rect x="0" y="6" width={320 * dayShare} height="16" fill="#c4b48a" />}
        </svg>
        <figcaption>
          <span className="celestial-kicker">Day and night</span>
          Daylight at {locationName}: {daylight === null ? sky.daylight.note : formatHours(daylight)}.
          {rise ? ` Sunrise ${rise}.` : ""}
          {set ? ` Sunset ${set}.` : ""}
          {daylight === null
            ? " No bar is drawn when the Sun does not both rise and set."
            : sky.daylight.note.startsWith("Polar")
              ? ` ${sky.daylight.note}`
              : " The pale portion is that daylight inside 24 hours. The times are for this location. The dark remainder is the complement, not a weather report."}
        </figcaption>
      </figure>

      <figure className="celestial-cycle celestial-cycle--wide">
        <div className="celestial-hemispheres">
          <SeasonWheel longitude={sky.sunLongitude} season={sky.northernSeason} hemisphere="North" />
          <SeasonWheel longitude={sky.sunLongitude} season={sky.southernSeason} hemisphere="South" />
        </div>
        <figcaption>
          <span className="celestial-kicker">Two hemispheres</span>
          Northern astronomical season: {sky.northernSeason}. Southern astronomical season: {sky.southernSeason}.
          The same solar longitude. Opposite astronomical seasons. Not weather.
        </figcaption>
      </figure>
    </div>
  );
}
