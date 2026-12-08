import { NextResponse } from "next/server";
import { placesInCells, searchPlaces } from "@/lib/observatory/celestial-terrain/place-search";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const CELL = /^[0-9bcdefghjkmnpqrstuvwxyz]{4}$/;

/**
 * Place names are answered from the local catalog. The typed name is not stored.
 * A nearby-name request names map cells only. Exact coordinates are not accepted.
 */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const cells = url.searchParams.get("cells");
  if (cells != null) {
    const list = cells
      .split(",")
      .map((cell) => cell.trim())
      .filter((cell) => CELL.test(cell))
      .slice(0, 9);
    return NextResponse.json({ places: placesInCells(list) });
  }
  const query = url.searchParams.get("q") ?? "";
  return NextResponse.json({ places: searchPlaces(query) });
}
