import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "#0B1018",
          color: "#F8FAFC",
          border: "1px solid #263244",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "10px",
              background: "#111C2C",
              border: "1px solid #263244",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#60A5FA",
              fontWeight: 700,
              fontSize: "20px",
            }}
          >
            RS
          </div>
          <span style={{ color: "#94A3B8", fontSize: "22px" }}>
            rashmishaw.vercel.app
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ color: "#60A5FA", fontSize: "24px", fontWeight: 600 }}>
            Rashmi Shaw — Software Engineer
          </div>
          <div style={{ fontSize: "52px", fontWeight: 700, lineHeight: 1.12 }}>
            Building reliable systems for an AI-driven world.
          </div>
          <div style={{ color: "#94A3B8", fontSize: "24px" }}>
            Backend Engineering · Distributed Systems · AI Infrastructure
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #263244",
            paddingTop: "24px",
            color: "#94A3B8",
            fontSize: "20px",
          }}
        >
          <span>NIT Kurukshetra (2022–2026)</span>
          <span style={{ color: "#4ADE80" }}>
            StreamAlpha · MCPShield · Open Source
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
