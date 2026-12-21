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
          background: "#080D18",
          color: "#F5F7FF",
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
              "radial-gradient(circle, rgba(66,217,245,0.24) 0%, rgba(82,224,177,0.08) 38%, rgba(8,13,24,0) 68%)",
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
              "radial-gradient(circle, rgba(101,139,255,0.22) 0%, rgba(8,13,24,0) 66%)",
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
                background: "#42D9F5",
              }}
            />
            <span
              style={{
                fontSize: "17px",
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                color: "#B5C0D2",
              }}
            >
              Full-Stack Developer
            </span>
          </div>
          <span
            style={{
              fontSize: "17px",
              letterSpacing: "0.12em",
              color: "#B5C0D2",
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
              color: "#B5C0D2",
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
            borderTop: "1px solid rgba(245,247,255,0.14)",
            paddingTop: "28px",
            fontSize: "18px",
            color: "#B5C0D2",
          }}
        >
          <span>Web Platforms · SaaS · Media · Mobile ML</span>
          <span style={{ color: "#42D9F5" }}>Next.js · Three.js · TypeScript</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
