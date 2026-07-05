import { ImageResponse } from "next/og";
import { resume } from "@/data/resume";

export const runtime = "edge";

export const alt = "Ikjot Singh — AI Engineer";
export const size = {
  width: 1200,
  height: 630,
};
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
          justifyContent: "center",
          alignItems: "flex-start",
          backgroundColor: "#0b0e14",
          padding: "80px",
        }}
      >
        <div
          style={{
            fontSize: 88,
            fontWeight: 600,
            color: "#ffffff",
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
            display: "flex",
          }}
        >
          {resume.name}
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 32,
            color: "#8a94a6",
            display: "flex",
          }}
        >
          AI Engineer — multi-agent systems, agentic RAG
        </div>
        <div
          style={{
            marginTop: 48,
            width: 160,
            height: 4,
            backgroundColor: "#5eead4",
            display: "flex",
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
