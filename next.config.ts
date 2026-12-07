import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /** Hides route/build indicators in dev — production never shows these */
  devIndicators: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/observatory/cinematic",
        destination: "/observatory",
        permanent: true,
      },
      {
        source: "/observatory/proto",
        destination: "/observatory",
        permanent: true,
      },
      {
        source: "/observatory/legacy",
        destination: "/observatory",
        permanent: true,
      },
      {
        source: "/observatory/threads/:slug",
        destination: "/observatory",
        permanent: false,
      },
      {
        source: "/atlas-map",
        destination: "/atlas",
        permanent: false,
      },
      {
        source: "/field-notes",
        destination: "/inquiry",
        permanent: false,
      },
      // Sprint 04.1 — Visual Maps temporarily retired from public view.
      // Source preserved in lib/visual-maps, components/visual-maps,
      // app/(site)/visual-maps, public/images/maps/astrology.
      // Restore: see docs/references/sprint-04.1/visual-maps-archive.md
      {
        source: "/visual-maps",
        destination: "/inquiry",
        permanent: false,
      },
      {
        source: "/visual-maps/:path*",
        destination: "/inquiry",
        permanent: false,
      },
      {
        source: "/questions",
        destination: "/atlas",
        permanent: true,
      },
      // Specific question hubs whose text is an authored Atlas journey open that
      // journey (courtyard reads ?question= → AtlasV1 bootstrapQuestionId).
      // Mirrors QUESTION_SLUG_TO_JOURNEY in lib/atlas/question-links.ts
      // (verified by scripts/test-question-links.ts). Temporary (307) so the
      // mapping can grow without poisoning browser caches.
      {
        source: "/questions/what-lies-beneath-perception",
        destination: "/atlas?question=beneath-perception",
        permanent: false,
      },
      {
        source: "/questions/how-do-we-inhabit-time",
        destination: "/atlas?question=inhabit-time",
        permanent: false,
      },
      // Hubs with no authored journey continue to the Atlas entrance.
      {
        source: "/questions/:slug",
        destination: "/atlas",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        // Chrome can serve stale HTML after deploy — revalidate document, keep hashed assets cached
        source: "/",
        headers: [
          {
            key: "Cache-Control",
            value: "no-cache, must-revalidate",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
