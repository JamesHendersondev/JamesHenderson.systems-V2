"use client";

interface GlobalErrorProps {
  readonly error: Error & { readonly digest?: string };
  readonly reset: () => void;
}

const GlobalError = ({ error, reset }: GlobalErrorProps) => (
  <html lang="en">
    <body
      style={{
        margin: 0,
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        backgroundColor: "#f5f7fa",
        color: "#0e1525",
        fontFamily: "ui-sans-serif, system-ui, sans-serif",
      }}
    >
      <main
        style={{
          maxWidth: "460px",
          width: "100%",
          backgroundColor: "#ffffff",
          border: "1px solid #cbd5e1",
          borderRadius: "4px",
          padding: "32px",
          textAlign: "center",
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: "12px",
            fontFamily: "ui-monospace, monospace",
            color: "#526074",
          }}
        >
          500
        </p>
        <h1 style={{ margin: "8px 0 0", fontSize: "20px", fontWeight: 600 }}>Application error</h1>
        <p
          style={{
            margin: "8px 0 0",
            fontSize: "14px",
            lineHeight: 1.6,
            color: "#475569",
          }}
        >
          An unexpected error interrupted rendering. Reload or try again.
        </p>
        {error.digest !== undefined ? (
          <p
            style={{
              margin: "16px 0 0",
              fontSize: "12px",
              fontFamily: "ui-monospace, monospace",
              color: "#526074",
            }}
          >
            Reference: {error.digest}
          </p>
        ) : null}
        <button
          type="button"
          onClick={reset}
          style={{
            marginTop: "24px",
            minHeight: "40px",
            padding: "0 16px",
            backgroundColor: "#0e1525",
            color: "#f5f7fa",
            border: "1px solid #0e1525",
            borderRadius: "4px",
            fontSize: "14px",
            fontWeight: 500,
            cursor: "pointer",
          }}
        >
          Try again
        </button>
      </main>
    </body>
  </html>
);

export default GlobalError;
