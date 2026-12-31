import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

const AppleIcon = (): ImageResponse =>
  new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#0e1525",
        borderRadius: "36px",
      }}
    >
      <svg
        width="100"
        height="100"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <title>Apple application icon</title>

        <rect x="5" y="5" width="14" height="14" rx="2" stroke="#f5f7fa" strokeWidth="2.5" />
        <rect x="13" y="13" width="14" height="14" rx="2" fill="#2563eb" />
      </svg>
    </div>,
    { ...size },
  );

export default AppleIcon;
