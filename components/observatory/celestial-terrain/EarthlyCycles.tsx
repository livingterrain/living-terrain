import { eclipticPoint, formatHours, type SkyMoment } from "@/lib/observatory/celestial-terrain";

interface EarthlyCyclesProps {
  sky: SkyMoment;
  locationName: string;
}

function MiniPoint({ longitude, radius = 28 }: { longitude: number; radius?: number }) {
  const at = eclipticPoint(longitude, radius, 40, 40);
  return <circle cx={at.x} cy={at.y} r="3.2" fill="#f4eee0" stroke="#b8975a" strokeWidth="0.6" />;
}

export function EarthlyCycles({ sky, locationName }: EarthlyCyclesProps) {
  const daylight = sky.daylight.hours;
  const dayShare = daylight === null ? null : Math.max(0, Math.min(1, daylight / 24));

  return (
    <div className="celestial-cycles" aria-label="Earthly cycles for this date">
      <figure className="celestial-cycle">
        <svg viewBox="0 0 80 80" role="img" aria-labelledby="cycle-moon">
          <title id="cycle-moon">Lunar phase angle</title>
          <circle cx="40" cy="40" r="30" fill="none" stroke="#b8975a" strokeWidth="0.7" />
          {[0, 90, 180, 270].map((degree) => {
            const at = eclipticPoint(degree, 30, 40, 40);
            return <circle key={degree} cx={at.x} cy={at.y} r="1.1" fill="#b8975a" />;
          })}
          <MiniPoint longitude={sky.moonPhaseAngle} />
        </svg>
        <figcaption>
          <span className="celestial-kicker">Lunar cycle</span>
          Phase angle {sky.moonPhaseAngle.toFixed(0)}°, {sky.moonPhaseName}. The mark moves from new, at the
          right. Schematic, not the local sky.
        </figcaption>
      </figure>

      <figure className="celestial-cycle">
        <svg viewBox="0 0 80 80" role="img" aria-labelledby="cycle-sun">
          <title id="cycle-sun">Solar longitude through the year</title>
          <circle cx="40" cy="40" r="30" fill="none" stroke="#b8975a" strokeWidth="0.7" />
          <path d={seasonArc(sky.sunLongitude)} fill="none" stroke="#f4eee0" strokeWidth="2.2" />
          <MiniPoint longitude={sky.sunLongitude} />
        </svg>
        <figcaption>
          <span className="celestial-kicker">Solar year</span>
          Sun at {sky.sunLongitude.toFixed(0)}°. The bright arc is the year so far from the March equinox.
        </figcaption>
      </figure>

      <figure className="celestial-cycle celestial-cycle--wide">
        <svg viewBox="0 0 160 36" role="img" aria-labelledby="cycle-day">
          <title id="cycle-day">Daylight and the rest of the civil day</title>
          <rect x="0" y="8" width="160" height="16" fill="#0b1220" stroke="#b8975a" strokeWidth="0.6" />
          {dayShare !== null && <rect x="0" y="8" width={160 * dayShare} height="16" fill="#c4b48a" />}
        </svg>
        <figcaption>
          <span className="celestial-kicker">Day and night</span>
          Daylight at {locationName}:{" "}
          {daylight === null ? sky.daylight.note : formatHours(daylight)}.
          {daylight === null
            ? " No bar is drawn when the Sun does not both rise and set."
            : sky.daylight.note.startsWith("Polar")
              ? ` ${sky.daylight.note}`
              : " The pale portion is that daylight inside 24 hours. The dark remainder is the complement, not a weather report."}
        </figcaption>
      </figure>

      <figure className="celestial-cycle celestial-cycle--wide">
        <svg viewBox="0 0 160 64" role="img" aria-labelledby="cycle-hemispheres">
          <title id="cycle-hemispheres">Northern and southern astronomical seasons</title>
          <text x="4" y="16" fill="#d4c4a0" fontSize="11" fontFamily="Cormorant Garamond, Palatino, serif">
            North
          </text>
          <text x="4" y="48" fill="#d4c4a0" fontSize="11" fontFamily="Cormorant Garamond, Palatino, serif">
            South
          </text>
          <line x1="48" y1="12" x2="152" y2="12" stroke="#b8975a" strokeWidth="0.8" />
          <line x1="48" y1="44" x2="152" y2="44" stroke="#b8975a" strokeWidth="0.8" />
          <circle cx={48 + (sky.sunLongitude / 360) * 104} cy="12" r="4" fill="#f4eee0" />
          <circle cx={48 + (sky.sunLongitude / 360) * 104} cy="44" r="4" fill="#f4eee0" />
        </svg>
        <figcaption>
          <span className="celestial-kicker">Two hemispheres</span>
          Northern astronomical season: {sky.northernSeason}. Southern astronomical season: {sky.southernSeason}.
          The same solar longitude. Opposite astronomical seasons. Not weather.
        </figcaption>
      </figure>
    </div>
  );
}

function seasonArc(longitude: number): string {
  const end = eclipticPoint(longitude, 30, 40, 40);
  const start = eclipticPoint(0, 30, 40, 40);
  if (longitude < 1) return "";
  const large = longitude > 180 ? 1 : 0;
  return `M ${start.x} ${start.y} A 30 30 0 ${large} 0 ${end.x} ${end.y}`;
}
