import type { ReactNode } from "react";
import { SiteFooter } from "@/components/shell/SiteFooter";
import { StatusBar } from "@/components/shell/StatusBar";

interface AppScreenProps {
  /** Colour behind the content. Cream unless the page says otherwise. */
  background?: string;
  color?: string;
  children: ReactNode;
}

/**
 * The frame of every page except the home page: one app opened full screen.
 * A status bar strip, the page as <main>, and the site footer.
 * The wrapper is a size container, like the home page, so cqi units and the chart rules follow its width.
 */
export function AppScreen({ background = "#FFF6E6", color = "var(--kv-ink)", children }: AppScreenProps) {
  return (
    <div id="top" style={{ containerType: "inline-size", width: "100%", background, color, fontFamily: "var(--font-body)", fontSize: 17, lineHeight: 1.5 }}>
      <StatusBar />
      <main id="content">{children}</main>
      <SiteFooter />
    </div>
  );
}
