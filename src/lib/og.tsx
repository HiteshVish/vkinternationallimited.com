import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

export function ogImage(title: string) {
  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", background: "#F5F7FB", color: "#16315F", padding: 64 }}>
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 2, color: "#C2186A" }}>VK INTERNATIONAL LIMITED</div>
        <div style={{ display: "flex", fontSize: 64, lineHeight: 1.05, maxWidth: 980 }}>{title}</div>
        <div style={{ display: "flex", fontSize: 22 }}>Tsim Sha Tsui, Hong Kong</div>
      </div>
    ),
    ogSize,
  );
}
