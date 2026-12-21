import { ImageResponse } from "next/og";

import { siteConfig } from "@/data/site";

export const alt = `${siteConfig.name} — ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "72px 80px",
          overflow: "hidden",
          background: "#030405",
          color: "#F5F7FA",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: "-140px",
            top: "-180px",
            width: "760px",
            height: "760px",
            borderRadius: "999px",
            background:
              "radial-gradient(circle, rgba(0,229,255,0.24) 0%, rgba(0,255,198,0.08) 38%, rgba(3,4,5,0) 68%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: "-220px",
            bottom: "-300px",
            width: "720px",
            height: "720px",
            borderRadius: "999px",
            background:
              "radial-gradient(circle, rgba(0,140,190,0.18) 0%, rgba(3,4,5,0) 66%)",
          }}
        />

        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <span
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "999px",
                background: "#00E5FF",
              }}
            />
            <span
              style={{
                fontSize: "17px",
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                color: "#929BA8",
              }}
            >
              Full-Stack Developer
            </span>
          </div>
          <span
            style={{
              fontSize: "17px",
              letterSpacing: "0.12em",
              color: "#929BA8",
            }}
          >
            PORTFOLIO / 2026
          </span>
        </div>

        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            gap: "18px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: "88px",
              fontWeight: 600,
              letterSpacing: "-0.05em",
              lineHeight: 1.02,
            }}
          >
            Abdullah Zafar
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "36px",
              lineHeight: 1.25,
              color: "#929BA8",
              maxWidth: "900px",
            }}
          >
            Building digital experiences that make an impact.
          </div>
        </div>

        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "28px",
            fontSize: "18px",
            color: "#929BA8",
          }}
        >
          <span>Web Platforms · SaaS · Media · Mobile ML</span>
          <span style={{ color: "#00E5FF" }}>Next.js · Three.js · TypeScript</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
