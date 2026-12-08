import type { BodyFolio } from "@/lib/observatory/celestial-terrain/folios";

export function BodyIllustration({ folio, phase = 0 }: { folio: BodyFolio; phase?: number }) {
  return (
    <figure className="celestial-folio">
      <svg viewBox="0 0 160 120" role="img" aria-labelledby={`folio-${folio.id}`}>
        <title id={`folio-${folio.id}`}>{folio.summary}</title>
        <rect x="1" y="1" width="158" height="118" fill="#10182b" stroke="#b8975a" strokeWidth="0.6" />
        {folio.id === "Sun" && <SunPlate />}
        {folio.id === "Moon" && <MoonPlate phase={phase} />}
        {folio.id === "Jupiter" && <JupiterPlate />}
        {folio.id === "Saturn" && <SaturnPlate />}
      </svg>
      <figcaption>{folio.summary}</figcaption>
    </figure>
  );
}

function SunPlate() {
  const rays = Array.from({ length: 12 }, (_, index) => {
    const angle = (index * 30 * Math.PI) / 180;
    const x1 = 80 + Math.cos(angle) * 22;
    const y1 = 58 + Math.sin(angle) * 22;
    const x2 = 80 + Math.cos(angle) * 34;
    const y2 = 58 + Math.sin(angle) * 34;
    return <line key={index} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#b8975a" strokeWidth="1.2" />;
  });
  return (
    <g>
      {rays}
      <circle cx="80" cy="58" r="18" fill="#c4b48a" stroke="#f4eee0" strokeWidth="0.8" />
      <circle cx="80" cy="58" r="8" fill="none" stroke="#f4eee0" strokeWidth="0.5" />
    </g>
  );
}

function MoonPlate({ phase }: { phase: number }) {
  const angle = ((phase % 360) + 360) % 360;
  const full = angle > 160 && angle < 200;
  const night = angle < 20 || angle > 340;
  const waxing = angle < 180;
  const broad = (angle > 70 && angle < 160) || (angle > 200 && angle < 290);
  return (
    <g>
      <circle cx="80" cy="58" r="26" fill="none" stroke="#b8975a" strokeWidth="0.6" />
      <circle cx="80" cy="58" r="20" fill="#0b1220" stroke="#d4c4a0" strokeWidth="0.8" />
      {full && <circle cx="80" cy="58" r="19" fill="#f4eee0" />}
      {!full && !night && broad && waxing && <path d="M80 39 A19 19 0 0 1 80 77 L80 39 Z" fill="#f4eee0" />}
      {!full && !night && broad && !waxing && <path d="M80 39 A19 19 0 0 0 80 77 L80 39 Z" fill="#f4eee0" />}
      {!full && !night && !broad && waxing && (
        <path d="M80 39 A19 19 0 0 1 80 77 A8 19 0 0 0 80 39 Z" fill="#f4eee0" />
      )}
      {!full && !night && !broad && !waxing && (
        <path d="M80 39 A19 19 0 0 0 80 77 A8 19 0 0 1 80 39 Z" fill="#f4eee0" />
      )}
    </g>
  );
}

function JupiterPlate() {
  return (
    <g>
      <ellipse cx="80" cy="58" rx="28" ry="24" fill="#c4b48a" stroke="#f4eee0" strokeWidth="0.7" />
      <path d="M52 52 H108" stroke="#10182b" strokeWidth="2.2" />
      <path d="M54 62 H106" stroke="#8a7040" strokeWidth="3" />
      <path d="M56 70 H104" stroke="#10182b" strokeWidth="1.4" />
      <ellipse cx="96" cy="64" rx="4" ry="2.2" fill="#8a4b3a" transform="rotate(-12 96 64)" />
    </g>
  );
}

function SaturnPlate() {
  return (
    <g>
      <ellipse cx="80" cy="60" rx="36" ry="10" fill="none" stroke="#d4c4a0" strokeWidth="1.3" transform="rotate(-18 80 60)" />
      <ellipse cx="80" cy="60" rx="30" ry="7" fill="none" stroke="#b8975a" strokeWidth="0.7" transform="rotate(-18 80 60)" />
      <ellipse cx="80" cy="60" rx="16" ry="14" fill="#c4b48a" stroke="#f4eee0" strokeWidth="0.7" />
      <path d="M66 58 H94" stroke="#8a7040" strokeWidth="1.5" />
    </g>
  );
}
