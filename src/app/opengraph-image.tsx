import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/data/portfolio";

export const alt = `${SITE_CONFIG.name} — ${SITE_CONFIG.role}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#050507",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(212,175,55,0.12), transparent 42%), radial-gradient(circle at 15% 85%, rgba(220,38,38,0.18), transparent 45%)",
          padding: "64px",
          border: "1px solid rgba(255,255,255,0.08)",
          color: "#F4F4F5",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontSize: "18px",
              letterSpacing: "0.16em",
              color: "#A1A1AA",
            }}
          >
            {SITE_CONFIG.location.toUpperCase()}
          </span>
          <span
            style={{
              padding: "8px 16px",
              border: "1px solid rgba(212,175,55,0.4)",
              color: "#F59E0B",
              fontSize: "16px",
              borderRadius: "8px",
            }}
          >
            NODE.JS · RAG · LANGGRAPH
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              fontSize: "72px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            {SITE_CONFIG.name}
          </div>
          <div
            style={{
              fontSize: "32px",
              fontWeight: 600,
              color: "#DC2626",
            }}
          >
            {SITE_CONFIG.role}
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#A1A1AA",
              maxWidth: "880px",
              lineHeight: 1.4,
            }}
          >
            {SITE_CONFIG.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.08)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#71717A",
          }}
        >
          <span>{SITE_CONFIG.education.institution}</span>
          <span style={{ color: "#D4AF37" }}>{SITE_CONFIG.email}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
