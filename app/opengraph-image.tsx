// Link preview card (LinkedIn, WhatsApp, etc.): plain text, no photo.
// next/og is built into Next.js, so no new library. Next.js adds the og:image tag for us.
import { ImageResponse } from "next/og";

export const alt = "B Mohammed Thariq — Full Stack Software Engineer";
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
          justifyContent: "center",
          padding: "0 100px",
          background: "#fcf9f4", // site background
          color: "#1c1c19", // site text colour
        }}
      >
        <div style={{ width: 80, height: 8, background: "#b52603", marginBottom: 40 }} />
        <div style={{ fontSize: 76, fontWeight: 700 }}>B Mohammed Thariq</div>
        <div style={{ fontSize: 40, marginTop: 20, color: "#5b403a" }}>
          Full Stack Software Engineer · Dubai
        </div>
      </div>
    ),
    size,
  );
}
