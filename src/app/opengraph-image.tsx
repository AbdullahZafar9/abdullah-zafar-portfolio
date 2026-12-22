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
          background: "#060713",
          color: "#F6F4FF",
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
              "radial-gradient(circle, rgba(149,12,198,0.42) 0%, rgba(19,19,210,0.22) 38%, rgba(6,7,19,0) 68%)",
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
              "radial-gradient(circle, rgba(248,66,64,0.28) 0%, rgba(6,7,19,0) 66%)",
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
                background: "#C4B5FD",
              }}
            />
            <span
              style={{
                fontSize: "17px",
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                color: "#C7C3E2",
              }}
            >
              Full-Stack Developer
            </span>
          </div>
          <span
            style={{
              fontSize: "17px",
              letterSpacing: "0.12em",
              color: "#C7C3E2",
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
              color: "#C7C3E2",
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
            borderTop: "1px solid rgba(246,244,255,0.14)",
            paddingTop: "28px",
            fontSize: "18px",
            color: "#C7C3E2",
          }}
        >
          <span>Web Platforms · SaaS · Media · Mobile ML</span>
          <span style={{ color: "#C4B5FD" }}>Next.js · WebGL · TypeScript</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
