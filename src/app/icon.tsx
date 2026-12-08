import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#09090B",
          border: "3px solid #27272A",
          borderRadius: 14,
          color: "#F4F4F5",
          fontSize: 28,
          fontWeight: 700,
          letterSpacing: "-0.04em",
          fontFamily: "sans-serif",
        }}
      >
        <span>IK</span>
        <span style={{ color: "#34D399" }}>.</span>
      </div>
    ),
    {
      ...size,
    }
  );
}