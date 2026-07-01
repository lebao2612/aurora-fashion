import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

// Favicon Aurora – chữ "A" trên nền hồng thương hiệu.
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#e11d48",
          color: "white",
          fontSize: 22,
          fontWeight: 800,
          borderRadius: 8,
        }}
      >
        A
      </div>
    ),
    { ...size }
  );
}
