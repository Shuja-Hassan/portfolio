import { ImageResponse } from "next/og";

export const alt = "Shuja Hassan — AI Student · Builder · Developer";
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
          justifyContent: "center",
          background: "#050505",
          color: "#ffffff",
          padding: "72px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Ambient cyan glow */}
        <div
          style={{
            position: "absolute",
            width: "520px",
            height: "520px",
            borderRadius: "9999px",
            background: "rgba(34, 211, 238, 0.08)",
            filter: "blur(90px)",
            right: "-120px",
            top: "-160px",
          }}
        />

        {/* Subtle border */}
        <div
          style={{
            position: "absolute",
            inset: "28px",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            borderRadius: "28px",
          }}
        />

        {/* Content */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            position: "relative",
            zIndex: 1,
          }}
        >
          {/* Label */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: "22px",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#22d3ee",
              marginBottom: "34px",
            }}
          >
            <span>AI Student</span>
            <span style={{ color: "#52525b" }}>·</span>
            <span>Builder</span>
            <span style={{ color: "#52525b" }}>·</span>
            <span>Developer</span>
          </div>

          {/* Name */}
          <div
            style={{
              display: "flex",
              fontSize: "86px",
              lineHeight: 1,
              fontWeight: 600,
              letterSpacing: "-0.05em",
              marginBottom: "26px",
            }}
          >
            Shuja Hassan
          </div>

          {/* Description */}
          <div
            style={{
              display: "flex",
              maxWidth: "780px",
              fontSize: "28px",
              lineHeight: 1.45,
              color: "#a1a1aa",
            }}
          >
            Exploring AI, software engineering, full-stack development, and
            product building.
          </div>

          {/* Bottom accent */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginTop: "54px",
              fontSize: "20px",
              color: "#71717a",
            }}
          >
            <span
              style={{
                width: "42px",
                height: "1px",
                background: "#22d3ee",
              }}
            />
            <span>shujahassan148@gmail.com</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}