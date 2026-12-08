import type { SkyBodyId } from "@/lib/observatory/celestial-terrain";

/** Engraved planetary signs. Stroke glyphs, not emoji. */
export function BodyGlyph({ id }: { id: SkyBodyId }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="celestial-glyph">
      <Glyph id={id} />
    </svg>
  );
}

function Glyph({ id }: { id: SkyBodyId }) {
  switch (id) {
    case "Sun":
      return (
        <>
          <circle cx="12" cy="12" r="3.2" />
          <circle cx="12" cy="12" r="0.8" fill="currentColor" stroke="none" />
        </>
      );
    case "Moon":
      return <path d="M14.5 5.2a6.2 6.2 0 1 0 0 13.6 5 5 0 1 1 0-13.6z" fill="currentColor" stroke="none" />;
    case "Mercury":
      return (
        <>
          <circle cx="12" cy="9" r="3" />
          <path d="M12 12v5.2M9.6 15.2h4.8M8.2 4.6c1.1 1.2 2.2 1.6 3.8 1.6s2.7-.4 3.8-1.6" />
        </>
      );
    case "Venus":
      return (
        <>
          <circle cx="12" cy="8.2" r="3.3" />
          <path d="M12 11.5v6.2M9.4 15.2h5.2" />
        </>
      );
    case "Mars":
      return (
        <>
          <circle cx="9.2" cy="14.2" r="4" />
          <path d="M12.2 11.2 18 5.4M14.2 5.2H18v3.8" />
        </>
      );
    case "Jupiter":
      return <path d="M8 7.2h7.2M14.2 4.2v9.2c0 3.2-2.2 5.4-5.4 5.4M8.2 10.4h5.2" />;
    case "Saturn":
      return <path d="M8 6.5h8M12 6.5v11M9.2 14.2h5.6" />;
    case "Uranus":
      return (
        <>
          <circle cx="12" cy="14" r="3.2" />
          <path d="M12 10.8V4.2M9.6 6.4 12 4.2l2.4 2.2" />
        </>
      );
    case "Neptune":
      return <path d="M12 4.2v12.2M7.2 8.2 12 13.2l4.8-5M8.4 19.2h7.2" />;
  }
}
