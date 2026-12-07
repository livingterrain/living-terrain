import { redirect } from "next/navigation";

/** No observations index exists; individual records live at /observatory/observations/[slug]. */
export default function ObservationsIndexPage() {
  redirect("/observatory#obs-field");
}
