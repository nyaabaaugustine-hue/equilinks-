import { ImageResponse } from "next/og";
import { site } from "@/content/site";

// A generated share card, so links to any page preview with the brand rather
// than a bare URL. It is graphic artwork, not practice photography: palette
// tokens only, no rooms and no faces.
export const alt = `${site.name} — counselling and psychological services in Accra`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #14243a 0%, #1b3048 58%, #223b52 100%)",
          color: "#f2efe4",
          fontFamily: "sans-serif"
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div
            style={{
              display: "flex",
              width: 64,
              height: 64,
              borderRadius: 32,
              border: "2px solid #e8a37c"
            }}
          />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 30, letterSpacing: 6, color: "#e8a37c" }}>
              EQUILINKS
            </div>
            <div style={{ display: "flex", fontSize: 17, letterSpacing: 4, color: "rgba(242,239,228,0.62)" }}>
              COUNSELLING &amp; PSYCHOLOGICAL SERVICES
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              maxWidth: 900,
              fontSize: 72,
              lineHeight: 1.06,
              letterSpacing: -2
            }}
          >
            Care for the mind, shaped around you.
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "rgba(242,239,228,0.72)" }}>
            Confidential counselling, psychological assessment and workplace wellbeing support.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(242,239,228,0.18)",
            paddingTop: 26,
            fontSize: 21,
            color: "rgba(242,239,228,0.66)"
          }}
        >
          <div style={{ display: "flex" }}>
            {site.address.locality}, {site.address.region} · In person and online
          </div>
          <div style={{ display: "flex" }}>Practising since {site.established}</div>
        </div>
      </div>
    ),
    size
  );
}
