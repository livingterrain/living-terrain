"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  EXAMPLE_LOCATIONS,
  observationFromExample,
  timeZoneAt,
  coordinateIssue,
  type CatalogPlace,
  type ObservationPlace,
} from "@/lib/observatory/celestial-terrain";
import { cellsAround, distanceKm } from "@/lib/observatory/celestial-terrain/geohash";

interface ObservationLocationProps {
  place: ObservationPlace;
  onPlace: (place: ObservationPlace) => void;
}

const EMPTY_COPY = "No place matches that name. Enter latitude and longitude, or try another spelling.";
const NEAR_KM = 40;

function formatCoordinate(value: number): string {
  return value.toFixed(5).replace(/0+$/, "").replace(/\.$/, "");
}

export function ObservationLocation({ place, onPlace }: ObservationLocationProps) {
  const listId = useId();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [matches, setMatches] = useState<CatalogPlace[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "empty" | "error">("idle");
  const [latitude, setLatitude] = useState(() => formatCoordinate(place.latitude));
  const [longitude, setLongitude] = useState(() => formatCoordinate(place.longitude));
  const [note, setNote] = useState<string | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const generation = useRef(0);
  const shown = open && matches.length > 0;
  const feedback =
    open && status === "empty" ? EMPTY_COPY : open && status === "error" ? "The place list could not be reached. Enter latitude and longitude." : null;

  useEffect(() => {
    setLatitude(formatCoordinate(place.latitude));
    setLongitude(formatCoordinate(place.longitude));
  }, [place.id, place.latitude, place.longitude]);

  useEffect(() => {
    function onPointer(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2 || trimmed.length > 80) {
      setMatches([]);
      setStatus("idle");
      return;
    }
    const controller = new AbortController();
    setStatus("loading");
    setMatches([]);
    const timer = window.setTimeout(() => {
      void (async () => {
        try {
          const response = await fetch(`/api/observatory/places?q=${encodeURIComponent(trimmed)}`, {
            signal: controller.signal,
          });
          if (!response.ok) throw new Error("unreachable");
          const body = (await response.json()) as { places?: CatalogPlace[] };
          const places = Array.isArray(body.places) ? body.places : [];
          setMatches(places);
          setStatus(places.length > 0 ? "idle" : "empty");
          setActive(0);
        } catch {
          if (controller.signal.aborted) return;
          setMatches([]);
          setStatus("error");
        }
      })();
    }, 250);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  function publish(next: ObservationPlace) {
    generation.current += 1;
    onPlace(next);
  }

  function chooseCatalog(item: CatalogPlace) {
    setQuery("");
    setOpen(false);
    setNote(null);
    publish({
      id: `place:${item.country}:${item.name}:${item.latitude}`,
      name: item.label,
      latitude: item.latitude,
      longitude: item.longitude,
      elevationMeters: 0,
      timeZone: item.timeZone,
      source: "place",
      notice: "Chosen place. Elevation is taken as sea level.",
    });
  }

  function chooseObservatory(id: "greenwich" | "sydney") {
    setQuery("");
    setOpen(false);
    setNote(null);
    const found = EXAMPLE_LOCATIONS.find((item) => item.id === id);
    if (found) publish(observationFromExample(found));
  }

  function applyCoordinates() {
    if (latitude.trim() === "" || longitude.trim() === "") {
      setNote("Enter both latitude and longitude.");
      return;
    }
    const lat = Number(latitude);
    const lon = Number(longitude);
    const issue = coordinateIssue(lat, lon);
    if (issue) {
      setNote(issue);
      return;
    }
    const timeZone = timeZoneAt(lat, lon);
    if (!timeZone) {
      setNote("No time zone contains these coordinates.");
      return;
    }
    setNote(null);
    setQuery("");
    publish({
      id: "coordinates",
      name: "Entered coordinates",
      latitude: lat,
      longitude: lon,
      elevationMeters: 0,
      timeZone,
      source: "coordinates",
      notice: "Entered by hand. Elevation is taken as sea level.",
    });
  }

  function useMyLocation() {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setNote("This browser cannot share a location.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        const issue = coordinateIssue(lat, lon);
        if (issue) {
          setNote(issue);
          return;
        }
        const timeZone = timeZoneAt(lat, lon);
        if (!timeZone) {
          setNote("No time zone contains these coordinates.");
          return;
        }
        const altitude = position.coords.altitude;
        const elevation =
          altitude != null && Number.isFinite(altitude) && altitude > -500 && altitude < 9000 ? altitude : 0;
        const next: ObservationPlace = {
          id: "device",
          name: "Current location",
          latitude: lat,
          longitude: lon,
          elevationMeters: elevation,
          timeZone,
          source: "device",
          notice: "Shared for this page only. It is not stored.",
        };
        setQuery("");
        setNote("Shared for this page only. It is not stored.");
        generation.current += 1;
        const stamp = generation.current;
        onPlace(next);
        const cells = cellsAround(lat, lon);
        void fetch(`/api/observatory/places?cells=${encodeURIComponent(cells.join(","))}`)
          .then(async (response) => {
            if (!response.ok || generation.current !== stamp) return null;
            return (await response.json()) as { places?: CatalogPlace[] };
          })
          .then((body) => {
            if (!body || generation.current !== stamp) return;
            let nearest: CatalogPlace | null = null;
            let best = Number.POSITIVE_INFINITY;
            for (const item of body.places ?? []) {
              const distance = distanceKm(lat, lon, item.latitude, item.longitude);
              if (distance < best) {
                best = distance;
                nearest = item;
              }
            }
            if (nearest && best <= NEAR_KM && generation.current === stamp) {
              onPlace({ ...next, detail: `Near ${nearest.label}` });
            }
          })
          .catch(() => {});
      },
      () => setNote("The browser did not share a location."),
      { enableHighAccuracy: false, maximumAge: 60_000, timeout: 8_000 },
    );
  }

  return (
    <div className="celestial-place" ref={root}>
      <div className="celestial-place__search">
      <label>
        Observation location
        <input
          type="text"
          role="combobox"
          aria-expanded={shown}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={shown ? `${listId}-${active}` : undefined}
          placeholder="Town, city, or region"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
            setActive(0);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(event) => {
            if (!shown) return;
            if (event.key === "ArrowDown") {
              event.preventDefault();
              setActive((current) => (current + 1) % matches.length);
            } else if (event.key === "ArrowUp") {
              event.preventDefault();
              setActive((current) => (current - 1 + matches.length) % matches.length);
            } else if (event.key === "Enter") {
              event.preventDefault();
              const item = matches[active];
              if (item) chooseCatalog(item);
            } else if (event.key === "Escape") {
              setOpen(false);
            }
          }}
        />
      </label>
      {shown && (
        <ul id={listId} className="celestial-suggest" role="listbox">
          {matches.map((item, index) => (
            <li key={`${item.country}:${item.name}:${item.latitude}`}>
              <button
                type="button"
                role="option"
                id={`${listId}-${index}`}
                aria-selected={index === active}
                onMouseEnter={() => setActive(index)}
                onClick={() => chooseCatalog(item)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      )}
      {feedback && (
        <p className="celestial-suggest celestial-suggest--empty" role="status">
          {feedback}
        </p>
      )}
      </div>
      <button
        type="button"
        aria-label="Royal Observatory, Greenwich"
        aria-pressed={place.id === "greenwich"}
        onClick={() => chooseObservatory("greenwich")}
      >
        Greenwich
      </button>
      <button
        type="button"
        aria-label="Sydney Observatory"
        aria-pressed={place.id === "sydney"}
        onClick={() => chooseObservatory("sydney")}
      >
        Sydney
      </button>
      <button type="button" onClick={useMyLocation}>
        Use my location
      </button>
      <label>
        Latitude
        <input
          type="text"
          inputMode="decimal"
          value={latitude}
          onChange={(event) => setLatitude(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              applyCoordinates();
            }
          }}
        />
      </label>
      <label>
        Longitude
        <input
          type="text"
          inputMode="decimal"
          value={longitude}
          onChange={(event) => setLongitude(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              applyCoordinates();
            }
          }}
        />
      </label>
      <button type="button" onClick={applyCoordinates}>
        Set
      </button>
      {note && <p className="celestial-toolbar__note">{note}</p>}
    </div>
  );
}
