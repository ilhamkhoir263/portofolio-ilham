import { ImageResponse } from "next/og";
import { getPortfolioData } from "@/data/portfolio";

export const alt = "Ilham Khoi — Full-Stack Developer & Data Analyst";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  const { profile, highlights } = getPortfolioData("id");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#09090B",
          color: "#F4F4F5",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          border: "1px solid #27272A",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 22,
            color: "#A1A1AA",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: 999,
                background: "#34D399",
              }}
            />
            <span>{profile.location}</span>
          </div>
          <span style={{ color: "#34D399" }}>PORTFOLIO // {profile.name.toUpperCase()}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 1.05,
            }}
          >
            {profile.name}
          </div>
          <div
            style={{
              fontSize: 32,
              color: "#34D399",
              fontWeight: 500,
            }}
          >
            {profile.role}
          </div>
          <div
            style={{
              fontSize: 24,
              color: "#A1A1AA",
              maxWidth: 920,
              lineHeight: 1.4,
            }}
          >
            {profile.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: 48,
            borderTop: "1px solid #27272A",
            paddingTop: 28,
          }}
        >
          {highlights.map((item) => (
            <div key={item.label} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span style={{ fontSize: 34, fontWeight: 700, color: "#F4F4F5" }}>
                {item.value}
                {item.suffix}
              </span>
              <span style={{ fontSize: 18, color: "#A1A1AA" }}>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}