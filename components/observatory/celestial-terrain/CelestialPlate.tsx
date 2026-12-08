import { formatLongitude, type SkyBody } from "@/lib/observatory/celestial-terrain";

interface CelestialPlateProps {
  bodies: SkyBody[];
  selected: string;
  onSelect: (id: string) => void;
}

function point(longitude: number, radius: number): { x: number; y: number } {
  const radians = (longitude * Math.PI) / 180;
  return {
    x: 50 + radius * Math.cos(radians),
    y: 50 - radius * Math.sin(radians),
  };
}

const RING_LABELS = [
  { longitude: 0, label: "March equinox" },
  { longitude: 90, label: "June solstice" },
  { longitude: 180, label: "September equinox" },
  { longitude: 270, label: "December solstice" },
];

export function CelestialPlate({ bodies, selected, onSelect }: CelestialPlateProps) {
  const drawn = bodies.filter((body) => body.drawn);
  return (
    <div>
      <div className="celestial-plate">
        <svg viewBox="0 0 100 100" role="img" aria-labelledby="celestial-plate-title celestial-plate-desc">
          <title id="celestial-plate-title">Ecliptic study plate</title>
          <desc id="celestial-plate-desc">
            Geocentric ecliptic of date. Zero degrees, the March equinox, is at the right.
            Longitude increases counterclockwise. Bodies are selected with the buttons on the ring
            or with the text list.
          </desc>
          <circle cx="50" cy="50" r="46" fill="none" stroke="#b8975a" strokeWidth="0.4" />
          <circle cx="50" cy="50" r="38" fill="none" stroke="#f4eee0" strokeOpacity="0.55" strokeWidth="0.35" />
          <circle cx="50" cy="50" r="1.1" fill="#b8975a" />
          {RING_LABELS.map((mark) => {
            const label = point(mark.longitude, 44);
            return (
              <text
                key={mark.label}
                x={label.x}
                y={label.y}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#f4eee0"
                fontSize="3.2"
              >
                <title>{mark.label}</title>
                {mark.longitude}°
              </text>
            );
          })}
        </svg>
        {drawn.map((body) => {
          const marker = point(body.longitude, 38);
          return (
            <button
              key={body.id}
              type="button"
              className="celestial-plate__mark"
              style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
              aria-pressed={selected === body.id}
              aria-label={`${body.id}, ecliptic longitude ${formatLongitude(body.longitude)}`}
              onClick={() => onSelect(body.id)}
            >
              <span aria-hidden>{body.id.slice(0, 2)}</span>
            </button>
          );
        })}
      </div>
      <ul className="celestial-list">
        {bodies.map((body) => (
          <li key={body.id}>
            <button
              type="button"
              aria-pressed={selected === body.id}
              onClick={() => onSelect(body.id)}
            >
              {body.id} {formatLongitude(body.longitude)}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
