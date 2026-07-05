import { ImageResponse } from "next/og";

export const runtime = "edge";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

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
          backgroundColor: "#0b0e14",
          borderRadius: 7,
        }}
      >
        <div
          style={{
            fontSize: 16,
            fontWeight: 700,
            color: "#5eead4",
            letterSpacing: "-0.02em",
            display: "flex",
          }}
        >
          ik
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
