import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Mono, Figtree } from "next/font/google";
import { jobTitle, siteDescription, siteName, siteUrl } from "@/lib/site";
import "./globals.css";
import { paletteCss, paletteLabelCss, paletteScript } from "@/lib/palettes";

// Self-hosted by next/font: the browser makes no request to Google.
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-bricolage",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

// Defaults for every page. Each page adds its own title, address and share tags with pageMetadata().
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${siteName} · ${jobTitle}`, template: `%s · ${siteName}` },
  description: siteDescription,
  applicationName: siteName,
  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
};

export const viewport: Viewport = {
  // The default colour. The script in <head> updates it to the colour it picked.
  themeColor: "#3A2BD9",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // The script in <head> adds data-kv-colour before React starts, so <html> is allowed to differ from the server's.
  return (
    <html lang="en" className={`${bricolage.variable} ${figtree.variable} ${dmMono.variable}`} suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: paletteCss + paletteLabelCss }} />
        <script dangerouslySetInnerHTML={{ __html: paletteScript }} />
        {/* Marks that scripts run, so the phone layout only folds parts away when its "show more" buttons can work. */}
        <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.setAttribute("data-kv-js","")' }} />
      </head>
      <body>
        <a href="#content" className="skip-link">Skip to content</a>
        {children}
        {/* Page-view counts from Vercel Web Analytics, without cookies. Added by hand so the site keeps no dependency beyond Next and React. Only on Vercel, where the script is served from this site's own address; a local build has nowhere to load it from. */}
        {process.env.VERCEL ? (
          <>
            <script dangerouslySetInnerHTML={{ __html: "window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)}" }} />
            <script defer src="/_vercel/insights/script.js" />
          </>
        ) : null}
      </body>
    </html>
  );
}
