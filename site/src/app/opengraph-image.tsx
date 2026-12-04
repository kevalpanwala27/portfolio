import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { city, jobTitle, shareImage, siteDescription } from "@/lib/site";

export const alt = shareImage.alt;
export const size = { width: shareImage.width, height: shareImage.height };
export const contentType = "image/png";

// The image needs the site's own typefaces as files. Both are under the SIL Open Font License.
const fontDir = join(process.cwd(), "src/assets/fonts");
const display = await readFile(join(fontDir, "BricolageGrotesque-ExtraBold.ttf"));
const body = await readFile(join(fontDir, "Figtree-SemiBold.ttf"));

const tiles = [
  { bg: "#FF7EB0", shade: "#D24A80" },
  { bg: "#5CC8FF", shade: "#2291CC" },
  { bg: "#3DDBA5", shade: "#1BA277" },
  { bg: "#FF6B57", shade: "#C63E2C" },
  { bg: "#B79CFF", shade: "#7F5FD6" },
  { bg: "#FFD23F", shade: "#D19F0A" },
];

/** The share card for every page: the home screen's colours, the "k" tile, the name and one line. */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#3A2BD9", color: "#FFF6E6", padding: "56px 64px 60px", fontFamily: "Figtree" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ width: 72, height: 72, display: "flex", alignItems: "center", justifyContent: "center", background: "#FFD23F", color: "#1A1446", borderRadius: "36px 36px 22px 22px", boxShadow: "0 7px 0 #D19F0A", fontFamily: "Bricolage Grotesque", fontSize: 48, lineHeight: 1, paddingBottom: 6 }}>k</div>
            <div style={{ display: "flex", marginLeft: 22, fontSize: 30, letterSpacing: "0.04em" }}>{`${jobTitle} · ${city}`}</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", background: "#1A1446", borderRadius: 32, padding: "14px 26px", fontSize: 26 }}>
            <div style={{ width: 16, height: 16, borderRadius: 8, background: "#3DDBA5", marginRight: 14 }} />
            Open to roles
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontFamily: "Bricolage Grotesque", fontSize: 150, lineHeight: 0.92, letterSpacing: "-0.04em" }}>Keval</div>
          <div style={{ display: "flex", fontFamily: "Bricolage Grotesque", fontSize: 150, lineHeight: 0.92, letterSpacing: "-0.04em", color: "#FFD23F" }}>Panwala</div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div style={{ display: "flex", maxWidth: 640, fontSize: 31, lineHeight: 1.3 }}>{siteDescription}</div>
          <div style={{ display: "flex" }}>
            {tiles.map((tile) => (
              <div key={tile.bg} style={{ width: 64, height: 64, marginLeft: 14, background: tile.bg, borderRadius: "32px 32px 20px 20px", boxShadow: `0 6px 0 ${tile.shade}` }} />
            ))}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Bricolage Grotesque", data: display, style: "normal", weight: 800 },
        { name: "Figtree", data: body, style: "normal", weight: 600 },
      ],
    },
  );
}
