import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt =
  "Shuvronil — Full-stack products, powered by AI.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";


export default async function OpenGraphImage() {

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0E1210",
          color: "#EDE6D6",
          padding: "58px 64px 46px",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontFamily: "monospace",
            fontSize: 13,
            letterSpacing: 1.5,
            color: "#8C917F",
          }}
        >
          <span>Shuvronil Ganguly</span>
          <span>26.14°N · 91.73°E</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 28,
          }}
        >
          <div
            style={{
              fontFamily: "serif",
              fontSize: 172,
              lineHeight: 0.84,
              letterSpacing: -8,
              fontWeight: 500,
            }}
          >
            Shuvronil
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 28,
              fontFamily: "serif",
              fontSize: 36,
              lineHeight: 1.08,
              letterSpacing: -1,
              color: "#CFC9BA",
            }}
          >
            Full-stack products, powered by AI.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            borderTop: "1px solid rgba(237,230,214,0.22)",
            paddingTop: 18,
            fontFamily: "monospace",
            fontSize: 13,
            letterSpacing: 1.2,
            color: "#8C917F",
          }}
        >
          <span>Full-stack engineering · ML &amp; LLM systems</span>
          <span>github.com/shuvronil1406</span>
        </div>

        <div
          style={{
            position: "absolute",
            right: 64,
            top: 138,
            width: 12,
            height: 12,
            borderRadius: 999,
            background: "#E8503A",
          }}
        />
      </div>
    ),
    size,
  );
}
