import { ImageResponse } from "next/og";

export const alt = "James Henderson — Full-Stack Software Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const OpenGraphImage = () =>
  new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px",
        backgroundColor: "#f5f7fa",
        color: "#0e1525",
        border: "1px solid #cbd5e1",
        fontFamily: "ui-sans-serif, system-ui, sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <svg width="28" height="28" viewBox="0 0 20 20" fill="none">
            <title>James Henderson mark</title>
            <rect x="2" y="2" width="11" height="11" stroke="#0e1525" strokeWidth="1.5" />
            <rect x="7" y="7" width="11" height="11" stroke="#0e1525" strokeWidth="1.5" />
          </svg>
          <span
            style={{
              fontSize: "22px",
              fontWeight: 600,
              letterSpacing: "-0.02em",
            }}
          >
            James Henderson
          </span>
        </div>
        <span
          style={{
            fontSize: "16px",
            fontFamily: "ui-monospace, monospace",
            color: "#526074",
          }}
        >
          COLOMBO · UTC+05:30
        </span>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "24px",
          maxWidth: "880px",
        }}
      >
        <div style={{ width: "56px", height: "4px", backgroundColor: "#2563eb" }} />
        <div
          style={{
            fontSize: "64px",
            fontWeight: 600,
            lineHeight: 1.04,
            letterSpacing: "-0.04em",
          }}
        >
          Clear software from interface to database.
        </div>
        <div
          style={{
            fontSize: "26px",
            lineHeight: 1.45,
            color: "#475569",
          }}
        >
          TypeScript backends, clean APIs, and fast web apps — built to stay calm and maintainable.
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderTop: "1px solid #cbd5e1",
          paddingTop: "24px",
          fontSize: "18px",
          fontFamily: "ui-monospace, monospace",
          color: "#526074",
        }}
      >
        <span>FULL-STACK SOFTWARE ENGINEER</span>
        <span>EN / DE</span>
      </div>
    </div>,
    size,
  );

export default OpenGraphImage;
