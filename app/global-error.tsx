"use client";

/**
 * Last-resort boundary (root layout failed). It replaces the whole document, so
 * styling is inline and font-free — Sanctuary forest and cream, nothing from the
 * legacy dark palette.
 */
export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#15261e",
          color: "#f4eee0",
          fontFamily: '"Palatino Linotype", Palatino, Georgia, serif',
        }}
      >
        <main style={{ maxWidth: "34rem", padding: "2rem" }}>
          <p
            style={{
              margin: 0,
              fontSize: "0.74rem",
              letterSpacing: "0.26em",
              textTransform: "uppercase",
              color: "#d8c49a",
            }}
          >
            Interrupted
          </p>
          <h1 style={{ margin: "0.7rem 0 0", fontWeight: 500, fontSize: "2.4rem" }}>
            The path faltered
          </h1>
          <p style={{ margin: "1.2rem 0 0", fontStyle: "italic", fontSize: "1.2rem", lineHeight: 1.5 }}>
            Living Terrain could not load. Please try again.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              marginTop: "1.5rem",
              padding: 0,
              background: "none",
              border: 0,
              font: "inherit",
              fontSize: "1.08rem",
              color: "#d8c49a",
              cursor: "pointer",
              minHeight: "2.75rem",
            }}
          >
            Try again →
          </button>
        </main>
      </body>
    </html>
  );
}
