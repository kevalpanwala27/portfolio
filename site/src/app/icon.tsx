import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** The favicon: the yellow "k" tile from the top bar, drawn in code. */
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
          background: "#FFD23F",
          color: "#1A1446",
          borderRadius: "30px 30px 18px 18px",
          fontSize: 50,
          fontWeight: 800,
          lineHeight: 1,
          paddingBottom: 8,
        }}
      >
        k
      </div>
    ),
    size,
  );
}
