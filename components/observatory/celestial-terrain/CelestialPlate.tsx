import {
  formatLongitude,
  layoutPlateLabels,
  eclipticPoint,
  PLATE,
  type SkyBody,
} from "@/lib/observatory/celestial-terrain";
import { BodyGlyph } from "./BodyGlyph";

interface CelestialPlateProps {
  bodies: SkyBody[];
  selected: string;
  onSelect: (id: string) => void;
  moonPhase: number;
  moonIllumination: number;
  moonPhaseName: string;
}

const SIGNS = [
  ["Aries", "Ari"],
  ["Taurus", "Tau"],
  ["Gemini", "Gem"],
  ["Cancer", "Cnc"],
  ["Leo", "Leo"],
  ["Virgo", "Vir"],
  ["Libra", "Lib"],
  ["Scorpio", "Sco"],
  ["Sagittarius", "Sgr"],
  ["Capricorn", "Cap"],
  ["Aquarius", "Aqr"],
  ["Pisces", "Psc"],
] as const;

const CARDINALS = [
  { longitude: 0, label: "March equinox" },
  { longitude: 90, label: "June solstice" },
  { longitude: 180, label: "September equinox" },
  { longitude: 270, label: "December solstice" },
] as const;

/** Schematic illumination. 0° is new, light grows on the right, 180° is full. Not the local sky. */
export function litMoonPath(phase: number, cx = PLATE.cx, cy = PLATE.cy, r = 46): string {
  const turn = ((phase % 360) + 360) % 360;
  if (turn < 8 || turn > 352) return "";
  if (turn > 172 && turn < 188) {
    return `M ${cx - r} ${cy} a ${r} ${r} 0 1 0 ${r * 2} 0 a ${r} ${r} 0 1 0 ${-r * 2} 0`;
  }
  const rx = Math.max(0.4, Math.abs(Math.cos((turn * Math.PI) / 180)) * r);
  const outer = turn > 90 && turn <= 270 ? 1 : 0;
  return `M ${cx} ${cy - r} A ${r} ${r} 0 0 ${outer} ${cx} ${cy + r} A ${rx} ${r} 0 0 1 ${cx} ${cy - r} Z`;
}

export function CelestialPlate({
  bodies,
  selected,
  onSelect,
  moonPhase,
  moonIllumination,
  moonPhaseName,
}: CelestialPlateProps) {
  const drawn = bodies.filter((body) => body.drawn);
  const labels = layoutPlateLabels(drawn);
  const ticks = Array.from({ length: 360 }, (_, degree) => degree);

  return (
    <div className="celestial-plate">
      <div className="celestial-plate__field">
        <svg viewBox={`0 0 ${PLATE.size} ${PLATE.size}`} role="img" aria-labelledby="celestial-plate-title celestial-plate-desc">
          <title id="celestial-plate-title">Ecliptic study plate</title>
          <desc id="celestial-plate-desc">
            Apparent geocentric ecliptic of date. Zero degrees, the March equinox, is at the right.
            Longitude increases counterclockwise. Tropical sectors are a coordinate convention, not constellations.
            The central disc is a schematic of lunar illumination, not the Moon’s orientation in the local sky.
            Names that would overlap are offset on leader lines. The position markers stay on the calculated longitude.
          </desc>
          <defs>
            <radialGradient id="celestial-field" cx="50%" cy="42%" r="68%">
              <stop offset="0%" stopColor="#1a2744" />
              <stop offset="72%" stopColor="#10182b" />
              <stop offset="100%" stopColor="#0b1220" />
            </radialGradient>
          </defs>
          <circle cx={PLATE.cx} cy={PLATE.cy} r="308" fill="url(#celestial-field)" />
          <circle cx={PLATE.cx} cy={PLATE.cy} r="304" fill="none" stroke="#b8975a" strokeWidth="1.4" />
          <circle cx={PLATE.cx} cy={PLATE.cy} r="292" fill="none" stroke="#b8975a" strokeWidth="0.4" opacity="0.85" />
          <circle cx={PLATE.cx} cy={PLATE.cy} r="230" fill="none" stroke="#b8975a" strokeWidth="0.45" />
          <circle cx={PLATE.cx} cy={PLATE.cy} r="262" fill="none" stroke="#b8975a" strokeWidth="0.45" />
          <circle cx={PLATE.cx} cy={PLATE.cy} r={PLATE.markerRadius} fill="none" stroke="#f4eee0" strokeWidth="0.6" opacity="0.55" />
          <circle cx={PLATE.cx} cy={PLATE.cy} r="112" fill="none" stroke="#b8975a" strokeWidth="0.35" opacity="0.7" />
          <circle cx={PLATE.cx} cy={PLATE.cy} r="78" fill="none" stroke="#b8975a" strokeWidth="0.35" opacity="0.55" />

          {ticks.map((degree) => {
            const major = degree % 30 === 0;
            const mid = degree % 10 === 0;
            const outer = eclipticPoint(degree, 304);
            const inner = eclipticPoint(degree, major ? 286 : mid ? 294 : 298);
            return (
              <line
                key={degree}
                x1={inner.x}
                y1={inner.y}
                x2={outer.x}
                y2={outer.y}
                stroke={major ? "#f4eee0" : "#b8975a"}
                strokeWidth={major ? 1.1 : mid ? 0.6 : 0.3}
              />
            );
          })}

          {Array.from({ length: 12 }, (_, index) => {
            const start = index * 30;
            const edge = eclipticPoint(start, 262);
            const edgeInner = eclipticPoint(start, 230);
            const nameAt = eclipticPoint(start + 15, 246);
            return (
              <g key={SIGNS[index][0]}>
                <line x1={edgeInner.x} y1={edgeInner.y} x2={edge.x} y2={edge.y} stroke="#b8975a" strokeWidth="0.45" />
                <text
                  x={nameAt.x}
                  y={nameAt.y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="#f4eee0"
                  fontSize="18"
                  fontFamily="Cormorant Garamond, Palatino, serif"
                >
                  <title>{`${SIGNS[index][0]}, tropical sector ${start}° to ${start + 30}°. Not a constellation.`}</title>
                  {SIGNS[index][1]}
                </text>
              </g>
            );
          })}

          {CARDINALS.map((mark) => {
            const pip = eclipticPoint(mark.longitude, 304);
            return (
              <g key={mark.label}>
                <circle cx={pip.x} cy={pip.y} r="3.2" fill="#b8975a">
                  <title>{mark.label}</title>
                </circle>
              </g>
            );
          })}

          {labels.map((label) => {
            if (!label.leader) return null;
            const from = eclipticPoint(label.longitude, label.markerRadius - 18);
            const to = eclipticPoint(label.labelLongitude, label.labelRadius);
            return (
              <line
                key={`${label.id}-leader`}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke="#b8975a"
                strokeWidth="0.7"
              />
            );
          })}

          {labels.map((label) => {
            const at = eclipticPoint(label.labelLongitude, label.labelRadius);
            const body = drawn.find((item) => item.id === label.id);
            return (
              <text
                key={`${label.id}-name`}
                x={at.x}
                y={at.y}
                textAnchor="middle"
                dominantBaseline="middle"
                fill={selected === label.id ? "#f4eee0" : "#d9cbb3"}
                fontSize="13"
                fontFamily="Cormorant Garamond, Palatino, serif"
              >
                {body?.id}
              </text>
            );
          })}

          <circle cx={PLATE.cx} cy={PLATE.cy} r="50" fill="#14110e" stroke="#b8975a" strokeWidth="1" />
          <path d={litMoonPath(moonPhase)} fill="#f4eee0" />
          <circle cx={PLATE.cx} cy={PLATE.cy} r="50" fill="none" stroke="#b8975a" strokeWidth="0.8" />
        </svg>

        {drawn.map((body) => {
          const marker = eclipticPoint(body.longitude, PLATE.markerRadius);
          return (
            <button
              key={body.id}
              type="button"
              className="celestial-plate__mark"
              data-longitude={body.longitude}
              style={{ left: `${(marker.x / PLATE.size) * 100}%`, top: `${(marker.y / PLATE.size) * 100}%` }}
              aria-pressed={selected === body.id}
              aria-label={`${body.id}, ecliptic longitude ${formatLongitude(body.longitude)}`}
              onClick={() => onSelect(body.id)}
            >
              <BodyGlyph id={body.id} />
            </button>
          );
        })}
      </div>

      <p className="celestial-plate__legend">
        Ecliptic longitude only. 0° is the March equinox, at the right, increasing counterclockwise. Gold points mark
        the March equinox, June solstice, September equinox, and December solstice. The twelve abbreviations are
        tropical sectors of 30°, not constellations. Center: {moonPhaseName}, {Math.round(moonIllumination * 100)}%
        illuminated, a schematic and not the local sky. Rings do not show distance or altitude.
      </p>
      <ul className="celestial-list">
        {bodies.map((body) => (
          <li key={body.id}>
            <button type="button" aria-pressed={selected === body.id} onClick={() => onSelect(body.id)}>
              <BodyGlyph id={body.id} />
              {body.id} {formatLongitude(body.longitude)}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
